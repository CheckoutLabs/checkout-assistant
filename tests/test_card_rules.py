"""One reading of a card's terms (src/services/card_rules.py), used by the shop
pages, the comparison page and Dealo's own buy card. Each case is a real
sentence from a seller's terms, read by hand on 23 Dec 2026."""
from src.services import card_rules as C


def where(*lines):
    return C.read(list(lines))["where"]


def test_hamleys_luxe_is_stores_only_and_full_price():
    r = C.read([
        "Valid for 1 year and in-store use only; not redeemable at airport stores",
        "This is a one-time use giftcard; multiple cards can be used in 1 transaction",
        "Luxe Gift Card can only be redeemed against full-priced merchandise",
    ])
    assert r["where"] == "stores"
    assert r["fullPriceOnly"] is True
    assert r["oneTime"] is True


def test_website_only():
    assert where("Once the GV/GC has been added to the e-Pay, it can be redeemed only at the Prestige website and not at any listed outlet.") == "online"
    assert where("This Gift card is redeemable online only at Bagline.com across all products and brands.") == "online"


def test_both_is_not_one_or_the_other():
    # Columbia: outlet AND website
    assert where("Once the GV/GC has been added to the e-Pay, it can be redeemed only at the Columbia Sports Outlet and website.") is None
    # Titan: online straight away, stores after 8 hours
    assert where("This e-gift card is redeemable online at www.titan.co.in instantly, but it can only be used in any company-authorised TITAN WORLD Stores after a 8-hour period") is None
    # Malabar: showrooms & website
    assert where("Redeemable on Diamond Jewellery products only at Malabar showrooms & website") is None
    # Partial use rule, not a where rule
    assert where("however, partial redemption is supported only on the website or mobile app and not at offline stores.") is None
    # EaseMyTrip holidays (Online/Offline)
    assert where("Gift cards are valid for booking Holiday packages (Online/Offline) only at Easemytrip.com.") is None
    # Gyftr's code-exchange page, then the dealer
    assert where("Where to Redeem?: Only at https://gyftr.com/redeem/tvs") is None
    # In-store offers are offers, not stores
    assert where("Not valid for in-store offers.") is None


def test_full_price_vs_not_during_sale():
    assert C.read(["Voucher is not applicable on discounted products and cannot be clubbed with any other offer in the store."])["fullPriceOnly"]
    # "full price PUMA stores" is about which stores, not which items
    assert not C.read(["Gift card can only be redeemed at any 'full price' PUMA stores and cannot be redeemed in 'Factory Outlets'"])["fullPriceOnly"]
    r = C.read(["Gift Vouchers CANNOT be used during Sale."])
    assert r["noSale"] and not r["fullPriceOnly"]


def test_one_time_use():
    assert C.read(["Partial redemption is not allowed."])["oneTime"] is True
    # Blinkit: one-time add to wallet, then spend the balance across orders
    assert C.read(["This is a one-time use GV/GC. Once the GV/GC is added to the Blinkit Wallet, you can partially redeem the balance as per your convenience."])["oneTime"] is False
    # Partial use blocked only in stores
    assert C.read(["E-Gift Vouchers cannot be redeemed partially in offline stores."])["oneTime"] is None
    # Losing the balance at expiry is not one-time use
    assert C.read(["Gift Cards will expire 365 days from the time of issue and the outstanding unused balance will be forfeited."])["oneTime"] is None


def test_offers():
    assert C.read(["Can be clubbed with other offers?: No, can't club with other offers / coupons"])["clubOffers"] is False
    assert C.read(["Gift card cannot be clubbed with any ongoing coupon or offer."])["clubOffers"] is False


def test_every_answer_has_its_sentence():
    r = C.read(["Valid for 1 year and in-store use only", "Luxe Gift Card can only be redeemed against full-priced merchandise"])
    assert r["evidence"]["where"].startswith("Valid for 1 year")
    assert "full-priced" in r["evidence"]["fullPriceOnly"]


def test_no_offers_can_be_clubbed_is_a_no():
    # Skinn, 23 Dec 2026: read backwards before this test
    assert C.read(["Gift Vouchers can be used in-store only and no offers can be clubbed with this card"])["clubOffers"] is False
    assert C.read(["All brand-funded offers can be clubbed during the purchase"])["clubOffers"] is True
