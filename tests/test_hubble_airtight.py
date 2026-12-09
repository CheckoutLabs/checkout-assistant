"""Orders Hubble reports late, twice or as failed must never hide a voucher
the shopper paid for.

Run:  .venv/bin/python -m pytest tests/test_hubble_airtight.py -q
"""

from __future__ import annotations

import asyncio
import sys
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from src.api.routers import hubble  # noqa: E402
from src.services import buyer_service  # noqa: E402


class _Resp:
    def __init__(self, data=None):
        self._data, self.status_code, self.text = data or [], 200, ""

    def raise_for_status(self):
        pass

    def json(self):
        return self._data


class _Client:
    """A pretend database that remembers what was posted."""
    def __init__(self, existing_status):
        self.existing_status, self.posted = existing_status, []

    async def __aenter__(self):
        return self

    async def __aexit__(self, *a):
        return False

    async def get(self, url, headers=None, params=None):
        return _Resp([{"status": self.existing_status}] if self.existing_status else [])

    async def post(self, url, headers=None, json=None):
        self.posted.append(json)
        return _Resp()


@pytest.fixture
def db(monkeypatch):
    class S:
        SUPABASE_URL, SUPABASE_SECRET_KEY = "http://db", "k"
    monkeypatch.setattr(buyer_service, "get_settings", lambda: S)
    monkeypatch.setattr(buyer_service.analytics_service, "fire", lambda e: None)

    def make(existing_status):
        client = _Client(existing_status)
        monkeypatch.setattr(buyer_service.httpx, "AsyncClient", lambda **kw: client)
        return client
    return make


ORDER = {"transactionReferenceId": "R1", "userId": "u1", "brandName": "Myntra", "amount": 650, "discountAmount": 26}


def test_late_failed_never_replaces_a_completed_order(db):
    client = db("COMPLETED")
    assert asyncio.run(buyer_service.save_purchase({**ORDER, "orderStatus": "FAILED"}, "production")) is True
    assert client.posted == []


def test_completed_replaces_an_earlier_failed(db):
    client = db("FAILED")
    asyncio.run(buyer_service.save_purchase({**ORDER, "orderStatus": "COMPLETED"}, "production"))
    assert client.posted and client.posted[0]["status"] == "COMPLETED"


def test_a_new_failed_order_is_still_recorded(db):
    client = db(None)
    asyncio.run(buyer_service.save_purchase({**ORDER, "orderStatus": "FAILED"}, "production"))
    assert client.posted and client.posted[0]["status"] == "FAILED"


def test_account_lists_unfinished_orders_apart_from_bought_ones(monkeypatch):
    async def verify(token):
        return {"uid": "u1", "phone": "+919999999999"}

    async def done(uid, env):
        return [{"brand": "Swiggy", "amount": 250, "discount": 7.5, "created_at": "t", "hubble_ref": "A"}]

    async def stuck(uid, env):
        return [{"brand": "Myntra", "amount": 650, "status": "FAILED", "created_at": "t2", "hubble_ref": "B"}]
    monkeypatch.setattr(hubble.buyer_service, "verify_login", verify)
    monkeypatch.setattr(hubble.buyer_service, "purchases_for", done)
    monkeypatch.setattr(hubble.buyer_service, "unfinished_for", stuck)
    out = asyncio.run(hubble.me("Bearer x"))
    assert out["total_bought"] == 250  # a failed order is never counted as bought
    assert [u["brand"] for u in out["unfinished"]] == ["Myntra"]


def test_account_still_loads_if_the_unfinished_lookup_breaks(monkeypatch):
    async def verify(token):
        return {"uid": "u1", "phone": "+919999999999"}

    async def done(uid, env):
        return []

    async def broken(uid, env):
        raise RuntimeError("down")
    monkeypatch.setattr(hubble.buyer_service, "verify_login", verify)
    monkeypatch.setattr(hubble.buyer_service, "purchases_for", done)
    monkeypatch.setattr(hubble.buyer_service, "unfinished_for", broken)
    assert asyncio.run(hubble.me("Bearer x"))["unfinished"] == []


def test_diary_never_keeps_codes_or_pins(monkeypatch):
    class S:
        SUPABASE_URL, SUPABASE_SECRET_KEY = "http://db", "k"
    monkeypatch.setattr(buyer_service, "get_settings", lambda: S)
    client = _Client(None)
    monkeypatch.setattr(buyer_service.httpx, "AsyncClient", lambda **kw: client)
    order = {**ORDER, "orderStatus": "COMPLETED", "failureReason": "none",
             "vouchers": [{"cardNumber": "SECRET123", "cardPin": "9999"}]}
    asyncio.run(buyer_service.log_event("hubble_completed", "production", hubble_ref="R1", uid="u1",
                                        brand="Myntra", amount=650, status="COMPLETED", details=order))
    assert client.posted and "SECRET123" not in str(client.posted) and "9999" not in str(client.posted)
    assert client.posted[0]["details"]["failureReason"] == "none"


def test_diary_failure_never_breaks_the_purchase(monkeypatch):
    class S:
        SUPABASE_URL, SUPABASE_SECRET_KEY = "http://db", "k"

    class Broken(_Client):
        async def post(self, *a, **k):
            raise RuntimeError("down")
    monkeypatch.setattr(buyer_service, "get_settings", lambda: S)
    monkeypatch.setattr(buyer_service.httpx, "AsyncClient", lambda **kw: Broken(None))
    asyncio.run(buyer_service.log_event("payment_opened", "production"))  # must not raise
