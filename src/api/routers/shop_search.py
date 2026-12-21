"""Shop search — compare the same shop's voucher across Dealo, Gyftr, Maximize and Woohoo.

    GET /shop-search?q=candere                          -> the shop's options
    GET /shop-search?q=candere&brand_id=345&option_id=346&mode=UPI&amount=5000 -> the comparison

Free to answer (reads a saved price list), so it is NOT behind the paid-search
rate limit. See services/registry_search.py.
"""
from __future__ import annotations

from fastapi import APIRouter, Query

from services import registry_search

router = APIRouter(tags=["shop-search"])


@router.get("/shop-search")
async def shop_search(
    q: str = Query("", max_length=200),
    mode: str = Query("UPI", max_length=10),
    amount: float | None = Query(None, ge=0, le=10_000_000),
    option_id: int | None = None,
    brand_id: int | None = None,
) -> dict:
    if not q.strip() and not brand_id:
        return {"query": q, "found": False}
    return await registry_search.search(q, amount=amount, mode=mode, option_id=option_id, brand_id=brand_id)
