"""POST /webhook only accepts messages Meta signed, once the app secret is set."""
import hashlib
import hmac
import sys
from pathlib import Path

import pytest
from fastapi import FastAPI
from fastapi.testclient import TestClient

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "src"))

from api.routers import whatsapp  # noqa: E402
from config import get_settings  # noqa: E402

BODY = b'{"entry": []}'


@pytest.fixture
def client(monkeypatch):
    seen = []

    async def fake(body):
        seen.append(body)

    monkeypatch.setattr(whatsapp.whatsapp_service, "handle_incoming", fake)
    app = FastAPI()
    app.include_router(whatsapp.router)
    return TestClient(app), seen


def _sign(secret: str, body: bytes) -> str:
    return "sha256=" + hmac.new(secret.encode(), body, hashlib.sha256).hexdigest()


@pytest.mark.parametrize("header", [None, "", "sha256=abc", _sign("wrong", BODY)])
def test_refuses_unsigned_or_forged(client, monkeypatch, header):
    http, seen = client
    monkeypatch.setattr(get_settings(), "WHATSAPP_APP_SECRET", "s3cret")
    headers = {} if header is None else {"x-hub-signature-256": header}
    assert http.post("/webhook", content=BODY, headers=headers).status_code == 401
    assert seen == []


def test_accepts_meta_signature(client, monkeypatch):
    http, seen = client
    monkeypatch.setattr(get_settings(), "WHATSAPP_APP_SECRET", "s3cret")
    res = http.post("/webhook", content=BODY, headers={"x-hub-signature-256": _sign("s3cret", BODY)})
    assert res.status_code == 200
    assert seen == [{"entry": []}]


def test_no_secret_keeps_working(client, monkeypatch):
    http, seen = client
    monkeypatch.setattr(get_settings(), "WHATSAPP_APP_SECRET", "")
    assert http.post("/webhook", content=BODY).status_code == 200
    assert len(seen) == 1
