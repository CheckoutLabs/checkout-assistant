"""Shop search: which of Dealo, Gyftr, Maximize and Woohoo sells a shop's voucher, and which is cheapest.

Reads the price list ("registry snapshot") that the weekly refresh saves in the
registry's own Supabase project, keeps it in memory, and answers:

    search("candere")                          -> the shop's options (step "pick-option")
    search("candere", option_id=346)           -> the comparison (step "compare")
    search("reliance")                         -> "which shop?" (step "pick-shop")

Costs nothing to answer (no paid lookups), so it sits outside the paid-search
rate limit. A wrong result is worse than none: when the price list cannot be
read at all, the answer says so and the website falls back to normal search.
"""
from __future__ import annotations

import asyncio
import json
import math
import os
import re
import time
from functools import lru_cache
from pathlib import Path
from typing import Any

import httpx

from . import card_rules

# Public by design: the URL and the read-only "publishable" key only let anyone
# read the snapshot table (row-level security blocks every other table).
SUPABASE_URL = os.environ.get("REGISTRY_SUPABASE_URL", "https://faqsmddycnwjbkmfsvfq.supabase.co")
SUPABASE_KEY = os.environ.get("REGISTRY_SUPABASE_KEY", "sb_publishable_77-HPosfyM3yGhpPnpdXUg_0fr0jWSF")
REFRESH_SECONDS = 30 * 60
# A copy of the price list that ships with the backend (refreshed with each weekly deploy), so a cold
# start answers at once while the fresh list downloads.
BUNDLED = Path(__file__).resolve().parents[1] / "data" / "registry_snapshot.json"

_STOP = {"gift", "card", "cards", "voucher", "vouchers", "e", "egift", "buy", "discount", "offer", "offers", "deal", "deals",
         "for", "on", "the", "a", "of", "in", "best", "cheapest", "rs", "inr", "at"}
_PLATFORMS = ["DEALO", "GYFTR", "MAXIMIZE", "WOOHOO"]
_PLATFORM_NAME = {"DEALO": "Dealo", "GYFTR": "Gyftr", "MAXIMIZE": "Maximize", "WOOHOO": "Woohoo"}
_ALIASES = {"mmt": "makemytrip", "make my trip": "makemytrip", "mcd": "mcdonalds", "kfc": "kfc", "dominos": "dominos",
            "pizza hut": "pizzahut", "flipkart": "flipkart", "h and m": "hm", "shoppers stop": "shoppersstop",
            "bms": "bookmyshow", "book my show": "bookmyshow", "swiggy": "swiggy", "tcl": "tatacliq", "tata cliq": "tatacliq",
            "rd": "reliancedigital", "vijay": "vijaysales", "lifestyle": "lifestyle", "amzn": "amazon", "amazn": "amazon",
            "zomatto": "zomato", "nyka": "nykaa", "myntara": "myntra"}


def norm(s: str | None) -> str:
    s = (s or "").lower().replace("&", " and ")
    s = re.sub(r"['’]", "", s)
    return re.sub(r"[^a-z0-9]+", " ", s).strip()


def _toks(s: str) -> list[str]:
    return [t for t in norm(s).split(" ") if t]


def _sq(s: str) -> str:
    return norm(s).replace(" ", "")


def _lev(a: str, b: str) -> int:
    if abs(len(a) - len(b)) > 1:
        return 9
    m = [[i] + [0] * len(b) for i in range(len(a) + 1)]
    for j in range(1, len(b) + 1):
        m[0][j] = j
    for i in range(1, len(a) + 1):
        for j in range(1, len(b) + 1):
            m[i][j] = min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (0 if a[i - 1] == b[j - 1] else 1))
    return m[len(a)][len(b)]


def _round(x: float) -> float:
    return math.floor(x + 0.5)


# ---------------------------------------------------------------- the price list in memory
class _Data:
    def __init__(self, raw: dict[str, Any]):
        self.made_at = raw.get("madeAt")
        self.brands = {b["id"]: b for b in raw["brands"]}
        held = set(raw.get("held") or [])
        rate_by: dict[int, dict[str, Any]] = {}
        for r in raw["rates"]:
            d = rate_by.setdefault(r["listingId"], {})
            d[r["mode"]] = r["p"]
            d["readAt"] = r["readAt"]
        self.opt_by: dict[int, list[dict]] = {}
        for o in raw["options"]:
            self.opt_by.setdefault(o["brandId"], []).append(o)
        self.list_by: dict[int, list[dict]] = {}
        for l in raw["ls"]:
            if l["id"] in held:
                continue
            r = rate_by.get(l["id"])
            if not r or not any((r.get(m) or 0) > 0 for m in ("UPI", "DEBIT", "CREDIT")):
                continue
            l["rates"] = r
            # "One voucher per order": several fixed-value vouchers cannot be added up to reach a bigger bill.
            cap = _redeem_cap(l.get("terms"))
            l["maxPerBill"] = min(x for x in (l.get("maxQuantity"), cap) if x) if (l.get("maxQuantity") or cap) else None
            l["redeemCap"] = cap
            l["onePerOrder"] = _one_per_order(l.get("terms"))
            self.list_by.setdefault(l["optionId"], []).append(l)
        for ls in self.list_by.values():
            _merge_bill_rules(ls)
        aliases: dict[int, list[str]] = {}
        for a in raw.get("aliases") or []:
            aliases.setdefault(a["brandId"], []).append(a["alias"])
        self.names: list[tuple[str, dict]] = []
        for b in raw["brands"]:
            if not any(self.list_by.get(o["id"]) for o in self.opt_by.get(b["id"], [])):
                continue
            for n in {norm(b["name"]), *(norm(a) for a in aliases.get(b["id"], []))}:
                if n:
                    self.names.append((n, b))


_data: _Data | None = None
_loaded_at = 0.0
_snapshot_id: int | None = None  # the saved price list now in memory (None = the bundled copy)


async def _read_terms(raw: dict[str, Any]) -> None:
    """Read every card's terms ahead of building the list, letting waiting shoppers in between cards.
    Done in one go this froze the whole server for many seconds, and searches made then failed (25 Dec 2026)."""
    for i, l in enumerate(raw["ls"]):
        _redeem_cap(l.get("terms"))
        _one_per_order(l.get("terms"))
        if i % 10 == 9:
            await asyncio.sleep(0)


async def _fetch() -> _Data | None:
    """The newest saved price list, or None when the one in memory is already the newest."""
    global _snapshot_id
    # Async on purpose: the same code has to run under uvicorn (Render) and as a Cloudflare Python worker.
    url, headers = f"{SUPABASE_URL}/rest/v1/registry_snapshot", {"apikey": SUPABASE_KEY}
    async with httpx.AsyncClient(timeout=90) as client:
        # Every publish adds a row, so an unchanged id means an unchanged list: skip the 5 MB download.
        resp = await client.get(url, params={"select": "id", "order": "id.desc", "limit": "1"}, headers=headers)
        resp.raise_for_status()
        rows = resp.json()
        if not rows:
            raise RuntimeError("no price list saved yet")
        newest = rows[0]["id"]
        if _data is not None and newest == _snapshot_id:
            return None
        resp = await client.get(url, params={"select": "data", "id": f"eq.{newest}"}, headers=headers)
        resp.raise_for_status()
        raw = resp.json()[0]["data"]
    await _read_terms(raw)
    fresh = _Data(raw)
    _snapshot_id = newest
    return fresh


def load_from_raw(raw: dict[str, Any]) -> None:
    """Used by tests and tools: install a price list directly."""
    global _data, _loaded_at
    _data, _loaded_at = _Data(raw), time.time()


async def warm() -> None:
    """Called at start-up so the first shopper does not wait for the download."""
    await _get()


_refreshing = False


async def _refresh() -> None:
    global _data, _loaded_at, _refreshing
    try:
        fresh = await _fetch()
        if fresh is not None:
            _data = fresh
        _loaded_at = time.time()
    except Exception:
        if _data is not None:
            _loaded_at = time.time() - REFRESH_SECONDS + 120  # keep serving the last good copy; retry in 2 minutes
    finally:
        _refreshing = False


async def _load_bundled() -> _Data | None:
    try:
        raw = json.loads(BUNDLED.read_text(encoding="utf-8"))
        await _read_terms(raw)
        return _Data(raw)
    except Exception:
        return None


async def _get() -> _Data | None:
    """The price list in memory. A cold start answers from the copy that ships with the backend, then a fresh
    list downloads in the background; every 30 minutes after that a stale copy keeps serving while the next
    one downloads (the download is occasionally slow)."""
    global _data, _loaded_at, _refreshing
    if _data is None:
        bundled = await _load_bundled()
        if _data is not None:
            pass  # another request finished loading it meanwhile
        elif bundled is not None:
            _data, _loaded_at = bundled, 0.0  # counts as stale: the refresh below starts straight away
        else:
            await _refresh()
    if _data is not None and time.time() - _loaded_at > REFRESH_SECONDS and not _refreshing:
        _refreshing = True
        asyncio.create_task(_refresh())
    return _data


# ---------------------------------------------------------------- finding the shop
def _find_brand(D: _Data, q: str) -> tuple[int, dict, str] | None:
    qt = [t for t in _toks(q) if not t.isdigit()]
    qj = " ".join(qt)
    qs = f" {qj} "
    qsq = "".join(qt)
    hits: list[tuple[int, dict, str]] = []
    for k, v in _ALIASES.items():
        if f" {k} " in qs:
            for n, b in D.names:
                if _sq(n) == v:
                    hits.append((110 + len(k), b, n))
    for n, b in D.names:
        en = f" {n} "
        esq = _sq(n)
        score = 0
        if en in qs:
            score = 100 + len(n)
        elif len(esq) >= 4 and esq in qsq:
            score = 90 + len(esq)
        elif len(qsq) >= 4 and esq.startswith(qsq):
            score = 60 + len(qsq)
        elif len(qsq) >= 5 and qsq in esq:
            score = 45 + len(qsq)
        elif qt and any(len(t) >= 5 and any(len(x) >= 5 and _lev(t, x) <= 1 for x in _toks(n)) for t in qt):
            score = 40
        if score:
            hits.append((score, b, n))
    if not hits:
        return None
    hits.sort(key=lambda h: (-h[0], -len(h[2])))
    return hits[0]


# ---------------------------------------------------------------- reading a voucher's terms
def _re(p: str) -> re.Pattern:
    return re.compile(p, re.I)


_CATCH_RULES = [
    ("One voucher per order", _re(r"(only )?one (gift )?(card|voucher|gv|egv|promo|code|gv/gc)[^.]{0,40}(per|in a single|in one|each) (transaction|order|booking)|only 1 (gift )?(card|voucher|gv)[^.]{0,40}(transaction|order)|single (promo )?(code|voucher|card)[^.]{0,30}(single|one) (booking|order|transaction)|multiple (gift )?(cards|vouchers) cannot be (redeemed|used)")),
    ("Cannot be combined with other offers", _re(r"(cannot|can'?t|not) (be )?(clubbed|combined)[^.]{0,60}(offer|coupon|discount|promotion|voucher)|no other (offer|coupon)")),
    ("Several vouchers can be used together", _re(r"(multiple|several|up to \d+)[^.]{0,30}(cards|vouchers)[^.]{0,40}(can be|may be)[^.]{0,20}(combined|used|clubbed|redeemed)|multiple (gift )?(cards|vouchers) can be used")),
    ("Online only", _re(r"\b(only|exclusively)\b[^.]{0,40}\b(online|website|app|apps)\b|cannot be (used|redeemed) (at|in)[^.]{0,30}(store|outlet|brick)|not (valid|allowed)[^.]{0,30}(store|outlet)")),
    ("In stores only", _re(r"cannot be (used|redeemed) online|only be (used|redeemed) (at|in)[^.]{0,30}\b(stores?|outlets?)\b|not (valid|redeemable|allowed)[^.]{0,30}online|(only|exclusively) (at|in)[^.]{0,20}(store|outlet)|at all listed outlets")),
    ("One-time use", _re(r"one[- ]time (use|redemption)|single[- ]use")),
    ("Unused balance is lost", _re(r"no (credit|refund)[^.]{0,40}unused|unused[^.]{0,30}(forfeit|lapse)|balance[^.]{0,30}(forfeit|lapse)")),
    ("Cannot be cancelled or refunded", _re(r"(cannot|can'?t|not) be (cancel|refund|return)|non[- ]refundable|not cancellable")),
]
# "Redeemable only at our showrooms & website" or "accepted on offline stores" is NOT online-only,
# unless the sentence itself says stores are not allowed.
_ONLINE_VETO = _re(r"offline|(?<!online )\b(stores?|outlets?|showrooms?)\b")
_STORE_BAN = _re(r"cannot be (used|redeemed) (at|in)|not (valid|allowed|redeemable) (at|in)")
# "cannot be redeemed in Factory Outlets, Multi Brand Outlets or puma.com" bans the shop's website too: not online-only.
_WEB_BAN = _re(r"(cannot be|not) (used|redeemed|valid|allowed|redeemable)[^.]{0,80}(\w\.com\b|\bwebsite\b)")
_WEB_ONLY = _re(r"only (on|at|through|via)[^.]{0,40}(website|web ?store|online|\bapp\b|\w\.com\b)")
# "only at the web store" or "in-store and on the website" is not stores-only.
_WEB_OK = _re(r"web ?store|website|online|\bapp\b|application")
_VALID_A = _re(r"valid(?:ity)?[^.\n]{0,40}?(\d+)\s*(day|month|year)s?")
_VALID_B = _re(r"(\d+)[- ](day|month|year)s? validity")
_SPLIT = re.compile(r"\n|(?<=[.;])\s+")


def _term_sentences(t: str) -> list[str]:
    sents = [re.sub(r"^[-\d.\s]+", "", x).strip() for x in _SPLIT.split(t) if x]
    return [x for x in sents if 8 < len(x) < 260]


@lru_cache(maxsize=4096)
def _one_per_order(terms: str | None) -> bool:
    """Same answer as "One voucher per order" being in _catches(), without reading every other rule."""
    rx = _CATCH_RULES[0][1]
    return any(rx.search(x) for x in _term_sentences((terms or "").replace("\r", "")))


def _catches(terms: str | None) -> list[dict]:
    t = (terms or "").replace("\r", "")
    sents = _term_sentences(t)
    out: list[dict] = []
    for label, rx in _CATCH_RULES:
        e = next((x for x in sents if rx.search(x)
                  # "not valid at airport stores" bans some stores, not all of them
                  and not (label == "Online only" and re.search(r"airport|factory|franchise|multi[- ]brand|shop[- ]in[- ]shop|kiosk|duty[- ]free", x, re.I)
                           and not re.search(r"offline (retail )?(stores?|outlets?)", x, re.I))
                  and not (label == "Online only" and ((_ONLINE_VETO.search(x) and not _STORE_BAN.search(x))
                                                       or (_WEB_BAN.search(x) and not _WEB_ONLY.search(x))))
                  and not (label == "In stores only" and re.search(r"only be (used|redeemed)", x, re.I) and _WEB_OK.search(x)
                           and not re.search(r"(cannot|not)[^.]{0,40}(online|website|web|\bapp\b|\w\.com\b)", x, re.I))
                  # "Multi-Use or Single Use?: Can be used multiple times" is a question and its answer, not a restriction
                  # (but "Multi-Use or Single Use?: Must use the full balance in one go" is one-time use)
                  and not (label == "One-time use" and re.search(r"multiple times", x, re.I))), None)
        if e and not any(o["label"] == label for o in out):
            out.append({"label": label, "evidence": e})
    # The same reading the shop pages use (services/card_rules), so both say the same
    # thing about a card; where the two disagree, the stricter one wins.
    r = card_rules.read(t)
    ev = r["evidence"]
    has = {o["label"] for o in out}
    if r["where"] == "stores":
        out = [o for o in out if o["label"] != "Online only"]
        if "In stores only" not in has:
            out.insert(0, {"label": "In stores only", "evidence": ev["where"]})
    elif r["where"] == "online":
        out = [o for o in out if o["label"] != "In stores only"]
        if "Online only" not in has:
            out.insert(0, {"label": "Online only", "evidence": ev["where"]})
    if r["fullPriceOnly"]:
        out.insert(0, {"label": "Full-price items only", "evidence": ev["fullPriceOnly"]})
    if r["noSale"]:
        out.insert(0, {"label": "Not during sales", "evidence": ev["noSale"]})
    if r["clubOffers"] is False and "Cannot be combined with other offers" not in has:
        out.append({"label": "Cannot be combined with other offers", "evidence": ev["clubOffers"]})
    if r["oneTime"] is True and "One-time use" not in has:
        out.append({"label": "One-time use", "evidence": ev["oneTime"]})
    v = _VALID_A.search(t) or _VALID_B.search(t)
    if v:
        n = v.group(1)
        out.append({"label": f"Valid {n} {v.group(2).lower()}{'' if n == '1' else 's'}", "evidence": v.group(0).strip()})
    return out


_WORDS = {"one": 1, "two": 2, "three": 3, "four": 4, "five": 5, "six": 6, "seven": 7, "eight": 8, "nine": 9, "ten": 10}
_N = r"(\d+|one|two|three|four|five|six|seven|eight|nine|ten)"
_PER = r"(?:single|one|each|per|a)\s*(?:transaction|order|booking|bill)"
_CAP_RULES = [
    _re(rf"up ?to {_N}\)?\s*(?:gift )?(?:cards?|vouchers?|gv|egv)s?\b[^.]{{0,80}}{_PER}"),
    _re(rf"(?:multiple|several)[^.]{{0,40}}\(?\s*up ?to\s*{_N}\)?[^.]{{0,80}}{_PER}"),
    _re(rf"(?:maximum|max\.?|limit of|not more than|no more than)\s*(?:of\s*)?{_N}\s*(?:gift )?(?:cards?|vouchers?|gv|egv)s?\b[^.]{{0,60}}(?:transaction|order|booking|bill)"),
    _re(rf"up ?to {_N}\s*(?:gift )?(?:cards?|vouchers?|gv|egv)s?\s*(?:can|may) be (?:combined|used|clubbed|redeemed)[^.]{{0,40}}(?:transaction|order|booking|bill)"),
]


@lru_cache(maxsize=4096)
def _redeem_cap(terms: str | None) -> int | None:
    """How many of these vouchers one bill can use, when the terms say so ("Multiple Gift Cards (up to 3) can be
    combined and used in single transaction"). Can be lower than how many the platform lets you buy."""
    caps = []
    for rx in _CAP_RULES:
        for m in rx.finditer(terms or ""):
            g = m.group(1).lower()
            caps.append(int(g) if g.isdigit() else _WORDS[g])
    return min(caps) if caps else None


def _summary(terms: str | None) -> list[str]:
    return [x[2:] for x in (terms or "").split("\n") if x.startswith("- ")][:3]


# How many vouchers one platform sells in one purchase, when its own listing doesn't say.
# Gyftr: up to 10 in one cart, any mix of fixed values, but only one custom-amount card (owner, 25 Dec 2026).
_PLATFORM_BUY_LIMIT = {"GYFTR": 10}


def _buy_limit(l: dict) -> int | None:
    if l["platform"] == "GYFTR":
        return 1 if l["amountKind"] == "RANGE" else _PLATFORM_BUY_LIMIT["GYFTR"]
    return l.get("maxQuantity")


# "Only 1 Gift Card per order" often comes with a way round it: several cards loaded into the shop's wallet or
# e-Pay balance are spent together (Nykaa Wallet, per Hubble, Gyftr, Woohoo and Maximize). Only an explicit
# "several cards ... added to the wallet / e-Pay balance" counts, not "the balance can be used for multiple purchases".
_WALLET_COMBINE = _re(
    r"(multiple|several|more than one)\s+(\w+\s+){0,2}(gift\s*)?(cards?|vouchers?|gvs?|gcs?)\b[^.\n]{0,60}\b(add|added|adding|load|loaded)\b"
    r"[^.\n]{0,40}(wallet|e-?pay balance)"
    r"|\badd(ed)?\s+(multiple|several)\s+(\w+\s+){0,2}(gift\s*)?(cards?|vouchers?)\s+to\s+(their|the|your)?\s*(\w+\s+)?(wallet|e-?pay balance)")


def _merge_bill_rules(ls: list[dict]) -> None:
    """How many vouchers the SHOP accepts on one bill is the shop's rule, not the seller's, so it is the same on
    every platform selling that voucher. Several sellers quote it; when they disagree the restriction wins (a shop
    that refuses a second card makes a two-card plan wrong, on whichever site it was bought). Sets on each listing:
    oneBill (one voucher per bill), billCap (the shop's own per-bill card limit, if any), and maxPerBill =
    the fewer of what this platform sells in one go and what the shop takes on one bill."""
    one = any(l.get("onePerOrder") or l.get("stacking") is False for l in ls)
    if one and any(_WALLET_COMBINE.search(l.get("terms") or "") for l in ls):
        one = False  # one card per checkout, but several add up in the shop's wallet first
    caps = [l["redeemCap"] for l in ls if l.get("redeemCap")]
    cap = min(caps) if caps else None
    for l in ls:
        l["oneBill"] = one
        l["billCap"] = cap
        limits = [x for x in (_buy_limit(l), cap) if x]
        l["maxPerBill"] = 1 if one else (min(limits) if limits else None)


# ---------------------------------------------------------------- building the answer
def _fits(l: dict, amount: float | None) -> bool:
    """Can this listing pay a bill of `amount`? Several cards add up only when the terms allow clubbing them,
    up to the platform's buy limit and the terms' own per-bill limit."""
    if not amount:
        return True
    cards = 1 if l.get("oneBill") else (l.get("maxPerBill") or 1)
    if l["amountKind"] == "FIXED":
        d = l.get("amountsFixed") or []
        if not d:
            return True
        # Cards smaller than the bill still help: they pay part of it and the rest is paid on the shop as usual
        # (the website prices the whole bill that way). A bill smaller than every card is left out.
        return amount >= min(d)
    # A range card ("any amount from 500 to 50,000") can be bought several times, each up to the maximum.
    return (not l.get("amountMin") or amount >= l["amountMin"]) and (not l.get("amountMax") or amount <= l["amountMax"] * cards)


def _cover(l: dict, amount: float) -> float:
    """How much of the bill this listing's cards pay. Range cards pay all of it (_fits checked the limits); fixed
    cards go biggest first, never above what is left, up to the cards one bill takes. The rest is paid on the shop."""
    d = sorted(l.get("amountsFixed") or [], reverse=True) if l["amountKind"] == "FIXED" else []
    if not d:
        return amount
    most = 1 if l.get("oneBill") else min(l.get("maxPerBill") or 10, 10)
    left, n = amount, 0
    for c in d:
        while c <= left and n < most:
            left -= c
            n += 1
    return amount - left


def _rate(l: dict, mode: str) -> float:
    return l["rates"].get(mode) or 0


def _link(l: dict) -> str | None:
    """Where the shopper buys this voucher. Dealo's own buy page (a path on the website), or the platform's page."""
    if l["platform"] == "DEALO":
        slug = re.sub(r"[^a-z0-9]+", "-", (l.get("platformName") or "").lower()).strip("-")
        return f"/buy/{slug}" if slug else None
    if l["platform"] == "GYFTR":
        return f"https://www.gyftr.com/{l['platformRef']}" if l.get("platformRef") else None
    return l.get("sourceUrl")


def _card(l: dict, mode: str, amount: float | None) -> dict:
    m = _rate(l, mode)
    r = l["rates"]
    return {
        "platform": _PLATFORM_NAME[l["platform"]], "voucher": l["platformName"],
        "rate": {"upi": r.get("UPI"), "debit": r.get("DEBIT"), "credit": r.get("CREDIT")}, "rateForMode": m,
        "amounts": {"fixed": l.get("amountsFixed")} if l["amountKind"] == "FIXED" else {"min": l.get("amountMin"), "max": l.get("amountMax")},
        "maxPerOrder": 1 if l.get("oneBill") else l.get("maxPerBill"), "stacking": l.get("stacking"), "singleUse": l.get("singleUse"),
        # The whole bill: the cards at the discount plus any part paid on the shop.
        "youPay": _round((amount - _cover(l, amount) * m / 100) * 100) / 100 if amount else None,
        "saves": _round(_cover(l, amount) * m) / 100 if amount else None,
        "link": _link(l), "checkedOn": r.get("readAt"), "catches": _catches(l.get("terms")), "notes": _summary(l.get("terms")), "greyed": None,
    }


def _rows(by: dict[str, dict], mode: str, amount: float | None) -> list[dict]:
    rows = [_card(by[p], mode, amount) for p in _PLATFORMS if p in by]
    for r in rows:
        if r["rateForMode"] == 0:
            r["greyed"] = "UPI only" if r["platform"] == "Dealo" and mode != "UPI" else "no discount for this payment mode"
    rows.sort(key=lambda r: (1 if r["greyed"] else 0, -r["rateForMode"]))
    return rows


def _best_by_platform(ls: list[dict], mode: str, amount: float | None, keep=lambda l: True) -> dict[str, dict]:
    by: dict[str, dict] = {}
    for l in ls:
        if not keep(l) or not _fits(l, amount):
            continue
        cur = by.get(l["platform"])
        if cur is None or _rate(l, mode) > _rate(cur, mode):
            by[l["platform"]] = l
    return by


async def search(q: str, amount: float | None = None, mode: str = "UPI", option_id: int | None = None, brand_id: int | None = None) -> dict:
    D = await _get()
    if D is None:
        return {"query": q, "found": False, "unavailable": True}
    mode = mode.upper() if mode.upper() in ("UPI", "DEBIT", "CREDIT") else "UPI"
    m = re.search(r"(\d[\d,]*)", q or "")
    if not amount and m:
        a = int(m.group(1).replace(",", ""))
        if a >= 10:
            amount = a
    if brand_id:
        b0 = D.brands.get(brand_id)
        if not b0:
            return {"query": q, "found": False}
        hit = (0, b0, norm(b0["name"]))
    else:
        hit = _find_brand(D, q)
    if not hit:
        return {"query": q, "found": False}
    qn = re.sub(r"\d+", "", norm(q)).strip()
    if not brand_id and qn and " " not in qn:
        exact = any(n == qn for n, _ in D.names)
        sibs = {b["id"]: b for n, b in D.names if n.split(" ")[0] == qn and n != qn}
        if not exact and len(sibs) >= 2:
            return {"query": q, "found": True, "step": "pick-shop", "shops": [{"brandId": b["id"], "name": b["name"]} for b in sibs.values()]}
    _, b, hn = hit
    htoks = _toks(hn)
    qtoks = [t for t in _toks(q) if not t.isdigit() and t not in _STOP]
    # A shop typed with spaces ("make my trip" for MakeMyTrip) is one name, not three words.
    hsq = _sq(hn)
    spaced: set[int] = set()
    i = 0
    while i < len(qtoks):
        j = len(qtoks)
        while j > i + 1 and not (len("".join(qtoks[i:j])) >= 4 and "".join(qtoks[i:j]) in hsq):
            j -= 1
        if j > i + 1:
            spaced.update(range(i, j))
            i = j
        else:
            i += 1
    # An abbreviation of this shop ("mmt", "bms") is the shop too.
    qpad = " " + " ".join(qtoks) + " "
    alias_words = {w for a, v in _ALIASES.items() if v == hsq and f" {a} " in qpad for w in a.split()}
    left = [t for k, t in enumerate(qtoks) if k not in spaced and t not in alias_words
            and not any(x == t or (len(t) >= 4 and (x.startswith(t) or _lev(t, x) <= 1)) for x in htoks)]
    opts = [o for o in D.opt_by.get(b["id"], []) if D.list_by.get(o["id"])]
    if option_id:
        opts = [o for o in opts if o["id"] == option_id]
    narrowed = False
    if left:
        sel = []
        for o in opts:
            ot = _toks(f"{o['label']} {o['key']}")
            if all(any(x.startswith(t) or t.startswith(x) for x in ot) for t in left):
                sel.append(o)
        if sel:
            opts, narrowed = sel, True
    out = []
    for o in opts:
        all_ls = D.list_by[o["id"]]
        rows = _rows(_best_by_platform(all_ls, mode, amount), mode, amount)
        if not rows:
            continue
        entry: dict[str, Any] = {"optionId": o["id"], "option": o["label"], "worksFor": o.get("worksFor"), "platforms": rows}
        if not amount and (option_id or narrowed or len(opts) == 1):
            singles = [l for l in all_ls if l["amountKind"] == "FIXED" and len(l.get("amountsFixed") or []) == 1]
            vals = sorted({l["amountsFixed"][0] for l in singles})
            if len(vals) >= 2 and len(singles) * 2 >= len(all_ls):
                vs = []
                for v in vals:
                    g = _best_by_platform(all_ls, mode, None, keep=lambda l, v=v: l["amountKind"] == "FIXED" and v in (l.get("amountsFixed") or []))
                    pr = _rows(g, mode, None)
                    if pr:
                        vs.append({"amount": v, "platforms": pr})
                entry["variants"] = vs
        out.append(entry)
    compare = bool(option_id) or narrowed or len(out) == 1
    shown = out if compare else [{k: v for k, v in e.items() if k not in ("platforms", "variants")} | {"platformCount": len(e["platforms"])} for e in out]
    return {"query": q, "found": True, "step": "compare" if compare else "pick-option", "brandId": b["id"], "brand": b["name"],
            "amount": amount, "mode": mode, "narrowedToOption": narrowed, "options": shown,
            # Words that named neither the shop nor one of its options ("echo dot" in "amazon echo dot"):
            # the website treats those as a product search, not a shop search.
            "unmatchedWords": [] if narrowed or option_id else left}
