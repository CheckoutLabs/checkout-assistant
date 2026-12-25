"""Shop search: one shop, four platforms, cheapest first.

Run:  .venv/bin/python -m pytest tests/test_registry_search.py -q
"""
from __future__ import annotations

import asyncio
import sys
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "src"))

from src.services import registry_search as R  # noqa: E402


def _listing(i, option, platform, name, upi, debit=None, credit=None, fixed=None, terms="", **kw):
    return {"l": {"id": i, "optionId": option, "platform": platform, "platformName": name,
                  "amountKind": "FIXED" if fixed else "RANGE", "amountsFixed": fixed, "amountMin": kw.get("min", 100),
                  "amountMax": kw.get("max", 50000), "maxQuantity": kw.get("maxq", 5), "terms": terms, "stacking": None,
                  "singleUse": None, "sourceUrl": None, "lastSeenRunId": 1},
            "rates": [{"listingId": i, "mode": m, "p": p, "readAt": "2026-12-21T00:00:00Z"}
                      for m, p in (("UPI", upi), ("DEBIT", debit), ("CREDIT", credit)) if p is not None]}


def _raw():
    brands = [{"id": 1, "slug": "candere", "name": "Candere"}, {"id": 2, "slug": "reliance-digital", "name": "Reliance Digital"},
              {"id": 3, "slug": "reliance-trends", "name": "Reliance Trends"}, {"id": 4, "slug": "zomato", "name": "Zomato"},
              {"id": 5, "slug": "ghost", "name": "Ghost Shop"}]
    options = [
        {"id": 10, "brandId": 1, "key": "diamond-jewellery", "label": "Diamond Jewellery", "worksFor": "Diamond pieces", "sortOrder": 1},
        {"id": 11, "brandId": 1, "key": "gold-coin", "label": "Gold Coin", "worksFor": None, "sortOrder": 2},
        {"id": 20, "brandId": 2, "key": "standard", "label": "Standard", "worksFor": None, "sortOrder": 1},
        {"id": 30, "brandId": 3, "key": "standard", "label": "Standard", "worksFor": None, "sortOrder": 1},
        {"id": 40, "brandId": 4, "key": "standard", "label": "Standard", "worksFor": None, "sortOrder": 1},
        {"id": 50, "brandId": 5, "key": "standard", "label": "Standard", "worksFor": None, "sortOrder": 1},
    ]
    parts = [
        _listing(1, 10, "MAXIMIZE", "Candere Diamond", 7.25, 7.0, 6.5, terms="Gift Vouchers are only accepted online at www.candere.com"),
        _listing(2, 10, "GYFTR", "Candere Diamond Voucher", 7.0, 7.0, 7.0),
        _listing(3, 10, "DEALO", "Candere Diamond", 1.0),
        _listing(4, 11, "GYFTR", "Candere Gold Coin", 2.0),
        _listing(5, 20, "GYFTR", "Reliance Digital", 0.5),
        _listing(6, 30, "GYFTR", "Reliance Trends", 3.0),
        _listing(7, 40, "DEALO", "Zomato", 4.0, fixed=[500]),
        _listing(8, 40, "WOOHOO", "Zomato 500", 5.0, fixed=[500]),
        _listing(9, 50, "GYFTR", "Ghost Shop", 0),          # no real discount: never shown
    ]
    return {"brands": brands, "aliases": [], "options": options, "held": [3 + 100],
            "ls": [p["l"] for p in parts], "rates": [r for p in parts for r in p["rates"]], "madeAt": "t"}


def S(*a, **k):
    return asyncio.run(R.search(*a, **k))


@pytest.fixture(autouse=True)
def _data():
    R.load_from_raw(_raw())


def test_shop_alone_lists_options_without_platforms():
    r = S("candere")
    assert r["step"] == "pick-option" and r["brand"] == "Candere"
    assert [o["option"] for o in r["options"]] == ["Diamond Jewellery", "Gold Coin"]
    assert all("platforms" not in o for o in r["options"])


def test_picking_an_option_compares_platforms_best_first():
    r = S("candere", option_id=10, brand_id=1)
    assert r["step"] == "compare"
    rows = r["options"][0]["platforms"]
    assert [p["platform"] for p in rows] == ["Maximize", "Gyftr", "Dealo"]
    assert rows[0]["rateForMode"] == 7.25


def test_option_named_in_search_goes_straight_to_compare():
    r = S("candere gold coin")
    assert r["step"] == "compare" and r["options"][0]["option"] == "Gold Coin"


def test_payment_mode_changes_rate_and_dealo_is_upi_only():
    r = S("candere", mode="DEBIT", option_id=10, brand_id=1)
    rows = {p["platform"]: p for p in r["options"][0]["platforms"]}
    assert rows["Maximize"]["rateForMode"] == 7.0
    assert rows["Dealo"]["greyed"] == "UPI only"
    assert r["options"][0]["platforms"][-1]["platform"] == "Dealo"


def test_amount_gives_you_pay_and_filters_vouchers_that_do_not_fit():
    r = S("zomato", amount=1000)
    rows = r["options"][0]["platforms"]
    assert rows[0]["platform"] == "Woohoo" and rows[0]["youPay"] == 950
    # ₹750 with ₹500 cards: one card pays ₹500 at 5% off, ₹250 is paid on the shop.
    assert S("zomato", amount=750)["options"][0]["platforms"][0]["youPay"] == 725
    assert S("zomato", amount=300)["found"] and S("zomato", amount=300)["options"] == []  # smaller than every card


def test_extra_words_are_reported_so_the_site_can_treat_it_as_a_product():
    assert S("candere")["unmatchedWords"] == []
    assert S("candere gold coin")["unmatchedWords"] == []
    assert S("candere ring size 12")["unmatchedWords"] == ["ring", "size"]


def test_each_card_says_where_to_buy():
    rows = {p["platform"]: p["link"] for p in S("candere", option_id=10, brand_id=1)["options"][0]["platforms"]}
    assert rows["Dealo"] == "/buy/candere-diamond"
    assert rows["Gyftr"] is None  # fixture has no reference; real data links to gyftr.com/<slug>


def test_one_voucher_per_order_pays_only_one_card_of_the_bill():
    raw = _raw()
    one = _listing(21, 40, "WOOHOO", "Zomato 1000 one per order", 9.0, fixed=[1000], terms="Only one gift card can be used in a single order.")
    raw["ls"].append(one["l"]); raw["rates"] += one["rates"]
    R.load_from_raw(raw)
    def names(amt):
        opts = S("zomato", amount=amt)["options"]
        return [p["voucher"] for p in opts[0]["platforms"]] if opts else []
    assert "Zomato 1000 one per order" in names(1000)
    # Five of them cannot pay one bill: one ₹1,000 card pays part, ₹4,000 is paid on the shop. Saving is on ₹1,000 only.
    row = next(p for p in S("zomato", amount=5000)["options"][0]["platforms"] if p["voucher"] == "Zomato 1000 one per order")
    assert row["saves"] == 90 and row["youPay"] == 4910 and row["maxPerOrder"] == 1


def test_terms_that_cap_cards_per_bill_stop_big_amounts():
    assert R._redeem_cap("Multiple Gift Cards ( up to 3) can be combined and used in single transaction.") == 3
    assert R._redeem_cap("Up to three gift cards can be combined for a single transaction.") == 3
    assert R._redeem_cap("Nothing about limits here") is None
    raw = _raw()
    one = _listing(22, 40, "WOOHOO", "Zomato 1000 three per bill", 24.0, fixed=[1000], maxq=10,
                   terms="Multiple Gift Cards (up to 3) can be combined and used in single transaction.")
    raw["ls"].append(one["l"]); raw["rates"] += one["rates"]
    R.load_from_raw(raw)
    def names(amt):
        opts = S("zomato", amount=amt)["options"]
        return [p["voucher"] for p in opts[0]["platforms"]] if opts else []
    assert "Zomato 1000 three per bill" in names(3000)
    # Ten of them cannot pay one bill: three do (₹3,000 at 24% off), the other ₹7,000 is paid on the shop.
    row = next(p for p in S("zomato", amount=10000)["options"][0]["platforms"] if p["voucher"] == "Zomato 1000 three per bill")
    assert row["saves"] == 720 and row["youPay"] == 9280


def test_range_card_can_be_bought_several_times_when_clubbing_is_allowed():
    raw = _raw()
    rng = _listing(23, 40, "MAXIMIZE", "Zomato range", 5.25, min=500, max=50000, maxq=3)
    rng["l"]["stacking"] = True
    # A different voucher (its own option) whose shop refuses a second card on one bill.
    club_no = _listing(24, 41, "MAXIMIZE", "Zomato range no club", 6.0, min=500, max=50000, maxq=3)
    club_no["l"]["stacking"] = False
    raw["options"].append({**next(o for o in raw["options"] if o["id"] == 40), "id": 41, "key": "no-club", "label": "No club", "sortOrder": 9})
    for x in (rng, club_no):
        raw["ls"].append(x["l"]); raw["rates"] += x["rates"]
    R.load_from_raw(raw)
    def names(amt, opt=40):
        opts = S("zomato", amount=amt, option_id=opt)["options"]
        return [p["voucher"] for p in opts[0]["platforms"]] if opts else []
    assert "Zomato range" in names(150000)                 # 3 x 50,000
    assert "Zomato range" not in names(160000)             # more than 3 cards
    assert "Zomato range no club" not in names(100000, 41)  # cannot club cards: one card, max 50,000
    assert "Zomato range no club" in names(40000, 41)


def test_one_voucher_per_bill_is_the_shops_rule_on_every_seller():
    """One seller quotes 'only 1 Gift Card per order': the shop refuses a second card, so no seller's plan may use two."""
    raw = _raw()
    says_one = _listing(25, 40, "WOOHOO", "Zomato one", 4.0, min=500, max=10000, maxq=10)
    says_one["l"]["terms"] = "- You can redeem only 1 Gift Card per order."
    silent = _listing(26, 40, "DEALO", "Zomato silent", 5.0, min=500, max=10000, maxq=10)
    for x in (says_one, silent):
        raw["ls"].append(x["l"]); raw["rates"] += x["rates"]
    R.load_from_raw(raw)
    opts = S("zomato", amount=25000, option_id=40)["options"]
    names = [p["voucher"] for p in opts[0]["platforms"]] if opts else []
    assert "Zomato silent" not in names                    # would need 3 cards on one bill
    p = next(p for p in S("zomato", amount=5000, option_id=40)["options"][0]["platforms"] if p["voucher"] == "Zomato silent")
    assert p["maxPerOrder"] == 1


def test_cards_added_to_the_shops_wallet_add_up_despite_one_per_order():
    """Nykaa: 'only 1 Gift Card per order', but several cards added to the Nykaa Wallet are spent together."""
    raw = _raw()
    says_one = _listing(28, 40, "MAXIMIZE", "Zomato one", 4.0, min=500, max=10000, maxq=10,
                        terms="- You can redeem only 1 Gift Card per order. To redeem Multiple gift cards, please add the gift cards to the Zomato Wallet.")
    for x in (says_one,):
        raw["ls"].append(x["l"]); raw["rates"] += x["rates"]
    R.load_from_raw(raw)
    p = next(p for p in S("zomato", amount=25000, option_id=40)["options"][0]["platforms"] if p["voucher"] == "Zomato one")
    assert p["maxPerOrder"] == 10
    assert not R._WALLET_COMBINE.search("The e-Pay balance can be used for multiple purchases.")


def test_gyftr_sells_ten_fixed_cards_but_one_custom_card():
    raw = _raw()
    fixed = _listing(27, 40, "GYFTR", "Zomato fixed", 5.0, fixed=[500, 1000, 2000])
    fixed["l"]["stacking"] = None
    for x in (fixed,):
        raw["ls"].append(x["l"]); raw["rates"] += x["rates"]
    R.load_from_raw(raw)
    p = next(p for p in S("zomato", amount=3149, option_id=40)["options"][0]["platforms"] if p["voucher"] == "Zomato fixed")
    assert p["maxPerOrder"] == 10


def test_shared_word_asks_which_shop():
    r = S("reliance")
    assert r["step"] == "pick-shop"
    assert {s["name"] for s in r["shops"]} == {"Reliance Digital", "Reliance Trends"}
    assert S("reliance digital")["brand"] == "Reliance Digital"


def test_no_discount_shops_and_unknown_shops_are_not_found():
    assert S("ghost shop")["found"] is False
    assert S("qwertyzzz")["found"] is False


def test_typo_and_alias_still_find_the_shop():
    assert S("candre")["brand"] == "Candere"
    assert S("zomatto")["brand"] == "Zomato"


def test_warning_comes_with_the_platforms_own_sentence():
    rows = S("candere", option_id=10, brand_id=1)["options"][0]["platforms"]
    online = [c for c in rows[0]["catches"] if c["label"] == "Online only"]
    assert online and "candere.com" in online[0]["evidence"]


def test_online_only_is_not_claimed_when_stores_also_allowed():
    c = R._catches("Redeemable only on the Tira Beauty website, app, and participating Tira Beauty stores.")
    assert not any(x["label"] == "Online only" for x in c)


def test_price_list_unreachable_says_unavailable(monkeypatch):
    R._data = None
    monkeypatch.setattr(R, "BUNDLED", Path("/nonexistent/registry_snapshot.json"))

    async def down():
        raise RuntimeError("down")

    monkeypatch.setattr(R, "_fetch", down)
    assert S("candere") == {"query": "candere", "found": False, "unavailable": True}


def test_cold_start_answers_from_the_copy_that_ships_with_the_backend(monkeypatch):
    R._data = None

    async def down():
        raise RuntimeError("supabase is slow or down")

    monkeypatch.setattr(R, "_fetch", down)
    r = S("candere")  # no download needed
    assert r["found"] and r["step"] == "pick-option"
    assert R.BUNDLED.exists()


def test_route_answers_and_validates():
    from fastapi import FastAPI
    from fastapi.testclient import TestClient
    from api.routers import shop_search
    from services import registry_search as same_module_as_route

    same_module_as_route.load_from_raw(_raw())  # the route imports the service without the "src." prefix
    app = FastAPI()
    app.include_router(shop_search.router)
    c = TestClient(app)
    assert c.get("/shop-search", params={"q": "candere"}).json()["step"] == "pick-option"
    assert c.get("/shop-search", params={"q": ""}).json() == {"query": "", "found": False}
    assert c.get("/shop-search", params={"q": "x", "amount": -5}).status_code == 422


def test_a_shop_typed_with_spaces_is_still_a_shop_search():
    raw = _raw()
    R.load_from_raw(raw)
    r = S("zomato")
    name = r["brand"].lower()
    spaced = " ".join([name[:2], name[2:4], name[4:]]) if len(name) >= 6 else name
    r2 = S(spaced)
    assert r2["found"] and r2["brand"] == r["brand"] and r2["unmatchedWords"] == []
    # a real extra word still counts as unmatched
    assert S(name + " echo dot")["unmatchedWords"] == ["echo", "dot"]


def test_a_shop_abbreviation_is_still_a_shop_search():
    R.load_from_raw(_raw())
    for q in ("mmt", "bms", "tcl"):
        r = S(q)
        if r.get("found"):
            assert r["unmatchedWords"] == [], q


def test_multi_use_question_is_not_a_one_time_use_warning():
    labels = [c["label"] for c in R._catches("Multi-Use or Single Use?: Can be used multiple times\n- The voucher is valid for single use only.")]
    assert "One-time use" in labels  # a real sentence still counts
    labels = [c["label"] for c in R._catches("Multi-Use or Single Use?: Can be used multiple times")]
    assert "One-time use" not in labels


def test_store_and_website_labels_read_the_whole_sentence():
    L = lambda t: [c["label"] for c in R._catches(t)]
    # Puma: full-price stores only; outlets AND puma.com are banned -> stores only, never "Online only"
    puma = L("Puma Vouchers can only be redeemed at any 'full price' PUMA stores.\nPuma Vouchers cannot be redeemed in 'Factory Outlets', 'Multi Brand Outlets' or puma.com")
    assert "In stores only" in puma and "Online only" not in puma
    # Speedo: website only, stores banned -> still "Online only"
    assert "Online only" in L("The Gift Card is redeemable only on the official Speedo India website at www.speedo.in and is not valid at exclusive Speedo stores.")
    # "only at the web store" and "in-store and on the website" are not stores-only
    assert "In stores only" not in L("Gift Cards can only be redeemed at the web store (https://india.ray-ban.com/) and not at any marketplaces or offline retail.")
    assert "In stores only" not in L("Gift card can only be used in-store and on the IKEA website and IKEA Application for purchases.")
    # A single-use answer to the "Multi-Use or Single Use?" question still counts
    assert "One-time use" in L("Multi-Use or Single Use?: Must use the full balance in one go")


def test_hamleys_luxe_labels_agree_with_card_rules():
    # 23 Dec 2026: "not valid at airport stores" had made Hamleys "Online only".
    terms = ("TERMS\n- The gift card is redeemable at more than 45 participating brands across India. It is not valid at airport stores.\n"
             "- Luxe Gift Card can only be redeemed against full-priced merchandise")
    labels = [c["label"] for c in R._catches(terms)]
    assert "Online only" not in labels
    assert "Full-price items only" in labels


def test_bluestone_cant_club_label():
    terms = "BEFORE YOU BUY\n- Can be clubbed with other offers?: No, can't club with other offers / coupons"
    assert "Cannot be combined with other offers" in [c["label"] for c in R._catches(terms)]


def test_offline_ban_with_multi_brand_is_still_online_only():
    terms = "This card cannot be redeemed at any offline stores, Multi Brand Store, or any other websites (marketplaces) such as amazon.com."
    assert "Online only" in [c["label"] for c in R._catches(terms)]


# ---- reloading the price list must never freeze the server (25 Dec 2026)
def _bundled():
    import json

    return json.loads(R.BUNDLED.read_text(encoding="utf-8"))


def test_one_per_order_matches_the_full_reading():
    for terms in {l.get("terms") for l in _bundled()["ls"]}:
        full = any(c["label"] == "One voucher per order" for c in R._catches(terms))
        assert R._one_per_order(terms) == full


def test_reload_lets_other_requests_in():
    import time

    raw = _bundled()
    R._one_per_order.cache_clear()
    R._redeem_cap.cache_clear()

    async def run() -> tuple[float, float]:
        worst, done = 0.0, False

        async def shopper():
            nonlocal worst
            last = time.perf_counter()
            while not done:
                await asyncio.sleep(0)
                now = time.perf_counter()
                worst, last = max(worst, now - last), now

        t = asyncio.create_task(shopper())
        await asyncio.sleep(0)
        await R._read_terms(raw)
        done = True
        await t
        start = time.perf_counter()
        R._Data(raw)
        return worst, time.perf_counter() - start

    worst, build = asyncio.run(run())
    assert worst < 0.5
    assert build < 0.5


def test_unchanged_price_list_is_not_downloaded_again(monkeypatch):
    asked = []

    class Resp:
        def __init__(self, rows):
            self.rows = rows

        def raise_for_status(self):
            pass

        def json(self):
            return self.rows

    class Client:
        def __init__(self, **_):
            pass

        async def __aenter__(self):
            return self

        async def __aexit__(self, *_):
            pass

        async def get(self, url, params, headers):
            asked.append(params["select"])
            return Resp([{"id": 7}] if params["select"] == "id" else [{"data": _bundled()}])

    monkeypatch.setattr(R.httpx, "AsyncClient", Client)
    monkeypatch.setattr(R, "_data", R._data)
    monkeypatch.setattr(R, "_loaded_at", 0.0)
    monkeypatch.setattr(R, "_snapshot_id", None)
    asyncio.run(R._refresh())
    asyncio.run(R._refresh())
    assert asked == ["id", "data", "id"]
    assert R._snapshot_id == 7
