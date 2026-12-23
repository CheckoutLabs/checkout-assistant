"""One reading of a gift card's own terms, used everywhere Dealo states a card's rules:
the shop pages (scripts/build_shop_pages.py) and the comparison page (registry_search).

Each answer carries the sentence it came from. Where a seller's tick-box ("works online
and offline") and the card's own words disagree, the stricter reading wins: Hamleys' card
was shown as "online and in store" because of the tick-box, while its terms say
"in-store use only".

read(lines) -> {
  "where": "stores" | "online" | None,        # None = both or not stated
  "fullPriceOnly": bool,                      # not on sale / discounted items
  "noSale": bool,                             # cannot be used while a sale is on
  "oneTime": bool | None,                     # must be used in one go
  "clubOffers": bool | None,                  # False = not with other offers/coupons
  "evidence": {key: sentence},
}
"""
from __future__ import annotations

import re

_I = re.I

# Stores only. "only be used/redeemed at|in ... store(s)/outlet(s)" counts unless the same
# sentence also allows the website/app ("in-store and on the IKEA website").
_STORES = [
    re.compile(r"in[- ]store (use )?only|valid (only )?(at|in) (stores?|outlets?) only|only (valid |redeemable )?(at|in) (the |all )?(listed |participating |select |exclusive )?(\w+ ){0,3}(stores?|outlets?)\b", _I),
    re.compile(r"only be (used|redeemed) (at|in)[^.]{0,40}\b(stores?|outlets?)\b|can only be used in-?store", _I),
    re.compile(r"cannot be (used|redeemed) online|not (valid|redeemable|accepted)[^.]{0,30}\bonline\b|cannot be used on (the )?(official )?[\w&' ]{0,30}website", _I),
]
_STORES_BUT_WEB = re.compile(r"redeemable online|online at|web ?store|(and|&|or) (on |at )?(the )?([\w&' ]{0,25})?(website|app|online)|online (and|&|or) (in[- ]?store|offline|stores?)", _I)

# Online only.
_ONLINE = [
    re.compile(r"(only|exclusively) (on|at|through|via)[^.]{0,40}(website|web ?store|\bapp\b|online|\w\.com\b)", _I),
    re.compile(r"redeemable (only )?online only|online use only|not (valid|redeemable|accepted)[^.]{0,30}(offline|in[- ]?stores?|retail stores?|outlets?)\b(?! offers?)(?![^.]{0,40}(website|online))", _I),
]
_ONLINE_BUT_STORES = re.compile(r"(and|&|or) (at |in )?(the )?(listed |select |all )?(stores?|outlets?|checkout counters)|in[- ]store and", _I)

_FULL_PRICE = re.compile(r"full[- ]?price(d)? (merchandise|items?|products?|goods)|(not|cannot)( be)? (valid|applicable|redeemable|used)[^.]{0,30}(on|to buy|for) (discounted|sale|offer) (items?|merchandise|products?)|(not|cannot)( be)? (applicable|valid|used) on discounted", _I)
_NO_SALE = re.compile(r"(cannot|can not|not)( be)? (used|valid|redeemable) during (the |any |end of season )?(sale|eoss)\b", _I)
_ONE_TIME = re.compile(r"one[- ]time use|single[- ]use|for one time use|cannot be redeemed partially|partial redemption (is )?not (allowed|available|permitted)|(must|has to) (be )?use[d]? (the )?full (balance|value)|full balance in one go", _I)
_MULTI_USE = re.compile(r"multiple times|partially redeem|partial redemption (is )?(allowed|available|permitted)|balance (remains|can be used)|multi[- ]use(?! or single)", _I)
_NO_CLUB = re.compile(r"(cannot|can'?t|can not|not) (be )?(club(bed)?|combined?)[^.]{0,40}(offer|coupon|discount|promotion|promo)|\bno (other )?(offer|coupon|promotion|discount)s? (can|may|shall|will) be (used|applied|clubbed|combined)", _I)
_CLUB_OK = re.compile(r"(offers?|promotions?|discounts?) can be (clubbed|combined)|can be (clubbed|combined|used)[^.]{0,30}(offers?|coupons?|promotions?|during (the )?sale)|(clubbed|used) (with|during) (on-?going |ongoing )?(promotions?|offers?|sale)", _I)


def _sentences(lines) -> list[str]:
    if isinstance(lines, str):
        lines = re.split(r"\n|(?<=[.;])\s+", lines)
    out = []
    for x in lines or []:
        x = re.sub(r"^[-\d.\s•]+", "", str(x)).strip()
        if 6 < len(x) < 400:
            out.append(x)
    return out


def read(lines) -> dict:
    sents = _sentences(lines)
    ev: dict[str, str] = {}
    stores = next((s for s in sents if any(r.search(s) for r in _STORES) and not _STORES_BUT_WEB.search(s)), None)
    online = next((s for s in sents if any(r.search(s) for r in _ONLINE) and not _ONLINE_BUT_STORES.search(s)
                   # "Only at https://gyftr.com/redeem/tvs" is a code-exchange page, then the dealer
                   and not re.search(r"gyftr\.com/redeem|partial|online ?/ ?offline|offline ?/ ?online", s, _I)
                   and not (re.search(r"\b(stores?|outlets?|showrooms?)\b", s, _I) and not re.search(r"not (at|in|valid|redeemable)[^.]{0,30}\b(stores?|outlets?)\b", s, _I))), None)
    where = None
    if stores and not online:
        where, ev["where"] = "stores", stores
    elif online and not stores:
        where, ev["where"] = "online", online
    full = next((s for s in sents if _FULL_PRICE.search(s)), None)
    if full:
        ev["fullPriceOnly"] = full
    no_sale = None if full else next((s for s in sents if _NO_SALE.search(s)), None)
    if no_sale:
        ev["noSale"] = no_sale
    one = next((s for s in sents if _ONE_TIME.search(s) and not re.search(r"offline store|multiple times|partially redeem the balance|can partially redeem", s, _I)), None)
    multi = next((s for s in sents if _MULTI_USE.search(s)), None)
    one_time = True if one else (False if multi else None)
    if one:
        ev["oneTime"] = one
    elif multi:
        ev["oneTime"] = multi
    no_club = next((s for s in sents if _NO_CLUB.search(s)), None)
    club_ok = next((s for s in sents if _CLUB_OK.search(s) and not _NO_CLUB.search(s)), None)
    club = False if no_club else (True if club_ok else None)
    if no_club or club_ok:
        ev["clubOffers"] = no_club or club_ok
    return {"where": where, "fullPriceOnly": bool(full), "noSale": bool(no_sale), "oneTime": one_time, "clubOffers": club, "evidence": ev}


def labels(lines, limit: int = 3) -> list[dict]:
    """The few plain rules a shopper must know, most important first, each with
    its sentence: shown beside every seller on the shop pages (23 Dec 2026), so
    a shop whose sellers' cards differ shows each card's own rules."""
    r = read(lines)
    ev = r["evidence"]
    out = []
    if r["where"] == "stores":
        out.append({"label": "In stores only", "quote": ev["where"]})
    elif r["where"] == "online":
        out.append({"label": "Online only", "quote": ev["where"]})
    if r["fullPriceOnly"]:
        out.append({"label": "Full-price items only", "quote": ev["fullPriceOnly"]})
    elif r["noSale"]:
        out.append({"label": "Not during sales", "quote": ev["noSale"]})
    if r["oneTime"] is True:
        out.append({"label": "Use it all in one go", "quote": ev["oneTime"]})
    if r["clubOffers"] is False and not r["fullPriceOnly"]:
        out.append({"label": "No other offers", "quote": ev["clubOffers"]})
    elif r["clubOffers"] is True:
        out.append({"label": "Works with offers", "quote": ev["clubOffers"]})
    return out[:limit]
