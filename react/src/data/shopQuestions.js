/**
 * Each shop's answers to the same "key rules" questions. The set comes from
 * the AI search report (~/linkedin/reports/Dealo Google and AI search
 * ranking.md, 23 Nov 2026): Google's AI answers on "<shop> gift card
 * discount" list where the card works, validity, stacking with sales and
 * offers, and exclusions; the sellers that rank (GyFTR, Hubble) also answer
 * how many cards per order, using a card more than once, amounts, and why a
 * card is not working.
 *
 * Every answer comes from that shop's own card terms (shopPages.json →
 * hubble.terms / restrictions / works / min_amount / max_amount). A question
 * the terms do not answer is left out, never guessed. Validity is answered by
 * the general question in seo/pageMeta.js.
 *
 * 'replaces' names a general question (by id) this shop's own answer takes
 * the place of.
 *
 * Where a card works and how many cards one bill takes follow the owner's
 * reviewed Hubble sheet (data/hubble_reviewed.json, 1 Dec 2026) when it
 * differs from the terms (2 Dec 2026). Kept apart from shopPages.json so a rates rebuild never wipes it.
 */
export const SHOP_QUESTIONS = {
  "dominos": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Domino's gift card?",
        "a": "Only on the Domino's India mobile app. Domino's terms say it cannot be redeemed directly at Domino's outlets."
      },
      {
        "q": "Does a Domino's gift card work with Domino's offers?",
        "a": "Yes. Domino's terms say the gift card can be clubbed with existing offers, except on block-out dates Domino's announces on its website."
      },
      {
        "q": "How many Domino's gift cards can I use in one order?",
        "a": "One. Domino's terms say one gift card can be used in a single transaction, so buy a single card for the full amount."
      },
      {
        "q": "Can I use a Domino's gift card more than once?",
        "a": "The card is activated once, for its full value, into Domino's e-Pay, and that balance pays your orders. Partial activation is not allowed and the card cannot be reloaded."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹100 to ₹10,000 on Dealo."
      },
      {
        "q": "Why is my Domino's gift card not working?",
        "a": "Check three things from Domino's terms: you are paying in the Domino's India app, not at an outlet; the card has not already been activated into e-Pay; and today is not a block-out date Domino's has announced."
      },
      {
        "q": "Can a Domino's gift card be converted to cash?",
        "a": "No. The balance cannot be exchanged for cash or moved to another e-Pay account."
      }
    ]
  },
  "myntra": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Myntra gift card?",
        "a": "Online, on the Myntra app or website. Add it under Payments & Currencies → Gift cards, then pick it at checkout."
      },
      {
        "q": "Does a Myntra gift card work with Myntra's sale and offers?",
        "a": "Yes. Myntra's terms say all brand-funded offers can be clubbed during purchase."
      },
      {
        "q": "What can't I buy with a Myntra gift card?",
        "a": "Gold and silver coins, fine jewellery, and other gift cards. Myntra’s terms also say it does not apply to items from three sellers: Titan Company, Bluestone, and Aditya Birla Fashion & Retail."
      },
      {
        "q": "How many Myntra gift cards can I use in one order?",
        "a": "Up to 15. Myntra's terms say up to 15 virtual cards can be clubbed in a single order."
      },
      {
        "q": "Can I use a Myntra gift card more than once?",
        "a": "Yes, on several orders, as long as it still has a balance."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹10 to ₹10,000 on Dealo."
      },
      {
        "q": "Can I pay the rest of a Myntra order with cash on delivery?",
        "a": "No. If the order costs more than the card, Myntra's terms say the rest must be paid by credit card, debit card or net banking."
      }
    ]
  },
  "swiggy": {
    "questions": [
      {
        "q": "Where can I use a Swiggy gift card?",
        "a": "Online, on Swiggy orders. Several gift cards can be added to one Swiggy account."
      },
      {
        "q": "Can I use a Swiggy gift card more than once?",
        "a": "Yes, on several orders, as long as it still has a balance."
      },
      {
        "q": "Does a Swiggy gift card pay delivery fees and taxes?",
        "a": "Yes. Swiggy's terms say the amount covers taxes, packing charges and delivery fees."
      }
    ]
  },
  "nykaa": {
    "questions": [
      {
        "q": "Where can I use a Nykaa gift card?",
        "a": "Online and in Nykaa stores. In a store, Nykaa's terms say the card is not applied if the bill is smaller than the card's value, so pick a card no bigger than your bill."
      },
      {
        "q": "What can't I buy with a Nykaa gift card?",
        "a": "Gold and silver coins and bars, jewellery, cross-border products and other gift cards."
      },
      {
        "q": "How many Nykaa gift cards can I use in one order?",
        "a": "One per order, so buy a single card for the amount you plan to spend."
      },
      {
        "q": "Can I use a Nykaa gift card more than once?",
        "a": "Yes. Nykaa's terms say the gift card can be used multiple times."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹250 to ₹10,000 on Dealo."
      }
    ]
  },
  "amazon-prime": {
    "questions": [
      {
        "q": "What can I use an Amazon Prime gift card for?",
        "a": "Only the Amazon Prime membership. It is a one-time-use card, and it does not work on the Amazon Business marketplace."
      },
      {
        "q": "How many Amazon Prime gift cards can I use at once?",
        "a": "One. The terms say only one gift card can be used in one transaction."
      },
      {
        "q": "Why can't I add my Amazon Prime gift card?",
        "a": "If your Amazon account already has Prime voucher balance, the terms say you cannot add the annual membership card until that balance is used up."
      },
      {
        "q": "Can an Amazon Prime gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "flipkart": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Flipkart gift card?",
        "a": "Online, on Flipkart. Flipkart's terms say it can't be used on flights."
      },
      {
        "q": "Does a Flipkart gift card work with Flipkart's sale and offers?",
        "a": "Yes. Flipkart's terms say all brand-funded offers can be clubbed during purchase."
      },
      {
        "q": "What can't I buy with a Flipkart gift card?",
        "a": "Flights, other Flipkart gift cards and Flipkart First subscriptions."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹50 to ₹10,000 in one card. Across 30 days, Flipkart allows up to 100 gift cards worth up to ₹1,00,000 in total; anything beyond that is cancelled."
      }
    ]
  },
  "croma": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Croma gift card?",
        "a": "On croma.com and in Croma stores."
      },
      {
        "q": "Does a Croma gift card work with Croma's offers?",
        "a": "Yes, Croma's terms say all brand-funded offers can be clubbed. It cannot be used along with Tata Neu coins."
      },
      {
        "q": "How many Croma gift cards can I use in one order?",
        "a": "Up to 5. Croma's terms say up to 5 virtual cards can be clubbed in a single order."
      },
      {
        "q": "Can I use a Croma gift card more than once?",
        "a": "Yes, as long as it still has a balance. Croma suggests buying a card for about the amount you plan to spend."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹500 to ₹10,000 on Dealo."
      },
      {
        "q": "What happens to the gift card money if I return something?",
        "a": "The refund matches what the gift card contributed to the sale."
      }
    ]
  },
  "zomato": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Zomato gift card?",
        "a": "On Zomato delivery orders. Zomato's terms say it cannot be used for dineout, meaning paying at a restaurant."
      },
      {
        "q": "Does a Zomato gift card work with Zomato's offers?",
        "a": "Brand-funded offers, yes. Zomato's terms say offers tied to a credit card, debit card or other payment mode cannot be clubbed."
      },
      {
        "q": "How many Zomato gift cards can I add?",
        "a": "Several at once. Zomato spends the card that expires first, and up to ₹25,000 a month can be loaded into Zomato Money."
      },
      {
        "q": "Can I use a Zomato gift card more than once?",
        "a": "Yes, on several orders until the balance runs out."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,001 to ₹50,000 on Dealo."
      },
      {
        "q": "Why is my Zomato gift card not working?",
        "a": "Zomato's terms say a card can take up to 24 hours to activate, and it does not work for paying at a restaurant."
      }
    ]
  },
  "ajio": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use an AJIO gift card?",
        "a": "Online, on AJIO. AJIO's terms say it does not apply to H&M branded products."
      },
      {
        "q": "Does an AJIO gift card work with AJIO's sale and offers?",
        "a": "Yes. AJIO's terms say all brand-funded offers can be clubbed during purchase."
      },
      {
        "q": "What can't I buy with an AJIO gift card?",
        "a": "Fine jewellery, gold and silver coins, H&M products and other gift cards. Delivery and platform fees also can't be paid with it."
      },
      {
        "q": "How many AJIO gift cards can I use in one order?",
        "a": "Up to 4 in one order."
      },
      {
        "q": "Can I use an AJIO gift card more than once?",
        "a": "Yes. AJIO's terms say a gift card can be used to make multiple purchases."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹50 to ₹50,000 on Dealo."
      },
      {
        "q": "Can an AJIO gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "absolute-barbecues": {
    "questions": [
      {
        "q": "Where can I use an Absolute Barbecues gift card?",
        "a": "At Absolute Barbecues (AB's) outlets in India."
      },
      {
        "q": "How many Absolute Barbecues gift cards can I use in one order?",
        "a": "Up to 5. The terms say a maximum of 5 gift cards can be used in one bill."
      },
      {
        "q": "Can I use an Absolute Barbecues gift card more than once?",
        "a": "No. It is a one-time-use card, and any balance left after the bill lapses."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹500 to ₹10,000 on Dealo."
      }
    ]
  },
  "aeropostale": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use an Aeropostale gift card?",
        "a": "At Arvind Brands stores in India, on any product."
      },
      {
        "q": "Does an Aeropostale gift card work with Aeropostale's sale and offers?",
        "a": "Only on full-price items. The terms say during end-of-season sales and promotions, e-gift cards are valid in stores only on MRP products."
      },
      {
        "q": "Can I use an Aeropostale gift card more than once?",
        "a": "No. It is a one-time-use card, and any balance left after the bill lapses."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹500 to ₹50,000 on Dealo."
      }
    ]
  },
  "ajio-luxe": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use an AJIO Luxe gift card?",
        "a": "Online, on AJIO Luxe. The terms say it does not apply to H&M branded products."
      },
      {
        "q": "Does an AJIO Luxe gift card work with AJIO Luxe's sale and offers?",
        "a": "Yes. The terms say all brand-funded offers can be clubbed during purchase."
      },
      {
        "q": "What can't I buy with an AJIO Luxe gift card?",
        "a": "Fine jewellery, gold and silver coins, H&M products and other gift cards. Delivery and platform fees also can't be paid with it."
      },
      {
        "q": "How many AJIO Luxe gift cards can I use in one order?",
        "a": "Up to 4 in one order."
      },
      {
        "q": "Can I use an AJIO Luxe gift card more than once?",
        "a": "Yes. The terms say a gift card can be used to make multiple purchases."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹2,000 to ₹50,000 on Dealo."
      },
      {
        "q": "Can an AJIO Luxe gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "aldo": {
    "questions": [
      {
        "q": "Where can I use an ALDO gift card?",
        "a": "Only in stores: Aldo, Charles & Keith, Call It Spring, Beverly Hills Polo Club, Inglot, Victoria's Secret, Victoria's Secret Beauty, Bath & Body Works and R&B. The terms say it cannot be used online."
      },
      {
        "q": "How many ALDO gift cards can I use in one order?",
        "a": "More than one. The terms say several gift vouchers can be combined and added to your e-Pay balance."
      },
      {
        "q": "Can an ALDO gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "amazon": {
    "questions": [
      {
        "q": "Where can I use an Amazon gift card?",
        "a": "Online, on Amazon. The terms say it does not work on the Amazon Business marketplace."
      },
      {
        "q": "What can't I buy with an Amazon gift card?",
        "a": "Bill payments and recharges, travel and financial services, Amazon Pay merchants, gift cards, digital content, audiobooks and Kindle."
      },
      {
        "q": "How many Amazon gift cards can I use in one order?",
        "a": "One per order, so buy a single card for the amount you plan to spend."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹50 to ₹10,000 on Dealo. Amazon's terms allow at most ₹15,000 worth of cards per calendar month."
      }
    ]
  },
  "amazon-pay": {
    "questions": [
      {
        "q": "Where can I use an Amazon Pay gift card?",
        "a": "Online."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹10 to ₹10,000 on Dealo. The terms allow at most ₹15,000 worth of cards per calendar month."
      },
      {
        "q": "Can I pay the rest of an order some other way?",
        "a": "Yes. If the purchase costs more than the card's balance, the terms say the rest must be paid by credit card, debit card or net banking."
      }
    ]
  },
  "apollo-diagnostics": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use an Apollo Diagnostics gift card?",
        "a": "Online, only on apollodiagnostics.in."
      },
      {
        "q": "Does an Apollo Diagnostics gift card work with Apollo Diagnostics' offers?",
        "a": "No. The terms say it cannot be clubbed with any other voucher, coupon or promotional offer."
      },
      {
        "q": "Can I use an Apollo Diagnostics gift card more than once?",
        "a": "No. It is a one-time gift card and cannot be reused once redeemed."
      }
    ]
  },
  "archies": {
    "questions": [
      {
        "q": "Where can I use an Archies gift card?",
        "a": "At Archies outlets and online at archiesonline.com. Archies may add or remove outlets from the list without notice."
      },
      {
        "q": "How many Archies gift cards can I use in one order?",
        "a": "More than one. Archies' terms say multiple vouchers can be used against one bill at the outlet."
      },
      {
        "q": "Can I use an Archies gift card more than once?",
        "a": "Not at an outlet. Archies' terms say partial redemption is not allowed there, and no refund or credit note is given for an unused balance."
      },
      {
        "q": "Why is my Archies gift card not working?",
        "a": "Archies' terms give two reasons: at an outlet you must say you are paying with the voucher before placing the order, and it cannot be used on certain block-out dates."
      }
    ]
  },
  "armani-exchange": {
    "questions": [
      {
        "q": "Where can I use an Armani Exchange gift card?",
        "a": "In Armani Exchange stores only, not online and not at airport stores. The card's terms say \"in-store use only\" and that it works on full-priced merchandise only."
      },
      {
        "q": "What can't I buy with an Armani Exchange gift card?",
        "a": "Anything that is not full price. The terms say the card can only be used on full-priced merchandise."
      },
      {
        "q": "How many Armani Exchange gift cards can I use in one order?",
        "a": "More than one. The terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use an Armani Exchange gift card more than once?",
        "a": "No. The terms say it is a one-time use gift card."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹50,000 on Dealo."
      }
    ]
  },
  "at-home": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Does an @home gift card work with @home's sale and offers?",
        "a": "Yes. @home's terms say it can be used with other promotional offers in the store or on the website."
      },
      {
        "q": "How many @home gift cards can I use in one order?",
        "a": "Up to 10 in one order."
      },
      {
        "q": "Can I use an @home gift card more than once?",
        "a": "No. It is a one-time-use card; any balance left after the purchase lapses."
      }
    ]
  },
  "aurelia": {
    "questions": [
      {
        "q": "Where can I use an Aurelia gift card?",
        "a": "In Aurelia stores. Aurelia's terms say it cannot be used online."
      },
      {
        "q": "How many Aurelia gift cards can I use in one order?",
        "a": "Several. Aurelia's terms say multiple gift vouchers can be used in one bill."
      },
      {
        "q": "Can I use an Aurelia gift card more than once?",
        "a": "No. Aurelia's terms say it is a one-time-use card."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹100 to ₹50,000 on Dealo."
      },
      {
        "q": "Can I use an Aurelia gift card on discounted products?",
        "a": "Yes. Aurelia's terms say gift vouchers can be used to buy discounted products."
      }
    ]
  },
  "auric": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use an Auric gift card?",
        "a": "Only on theauric.com."
      },
      {
        "q": "Does an Auric gift card work with Auric's sale and offers?",
        "a": "No. Auric's terms say vouchers cannot be clubbed with any other coupon or voucher."
      },
      {
        "q": "How many Auric gift cards can I use in one order?",
        "a": "One. The terms say only 1 gift voucher can be used in one order."
      },
      {
        "q": "Can I use an Auric gift card more than once?",
        "a": "No. It is a one-time use card, and any unused balance lapses, so pick a card no bigger than your order."
      },
      {
        "q": "Can an Auric gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "bakingo": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Bakingo gift card?",
        "a": "Online, on Bakingo. Bakingo's terms say it cannot be used directly at Bakingo stores."
      },
      {
        "q": "Does a Bakingo gift card work with Bakingo's sale and offers?",
        "a": "No. Bakingo's terms say the card cannot be clubbed with other offers on the Bakingo website."
      },
      {
        "q": "How many Bakingo gift cards can I use in one order?",
        "a": "One. Bakingo's terms say only one gift voucher can be used against one bill."
      },
      {
        "q": "Can I use a Bakingo gift card more than once?",
        "a": "No. It is a one-time use card, and any unused balance lapses, so pick a card no bigger than your order."
      },
      {
        "q": "Can a Bakingo gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "balenciaga": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Balenciaga gift card?",
        "a": "In Balenciaga stores only. Balenciaga's terms say it is not redeemable at airport stores."
      },
      {
        "q": "Does a Balenciaga gift card work with Balenciaga's sale and offers?",
        "a": "No. Balenciaga's terms say the card can only be redeemed against full-priced merchandise."
      },
      {
        "q": "How many Balenciaga gift cards can I use in one order?",
        "a": "Several. Balenciaga's terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a Balenciaga gift card more than once?",
        "a": "No. Balenciaga's terms say it is a one-time-use card, so pick a card no bigger than your bill."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹10,000 on Dealo."
      },
      {
        "q": "Why is my Balenciaga gift card not working?",
        "a": "Check three things from Balenciaga's terms: you are paying in a Balenciaga store, not online or at an airport store; the items are full-priced, not on sale; and the card has not already been used once."
      }
    ]
  },
  "bally": {
    "questions": [
      {
        "q": "Where can I use a Bally gift card?",
        "a": "In Bally stores only. Bally's terms say it is not redeemable at airport stores."
      },
      {
        "q": "How many Bally gift cards can I use in one order?",
        "a": "Several. Bally's terms say multiple gift cards can be used against one transaction."
      },
      {
        "q": "Can I use a Bally gift card more than once?",
        "a": "No. Bally's terms say it is a one-time-use card, so pick a card no bigger than your bill."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹10,000 on Dealo."
      },
      {
        "q": "Why is my Bally gift card not working?",
        "a": "Check two things from Bally's terms: you are paying in a Bally store, not online or at an airport store; and the card has not already been used once."
      }
    ]
  },
  "barbeque-nation": {
    "questions": [
      {
        "q": "Where can I use a Barbeque Nation gift card?",
        "a": "At Barbeque Nation's listed outlets, except Kolhapur. Barbeque Nation's terms say it cannot be used online."
      },
      {
        "q": "How many Barbeque Nation gift cards can I use in one order?",
        "a": "Up to 5. The terms say multiple gift cards can be used against one bill."
      },
      {
        "q": "Can I use a Barbeque Nation gift card more than once?",
        "a": "No. Barbeque Nation's terms say it is a one-time-use card."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹500 to ₹10,000 on Dealo."
      },
      {
        "q": "Why is my Barbeque Nation gift card not working?",
        "a": "Barbeque Nation's terms say the card is not valid on 25 December, 31 December and 1 January, does not work at the Kolhapur outlet, and cannot be used online."
      }
    ]
  },
  "baskin-robbins": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Baskin Robbins gift card?",
        "a": "In Baskin Robbins parlours only, not online. The terms say it does not work at non-connected parlours, multiplexes, airports, shop-in-shops and some food courts."
      },
      {
        "q": "Does a Baskin Robbins gift card work with Baskin Robbins' sale and offers?",
        "a": "No. The terms say gift cards are not valid on discounted items or offer items."
      },
      {
        "q": "What can't I buy with a Baskin Robbins gift card?",
        "a": "Discounted items, offer items, merchandise, cakes, sticks and pre-packed sundaes."
      },
      {
        "q": "How many Baskin Robbins gift cards can I use in one order?",
        "a": "More than one. The terms say multiple gift cards can be used in a single bill."
      },
      {
        "q": "Can I use a Baskin Robbins gift card more than once?",
        "a": "No. The terms say it can only be used once."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹100 to ₹10,000 on Dealo."
      }
    ]
  },
  "bata": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Bata gift card?",
        "a": "At Bata's listed stores."
      },
      {
        "q": "Does a Bata gift card work with Bata's sale and offers?",
        "a": "Yes. Bata's terms say the gift card can be clubbed with existing offers."
      },
      {
        "q": "How many Bata gift cards can I use in one order?",
        "a": "Up to 7 in one order. Bata's terms also say several cards can be added to your e-Pay balance, up to ₹20,000 in 30 days."
      },
      {
        "q": "Can a Bata gift card be refunded or returned?",
        "a": "No. Bata's terms say there are no refunds and no returns on gift cards."
      }
    ]
  },
  "bath-and-body-works": {
    "questions": [
      {
        "q": "Where can I use a Bath & Body Works gift card?",
        "a": "Only in stores: Aldo, Charles & Keith, Call It Spring, Beverly Hills Polo Club, Inglot, Victoria's Secret, Victoria's Secret Beauty, Bath & Body Works and R&B. The terms say it cannot be used online."
      },
      {
        "q": "How many Bath & Body Works gift cards can I use in one order?",
        "a": "More than one. The terms say several gift vouchers can be combined and added to your e-Pay balance."
      },
      {
        "q": "Can a Bath & Body Works gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "beer-cafe": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Beer Cafe gift card?",
        "a": "At The Beer Cafe's listed outlets."
      },
      {
        "q": "Does a Beer Cafe gift card work with The Beer Cafe's offers?",
        "a": "No. The Beer Cafe's terms say the gift card cannot be clubbed with ongoing promotions at the outlet."
      },
      {
        "q": "How many Beer Cafe gift cards can I use in one order?",
        "a": "More than one. The terms say more than one gift card can be used in one bill."
      },
      {
        "q": "Can a Beer Cafe gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "behrouz-biryani": {
    "questions": [
      {
        "q": "Where can I use a Behrouz Biryani gift card?",
        "a": "Only on the EatSure app (iOS or Android). Behrouz Biryani's terms say you first add the gift card to your EatSure account."
      },
      {
        "q": "How many Behrouz Biryani gift cards can I use in one order?",
        "a": "One. The terms say multiple gift cards cannot be clubbed in one order, so buy a single card for the full amount."
      },
      {
        "q": "Can I use a Behrouz Biryani gift card more than once?",
        "a": "Yes. The terms say the EatSure gift card can be used multiple times until its value is used up."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹100 to ₹50,000 on Dealo."
      }
    ]
  },
  "beyoung": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Beyoung gift card?",
        "a": "Only on the Beyoung website, beyoung.in."
      },
      {
        "q": "Does a Beyoung gift card work with Beyoung's sale and offers?",
        "a": "Yes. Beyoung's terms say it can be clubbed with existing offers."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹100 to ₹10,000 on Dealo."
      },
      {
        "q": "Can a Beyoung gift card be converted to cash?",
        "a": "No. The balance cannot be exchanged for cash or moved to another e-Pay account."
      }
    ]
  },
  "biba": {
    "questions": [
      {
        "q": "Where can I use a BIBA gift card?",
        "a": "Online only. BIBA's terms say the gift vouchers can only be used online."
      },
      {
        "q": "Can I use a BIBA gift card more than once?",
        "a": "No. BIBA's terms say it is a one-time use gift card."
      }
    ]
  },
  "bigbasket": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a BigBasket gift card?",
        "a": "Online, on BigBasket. BigBasket's terms say it cannot be used on BBdaily."
      },
      {
        "q": "Does a BigBasket gift card work with BigBasket's sale and offers?",
        "a": "Yes. BigBasket's terms say all brand-funded offers can be clubbed during purchase. It cannot be used along with Tata Neu coins."
      },
      {
        "q": "What can't I buy with a BigBasket gift card?",
        "a": "Gold and silver coins, anything in the electronics category, and BBdaily orders."
      },
      {
        "q": "How many BigBasket gift cards can I use in one order?",
        "a": "Up to 3 in one order."
      },
      {
        "q": "Can I use a BigBasket gift card more than once?",
        "a": "Yes. BigBasket's terms say the gift card can be used multiple times."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹50 to ₹10,000 on Dealo."
      }
    ]
  },
  "bikanervala": {
    "questions": [
      {
        "q": "Where can I use a Bikanervala gift card?",
        "a": "Only at Bikanervala's retail outlets. The terms say it does not work on the online store, www.bikanervala.com."
      },
      {
        "q": "How many Bikanervala gift cards can I use in one order?",
        "a": "One. The terms say only one gift card can be used against a single bill in the store."
      },
      {
        "q": "Can I use a Bikanervala gift card more than once?",
        "a": "No. The terms say it is a one-time use card, and any balance left after the bill lapses."
      }
    ]
  },
  "birkenstock": {
    "questions": [
      {
        "q": "Where can I use a Birkenstock gift card?",
        "a": "Online."
      },
      {
        "q": "How many Birkenstock gift cards can I use in one order?",
        "a": "Up to 5. Birkenstock's terms say a maximum of 5 gift cards can be used in 1 transaction."
      },
      {
        "q": "Can I use a Birkenstock gift card more than once?",
        "a": "Yes. Birkenstock's terms say the gift card can be used multiple times."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹20,000 on Dealo."
      }
    ]
  },
  "blinkit": {
    "questions": [
      {
        "q": "Where can I use a Blinkit gift card?",
        "a": "Online, on Blinkit."
      },
      {
        "q": "Why is my Blinkit gift card not working?",
        "a": "Blinkit's terms limit gift card redemptions to ₹25,000 per user in a calendar month."
      },
      {
        "q": "Can a Blinkit gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "blissclub": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Blissclub gift card?",
        "a": "On blissclub.com, on its activewear page."
      },
      {
        "q": "Does a Blissclub gift card work with Blissclub's sale and offers?",
        "a": "No. Blissclub's terms say it cannot be combined or used alongside brand-funded offers or promos."
      },
      {
        "q": "How many Blissclub gift cards can I use in one order?",
        "a": "One per bill, so buy a single card for the amount you plan to spend."
      },
      {
        "q": "Can I use a Blissclub gift card more than once?",
        "a": "No. Blissclub's terms say it is a one-time use code."
      }
    ]
  },
  "blue-tokai": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Blue Tokai gift card?",
        "a": "On the Blue Tokai app, website and in stores."
      },
      {
        "q": "Does a Blue Tokai gift card work with Blue Tokai's sale and offers?",
        "a": "No. Blue Tokai's terms say it cannot be used along with other promo codes or bank offers."
      }
    ]
  },
  "boat": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a boAt gift card?",
        "a": "Online, on boat-lifestyle.com."
      },
      {
        "q": "Does a boAt gift card work with boAt's sale and offers?",
        "a": "Only some. boAt's terms say gift cards can be clubbed with selected offers and promotions."
      },
      {
        "q": "How many boAt gift cards can I use in one order?",
        "a": "Up to 4 in one order."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹500 to ₹5,000 on Dealo."
      },
      {
        "q": "Can a boAt gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "boditive": {
    "questions": [
      {
        "q": "Where can I use a Boditive gift card?",
        "a": "Online, on boditive.com, for eligible goods and services."
      },
      {
        "q": "What can't I buy with a Boditive gift card?",
        "a": "Boditive's terms say some categories, such as other gift cards or vouchers, may be excluded."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹50 to ₹200 on Dealo."
      }
    ]
  },
  "bookmyshow": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a BookMyShow gift card?",
        "a": "Online, on BookMyShow. BookMyShow's terms say it cannot be redeemed at the box office, cinema halls or venues."
      },
      {
        "q": "Does a BookMyShow gift card work with BookMyShow's sale and offers?",
        "a": "Yes. BookMyShow's terms say all brand-funded offers can be clubbed during purchase."
      },
      {
        "q": "What can't I buy with a BookMyShow gift card?",
        "a": "Other gift cards."
      },
      {
        "q": "How many BookMyShow gift cards can I use in one order?",
        "a": "Several. BookMyShow's terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a BookMyShow gift card more than once?",
        "a": "Yes. BookMyShow's terms say a gift card can be used multiple times."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹100 to ₹10,000 on Dealo."
      },
      {
        "q": "What if my booking costs more than the card?",
        "a": "The terms say the rest can be paid using other payment methods."
      }
    ]
  },
  "bottega-veneta": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Bottega Veneta gift card?",
        "a": "In Bottega Veneta stores only. Bottega Veneta's terms say it is not redeemable at airport stores."
      },
      {
        "q": "Does a Bottega Veneta gift card work with Bottega Veneta's sale and offers?",
        "a": "No. Bottega Veneta's terms say the card can only be redeemed against full-priced merchandise."
      },
      {
        "q": "How many Bottega Veneta gift cards can I use in one order?",
        "a": "Several. Bottega Veneta's terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a Bottega Veneta gift card more than once?",
        "a": "No. Bottega Veneta's terms say it is a one-time-use card, so pick a card no bigger than your bill."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹10,000 on Dealo."
      },
      {
        "q": "Why is my Bottega Veneta gift card not working?",
        "a": "Check three things from Bottega Veneta's terms: you are paying in a Bottega Veneta store, not online or at an airport store; the items are full-priced, not on sale; and the card has not already been used once."
      }
    ]
  },
  "brooks-brothers": {
    "questions": [
      {
        "q": "Where can I use a Brooks Brothers gift card?",
        "a": "In Brooks Brothers stores only, not online and not at airport stores. The card's terms say \"in-store use only\" and that it works on full-priced merchandise only."
      },
      {
        "q": "What can't I buy with a Brooks Brothers gift card?",
        "a": "Anything that is not full price. The terms say the card can only be used on full-priced merchandise."
      },
      {
        "q": "How many Brooks Brothers gift cards can I use in one order?",
        "a": "More than one. The terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a Brooks Brothers gift card more than once?",
        "a": "No. The terms say it is a one-time use gift card."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹10,000 on Dealo."
      }
    ]
  },
  "cafe-coffee-day": {
    "questions": [
      {
        "q": "Where can I use a Cafe Coffee Day gift card?",
        "a": "At Cafe Coffee Day cafes. The terms say it is not valid at Coffee Day Lounge formats, airport cafes, corporate cafes or discounted cafes."
      },
      {
        "q": "What can't I buy with a Cafe Coffee Day gift card?",
        "a": "Combos. The terms say it works on food, beverages and merchandise, but not on combos."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹500 to ₹5,000 on Dealo."
      },
      {
        "q": "Why is my Cafe Coffee Day gift card not working?",
        "a": "It must be activated first. Send an SMS to 9695566677 with GACT, a space, the 16-digit card number, a space and the 6-digit PIN, for example GACT 3837462299874738 123456. Also check you are not at a lounge, airport, corporate or discounted cafe."
      }
    ]
  },
  "cafe-delhi-heights": {
    "questions": [
      {
        "q": "Where can I use a Cafe Delhi Heights gift card?",
        "a": "Only at the listed Cafe Delhi Heights restaurants."
      },
      {
        "q": "How many Cafe Delhi Heights gift cards can I use in one order?",
        "a": "More than one in one bill, but the terms say one customer cannot use more than Rs 5,000 of gift card value."
      },
      {
        "q": "Can I use a Cafe Delhi Heights gift card more than once?",
        "a": "No. The terms say it is a one-time use card, and any unused balance lapses."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹100 to ₹10,000 on Dealo."
      },
      {
        "q": "Can a Cafe Delhi Heights gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "call-it-spring": {
    "questions": [
      {
        "q": "Where can I use a Call It Spring gift card?",
        "a": "Only in stores of Aldo, Charles & Keith, Call It Spring, Beverly Hills Polo Club, Inglot, Victoria's Secret, Victoria's Secret Beauty, Bath & Body Works and R&B. The terms say it cannot be used online."
      },
      {
        "q": "How many Call It Spring gift cards can I use in one order?",
        "a": "Several. The terms say multiple gift vouchers can be combined and added to your e-Pay balance."
      },
      {
        "q": "Can a Call It Spring gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "campus": {
    "questions": [
      {
        "q": "Where can I use a Campus gift card?",
        "a": "Only at listed Campus stores."
      },
      {
        "q": "How many Campus gift cards can I use in one order?",
        "a": "Up to 3 in one bill."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹100 to ₹10,000 on Dealo."
      },
      {
        "q": "Can a Campus gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "canali": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Canali gift card?",
        "a": "In Canali stores only. Canali's terms say it is not redeemable at airport stores."
      },
      {
        "q": "Does a Canali gift card work with Canali's sale and offers?",
        "a": "No. Canali's terms say the card can only be redeemed against full-priced merchandise."
      },
      {
        "q": "How many Canali gift cards can I use in one order?",
        "a": "Several. Canali's terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a Canali gift card more than once?",
        "a": "No. Canali's terms say it is a one-time-use card, so pick a card no bigger than your bill."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹10,000 on Dealo."
      },
      {
        "q": "Why is my Canali gift card not working?",
        "a": "Check three things from Canali's terms: you are paying in a Canali store, not online or at an airport store; the items are full-priced, not on sale; and the card has not already been used once."
      }
    ]
  },
  "cello": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Cello gift card?",
        "a": "Online, on the Cello website."
      },
      {
        "q": "Does a Cello gift card work with Cello's sale and offers?",
        "a": "Yes. Cello's terms say the voucher can be used to buy discounted products."
      },
      {
        "q": "Can I use a Cello gift card more than once?",
        "a": "No. It is a one-time-use card; any balance left after the purchase lapses."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹100 to ₹10,000 on Dealo."
      }
    ]
  },
  "cgh-earth": {
    "questions": [
      {
        "q": "Where can I use a CGH Earth gift card?",
        "a": "Only at participating CGH Earth properties, listed on cghearth.com/gift-card, for room bookings made in advance."
      },
      {
        "q": "What can't I buy with a CGH Earth gift card?",
        "a": "Food and drinks, Ayurveda, or any other spends at the property. The terms say it is only for room bookings."
      },
      {
        "q": "How many CGH Earth gift cards can I use in one order?",
        "a": "One per order, so buy a single card for the amount you plan to spend."
      },
      {
        "q": "Can I use a CGH Earth gift card more than once?",
        "a": "Yes. CGH Earth's terms say it can be used several times until its value runs out."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹10,000 to ₹1,00,000 on Dealo."
      },
      {
        "q": "Why is my CGH Earth gift card not working?",
        "a": "CGH Earth's terms say it works only for rooms booked in advance at participating properties, and the card or its e-mail must be shown at check-in."
      }
    ]
  },
  "charles-and-keith": {
    "questions": [
      {
        "q": "Where can I use a Charles & Keith gift card?",
        "a": "Only in stores: Aldo, Charles & Keith, Call It Spring, Beverly Hills Polo Club, Inglot, Victoria's Secret, Victoria's Secret Beauty, Bath & Body Works and R&B. The terms say it cannot be used online."
      },
      {
        "q": "How many Charles & Keith gift cards can I use in one order?",
        "a": "More than one. The terms say several gift vouchers can be combined and added to your e-Pay balance."
      },
      {
        "q": "Can a Charles & Keith gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "charles-tyrwhitt": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Charles Tyrwhitt gift card?",
        "a": "In Charles Tyrwhitt stores only. Charles Tyrwhitt's terms say it is not redeemable at airport stores."
      },
      {
        "q": "Does a Charles Tyrwhitt gift card work with Charles Tyrwhitt's sale and offers?",
        "a": "No. Charles Tyrwhitt's terms say the card can only be redeemed against full-priced merchandise."
      },
      {
        "q": "How many Charles Tyrwhitt gift cards can I use in one order?",
        "a": "Several. Charles Tyrwhitt's terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a Charles Tyrwhitt gift card more than once?",
        "a": "No. Charles Tyrwhitt's terms say it is a one-time-use card, so pick a card no bigger than your bill."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹50,000 on Dealo."
      },
      {
        "q": "Why is my Charles Tyrwhitt gift card not working?",
        "a": "Check three things from Charles Tyrwhitt's terms: you are paying in a Charles Tyrwhitt store, not online or at an airport store; the items are full-priced, not on sale; and the card has not already been used once."
      }
    ]
  },
  "chicco": {
    "questions": [
      {
        "q": "Where can I use a Chicco gift card?",
        "a": "On chicco.in and in exclusive Chicco stores."
      },
      {
        "q": "What can't I buy with a Chicco gift card?",
        "a": "Another gift card."
      },
      {
        "q": "Can I use a Chicco gift card more than once?",
        "a": "Yes. Chicco's terms say its value can be used across several purchases."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹500 to ₹15,000 on Dealo."
      },
      {
        "q": "Does a Chicco gift card work on orders shipped outside India?",
        "a": "No. Chicco's terms say it can only be used for orders shipped in India."
      }
    ]
  },
  "chumbak": {
    "questions": [
      {
        "q": "Where can I use a Chumbak gift card?",
        "a": "At the Chumbak stores listed on www.chumbak.com/pages/store-locator."
      },
      {
        "q": "How many Chumbak gift cards can I use in one order?",
        "a": "More than one. The terms say multiple vouchers can be used against one bill."
      },
      {
        "q": "Can I use a Chumbak gift card more than once?",
        "a": "No. The terms say the gift card can only be used once."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹500 to ₹10,000 on Dealo."
      },
      {
        "q": "Can a Chumbak gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "cinepolis": {
    "questions": [
      {
        "q": "Where can I use a Cinepolis gift card?",
        "a": "On the Cinepolis website (cinepolisindia.com) or the Cinepolis mobile app."
      },
      {
        "q": "How many Cinepolis gift cards can I use in one order?",
        "a": "One per order, so buy a single card for the amount you plan to spend."
      },
      {
        "q": "Can I cancel tickets bought with a Cinepolis gift card?",
        "a": "No. Cinepolis' terms say tickets once bought cannot be cancelled, refunded or exchanged, and there are no refunds on the gift cards either."
      }
    ]
  },
  "cleartrip": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Cleartrip gift card?",
        "a": "Only on the Cleartrip website, Cleartrip's terms say."
      },
      {
        "q": "Does a Cleartrip gift card work with Cleartrip's sale and offers?",
        "a": "No. Cleartrip's terms say it cannot be clubbed with any other offer, including cashback or discounts on a particular credit or debit card."
      },
      {
        "q": "What can't I buy with a Cleartrip gift card?",
        "a": "Bus, rail, homestay and visa bookings, the convenience fee, and other gift cards."
      },
      {
        "q": "How many Cleartrip gift cards can I use in one order?",
        "a": "Up to 15. Cleartrip's terms say up to 15 gift cards can be used in a single transaction."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹300 to ₹50,000 on Dealo."
      },
      {
        "q": "Can a Cleartrip gift card be converted to cash?",
        "a": "No. The terms say it can't be redeemed for cash or credit."
      }
    ]
  },
  "cloud-tailor": {
    "questions": [
      {
        "q": "Where can I use a Cloud Tailor gift card?",
        "a": "Only in the Cloud Tailor mobile app."
      },
      {
        "q": "How many Cloud Tailor gift cards can I use in one order?",
        "a": "Up to 5. Cloud Tailor's terms say a maximum of five gift cards can be used against one invoice."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹500 to ₹50,000 on Dealo."
      },
      {
        "q": "Can a Cloud Tailor gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "coach": {
    "questions": [
      {
        "q": "Where can I use a Coach gift card?",
        "a": "Only in stores, and not at airport stores."
      },
      {
        "q": "What can't I buy with a Coach gift card?",
        "a": "Anything that is not full price. The terms say the card can only be used on full-priced merchandise."
      },
      {
        "q": "How many Coach gift cards can I use in one order?",
        "a": "More than one. The terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a Coach gift card more than once?",
        "a": "No. The terms say it is a one-time use gift card."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹10,000 on Dealo."
      }
    ]
  },
  "columbia": {
    "questions": [
      {
        "q": "Where can I use a Columbia Sportswear gift card?",
        "a": "At listed Columbia Sports stores and on columbiasportswear.co.in."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹100 to ₹10,000 on Dealo."
      },
      {
        "q": "Can a Columbia Sportswear gift card be exchanged for cash?",
        "a": "No. The terms say the balance cannot be moved to another e-Pay account or exchanged for cash."
      }
    ]
  },
  "cordelia-cruises": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Cordelia Cruises gift card?",
        "a": "Online, on cordeliaindia.com, for all products and services on the website."
      },
      {
        "q": "Does a Cordelia Cruises gift card work with Cordelia's sale and offers?",
        "a": "Yes. Cordelia's terms say it can be used on top of any discounts offered on its website."
      },
      {
        "q": "Can a Cordelia Cruises gift card be refunded?",
        "a": "No. Cordelia's terms say there are no returns and no refunds on gift cards."
      }
    ]
  },
  "cosmus": {
    "questions": [
      {
        "q": "Where can I use a Cosmus gift card?",
        "a": "Online, only on cosmus.in."
      },
      {
        "q": "How many Cosmus gift cards can I use in one order?",
        "a": "One per bill, so buy a single card for the amount you plan to spend."
      },
      {
        "q": "Can I use a Cosmus gift card more than once?",
        "a": "No. It is a one-time-use card, and any unused balance lapses."
      }
    ]
  },
  "costa-coffee": {
    "questions": [
      {
        "q": "Where can I use a Costa Coffee gift card?",
        "a": "In Costa Coffee outlets. Costa Coffee's terms say it cannot be used online."
      },
      {
        "q": "How many Costa Coffee gift cards can I use in one order?",
        "a": "Several. Costa Coffee's terms say multiple gift vouchers can be used in one bill."
      },
      {
        "q": "Can I use a Costa Coffee gift card more than once?",
        "a": "No. It is a one-time-use card, and any balance left after you use it lapses."
      }
    ]
  },
  "dailyobjects": {
    "questions": [
      {
        "q": "Where can I use a DailyObjects gift card?",
        "a": "Online, on dailyobjects.com and the DailyObjects app."
      },
      {
        "q": "How many DailyObjects gift cards can I use in one order?",
        "a": "One. DailyObjects' terms say only 1 gift card can be used against 1 transaction."
      },
      {
        "q": "Can I use a DailyObjects gift card more than once?",
        "a": "No. DailyObjects' terms say the gift card can only be used once, so spend it all in one order."
      }
    ]
  },
  "decathlon": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Decathlon gift card?",
        "a": "In Decathlon stores and online."
      },
      {
        "q": "Does a Decathlon gift card work with Decathlon's sale and offers?",
        "a": "Yes. Decathlon's terms say all brand-funded offers can be clubbed during purchase."
      },
      {
        "q": "How many Decathlon gift cards can I use in one order?",
        "a": "Up to 3 in one bill."
      },
      {
        "q": "Can I use a Decathlon gift card more than once?",
        "a": "Yes. Decathlon's terms say the gift card can be used multiple times."
      },
      {
        "q": "What if my bill costs more than the card?",
        "a": "In stores, the rest can be paid by cash, debit or credit card or UPI. Online, by debit or credit card, UPI or net banking."
      }
    ]
  },
  "diesel": {
    "questions": [
      {
        "q": "Where can I use a Diesel gift card?",
        "a": "In Diesel stores only, not online and not at airport stores. The card's terms say \"in-store use only\" and that it works on full-priced merchandise only."
      },
      {
        "q": "What can't I buy with a Diesel gift card?",
        "a": "Anything that is not full price. The terms say the card can only be used on full-priced merchandise."
      },
      {
        "q": "How many Diesel gift cards can I use in one order?",
        "a": "More than one. The terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a Diesel gift card more than once?",
        "a": "No. The terms say it is a one-time use gift card."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹10,000 on Dealo."
      }
    ]
  },
  "dune-london": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Dune London gift card?",
        "a": "In Dune London stores only. Dune London's terms say it is not redeemable at airport stores."
      },
      {
        "q": "Does a Dune London gift card work with Dune London's sale and offers?",
        "a": "No. Dune London's terms say the card can only be redeemed against full-priced merchandise."
      },
      {
        "q": "How many Dune London gift cards can I use in one order?",
        "a": "Several. Dune London's terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a Dune London gift card more than once?",
        "a": "No. Dune London's terms say it is a one-time-use card, so pick a card no bigger than your bill."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹10,000 on Dealo."
      },
      {
        "q": "Why is my Dune London gift card not working?",
        "a": "Check three things from Dune London's terms: you are paying in a Dune London store, not online or at an airport store; the items are full-priced, not on sale; and the card has not already been used once."
      }
    ]
  },
  "duroflex": {
    "questions": [
      {
        "q": "Where can I use a Duroflex gift card?",
        "a": "Only on duroflexworld.com."
      },
      {
        "q": "How many Duroflex gift cards can I use in one order?",
        "a": "More than one. Duroflex's terms say multiple gift vouchers can be combined and added to your e-Pay balance."
      },
      {
        "q": "Can I use a Duroflex gift card more than once?",
        "a": "Yes. Duroflex's terms say the card can be converted into e-Pay and then used partially, whenever you like."
      },
      {
        "q": "Can a Duroflex gift card be returned or refunded?",
        "a": "No. Duroflex's terms say there are no returns and no refunds on e-gift cards."
      }
    ]
  },
  "ea7": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use an EA7 gift card?",
        "a": "In EA7 stores only. EA7's terms say it is not redeemable at airport stores."
      },
      {
        "q": "Does an EA7 gift card work with EA7's sale and offers?",
        "a": "No. EA7's terms say the card can only be redeemed against full-priced merchandise."
      },
      {
        "q": "How many EA7 gift cards can I use in one order?",
        "a": "Several. EA7's terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use an EA7 gift card more than once?",
        "a": "No. EA7's terms say it is a one-time-use card, so pick a card no bigger than your bill."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹50,000 on Dealo."
      },
      {
        "q": "Why is my EA7 gift card not working?",
        "a": "Check three things from EA7's terms: you are paying in a EA7 store, not online or at an airport store; the items are full-priced, not on sale; and the card has not already been used once."
      }
    ]
  },
  "easemytrip": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use an EaseMyTrip gift card?",
        "a": "Online, on EaseMyTrip."
      },
      {
        "q": "Does an EaseMyTrip gift card work with EaseMyTrip's sale and offers?",
        "a": "No. EaseMyTrip's terms say it cannot be clubbed with any other offer, including cashback or discounts on a particular credit or debit card."
      },
      {
        "q": "How many EaseMyTrip gift cards can I use in one order?",
        "a": "Up to 3. EaseMyTrip's terms say a maximum of 3 gift cards can be combined in a single hotel or flight booking."
      }
    ]
  },
  "easemytrip-hotels": {
    "questions": [
      {
        "q": "Where can I use an EaseMyTrip Hotels gift card?",
        "a": "Only on Easemytrip.com, for booking hotels in India or abroad."
      },
      {
        "q": "How many EaseMyTrip Hotels gift cards can I use in one order?",
        "a": "Up to 3. EaseMyTrip's terms say a maximum of three gift cards can be used in a single transaction, so choose the amount accordingly."
      },
      {
        "q": "Can I use an EaseMyTrip Hotels gift card more than once?",
        "a": "Yes. EaseMyTrip's terms say it can be applied multiple times until its balance is used up."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹500 to ₹50,000 on Dealo."
      }
    ]
  },
  "eatsure": {
    "questions": [
      {
        "q": "Where can I use an EatSure gift card?",
        "a": "Only on the EatSure app for iOS or Android. Add the gift card to your EatSure account first."
      },
      {
        "q": "How many EatSure gift cards can I use in one order?",
        "a": "One. EatSure's terms say multiple gift cards cannot be clubbed in one order."
      },
      {
        "q": "Can I use an EatSure gift card more than once?",
        "a": "Yes. The terms say it can be used multiple times until its value is used up."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹100 to ₹50,000 on Dealo."
      }
    ]
  },
  "eazydiner": {
    "questions": [
      {
        "q": "How many EazyDiner gift cards can I use in one order?",
        "a": "One. EazyDiner's terms say only 1 gift card can be used in one transaction."
      },
      {
        "q": "Can I use an EazyDiner gift card more than once?",
        "a": "No. EazyDiner's terms say it is a one-time use gift card."
      },
      {
        "q": "Can an EazyDiner gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "emporio-armani": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use an Emporio Armani gift card?",
        "a": "In Emporio Armani stores only. Emporio Armani's terms say it is not redeemable at airport stores."
      },
      {
        "q": "Does an Emporio Armani gift card work with Emporio Armani's sale and offers?",
        "a": "No. Emporio Armani's terms say the card can only be redeemed against full-priced merchandise."
      },
      {
        "q": "How many Emporio Armani gift cards can I use in one order?",
        "a": "Several. Emporio Armani's terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use an Emporio Armani gift card more than once?",
        "a": "No. Emporio Armani's terms say it is a one-time-use card, so pick a card no bigger than your bill."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹10,000 on Dealo."
      },
      {
        "q": "Why is my Emporio Armani gift card not working?",
        "a": "Check three things from Emporio Armani's terms: you are paying in a Emporio Armani store, not online or at an airport store; the items are full-priced, not on sale; and the card has not already been used once."
      }
    ]
  },
  "estele": {
    "questions": [
      {
        "q": "Where can I use an Estele gift card?",
        "a": "Online, only on estele.co. Estele's terms say it cannot be used in shops or on marketplaces like Amazon, Flipkart or Paytm."
      },
      {
        "q": "How many Estele gift cards can I use in one order?",
        "a": "Up to 5. Estele's terms say a maximum of five gift cards can be used against a single invoice."
      },
      {
        "q": "Can I use an Estele gift card more than once?",
        "a": "No. It is a one-time-use card, and any unused balance lapses."
      }
    ]
  },
  "faasos": {
    "questions": [
      {
        "q": "Where can I use a Faasos gift card?",
        "a": "Only on the EatSure app (iOS or Android). Faasos's terms say you first add the gift card to your EatSure account."
      },
      {
        "q": "How many Faasos gift cards can I use in one order?",
        "a": "One. The terms say multiple gift cards cannot be clubbed in one order, so buy a single card for the full amount."
      },
      {
        "q": "Can I use a Faasos gift card more than once?",
        "a": "Yes. The terms say the EatSure gift card can be used multiple times until its value is used up."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹100 to ₹50,000 on Dealo."
      }
    ]
  },
  "fabhotels": {
    "questions": [
      {
        "q": "Where can I use a FabHotels gift card?",
        "a": "Online, on fabhotels.com and the FabHotels app."
      },
      {
        "q": "How many FabHotels gift cards can I use in one order?",
        "a": "One. FabHotels' terms say only one gift card can be used in one bill."
      },
      {
        "q": "Can I use a FabHotels gift card more than once?",
        "a": "No. It is a one-time-use card, and any unused balance lapses."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹100 to ₹10,000 on Dealo."
      },
      {
        "q": "Can a FabHotels gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "fastrack": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Fastrack gift card?",
        "a": "In Fastrack stores."
      },
      {
        "q": "Does a Fastrack gift card work with Fastrack's sale and offers?",
        "a": "No. Fastrack's terms say it cannot be clubbed with any other offer in the store and does not apply to discounted products."
      },
      {
        "q": "What can't I buy with a Fastrack gift card?",
        "a": "Discounted products."
      },
      {
        "q": "How many Fastrack gift cards can I use in one order?",
        "a": "Up to 5 in a single transaction."
      },
      {
        "q": "Can I use a Fastrack gift card more than once?",
        "a": "No. Fastrack's terms say the gift card can only be used once."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹250 to ₹10,000 on Dealo."
      },
      {
        "q": "Why is my Fastrack gift card not working?",
        "a": "Fastrack's terms say the card can be used only 24 hours after activation, and it does not work on discounted products or with another offer."
      }
    ]
  },
  "femmella": {
    "questions": [
      {
        "q": "Where can I use a Femmella gift card?",
        "a": "Online, only on femmella.com."
      },
      {
        "q": "Can a Femmella gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "ferns-n-petals": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Does a Ferns N Petals gift card work with Ferns N Petals' sale and offers?",
        "a": "No. The terms say it cannot be redeemed on existing discount offers on the FNP website."
      },
      {
        "q": "What can't I pay for with a Ferns N Petals gift card?",
        "a": "Shipping and convenience charges."
      },
      {
        "q": "How many Ferns N Petals gift cards can I use in one order?",
        "a": "One. The terms say only 1 gift card can be used against a bill."
      }
    ]
  },
  "ferragamo": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Ferragamo gift card?",
        "a": "In Ferragamo stores only. Ferragamo's terms say it is not redeemable at airport stores."
      },
      {
        "q": "Does a Ferragamo gift card work with Ferragamo's sale and offers?",
        "a": "No. Ferragamo's terms say the card can only be redeemed against full-priced merchandise."
      },
      {
        "q": "How many Ferragamo gift cards can I use in one order?",
        "a": "Several. Ferragamo's terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a Ferragamo gift card more than once?",
        "a": "No. Ferragamo's terms say it is a one-time-use card, so pick a card no bigger than your bill."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹10,000 on Dealo."
      },
      {
        "q": "Why is my Ferragamo gift card not working?",
        "a": "Check three things from Ferragamo's terms: you are paying in a Ferragamo store, not online or at an airport store; the items are full-priced, not on sale; and the card has not already been used once."
      }
    ]
  },
  "firstcry": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a FirstCry gift card?",
        "a": "In FirstCry stores and online."
      },
      {
        "q": "Does a FirstCry gift card work with FirstCry's sale and offers?",
        "a": "No. FirstCry's terms say it cannot be clubbed with other offers."
      },
      {
        "q": "How many FirstCry gift cards can I use in one order?",
        "a": "One. FirstCry's terms say only one gift card can be used per order."
      }
    ]
  },
  "fitpass": {
    "questions": [
      {
        "q": "Where can I use a FITPASS gift card?",
        "a": "Only on the FITPASS app."
      },
      {
        "q": "How many FITPASS gift cards can I use at once?",
        "a": "More than one. FITPASS's terms say multiple gift cards can be clubbed in one transaction."
      },
      {
        "q": "Can I use a FITPASS gift card more than once?",
        "a": "No. It is a one-time use card, and any unused balance lapses."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹100 to ₹10,000 on Dealo."
      }
    ]
  },
  "flower-aura": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a FlowerAura gift card?",
        "a": "Online. FlowerAura's terms say it cannot be used directly at FlowerAura stores."
      },
      {
        "q": "Does a FlowerAura gift card work with FlowerAura's sale and offers?",
        "a": "No. FlowerAura's terms say the voucher cannot be clubbed with existing offers."
      },
      {
        "q": "How many FlowerAura gift cards can I use in one order?",
        "a": "One. FlowerAura's terms say only one voucher can be used against one bill."
      },
      {
        "q": "Can I use a FlowerAura gift card more than once?",
        "a": "No. It is a one-time-use card, and any unused balance lapses."
      }
    ]
  },
  "forever-new": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Forever New gift card?",
        "a": "In Forever New stores and on forevernew.co.in."
      },
      {
        "q": "Does a Forever New gift card work with Forever New's sale and offers?",
        "a": "Yes. Forever New's terms say all brand-funded offers can be clubbed during purchase."
      },
      {
        "q": "How many Forever New gift cards can I use in one order?",
        "a": "One. Forever New's terms say only one card can be used per transaction."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹500 to ₹10,000 on Dealo."
      }
    ]
  },
  "foxtale": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Foxtale gift card?",
        "a": "On the Foxtale website, foxtale.in."
      },
      {
        "q": "Does a Foxtale gift card work with Foxtale's sale and offers?",
        "a": "No. Foxtale's terms say the gift voucher cannot be clubbed with any offer."
      },
      {
        "q": "How many Foxtale gift cards can I use in one order?",
        "a": "Up to 4 in one order."
      },
      {
        "q": "Can a Foxtale gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "freecultr": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Freecultr gift card?",
        "a": "On the Freecultr website."
      },
      {
        "q": "Does a Freecultr gift card work with Freecultr's sale and offers?",
        "a": "No. Freecultr's terms say it cannot be clubbed with any of the existing offers on its website."
      },
      {
        "q": "How many Freecultr gift cards can I use in one order?",
        "a": "One. The terms say a maximum of 1 gift voucher can be used in one purchase."
      },
      {
        "q": "Can I use a Freecultr gift card more than once?",
        "a": "No. It is a one-time use card, and any unused balance lapses, so pick a card no bigger than your order."
      }
    ]
  },
  "french-accent": {
    "questions": [
      {
        "q": "Where can I use a French Accent gift card?",
        "a": "Online, only on getfrenchaccent.com."
      },
      {
        "q": "How many French Accent gift cards can I use in one order?",
        "a": "Up to 10 in one order."
      }
    ]
  },
  "freshmenu": {
    "questions": [
      {
        "q": "Where can I use a FreshMenu gift card?",
        "a": "On the FreshMenu website, app and mobile site, and only in Bangalore, Delhi, Gurgaon and Mumbai."
      },
      {
        "q": "How many FreshMenu gift cards can I use in one order?",
        "a": "Up to 10 in one order."
      },
      {
        "q": "Can I use a FreshMenu gift card more than once?",
        "a": "Yes. The full card amount is moved into your FreshMenu wallet at once, and that wallet balance can be used across multiple orders."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹500 to ₹10,000 on Dealo."
      }
    ]
  },
  "frido": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Frido gift card?",
        "a": "Online, on myfrido.com and mobility.myfrido.com."
      },
      {
        "q": "Does a Frido gift card work with Frido's sale and offers?",
        "a": "Partly. Frido's terms say it works on slashed prices and with bank offers, but not with any Frido promo code."
      },
      {
        "q": "How many Frido gift cards can I use in one order?",
        "a": "Up to 4 in one order."
      },
      {
        "q": "Can I use a Frido gift card more than once?",
        "a": "Yes. After it is converted into e-Pay balance, Frido's terms say it can be used partially, over multiple orders."
      },
      {
        "q": "What happens to the gift card money if I cancel an order?",
        "a": "Frido's terms say the amount you paid goes back into your e-Pay balance."
      }
    ]
  },
  "g-star-raw": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a G-Star RAW gift card?",
        "a": "In G-Star RAW stores only. G-Star RAW's terms say it is not redeemable at airport stores."
      },
      {
        "q": "Does a G-Star RAW gift card work with G-Star RAW's sale and offers?",
        "a": "No. G-Star RAW's terms say the card can only be redeemed against full-priced merchandise."
      },
      {
        "q": "How many G-Star RAW gift cards can I use in one order?",
        "a": "Several. G-Star RAW's terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a G-Star RAW gift card more than once?",
        "a": "No. G-Star RAW's terms say it is a one-time-use card, so pick a card no bigger than your bill."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹10,000 on Dealo."
      },
      {
        "q": "Why is my G-Star RAW gift card not working?",
        "a": "Check three things from G-Star RAW's terms: you are paying in a G-Star RAW store, not online or at an airport store; the items are full-priced, not on sale; and the card has not already been used once."
      }
    ]
  },
  "gaana": {
    "questions": [
      {
        "q": "What can I use a Gaana gift card for?",
        "a": "A Gaana Plus subscription. The terms say entering the code gives a 1 or 12 month Gaana Plus subscription, valid in India."
      },
      {
        "q": "How many Gaana gift cards can I use at once?",
        "a": "One per order."
      },
      {
        "q": "Can I use a Gaana gift card more than once?",
        "a": "No. The terms say the code works only once per user."
      },
      {
        "q": "Can a Gaana gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "gas-jeans": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a GAS gift card?",
        "a": "In GAS stores only, not online and not at airport stores. The card's terms say \"in-store use only\" and that it works on full-priced merchandise only."
      },
      {
        "q": "Does a GAS gift card work with GAS's sale and offers?",
        "a": "No. GAS's terms say the card can only be redeemed against full-priced merchandise."
      },
      {
        "q": "How many GAS gift cards can I use in one order?",
        "a": "Several. GAS's terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a GAS gift card more than once?",
        "a": "No. GAS's terms say it is a one-time-use card, so pick a card no bigger than your bill."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹10,000 on Dealo."
      }
    ]
  },
  "giorgio-armani": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Giorgio Armani gift card?",
        "a": "In Giorgio Armani stores only. Giorgio Armani's terms say it is not redeemable at airport stores."
      },
      {
        "q": "Does a Giorgio Armani gift card work with Giorgio Armani's sale and offers?",
        "a": "No. Giorgio Armani's terms say the card can only be redeemed against full-priced merchandise."
      },
      {
        "q": "How many Giorgio Armani gift cards can I use in one order?",
        "a": "Several. Giorgio Armani's terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a Giorgio Armani gift card more than once?",
        "a": "No. Giorgio Armani's terms say it is a one-time-use card, so pick a card no bigger than your bill."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹10,000 on Dealo."
      },
      {
        "q": "Why is my Giorgio Armani gift card not working?",
        "a": "Check three things from Giorgio Armani's terms: you are paying in a Giorgio Armani store, not online or at an airport store; the items are full-priced, not on sale; and the card has not already been used once."
      }
    ]
  },
  "giva": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a GIVA gift card?",
        "a": "On the GIVA website and in GIVA's own brand outlets."
      },
      {
        "q": "Does a GIVA gift card work with GIVA's sale?",
        "a": "Yes. GIVA's terms say the gift card can be used during the sale."
      },
      {
        "q": "What can't I buy with a GIVA gift card?",
        "a": "Gold, diamond, coins, utensils and idols. GIVA's terms say it is only valid on studded silver jewellery, perfumes and candles."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹500 to ₹1,00,000 on Dealo."
      },
      {
        "q": "Can a GIVA gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "goibibo": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Goibibo gift card?",
        "a": "Online, on goibibo.com or the Goibibo Android and iOS app, for flights, hotels, holidays, trains, buses and cabs."
      },
      {
        "q": "Does a Goibibo gift card work with Goibibo's sale and offers?",
        "a": "No. Goibibo's terms say it cannot be clubbed with any other offer, discount, cashback or promotion on the app or website."
      },
      {
        "q": "How many Goibibo gift cards can I use in one order?",
        "a": "Up to 3. Goibibo's terms say up to 3 gift cards can be combined in one booking."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹250 to ₹1,00,000 on Dealo."
      },
      {
        "q": "Can a Goibibo gift card be refunded or returned?",
        "a": "No. Goibibo's terms say there are no returns and no refunds on gift cards."
      }
    ]
  },
  "goibibo-hotels": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Goibibo Hotels gift card?",
        "a": "On hotel bookings at goibibo.com or in the Goibibo Android and iOS app."
      },
      {
        "q": "Does a Goibibo Hotels gift card work with Goibibo's sale and offers?",
        "a": "No. The terms say it cannot be clubbed with any other ongoing offer, discount, cashback or promotion on the Goibibo app or website."
      },
      {
        "q": "What can't I buy with a Goibibo Hotels gift card?",
        "a": "Flights, holiday packages, homestays, bus, rail, visa, experiences and car bookings. It is for hotels only."
      },
      {
        "q": "How many Goibibo Hotels gift cards can I use in one order?",
        "a": "Up to 3 in one transaction."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹250 to ₹1,00,000 on Dealo."
      },
      {
        "q": "Can I use a Goibibo Hotels gift card with Pay Later?",
        "a": "No. The terms say the gift card does not apply to the Pay Later payment option."
      }
    ]
  },
  "hamleys": {
    "questions": [
      {
        "q": "Where can I use a Hamleys gift card?",
        "a": "In Hamleys stores only, not online and not at airport stores. The card's terms say \"in-store use only\" and that it works on full-priced merchandise only."
      },
      {
        "q": "How many Hamleys gift cards can I use in one order?",
        "a": "More than one. Hamleys' terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a Hamleys gift card more than once?",
        "a": "No. Hamleys' terms say it is a one-time use gift card."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹10,000 on Dealo."
      }
    ]
  },
  "hammer": {
    "questions": [
      {
        "q": "Where can I use a Hammer gift card?",
        "a": "Online, only on hammeronline.in."
      },
      {
        "q": "How many Hammer gift cards can I use in one order?",
        "a": "One. Hammer's terms say only 1 gift voucher can be used in one order."
      },
      {
        "q": "Can I use a coupon code with a Hammer gift card?",
        "a": "No. Hammer's terms say vouchers cannot be clubbed with any other coupon or voucher."
      }
    ]
  },
  "haute-sauce": {
    "questions": [
      {
        "q": "Where can I use a Haute Sauce gift card?",
        "a": "Online, only on buyhautesauce.com."
      },
      {
        "q": "How many Haute Sauce gift cards can I use in one order?",
        "a": "Up to 10 in one order."
      }
    ]
  },
  "health-and-glow": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Health & Glow gift card?",
        "a": "Only in Health & Glow stores. The terms say it is valid only at Health & Glow offline outlets."
      },
      {
        "q": "Does a Health & Glow gift card work with Health & Glow's sale and offers?",
        "a": "Yes. Health & Glow's terms say all brand-funded offers can be clubbed during purchase."
      },
      {
        "q": "How many Health & Glow gift cards can I use in one order?",
        "a": "More than one. The terms say multiple gift cards can be used in a single order."
      },
      {
        "q": "Can I use a Health & Glow gift card more than once?",
        "a": "Yes. The terms say the gift card can be used multiple times."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹500 to ₹10,000 on Dealo."
      }
    ]
  },
  "healthians": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Healthians gift card?",
        "a": "On the Healthians website and app."
      },
      {
        "q": "Does a Healthians gift card work with Healthians' sale and offers?",
        "a": "No. Healthians' terms say it cannot be clubbed with any ongoing coupon or offer."
      },
      {
        "q": "What can't I buy with a Healthians gift card?",
        "a": "Doctor appointments."
      },
      {
        "q": "How many Healthians gift cards can I use in one order?",
        "a": "One. The terms say only one gift card can be used against one bill."
      },
      {
        "q": "Can I use part of a Healthians gift card?",
        "a": "Yes. Healthians' terms say partial redemption is allowed."
      },
      {
        "q": "Can a Healthians gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "helios": {
    "questions": [
      {
        "q": "Where can I use a Helios gift card?",
        "a": "In Helios stores."
      },
      {
        "q": "What can't I buy with a Helios gift card?",
        "a": "Smart wearables and the Titan Nebula collection of watches."
      },
      {
        "q": "How many Helios gift cards can I use in one order?",
        "a": "Up to 5 in one order."
      },
      {
        "q": "Can I use a Helios gift card more than once?",
        "a": "No. The terms say it can be used only once, and partial use is not allowed."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹500 to ₹50,000 on Dealo."
      },
      {
        "q": "Why is my Helios gift card not working?",
        "a": "The terms say a gift card can only be used 24 hours after it is activated. It also does not work on smart wearables or Titan Nebula watches."
      }
    ]
  },
  "hidesign": {
    "questions": [
      {
        "q": "Where can I use a Hidesign gift card?",
        "a": "At participating Hidesign boutiques and on hidesign.com."
      },
      {
        "q": "Can I use a Hidesign gift card more than once?",
        "a": "No. It is a one-time-use card, and any balance lapses automatically."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹100 to ₹15,000 on Dealo."
      },
      {
        "q": "Can a Hidesign gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "hoichoi": {
    "questions": [
      {
        "q": "Where can I redeem a Hoichoi gift card?",
        "a": "Only at www.hoichoi.tv/redeem."
      },
      {
        "q": "How many Hoichoi gift cards can I use at once?",
        "a": "One. The terms say a single gift card can be used in one transaction."
      },
      {
        "q": "Can a Hoichoi gift card be returned or refunded?",
        "a": "No. The terms say there are no returns and no refunds, and the vouchers cannot be exchanged for cash."
      }
    ]
  },
  "home-centre": {
    "questions": [
      {
        "q": "Where can I use a Home Centre gift card?",
        "a": "Online only. Home Centre's terms say e-gift cards cannot be redeemed at Lifestyle and Home Centre stores."
      },
      {
        "q": "Can I use a Home Centre gift card more than once?",
        "a": "Yes. Home Centre's terms say the gift card can be used multiple times."
      }
    ]
  },
  "hoora": {
    "questions": [
      {
        "q": "Where can I use a Hoora gift card?",
        "a": "On the Hoora app."
      },
      {
        "q": "What can't I buy with a Hoora gift card?",
        "a": "Anything other than eligible Hoora Car Wash services. Hoora's terms say the card applies only to those."
      },
      {
        "q": "How many Hoora gift cards can I use in one order?",
        "a": "One. Hoora's terms say multiple gift cards cannot be used in a single booking."
      },
      {
        "q": "Can I use a Hoora gift card more than once?",
        "a": "No. It is for one-time use only; any unused balance is not carried forward or credited."
      }
    ]
  },
  "hugo-boss": {
    "questions": [
      {
        "q": "Where can I use a Hugo Boss gift card?",
        "a": "Only in stores, and not at airport stores."
      },
      {
        "q": "What can't I buy with a Hugo Boss gift card?",
        "a": "Anything that is not full price. The terms say the card can only be used on full-priced merchandise."
      },
      {
        "q": "How many Hugo Boss gift cards can I use in one order?",
        "a": "More than one. The terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a Hugo Boss gift card more than once?",
        "a": "No. The terms say it is a one-time use gift card."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹10,000 on Dealo."
      }
    ]
  },
  "hunkemoller": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Hunkemöller gift card?",
        "a": "In Hunkemöller stores only, not online and not at airport stores. The card's terms say \"in-store use only\" and that it works on full-priced merchandise only."
      },
      {
        "q": "Does a Hunkemöller gift card work with Hunkemöller's sale and offers?",
        "a": "No. Hunkemöller's terms say the card can only be redeemed against full-priced merchandise."
      },
      {
        "q": "How many Hunkemöller gift cards can I use in one order?",
        "a": "Several. Hunkemöller's terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a Hunkemöller gift card more than once?",
        "a": "No. Hunkemöller's terms say it is a one-time-use card, so pick a card no bigger than your bill."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹10,000 on Dealo."
      }
    ]
  },
  "hush-puppies": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Hush Puppies gift card?",
        "a": "At listed Hush Puppies stores."
      },
      {
        "q": "Does a Hush Puppies gift card work with Hush Puppies' offers?",
        "a": "Yes. Hush Puppies' terms say the gift card can be clubbed with existing offers."
      },
      {
        "q": "How many Hush Puppies gift cards can I use in one order?",
        "a": "Up to 7 in one order. The terms also say several cards can be added to your e-Pay balance, up to ₹20,000 in total in 30 days."
      }
    ]
  },
  "igp": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use an IGP gift card?",
        "a": "Only on igp.com."
      },
      {
        "q": "Does an IGP gift card work with IGP's sale and offers?",
        "a": "It works during a sale. IGP's terms say gift vouchers can be used during sale."
      },
      {
        "q": "How many IGP gift cards can I use in one order?",
        "a": "More than one. IGP's terms say multiple vouchers can be used against one bill."
      },
      {
        "q": "Can an IGP gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "ikea": {
    "questions": [
      {
        "q": "Where can I use an IKEA gift card?",
        "a": "In IKEA stores and on the IKEA website. IKEA's terms say it cannot be redeemed in the app."
      },
      {
        "q": "What can't I buy with an IKEA gift card?",
        "a": "Other gift cards."
      },
      {
        "q": "How many IKEA gift cards can I use in one order?",
        "a": "Up to 4 in one order."
      },
      {
        "q": "Why is my IKEA gift card not working?",
        "a": "Check that you are paying in a store or on the website. The terms say redemption in the IKEA app is not allowed."
      }
    ]
  },
  "indian-terrain": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use an Indian Terrain gift card?",
        "a": "Only at Indian Terrain exclusive brand outlets. The terms say it cannot be used at factory outlets, multi-brand outlets or on the Indian Terrain website."
      },
      {
        "q": "Does an Indian Terrain gift card work with Indian Terrain's sale and offers?",
        "a": "No. The terms say it cannot be clubbed with ongoing offers, store discounts or End of Season Sale offers."
      },
      {
        "q": "How many Indian Terrain gift cards can I use in one order?",
        "a": "One. The terms say only one voucher can be used per bill per day."
      },
      {
        "q": "Can I use an Indian Terrain gift card more than once?",
        "a": "No. The terms say the full value must be used in a single bill; partial use is not allowed and any unused balance is not refunded."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹500 to ₹50,000 on Dealo."
      },
      {
        "q": "Why is my Indian Terrain gift card not working?",
        "a": "Check the terms: you must be at an Indian Terrain exclusive brand outlet (not a factory or multi-brand outlet), not already have used a voucher that day, and not be buying on an offer or End of Season Sale."
      }
    ]
  },
  "inglot": {
    "questions": [
      {
        "q": "Where can I use an Inglot gift card?",
        "a": "Only in stores, not online. The terms say it is accepted at listed Aldo, Charles & Keith, Call it Spring, Beverly Hills Polo Club, Inglot, Victoria's Secret, Bath & Body Works and R&B stores."
      },
      {
        "q": "How many Inglot gift cards can I use in one order?",
        "a": "Several. Inglot's terms say multiple gift vouchers can be combined and added to the e-Pay balance."
      },
      {
        "q": "Can an Inglot gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "ixigo": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use an ixigo gift card?",
        "a": "Only on the ixigo website and app, for ixigo flight bookings, domestic or international."
      },
      {
        "q": "Does an ixigo gift card work with ixigo's sale and offers?",
        "a": "No. ixigo's terms say it cannot be clubbed with existing offers on the ixigo website or app."
      },
      {
        "q": "What can't I buy with an ixigo gift card?",
        "a": "Anything other than ixigo flights. ixigo's terms say it is valid only for flight bookings."
      },
      {
        "q": "How many ixigo gift cards can I use in one order?",
        "a": "One. ixigo's terms say only one voucher can be used in one transaction."
      },
      {
        "q": "Can I use an ixigo gift card more than once?",
        "a": "No. ixigo's terms say it can only be used once, so use the full value in one booking."
      },
      {
        "q": "Can an ixigo gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "ixigo-hotels": {
    "questions": [
      {
        "q": "Where can I use an Ixigo Hotels gift card?",
        "a": "Online, only on the ixigo app and ixigo.com."
      },
      {
        "q": "Can I use an Ixigo Hotels gift card more than once?",
        "a": "No. The terms say it is a one-time-use gift card."
      }
    ]
  },
  "jimmy-choo": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Jimmy Choo gift card?",
        "a": "In Jimmy Choo stores only. Jimmy Choo's terms say it is not redeemable at airport stores."
      },
      {
        "q": "Does a Jimmy Choo gift card work with Jimmy Choo's sale and offers?",
        "a": "No. Jimmy Choo's terms say the card can only be redeemed against full-priced merchandise."
      },
      {
        "q": "How many Jimmy Choo gift cards can I use in one order?",
        "a": "Several. Jimmy Choo's terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a Jimmy Choo gift card more than once?",
        "a": "No. Jimmy Choo's terms say it is a one-time-use card, so pick a card no bigger than your bill."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹10,000 on Dealo."
      },
      {
        "q": "Why is my Jimmy Choo gift card not working?",
        "a": "Check three things from Jimmy Choo's terms: you are paying in a Jimmy Choo store, not online or at an airport store; the items are full-priced, not on sale; and the card has not already been used once."
      }
    ]
  },
  "jiomart": {
    "questions": [
      {
        "q": "Where can I use a JioMart gift card?",
        "a": "Online, on the JioMart platform in India. JioMart's terms say it cannot be used on third-party products listed on JioMart."
      },
      {
        "q": "What can't I buy with a JioMart gift card?",
        "a": "Third-party products sold on JioMart, gold and silver coins, and fine jewellery."
      },
      {
        "q": "How many JioMart gift cards can I use in one order?",
        "a": "One. JioMart's terms say multiple vouchers cannot be used in one transaction."
      },
      {
        "q": "Can I use a JioMart gift card more than once?",
        "a": "No. JioMart's terms say it is a one-time use card and any unused balance will lapse, so spend it all in one order."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹250 to ₹2,000 on Dealo."
      },
      {
        "q": "Can a JioMart gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "just-lil-things": {
    "questions": [
      {
        "q": "Where can I use a Just Lil Things gift card?",
        "a": "On the Just Lil Things website, on all collections, in India only."
      },
      {
        "q": "Can a Just Lil Things gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "kalki": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Kalki gift card?",
        "a": "On the KALKI Fashion website (in.kalkifashion.com) and in its retail outlets."
      },
      {
        "q": "Does a Kalki gift card work with Kalki's sale and offers?",
        "a": "Yes, on top of discounts Kalki offers on its website. Kalki's terms say it cannot be used with promo codes."
      },
      {
        "q": "How many Kalki gift cards can I use in one order?",
        "a": "One per order, so buy a single card for the amount you plan to spend."
      }
    ]
  },
  "kama-ayurveda": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Kama Ayurveda gift card?",
        "a": "Online and in Kama Ayurveda stores."
      },
      {
        "q": "Does a Kama Ayurveda gift card work with Kama Ayurveda's sale and offers?",
        "a": "No. The terms say gift vouchers cannot be clubbed with any ongoing promotions or offers."
      },
      {
        "q": "How many Kama Ayurveda gift cards can I use in one order?",
        "a": "One per order online. In a store, the terms say multiple gift vouchers can be used in one bill."
      },
      {
        "q": "Can I use a Kama Ayurveda gift card more than once?",
        "a": "No. The terms say it is a one-time use gift card."
      }
    ]
  },
  "kate-spade": {
    "questions": [
      {
        "q": "Where can I use a Kate Spade gift card?",
        "a": "Only in stores, and not at airport stores."
      },
      {
        "q": "What can't I buy with a Kate Spade gift card?",
        "a": "Anything that is not full price. The terms say the card can only be used on full-priced merchandise."
      },
      {
        "q": "How many Kate Spade gift cards can I use in one order?",
        "a": "More than one. The terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a Kate Spade gift card more than once?",
        "a": "No. The terms say it is a one-time use gift card."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹10,000 on Dealo."
      }
    ]
  },
  "kfc": {
    "questions": [
      {
        "q": "Where can I use a KFC gift card?",
        "a": "At participating KFC stores in India and on the KFC website and app."
      },
      {
        "q": "How many KFC gift cards can I use in one order?",
        "a": "One per order, so buy a single card for the amount you plan to spend."
      },
      {
        "q": "Can I use a KFC gift card more than once?",
        "a": "No. KFC's terms say it is a one-time use card and any unused balance cannot be used again or exchanged for cash."
      },
      {
        "q": "Why is my KFC gift card not working?",
        "a": "Check three things from KFC's terms: the store is a participating KFC store; you told the cashier before billing; and online, your order is not more than the card's balance."
      }
    ]
  },
  "kimirica": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Kimirica gift card?",
        "a": "Online, on kimirica.shop. Kimirica's terms say it can be used for all products and services on the website."
      },
      {
        "q": "Does a Kimirica gift card work with Kimirica's sale and offers?",
        "a": "Yes. Kimirica's terms say the gift card can be clubbed with existing offers."
      },
      {
        "q": "Can a Kimirica gift card be converted to cash?",
        "a": "No. The balance cannot be exchanged for cash or moved to another e-Pay account."
      }
    ]
  },
  "lenskart": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Lenskart gift card?",
        "a": "On the Lenskart website and app, in Lenskart stores, and on Lenskart affiliates' stores, websites and apps. You redeem it by adding the code to your Lenskart Wallet in the app or on the website."
      },
      {
        "q": "Does a Lenskart gift card work with Lenskart's sale and offers?",
        "a": "Yes. Lenskart's terms say gift cards can be clubbed with existing offers on its website, app and stores."
      },
      {
        "q": "Can a Lenskart gift card be refunded or returned?",
        "a": "No. Lenskart's terms say there are no refunds and no returns on gift cards."
      }
    ]
  },
  "libas": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Libas gift card?",
        "a": "Online, on libas.in. Libas's terms say it can be used for all products and services on the official Libas website."
      },
      {
        "q": "Does a Libas gift card work with Libas's sale and offers?",
        "a": "Yes. Libas's terms say the gift card can be clubbed with existing offers."
      },
      {
        "q": "Can a Libas gift card be converted to cash?",
        "a": "No. The balance cannot be exchanged for cash or moved to another e-Pay account."
      }
    ]
  },
  "liberty-shoes": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Liberty Shoes gift card?",
        "a": "At select Liberty stores across India."
      },
      {
        "q": "Does a Liberty Shoes gift card work with Liberty's offers?",
        "a": "Yes. Liberty's terms say the gift card can be clubbed with existing offers."
      },
      {
        "q": "Can a Liberty Shoes gift card be returned or refunded?",
        "a": "No. Liberty's terms say there are no returns and no refunds on gift cards."
      }
    ]
  },
  "lifestyle": {
    "questions": [
      {
        "q": "Where can I use a Lifestyle gift card?",
        "a": "Only online, on lifestylestores.com and the Lifestyle app. Lifestyle's terms say it cannot be redeemed in Lifestyle's physical stores."
      },
      {
        "q": "How many Lifestyle gift cards can I use in one order?",
        "a": "Up to 10 in one order."
      },
      {
        "q": "Can I use a Lifestyle gift card more than once?",
        "a": "Yes. Lifestyle's terms say gift cards can be partially redeemed."
      },
      {
        "q": "Why is my Lifestyle gift card not working?",
        "a": "Check that you are paying online or in the app. The terms say it does not work in Lifestyle stores."
      }
    ]
  },
  "linen-club": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Linen Club gift card?",
        "a": "Only at exclusive Linen Club showrooms in India. You can find the nearest one on www.linenclub.com."
      },
      {
        "q": "Does a Linen Club gift card work with Linen Club's sale and offers?",
        "a": "No. Linen Club's terms say it cannot be combined with any existing discount or offer and is valid on MRP sales only."
      },
      {
        "q": "How many Linen Club gift cards can I use in one order?",
        "a": "One per order."
      },
      {
        "q": "Can I use a Linen Club gift card more than once?",
        "a": "No. The terms say it is a one-time use card, and any balance left after use lapses."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹100 to ₹1,00,000 on Dealo."
      }
    ]
  },
  "lionsgate-play": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I redeem a Lionsgate Play gift card?",
        "a": "On the Lionsgate Play website (lionsgateplay.com/paymentlanding) and app, for users in India only."
      },
      {
        "q": "Does a Lionsgate Play gift card work with Lionsgate Play's offers?",
        "a": "No. The terms say gift cards cannot be clubbed with ongoing offers."
      },
      {
        "q": "How many Lionsgate Play gift cards can I use at once?",
        "a": "One per order."
      },
      {
        "q": "Can I use a Lionsgate Play gift card more than once?",
        "a": "No. The terms say it is a one-time use gift card."
      },
      {
        "q": "Why is my Lionsgate Play gift card not working?",
        "a": "If you are on an iPhone, the terms say redemption is not supported in the iOS app. Redeem it at lionsgateplay.com/paymentlanding instead."
      }
    ]
  },
  "livemint": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Does a Mint gift card work with Mint's sale and offers?",
        "a": "No. Mint's terms say it cannot be clubbed with the offer running on the plan page, and it won't apply during a Mint sale period."
      },
      {
        "q": "How many Mint gift cards can I use in one order?",
        "a": "One per bill, so buy a single card for the amount you plan to spend."
      },
      {
        "q": "Can I use a Mint gift card more than once?",
        "a": "No. Mint's terms say the offer can be availed only once per user."
      },
      {
        "q": "Why is my Mint gift card not working?",
        "a": "Mint's terms say it does not apply during a Mint sale period, and it is for users in India only."
      }
    ]
  },
  "lohono-stays": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Lohono Stays gift card?",
        "a": "Online, on lohono.com."
      },
      {
        "q": "Does a Lohono Stays gift card work with Lohono's sale and offers?",
        "a": "Yes. Lohono's terms say it can be clubbed with deals and offers on the Lohono website."
      },
      {
        "q": "What can't I buy with a Lohono Stays gift card?",
        "a": "International trips."
      },
      {
        "q": "How many Lohono Stays gift cards can I use in one order?",
        "a": "Up to 4 in one order."
      }
    ]
  },
  "mainland-china": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Mainland China gift card?",
        "a": "In the Speciality Restaurants group: Mainland China, Machaan, Sigree, Oh! Calcutta and Sweet Bengal. The terms say it cannot be used online."
      },
      {
        "q": "Does a Mainland China gift card work with Mainland China's offers?",
        "a": "No. The terms say it cannot be clubbed with any other offers."
      },
      {
        "q": "What can't I buy with a Mainland China gift card?",
        "a": "Meal combos."
      },
      {
        "q": "How many Mainland China gift cards can I use in one order?",
        "a": "More than one. The terms say more than one gift card can be used in one bill."
      }
    ]
  },
  "maje": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Maje gift card?",
        "a": "In Maje stores only. Maje's terms say it is not redeemable at airport stores."
      },
      {
        "q": "Does a Maje gift card work with Maje's sale and offers?",
        "a": "No. Maje's terms say the card can only be redeemed against full-priced merchandise."
      },
      {
        "q": "How many Maje gift cards can I use in one order?",
        "a": "Several. Maje's terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a Maje gift card more than once?",
        "a": "No. Maje's terms say it is a one-time-use card, so pick a card no bigger than your bill."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹50,000 on Dealo."
      },
      {
        "q": "Why is my Maje gift card not working?",
        "a": "Check three things from Maje's terms: you are paying in a Maje store, not online or at an airport store; the items are full-priced, not on sale; and the card has not already been used once."
      }
    ]
  },
  "makemytrip": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a MakeMyTrip gift card?",
        "a": "On MakeMyTrip bookings. MakeMyTrip's terms say it does not apply on myBiz accounts."
      },
      {
        "q": "Does a MakeMyTrip gift card work with MakeMyTrip's sale and offers?",
        "a": "No. MakeMyTrip's terms say no other offers can be clubbed while paying with this card."
      },
      {
        "q": "What can't I buy with a MakeMyTrip gift card?",
        "a": "Cab, bus, rail, homestay and visa bookings."
      },
      {
        "q": "How many MakeMyTrip gift cards can I use in one order?",
        "a": "Up to 3. MakeMyTrip's terms say up to 3 gift cards can be clubbed in one transaction."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹250 to ₹2,50,000 on Dealo."
      }
    ]
  },
  "makemytrip-holidays": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a MakeMyTrip Holidays gift card?",
        "a": "Online, on the MakeMyTrip app or website. MakeMyTrip's terms say it is not valid on bookings made through myBiz."
      },
      {
        "q": "Does a MakeMyTrip Holidays gift card work with MakeMyTrip's sale and offers?",
        "a": "No. MakeMyTrip's terms say it cannot be clubbed with any other ongoing offer, discount, cashback or promotion on the app or website."
      },
      {
        "q": "What can't I buy with a MakeMyTrip Holidays gift card?",
        "a": "Bookings made through myBiz."
      },
      {
        "q": "How many MakeMyTrip Holidays gift cards can I use in one order?",
        "a": "Up to 3. MakeMyTrip's terms say only 3 gift cards can be used in one transaction."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹500 to ₹1,00,000 on Dealo."
      }
    ]
  },
  "makemytrip-hotels": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a MakeMyTrip Hotels gift card?",
        "a": "Online, on MakeMyTrip hotel bookings."
      },
      {
        "q": "Does a MakeMyTrip Hotels gift card work with MakeMyTrip's sale and offers?",
        "a": "No. The terms say it cannot be clubbed with any other ongoing offer, discount, cashback or promotion on the MakeMyTrip app or website."
      },
      {
        "q": "What can't I buy with a MakeMyTrip Hotels gift card?",
        "a": "Flights, holiday packages, homestays, bus, rail, visa, experiences and car bookings."
      },
      {
        "q": "How many MakeMyTrip Hotels gift cards can I use in one order?",
        "a": "Up to 3. The terms say only 3 gift cards can be used in 1 transaction."
      },
      {
        "q": "Can I use a MakeMyTrip Hotels gift card more than once?",
        "a": "Yes. The terms say the gift card can be used multiple times."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹500 to ₹1,00,000 on Dealo."
      }
    ]
  },
  "mango": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Mango gift card?",
        "a": "In stores, at the listed Mango retail stores."
      },
      {
        "q": "Does a Mango gift card work with Mango's sale and offers?",
        "a": "Yes. Mango's terms say the gift card can be clubbed with existing offers."
      },
      {
        "q": "Why is my Mango gift card not working?",
        "a": "Mango's terms say you must first add the card to your e-Pay wallet at brandpts.com/login before going to the cash counter."
      }
    ]
  },
  "max-fashion": {
    "questions": [
      {
        "q": "Where can I use a Max Fashion gift card?",
        "a": "Online only. Max Fashion's terms say it is valid only for online purchases."
      },
      {
        "q": "How many Max Fashion gift cards can I use in one order?",
        "a": "One per bill, so buy a single card for the amount you plan to spend."
      },
      {
        "q": "Can I use a Max Fashion gift card more than once?",
        "a": "No. Max Fashion's terms say it can be redeemed only once and cannot be used in part, so pick a card no bigger than your order."
      }
    ]
  },
  "me-n-moms": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Me N Moms gift card?",
        "a": "Online only, on menmoms.in. The terms say it cannot be used offline."
      },
      {
        "q": "Does a Me N Moms gift card work with Me N Moms' sale and offers?",
        "a": "Yes. The terms say gift vouchers apply on top of ongoing offers."
      },
      {
        "q": "How many Me N Moms gift cards can I use in one order?",
        "a": "One per order, so buy a single card for the amount you plan to spend."
      }
    ]
  },
  "mediwheel": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Mediwheel gift card?",
        "a": "Online, on the Mediwheel website and app."
      },
      {
        "q": "Does a Mediwheel gift card work with Mediwheel's offers?",
        "a": "No. Mediwheel's terms say it cannot be clubbed with any existing offer on its website."
      },
      {
        "q": "How many Mediwheel gift cards can I use at once?",
        "a": "One. Mediwheel's terms say only one gift card can be used for one subscription."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹100 to ₹10,000 on Dealo."
      },
      {
        "q": "Can a Mediwheel gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "michael-kors": {
    "questions": [
      {
        "q": "Where can I use a Michael Kors gift card?",
        "a": "Only in stores, and not at airport stores."
      },
      {
        "q": "What can't I buy with a Michael Kors gift card?",
        "a": "Anything that is not full price. The terms say the card can only be used on full-priced merchandise."
      },
      {
        "q": "How many Michael Kors gift cards can I use in one order?",
        "a": "More than one. The terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a Michael Kors gift card more than once?",
        "a": "No. The terms say it is a one-time use gift card."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹10,000 on Dealo."
      }
    ]
  },
  "milton": {
    "questions": [
      {
        "q": "Where can I use a Milton gift card?",
        "a": "Online, on milton.in."
      },
      {
        "q": "How many Milton gift cards can I use in one order?",
        "a": "Up to 10 in one order."
      },
      {
        "q": "Can I use a Milton gift card more than once?",
        "a": "Yes. Milton's terms say it can be used multiple times until the value is used up."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹500 to ₹50,000 on Dealo."
      },
      {
        "q": "Can a Milton gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "miraggio": {
    "questions": [
      {
        "q": "Where can I use a Miraggio gift card?",
        "a": "Online, on miraggiolife.com."
      },
      {
        "q": "Can I use a Miraggio gift card more than once?",
        "a": "Yes. Miraggio's terms allow partial use; the rest of the balance can be used later."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹500 to ₹10,000 on Dealo."
      },
      {
        "q": "Can a Miraggio gift card be converted to cash or refunded?",
        "a": "No. Miraggio's terms say it cannot be redeemed for cash or refunded."
      }
    ]
  },
  "mokobara": {
    "questions": [
      {
        "q": "Where can I use a Mokobara gift card?",
        "a": "On mokobara.com and in Mokobara's own retail stores."
      },
      {
        "q": "What can't I buy with a Mokobara gift card?",
        "a": "Other gift cards."
      },
      {
        "q": "How many Mokobara gift cards can I use in one order?",
        "a": "More than one. Mokobara's terms say multiple gift cards can be combined in a single order."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹2,500 to ₹30,000 on Dealo."
      },
      {
        "q": "Can a Mokobara gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "mothercare": {
    "questions": [
      {
        "q": "Where can I use a Mothercare gift card?",
        "a": "In Mothercare stores only, not online and not at airport stores. The card's terms say \"in-store use only\" and that it works on full-priced merchandise only."
      },
      {
        "q": "What can't I buy with a Mothercare gift card?",
        "a": "Anything that is not full price. The terms say the card can only be used on full-priced merchandise."
      },
      {
        "q": "How many Mothercare gift cards can I use in one order?",
        "a": "More than one. The terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a Mothercare gift card more than once?",
        "a": "No. The terms say it is a one-time use gift card."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹10,000 on Dealo."
      }
    ]
  },
  "muji": {
    "questions": [
      {
        "q": "Where can I use a Muji gift card?",
        "a": "In Muji stores only, not online and not at airport stores. The card's terms say \"in-store use only\" and that it works on full-priced merchandise only."
      },
      {
        "q": "What can't I buy with a Muji gift card?",
        "a": "Anything that is not full price. The terms say the card can only be used on full-priced merchandise."
      },
      {
        "q": "How many Muji gift cards can I use in one order?",
        "a": "More than one. The terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a Muji gift card more than once?",
        "a": "No. The terms say it is a one-time use gift card."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹50,000 on Dealo."
      }
    ]
  },
  "myntra-luxe": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Myntra Luxe gift card?",
        "a": "Online."
      },
      {
        "q": "Does a Myntra Luxe gift card work with Myntra Luxe's sale and offers?",
        "a": "Yes. Myntra Luxe's terms say all brand-funded offers can be clubbed during purchase."
      },
      {
        "q": "What can't I buy with a Myntra Luxe gift card?",
        "a": "Other gift cards."
      },
      {
        "q": "How many Myntra Luxe gift cards can I use in one order?",
        "a": "Up to 15. Myntra Luxe's terms say up to 15 virtual cards can be clubbed in a single order."
      },
      {
        "q": "Can I use a Myntra Luxe gift card more than once?",
        "a": "Yes, on several orders, as long as it still has a balance."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹10 to ₹10,000 on Dealo."
      },
      {
        "q": "Can I pay the rest of a Myntra Luxe order with cash on delivery?",
        "a": "No. If the order costs more than the card, the terms say the rest must be paid by credit card, debit card or net banking."
      }
    ]
  },
  "nat-habit": {
    "questions": [
      {
        "q": "Where can I use a Nat Habit gift card?",
        "a": "Online, on nathabit.in."
      },
      {
        "q": "How many Nat Habit gift cards can I use in one order?",
        "a": "One per order, so buy a single card for the amount you plan to spend."
      },
      {
        "q": "Can I use a Nat Habit gift card more than once?",
        "a": "Yes, once it is converted into Nat Habit e-Pay. The balance stays there and can be used for more purchases."
      }
    ]
  },
  "naturals-salon": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Naturals Salon gift card?",
        "a": "For services at Naturals Salons. You can find the nearest salon at naturals.in."
      },
      {
        "q": "Does a Naturals Salon gift card work with Naturals' offers?",
        "a": "No. The terms say offers cannot be combined; you can't use multiple discounts or vouchers together."
      },
      {
        "q": "Can I use a Naturals Salon gift card more than once?",
        "a": "Yes. The terms say it can be used for services as long as it still has value."
      },
      {
        "q": "What if my bill is more than the gift card?",
        "a": "The terms say you can pay the rest with any payment method the Naturals Salon outlet accepts."
      }
    ]
  },
  "nautica": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Nautica gift card?",
        "a": "In stores, at the listed Nautica outlets."
      },
      {
        "q": "Does a Nautica gift card work with Nautica's sale and offers?",
        "a": "Yes. Nautica's terms say the gift card can be clubbed with existing offers."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹100 to ₹40,000 on Dealo."
      },
      {
        "q": "Can a Nautica gift card be returned or refunded?",
        "a": "No. Nautica's terms say no returns and no refunds on gift cards."
      }
    ]
  },
  "neemans": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Neeman's gift card?",
        "a": "On the Neeman's website and in Neeman's stores."
      },
      {
        "q": "Does a Neeman's gift card work with Neeman's sale and offers?",
        "a": "On the website, yes. Neeman's terms say the gift card can be used over and above any discounts Neeman's offers on its website."
      },
      {
        "q": "How many Neeman's gift cards can I use in one order?",
        "a": "Up to 4 in one order."
      }
    ]
  },
  "netmeds": {
    "questions": [
      {
        "q": "Where can I use a Netmeds gift card?",
        "a": "Online, on netmeds.com and the Netmeds app. The card is converted into Netmeds e-Pay, linked to your registered mobile number."
      },
      {
        "q": "What can't I buy with a Netmeds gift card?",
        "a": "Anything other than medicines. Netmeds' terms say toiletries, cosmetics, FMCG products and similar products cannot be bought with it."
      },
      {
        "q": "How many Netmeds gift cards can I use?",
        "a": "Several. Netmeds' terms say multiple cards can be combined and added to the e-Pay balance."
      },
      {
        "q": "Can I use a Netmeds gift card more than once?",
        "a": "Yes. Once converted into e-Pay, the terms say it can be used partially."
      }
    ]
  },
  "new-balance": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a New Balance gift card?",
        "a": "At listed New Balance outlets."
      },
      {
        "q": "Does a New Balance gift card work with New Balance's sale and offers?",
        "a": "Yes, with any one existing offer. New Balance's terms also say the gift card can be used during the sale."
      },
      {
        "q": "How many New Balance gift cards can I use in one order?",
        "a": "Several. New Balance's terms say multiple gift cards can be used in one bill."
      },
      {
        "q": "Can I use a New Balance gift card more than once?",
        "a": "No. New Balance's terms say partial redemption is not permitted, so the full value is used at once."
      },
      {
        "q": "Can a New Balance gift card be exchanged for cash?",
        "a": "No. The terms say the balance cannot be transferred to another account or exchanged for cash."
      }
    ]
  },
  "next": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a NEXT gift card?",
        "a": "In stores, at the listed NEXT retail stores."
      },
      {
        "q": "Does a NEXT gift card work with NEXT's sale and offers?",
        "a": "Yes. NEXT's terms say the gift card can be clubbed with existing offers."
      },
      {
        "q": "Can a NEXT gift card be converted to cash?",
        "a": "No. The balance cannot be exchanged for cash or moved to another e-Pay account."
      }
    ]
  },
  "nua": {
    "questions": [
      {
        "q": "Where can I use a Nua gift card?",
        "a": "On the Nua website, nuawoman.com."
      },
      {
        "q": "What can't I buy with a Nua gift card?",
        "a": "Subscriptions on the Nua website."
      },
      {
        "q": "How many Nua gift cards can I use in one order?",
        "a": "Up to 4 in one order."
      },
      {
        "q": "Can I use a Nua gift card more than once?",
        "a": "Nua's terms say the gift card can be converted into Nua e-Pay, linked to your registered mobile number, whenever you like."
      },
      {
        "q": "Can a Nua gift card be returned or refunded?",
        "a": "No. Nua's terms say there are no returns and no refunds on gift cards."
      }
    ]
  },
  "nykaa-fashion": {
    "questions": [
      {
        "q": "Where can I use a Nykaa Fashion gift card?",
        "a": "Online and in Nykaa Fashion stores. In a store, the terms say the card is not applied if the bill is smaller than the card's value, so pick a card no bigger than your bill."
      },
      {
        "q": "What can't I buy with a Nykaa Fashion gift card?",
        "a": "Gold and silver coins and bars, jewellery and other gift cards."
      },
      {
        "q": "How many Nykaa Fashion gift cards can I use in one order?",
        "a": "One per order, so buy a single card for the amount you plan to spend."
      },
      {
        "q": "Can I use a Nykaa Fashion gift card more than once?",
        "a": "Yes. The terms say the gift card can be used multiple times."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹250 to ₹10,000 on Dealo."
      }
    ]
  },
  "nykaa-luxe": {
    "questions": [
      {
        "q": "Where can I use a Nykaa Luxe gift card?",
        "a": "Online and in stores. In a store, the terms say the card is not applied if the bill is smaller than the card's value, so pick a card no bigger than your bill."
      },
      {
        "q": "What can't I buy with a Nykaa Luxe gift card?",
        "a": "Gold and silver coins, gold and silver bars, and jewellery."
      },
      {
        "q": "How many Nykaa Luxe gift cards can I use in one order?",
        "a": "One per order, so buy a single card for the amount you plan to spend."
      },
      {
        "q": "Can I use a Nykaa Luxe gift card more than once?",
        "a": "Yes. The terms say the gift card can be used multiple times."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹250 to ₹10,000 on Dealo."
      }
    ]
  },
  "nykaa-man": {
    "questions": [
      {
        "q": "Where can I use a Nykaa Man gift card?",
        "a": "Online and in stores. In a store, the terms say the card is not applied if the bill is smaller than the card's value, so pick a card no bigger than your bill."
      },
      {
        "q": "What can't I buy with a Nykaa Man gift card?",
        "a": "Gold and silver coins and bars, jewellery and other gift cards."
      },
      {
        "q": "How many Nykaa Man gift cards can I use in one order?",
        "a": "One per order, so buy a single card for the amount you plan to spend."
      },
      {
        "q": "Can I use a Nykaa Man gift card more than once?",
        "a": "Yes. Nykaa Man's terms say the gift card can be used multiple times."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹250 to ₹10,000 on Dealo."
      }
    ]
  },
  "oh-calcutta": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use an Oh! Calcutta gift card?",
        "a": "In the Speciality Restaurants group: Mainland China, Machaan, Sigree, Oh! Calcutta and Sweet Bengal. The terms say it cannot be used online."
      },
      {
        "q": "Does an Oh! Calcutta gift card work with Oh! Calcutta's offers?",
        "a": "No. The terms say it cannot be clubbed with any other offers."
      },
      {
        "q": "What can't I buy with an Oh! Calcutta gift card?",
        "a": "Meal combos."
      },
      {
        "q": "How many Oh! Calcutta gift cards can I use in one order?",
        "a": "More than one. The terms say more than one gift card can be used in one bill."
      }
    ]
  },
  "organic-india": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use an Organic India gift card?",
        "a": "Only at listed Organic India outlets."
      },
      {
        "q": "Does an Organic India gift card work with Organic India's offers?",
        "a": "No. Organic India's terms say gift vouchers cannot be clubbed with ongoing promotions."
      },
      {
        "q": "How many Organic India gift cards can I use in one order?",
        "a": "Several. The terms say multiple gift vouchers can be used in one bill at the store."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹100 to ₹10,000 on Dealo."
      }
    ]
  },
  "ornaz": {
    "questions": [
      {
        "q": "Where can I use an Ornaz gift card?",
        "a": "Online, on Ornaz.com and the Ornaz mobile app, for jewellery products."
      },
      {
        "q": "How many Ornaz gift cards can I use in one order?",
        "a": "Up to 3. Ornaz's terms say up to three gift cards can be used in a single transaction."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹500 to ₹25,000 on Dealo."
      },
      {
        "q": "Can an Ornaz gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "ovenstory": {
    "questions": [
      {
        "q": "Where can I use an Ovenstory gift card?",
        "a": "Only on the EatSure app (iOS or Android). Ovenstory's terms say you first add the gift card to your EatSure account."
      },
      {
        "q": "How many Ovenstory gift cards can I use in one order?",
        "a": "One. The terms say multiple gift cards cannot be clubbed in one order, so buy a single card for the full amount."
      },
      {
        "q": "Can I use an Ovenstory gift card more than once?",
        "a": "Yes. The terms say the EatSure gift card can be used multiple times until its value is used up."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹100 to ₹50,000 on Dealo."
      }
    ]
  },
  "pantaloons": {
    "questions": [
      {
        "q": "Where can I use a Pantaloons gift card?",
        "a": "In Pantaloons stores. Pantaloons' terms say it is not valid at shop-in-shops."
      },
      {
        "q": "What can't I buy with a Pantaloons gift card?",
        "a": "Jewellery, and anything sold at shop-in-shops."
      },
      {
        "q": "Can I use a Pantaloons gift card more than once?",
        "a": "No. Pantaloons' terms say the card can only be used once."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹100 to ₹5,000 on Dealo."
      },
      {
        "q": "Why is my Pantaloons gift card not working?",
        "a": "Pantaloons' terms say the card starts working 4 hours after activation, and it does not work at shop-in-shops or on jewellery."
      }
    ]
  },
  "paul-and-shark": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Paul & Shark gift card?",
        "a": "In Paul & Shark stores only. Paul & Shark's terms say it is not redeemable at airport stores."
      },
      {
        "q": "Does a Paul & Shark gift card work with Paul & Shark's sale and offers?",
        "a": "No. Paul & Shark's terms say the card can only be redeemed against full-priced merchandise."
      },
      {
        "q": "How many Paul & Shark gift cards can I use in one order?",
        "a": "Several. Paul & Shark's terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a Paul & Shark gift card more than once?",
        "a": "No. Paul & Shark's terms say it is a one-time-use card, so pick a card no bigger than your bill."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹10,000 on Dealo."
      },
      {
        "q": "Why is my Paul & Shark gift card not working?",
        "a": "Check three things from Paul & Shark's terms: you are paying in a Paul & Shark store, not online or at an airport store; the items are full-priced, not on sale; and the card has not already been used once."
      }
    ]
  },
  "paul-smith": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Paul Smith gift card?",
        "a": "In Paul Smith stores only. Paul Smith's terms say it is not redeemable at airport stores."
      },
      {
        "q": "Does a Paul Smith gift card work with Paul Smith's sale and offers?",
        "a": "No. Paul Smith's terms say the card can only be redeemed against full-priced merchandise."
      },
      {
        "q": "How many Paul Smith gift cards can I use in one order?",
        "a": "Several. Paul Smith's terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a Paul Smith gift card more than once?",
        "a": "No. Paul Smith's terms say it is a one-time-use card, so pick a card no bigger than your bill."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹10,000 on Dealo."
      },
      {
        "q": "Why is my Paul Smith gift card not working?",
        "a": "Check three things from Paul Smith's terms: you are paying in a Paul Smith store, not online or at an airport store; the items are full-priced, not on sale; and the card has not already been used once."
      }
    ]
  },
  "pepperfry": {
    "questions": [
      {
        "q": "Where can I use a Pepperfry gift card?",
        "a": "Only on the Pepperfry website. Pepperfry's terms say it cannot be redeemed on the Pepperfry mobile app or in-store."
      },
      {
        "q": "Can I use a Pepperfry gift card more than once?",
        "a": "Yes. Pepperfry's terms say the gift card can be used multiple times."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹250 to ₹50,000 on Dealo."
      },
      {
        "q": "Why is my Pepperfry gift card not working?",
        "a": "Check that you are paying on the Pepperfry website. The terms say it does not work in the Pepperfry app or in stores."
      }
    ]
  },
  "philips": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Philips gift card?",
        "a": "Online, on the Philips website, domesticappliances.philips.co.in."
      },
      {
        "q": "Does a Philips gift card work with Philips' sale and offers?",
        "a": "No. Philips' terms say it cannot be used over and above any discounts Philips offers on the website."
      },
      {
        "q": "How many Philips gift cards can I use in one order?",
        "a": "Up to 4 in one order."
      },
      {
        "q": "Can a Philips gift card be converted to cash?",
        "a": "No. The balance cannot be exchanged for cash or moved to another e-Pay account."
      }
    ]
  },
  "photojaanic": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Photojaanic gift card?",
        "a": "Online, on photojaanic.com."
      },
      {
        "q": "Does a Photojaanic gift card work with Photojaanic's sale and offers?",
        "a": "No. Photojaanic's terms say the voucher cannot be clubbed with existing offers on the website."
      },
      {
        "q": "How many Photojaanic gift cards can I use in one order?",
        "a": "One. Photojaanic's terms say multiple gift vouchers cannot be used, so buy a single card for the full amount."
      },
      {
        "q": "Can I use a Photojaanic gift card more than once?",
        "a": "No. It is a one-time-use card, and any unused balance lapses."
      }
    ]
  },
  "pizza-hut": {
    "questions": [
      {
        "q": "Where can I use a Pizza Hut gift card?",
        "a": "In Pizza Hut stores and on the Pizza Hut website and mobile app."
      },
      {
        "q": "How many Pizza Hut gift cards can I use in one order?",
        "a": "In stores, several on one bill. On the Pizza Hut website and app, Pizza Hut's terms say only 1 gift card can be used in one bill."
      },
      {
        "q": "Can I use a Pizza Hut gift card more than once?",
        "a": "No. Pizza Hut's terms say it can only be used once, so spend it all in one bill."
      },
      {
        "q": "How do I use a Pizza Hut gift card in a store?",
        "a": "Tell the cashier you plan to pay with a gift card before billing, as Pizza Hut's terms ask."
      }
    ]
  },
  "pottery-barn": {
    "questions": [
      {
        "q": "Where can I use a Pottery Barn gift card?",
        "a": "In Pottery Barn stores only, not online and not at airport stores. The card's terms say \"in-store use only\" and that it works on full-priced merchandise only."
      },
      {
        "q": "What can't I buy with a Pottery Barn gift card?",
        "a": "Anything that is not full price. The terms say the card can only be used on full-priced merchandise."
      },
      {
        "q": "How many Pottery Barn gift cards can I use in one order?",
        "a": "More than one. The terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a Pottery Barn gift card more than once?",
        "a": "No. The terms say it is a one-time use gift card."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹50,000 on Dealo."
      }
    ]
  },
  "punjab-grill": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Punjab Grill gift card?",
        "a": "At all LBF outlets, as Punjab Grill's terms put it."
      },
      {
        "q": "Does a Punjab Grill gift card work with Punjab Grill's offers?",
        "a": "No. The terms say it cannot be clubbed with any other offers running at the outlets."
      },
      {
        "q": "How many Punjab Grill gift cards can I use in one order?",
        "a": "One. The terms say only one voucher can be used in one bill."
      },
      {
        "q": "Can I use a Punjab Grill gift card more than once?",
        "a": "No. The terms say the voucher can be used only once."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹500 to ₹50,000 on Dealo."
      },
      {
        "q": "Can a Punjab Grill gift card be refunded?",
        "a": "No. The terms say there are no refunds or returns on gift cards."
      }
    ]
  },
  "pure-home-living": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Pure Home + Living gift card?",
        "a": "Online on purehomeandliving.com and in the listed Pure Home + Living stores."
      },
      {
        "q": "Does a Pure Home + Living gift card work with Pure Home + Living's sale and offers?",
        "a": "Yes. The terms say it can be clubbed with discounts offered by Pure Home + Living."
      },
      {
        "q": "How many Pure Home + Living gift cards can I use in one order?",
        "a": "Up to 4 in one order."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹100 to ₹10,000 on Dealo."
      }
    ]
  },
  "pvr": {
    "questions": [
      {
        "q": "Where can I use a PVR gift card?",
        "a": "Online and at PVR cinemas. PVR's terms say it does not apply at PVR Opulent or at certain INOX properties."
      },
      {
        "q": "What can't I buy with a PVR gift card?",
        "a": "PVR Opulent, certain INOX properties, and it can't be used with the 'APP100' coupon code."
      },
      {
        "q": "Can I use a PVR gift card more than once?",
        "a": "Online, yes. PVR's terms say it can be used multiple times online but only once offline."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹100 to ₹5,000 on Dealo."
      }
    ]
  },
  "rangriti": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Rangriti gift card?",
        "a": "Only online, on the Rangriti website."
      },
      {
        "q": "Does a Rangriti gift card work with Rangriti's sale and offers?",
        "a": "Yes. Rangriti's terms say gift vouchers can be clubbed with any ongoing promotions on the website."
      },
      {
        "q": "How many Rangriti gift cards can I use in one order?",
        "a": "Several. Rangriti's terms say multiple gift vouchers can be used in one bill."
      },
      {
        "q": "Can a Rangriti gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "rare-rabbit": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Rare Rabbit gift card?",
        "a": "In The House of Rare (THOR) exclusive stores, on its app and on its website. THOR includes Rare Rabbit, Rareism, Rare Ones and Rare'Z."
      },
      {
        "q": "Does a Rare Rabbit gift card work with Rare Rabbit's sale and offers?",
        "a": "Yes. The terms say e-gift vouchers can be clubbed with ongoing offers and schemes."
      }
    ]
  },
  "rareism": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Rareism gift card?",
        "a": "At listed stores of The House of Rare, Rare Rabbit, Rareism, Rare Ones and Rare'Z, on houseofrare.com, and on The House of Rare app."
      },
      {
        "q": "Does a Rareism gift card work with Rareism's sale and offers?",
        "a": "Yes. Rareism's terms say the gift card can be clubbed with existing offers and used during end-of-season or other sales."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹100 to ₹10,000 on Dealo."
      },
      {
        "q": "Can a Rareism gift card be exchanged for cash?",
        "a": "No. The terms say the balance cannot be moved to another e-Pay account or exchanged for cash."
      }
    ]
  },
  "ray-ban": {
    "questions": [
      {
        "q": "Where can I use a Ray-Ban gift card?",
        "a": "Only on ray-ban.com/india."
      },
      {
        "q": "How many Ray-Ban gift cards can I use in one order?",
        "a": "Up to 5. Ray-Ban's terms say a maximum of five gift cards can be redeemed against a single invoice."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹500 to ₹10,000 on Dealo."
      },
      {
        "q": "Can a Ray-Ban gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "raymond": {
    "questions": [
      {
        "q": "Where can I use a Raymond Shop gift card?",
        "a": "In The Raymond Shop stores. The terms say it cannot be used online."
      },
      {
        "q": "What can't I buy with a Raymond Shop gift card?",
        "a": "Custom tailoring. The terms say it can only be used for ready-made products."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹100 to ₹10,000 on Dealo."
      }
    ]
  },
  "relaxo": {
    "questions": [
      {
        "q": "Where can I use a Relaxo gift card?",
        "a": "In Relaxo stores."
      },
      {
        "q": "How many Relaxo gift cards can I use in one order?",
        "a": "Up to 3 in one transaction."
      },
      {
        "q": "Can I use a Relaxo gift card more than once?",
        "a": "No. Relaxo's terms say it is a one-time-use gift card."
      }
    ]
  },
  "reliance-smart-bazaar": {
    "questions": [
      {
        "q": "Where can I use a Reliance Smart Bazaar gift card?",
        "a": "At Reliance SMART stores in India."
      },
      {
        "q": "What can't I buy with a Reliance Smart Bazaar gift card?",
        "a": "Gold and silver coins, fine jewellery, Apple, OnePlus, Motorola and Sony products, other mobile phones, baby food, alcohol, tobacco, oil, ghee and sugar. The terms suggest asking the store which products qualify."
      },
      {
        "q": "Can I use a Reliance Smart Bazaar gift card more than once?",
        "a": "No. It can be redeemed only once, and any unused amount lapses."
      },
      {
        "q": "Can a Reliance Smart Bazaar gift card be exchanged for cash or refunded?",
        "a": "No. The terms say it can't be exchanged for cash, and there are no returns or refunds on gift cards."
      }
    ]
  },
  "reliance-trends": {
    "questions": [
      {
        "q": "Where can I use a Reliance Trends gift card?",
        "a": "At listed Reliance Trends outlets. The terms say it cannot be used online."
      },
      {
        "q": "How many Reliance Trends gift cards can I use in one order?",
        "a": "Several. The terms say multiple gift vouchers can be used in one bill."
      },
      {
        "q": "Can I use a Reliance Trends gift card more than once?",
        "a": "No. It can be redeemed only once, and any unused amount lapses."
      }
    ]
  },
  "replay": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Replay gift card?",
        "a": "In Replay stores only. Replay's terms say it is not redeemable at airport stores."
      },
      {
        "q": "Does a Replay gift card work with Replay's sale and offers?",
        "a": "No. Replay's terms say the card can only be redeemed against full-priced merchandise."
      },
      {
        "q": "How many Replay gift cards can I use in one order?",
        "a": "Several. Replay's terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a Replay gift card more than once?",
        "a": "No. Replay's terms say it is a one-time-use card, so pick a card no bigger than your bill."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹10,000 on Dealo."
      },
      {
        "q": "Why is my Replay gift card not working?",
        "a": "Check three things from Replay's terms: you are paying in a Replay store, not online or at an airport store; the items are full-priced, not on sale; and the card has not already been used once."
      }
    ]
  },
  "ritu-kumar": {
    "questions": [
      {
        "q": "Where can I use a Ritu Kumar gift card?",
        "a": "In Ritu Kumar stores only, not online and not at airport stores. The card's terms say \"in-store use only\" and that it works on full-priced merchandise only."
      },
      {
        "q": "What can't I buy with a Ritu Kumar gift card?",
        "a": "Anything that is not full price. The terms say the card can only be used on full-priced merchandise."
      },
      {
        "q": "How many Ritu Kumar gift cards can I use in one order?",
        "a": "More than one. The terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a Ritu Kumar gift card more than once?",
        "a": "No. The terms say it is a one-time use gift card."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹50,000 on Dealo."
      }
    ]
  },
  "sandro": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Sandro gift card?",
        "a": "In Sandro stores only. Sandro's terms say it is not redeemable at airport stores."
      },
      {
        "q": "Does a Sandro gift card work with Sandro's sale and offers?",
        "a": "No. Sandro's terms say the card can only be redeemed against full-priced merchandise."
      },
      {
        "q": "How many Sandro gift cards can I use in one order?",
        "a": "Several. Sandro's terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a Sandro gift card more than once?",
        "a": "No. Sandro's terms say it is a one-time-use card, so pick a card no bigger than your bill."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹50,000 on Dealo."
      },
      {
        "q": "Why is my Sandro gift card not working?",
        "a": "Check three things from Sandro's terms: you are paying in a Sandro store, not online or at an airport store; the items are full-priced, not on sale; and the card has not already been used once."
      }
    ]
  },
  "satya-paul": {
    "questions": [
      {
        "q": "Where can I use a Satya Paul gift card?",
        "a": "In Satya Paul stores only, not online and not at airport stores. The card's terms say \"in-store use only\" and that it works on full-priced merchandise only."
      },
      {
        "q": "What can't I buy with a Satya Paul gift card?",
        "a": "Anything that is not full price. The terms say the card can only be used on full-priced merchandise."
      },
      {
        "q": "How many Satya Paul gift cards can I use in one order?",
        "a": "More than one. The terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a Satya Paul gift card more than once?",
        "a": "No. The terms say it is a one-time use gift card."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹10,000 on Dealo."
      }
    ]
  },
  "scotch-and-soda": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Scotch & Soda gift card?",
        "a": "In Scotch & Soda stores only. Scotch & Soda's terms say it is not redeemable at airport stores."
      },
      {
        "q": "Does a Scotch & Soda gift card work with Scotch & Soda's sale and offers?",
        "a": "No. Scotch & Soda's terms say the card can only be redeemed against full-priced merchandise."
      },
      {
        "q": "How many Scotch & Soda gift cards can I use in one order?",
        "a": "Several. Scotch & Soda's terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a Scotch & Soda gift card more than once?",
        "a": "No. Scotch & Soda's terms say it is a one-time-use card, so pick a card no bigger than your bill."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹10,000 on Dealo."
      },
      {
        "q": "Why is my Scotch & Soda gift card not working?",
        "a": "Check three things from Scotch & Soda's terms: you are paying in a Scotch & Soda store, not online or at an airport store; the items are full-priced, not on sale; and the card has not already been used once."
      }
    ]
  },
  "shiv-naresh": {
    "questions": [
      {
        "q": "Where can I use a Shiv Naresh gift card?",
        "a": "Online only, on shivnaresh.in."
      },
      {
        "q": "How many Shiv Naresh gift cards can I use in one order?",
        "a": "One. Shiv Naresh's terms say only one gift voucher can be used in one bill, so buy a single card for the full amount."
      },
      {
        "q": "Can a Shiv Naresh gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "shiva-organic": {
    "questions": [
      {
        "q": "Where can I use a Shiva Organic gift card?",
        "a": "Online, on shivaorganic.com or the Shiva Organic mobile app."
      },
      {
        "q": "How many Shiva Organic gift cards can I use in one order?",
        "a": "Up to 3. Shiva Organic's terms say a maximum of 3 gift cards can be combined in a single transaction."
      },
      {
        "q": "Can I use a Shiva Organic gift card more than once?",
        "a": "Yes. The terms allow partial use; the balance stays on the card for more purchases."
      },
      {
        "q": "Can a Shiva Organic gift card be refunded?",
        "a": "No. Shiva Organic's terms say there are no returns and no refunds on gift cards."
      }
    ]
  },
  "skechers": {
    "questions": [
      {
        "q": "Where can I use a Skechers gift card?",
        "a": "In Skechers stores and online."
      },
      {
        "q": "How many Skechers gift cards can I use in one order?",
        "a": "Several. Skechers' terms say multiple gift cards can be used against 1 transaction."
      },
      {
        "q": "Can I use a Skechers gift card more than once?",
        "a": "No. Skechers' terms say it is a one-time use card, so spend it all in one bill."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹500 to ₹20,000 on Dealo."
      }
    ]
  },
  "skinn": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Skinn gift card?",
        "a": "In stores only, at the listed Skinn stores."
      },
      {
        "q": "Does a Skinn gift card work with Skinn's sale and offers?",
        "a": "No. Skinn's terms say no offers can be clubbed with this card."
      },
      {
        "q": "How many Skinn gift cards can I use in one order?",
        "a": "Up to 5. Skinn's terms say a maximum of 5 gift vouchers can be used in one bill."
      },
      {
        "q": "Can I use a Skinn gift card more than once?",
        "a": "No. Skinn's terms say it is a one-time-use card, so pick a card no bigger than your bill."
      },
      {
        "q": "Why is my Skinn gift card not working?",
        "a": "Check three things from Skinn's terms: you are paying in a listed Skinn store, not online; no other offer is applied; and the card has not already been used once."
      }
    ]
  },
  "skullcandy": {
    "questions": [
      {
        "q": "How many Skullcandy gift cards can I use in one order?",
        "a": "One per bill, so buy a single card for the amount you plan to spend."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹100 to ₹10,000 on Dealo."
      },
      {
        "q": "Can a Skullcandy gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "snitch": {
    "questions": [
      {
        "q": "Where can I use a Snitch gift card?",
        "a": "Online and in Snitch stores."
      },
      {
        "q": "Can I use a Snitch gift card more than once?",
        "a": "Snitch's terms say the card cannot be recharged or topped up, and cannot be reused once its balance is used up."
      },
      {
        "q": "Can a Snitch gift card be returned or refunded?",
        "a": "No. Snitch's terms say there are no returns and no refunds on gift cards."
      }
    ]
  },
  "soch": {
    "questions": [
      {
        "q": "Where can I use a Soch gift card?",
        "a": "Only in Soch stores. Soch's terms say it cannot be used online on soch.com."
      },
      {
        "q": "Can I use a Soch gift card more than once?",
        "a": "No. Soch's terms say partial use is not allowed and one voucher cannot be split across several bills."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹500 to ₹50,000 on Dealo."
      },
      {
        "q": "Why is my Soch gift card not working?",
        "a": "Soch's terms say the voucher details must be given at the store billing desk before billing starts, and it does not work online."
      }
    ]
  },
  "sonyliv": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I redeem a SonyLIV gift card?",
        "a": "On the SonyLIV website. SonyLIV's terms say the vouchers cannot be redeemed on the iPhone iOS app, so iPhone users should redeem on www.sonyliv.com."
      },
      {
        "q": "Does a SonyLIV gift card work with SonyLIV's offers?",
        "a": "No. SonyLIV's terms say it cannot be clubbed with any of the existing offers on its website."
      },
      {
        "q": "How many SonyLIV gift cards can I use at once?",
        "a": "One. The terms say only 1 gift voucher can be used in one transaction."
      },
      {
        "q": "Can I use a SonyLIV gift card more than once?",
        "a": "No. The terms say it is a one-time use voucher."
      },
      {
        "q": "Why is my SonyLIV gift card not working?",
        "a": "If you are on an iPhone, SonyLIV's terms say the voucher cannot be redeemed in the iOS app. Redeem it on www.sonyliv.com instead."
      }
    ]
  },
  "soulflower": {
    "questions": [
      {
        "q": "Where can I use a Soulflower gift card?",
        "a": "Online, on soulflower.in."
      },
      {
        "q": "How many Soulflower gift cards can I use in one order?",
        "a": "Up to 10 in one order."
      },
      {
        "q": "Can a Soulflower gift card be cancelled or converted to cash?",
        "a": "No. Soulflower's terms say it cannot be cancelled once issued, and the balance cannot be exchanged for cash or moved to another e-Pay account."
      }
    ]
  },
  "spar-hypermarket": {
    "questions": [
      {
        "q": "Where can I use a SPAR Hypermarket gift card?",
        "a": "Only at SPAR Hypermarket stores in India."
      },
      {
        "q": "What can't I buy with a SPAR Hypermarket gift card?",
        "a": "Liquor and tobacco products."
      },
      {
        "q": "Can I use a SPAR Hypermarket gift card more than once?",
        "a": "No. SPAR's terms say the gift card can only be used once."
      }
    ]
  },
  "speedo": {
    "questions": [
      {
        "q": "Where can I use a Speedo gift card?",
        "a": "Online."
      },
      {
        "q": "How many Speedo gift cards can I use in one order?",
        "a": "Up to 3. Speedo's terms say a maximum of 3 gift cards can be used against a single invoice."
      },
      {
        "q": "Can I use a Speedo gift card more than once?",
        "a": "No. Speedo's terms say the gift card can only be used once."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹500 to ₹50,000 on Dealo."
      }
    ]
  },
  "sri-jagdamba-pearls": {
    "questions": [
      {
        "q": "Where can I use a Sri Jagdamba Pearls gift card?",
        "a": "Online, on jpearls.com."
      },
      {
        "q": "What can't I buy with a Sri Jagdamba Pearls gift card?",
        "a": "Anything other than pearl jewellery. The terms say it cannot be used on gold or diamond jewellery, gold or silver coins, or silver articles."
      },
      {
        "q": "How many Sri Jagdamba Pearls gift cards can I use in one order?",
        "a": "Up to 10 in one order."
      },
      {
        "q": "Can I use a Sri Jagdamba Pearls gift card more than once?",
        "a": "No. The terms say it is valid for a single purchase only."
      }
    ]
  },
  "starbucks": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Starbucks gift card?",
        "a": "In Starbucks stores in India, by ordering and paying through the Starbucks India app while you are at the store."
      },
      {
        "q": "Does a Starbucks gift card work with Starbucks' offers?",
        "a": "Yes. Starbucks' terms say all brand-funded offers can be clubbed during purchase."
      },
      {
        "q": "Can I use a Starbucks gift card more than once?",
        "a": "Yes. Starbucks' terms say the gift card can be used multiple times."
      }
    ]
  },
  "sterling-holidays": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Sterling Holiday Resorts gift card?",
        "a": "Only at participating Sterling Resorts in India, against specific services."
      },
      {
        "q": "Does a Sterling Holiday Resorts gift card work with Sterling's offers?",
        "a": "No. Sterling's terms say it cannot be used together with any other offer, promotion or benefit."
      },
      {
        "q": "Can I use a Sterling Holiday Resorts gift card more than once?",
        "a": "Yes. Sterling's terms say multiple transactions can be made on the card until its value is used up."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹50,000 on Dealo."
      }
    ]
  },
  "steve-madden": {
    "questions": [
      {
        "q": "Where can I use a Steve Madden gift card?",
        "a": "In Steve Madden stores only, not online and not at airport stores. The card's terms say \"in-store use only\" and that it works on full-priced merchandise only."
      },
      {
        "q": "What can't I buy with a Steve Madden gift card?",
        "a": "Anything that is not full price. The terms say the card can only be used on full-priced merchandise."
      },
      {
        "q": "How many Steve Madden gift cards can I use in one order?",
        "a": "More than one. The terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a Steve Madden gift card more than once?",
        "a": "No. The terms say it is a one-time use gift card."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹10,000 on Dealo."
      }
    ]
  },
  "subway": {
    "questions": [
      {
        "q": "Where can I use a Subway gift card?",
        "a": "Only at Subway restaurants on Subway's listed stores, both company-owned and franchise. It is not for online orders."
      },
      {
        "q": "How many Subway gift cards can I use in one order?",
        "a": "One. Subway's terms say more than one gift card cannot be clubbed in a single transaction."
      },
      {
        "q": "Can I use a Subway gift card more than once?",
        "a": "No. Subway's terms say it is redeemable only once and any balance left on the card is forfeited."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹100 to ₹5,000 on Dealo."
      },
      {
        "q": "What if my bill costs more than the card?",
        "a": "Subway's terms say the rest can be paid by cash, credit or debit card, UPI or other accepted payment."
      }
    ]
  },
  "sunglass-hut": {
    "questions": [
      {
        "q": "Where can I use a Sunglass Hut gift card?",
        "a": "In Sunglass Hut stores only, not online and not at airport stores. The card's terms say \"in-store use only\" and that it works on full-priced merchandise only."
      },
      {
        "q": "What can't I buy with a Sunglass Hut gift card?",
        "a": "Anything that is not full price. The terms say the card can only be used on full-priced merchandise."
      },
      {
        "q": "How many Sunglass Hut gift cards can I use in one order?",
        "a": "More than one. The terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a Sunglass Hut gift card more than once?",
        "a": "No. The terms say it is a one-time use gift card."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹50,000 on Dealo."
      }
    ]
  },
  "superdry": {
    "questions": [
      {
        "q": "Where can I use a Superdry gift card?",
        "a": "In Superdry stores only, not online and not at airport stores. The card's terms say \"in-store use only\" and that it works on full-priced merchandise only."
      },
      {
        "q": "What can't I buy with a Superdry gift card?",
        "a": "Anything that is not full price. The terms say the card can only be used on full-priced merchandise."
      },
      {
        "q": "How many Superdry gift cards can I use in one order?",
        "a": "More than one. The terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a Superdry gift card more than once?",
        "a": "No. The terms say it is a one-time use gift card."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹10,000 on Dealo."
      }
    ]
  },
  "sweet-truth": {
    "questions": [
      {
        "q": "Where can I use a Sweet Truth gift card?",
        "a": "Only on the EatSure app (iOS or Android). Sweet Truth's terms say you first add the gift card to your EatSure account."
      },
      {
        "q": "How many Sweet Truth gift cards can I use in one order?",
        "a": "One. The terms say multiple gift cards cannot be clubbed in one order, so buy a single card for the full amount."
      },
      {
        "q": "Can I use a Sweet Truth gift card more than once?",
        "a": "Yes. The terms say the EatSure gift card can be used multiple times until its value is used up."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹100 to ₹50,000 on Dealo."
      }
    ]
  },
  "swiggy-one": {
    "questions": [
      {
        "q": "Why is my Swiggy One gift card not working?",
        "a": "Swiggy One's terms suggest updating the Swiggy app if you see an error while redeeming the card."
      },
      {
        "q": "What if I already have Swiggy One?",
        "a": "Applying the code ends your existing plan. The terms recommend applying it once your current subscription has expired."
      }
    ]
  },
  "taneira": {
    "questions": [
      {
        "q": "Where can I use a Taneira gift card?",
        "a": "At any Taneira store."
      },
      {
        "q": "How many Taneira gift cards can I use in one order?",
        "a": "One voucher per order."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹500 to ₹49,999 on Dealo."
      },
      {
        "q": "Can a Taneira gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "tasva": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Tasva gift card?",
        "a": "Only at listed Tasva stores."
      },
      {
        "q": "Does a Tasva gift card work with Tasva's offers?",
        "a": "Yes. Tasva's terms say the gift card can be clubbed with existing offers."
      },
      {
        "q": "Can I use a Tasva gift card more than once?",
        "a": "No. It is a one-time-use card. The remaining balance is forfeited, with no credit note or refund."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹100 to ₹50,000 on Dealo."
      },
      {
        "q": "Why is my Tasva gift card not working?",
        "a": "Tasva's terms say to tell the cashier before billing that you will pay with the gift card, and that only listed Tasva stores accept it."
      }
    ]
  },
  "tata-cliq": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Tata CLiQ gift card?",
        "a": "Online, on Tata CLiQ."
      },
      {
        "q": "Does a Tata CLiQ gift card work with Tata CLiQ's sale and offers?",
        "a": "Yes, brand-funded offers, except on gold or silver items such as jewellery and coins. Tata CLiQ's terms say it cannot be used along with Tata Neu coins."
      },
      {
        "q": "What can't I buy with a Tata CLiQ gift card?",
        "a": "Other gift cards and bullion."
      },
      {
        "q": "Can I use a Tata CLiQ gift card more than once?",
        "a": "Yes. Tata CLiQ's terms say gift cards can be used multiple times."
      }
    ]
  },
  "tata-cliq-luxury": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Tata CLiQ Luxury gift card?",
        "a": "Online, on Tata CLiQ Luxury."
      },
      {
        "q": "Does a Tata CLiQ Luxury gift card work with Tata CLiQ Luxury's sale and offers?",
        "a": "Yes for brand-funded offers, except on gold or silver items such as jewellery and coins. The terms say it cannot be used along with Tata Neu coins."
      },
      {
        "q": "What can't I buy with a Tata CLiQ Luxury gift card?",
        "a": "Other gift cards."
      },
      {
        "q": "How many Tata CLiQ Luxury gift cards can I use in one order?",
        "a": "Up to 4 in one order."
      },
      {
        "q": "Can I use a Tata CLiQ Luxury gift card more than once?",
        "a": "Yes. The terms say gift cards can be used multiple times."
      }
    ]
  },
  "tattva-spa": {
    "questions": [
      {
        "q": "Where can I use a Tattva Spa gift card?",
        "a": "Online only, on tattvaspa.com. Tattva Spa's terms say it cannot be used offline."
      },
      {
        "q": "Can I use a Tattva Spa gift card more than once?",
        "a": "No. It is a one-time-use card, and any unused balance lapses."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹100 to ₹10,000 on Dealo."
      }
    ]
  },
  "tego": {
    "questions": [
      {
        "q": "Where can I use a TEGO gift card?",
        "a": "Online, on tego.fit."
      },
      {
        "q": "How many TEGO gift cards can I use in one order?",
        "a": "More than one. TEGO's terms say multiple gift vouchers can be used in one transaction."
      },
      {
        "q": "Can a TEGO gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "tgi-fridays": {
    "questions": [
      {
        "q": "Where can I use a TGI Friday's gift card?",
        "a": "At TGI Friday's restaurants. The terms say it cannot be used online."
      },
      {
        "q": "What can't I buy with a TGI Friday's gift card?",
        "a": "Meal combos."
      },
      {
        "q": "How many TGI Friday's gift cards can I use in one order?",
        "a": "More than one. The terms say multiple gift cards can be used in one bill."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹100 to ₹10,000 on Dealo."
      },
      {
        "q": "Can a TGI Friday's gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "the-bear-house": {
    "questions": [
      {
        "q": "Where can I use a Bear House gift card?",
        "a": "Online, on thebearhouse.com."
      },
      {
        "q": "What can't I buy with a Bear House gift card?",
        "a": "Other gift cards."
      },
      {
        "q": "How many The Bear House gift cards can I use in one order?",
        "a": "Several. The Bear House's terms say multiple e-gift cards can be used in a single order."
      },
      {
        "q": "Can I use a Bear House gift card more than once?",
        "a": "Yes. If your order costs less than the card, the terms say the rest stays on the same card for future use."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹500 to ₹20,000 on Dealo."
      },
      {
        "q": "Can I pay the rest of a Bear House order with cash on delivery?",
        "a": "Yes. If the order costs more than the card, the terms say the rest can be paid by credit card, debit card, net banking or cash on delivery."
      }
    ]
  },
  "the-man-company": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Man Company gift card?",
        "a": "Online only, on the The Man Company app or on themancompany.com."
      },
      {
        "q": "Does a Man Company gift card work with The Man Company's sale and offers?",
        "a": "Yes. The Man Company's terms say the gift card can be clubbed with discounts and offers on its website."
      },
      {
        "q": "Can a Man Company gift card be returned or refunded?",
        "a": "No. The terms say no returns and no refunds on gift cards."
      }
    ]
  },
  "tim-hortons": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Tim Hortons gift card?",
        "a": "At participating Tim Hortons outlets."
      },
      {
        "q": "Does a Tim Hortons gift card work with Tim Hortons' offers?",
        "a": "Yes. Tim Hortons' terms say the gift voucher can be clubbed with existing offers."
      }
    ]
  },
  "times-prime-lite": {
    "questions": [
      {
        "q": "How many Times Prime Lite gift cards can I use at once?",
        "a": "One per order."
      },
      {
        "q": "Can I use a Times Prime Lite gift card more than once?",
        "a": "No. The terms say the code can be used once per user."
      },
      {
        "q": "Can a Times Prime Lite membership be cancelled or refunded?",
        "a": "No. Once activated, the membership and its benefits cannot be transferred, cancelled or refunded."
      }
    ]
  },
  "timezone": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Timezone gift card?",
        "a": "Not online. Timezone's terms say it cannot be used online."
      },
      {
        "q": "Does a Timezone gift card work with Timezone's offers?",
        "a": "No. The terms say it cannot be clubbed with ongoing promotions or offers."
      },
      {
        "q": "How many Timezone gift cards can I use in one order?",
        "a": "One per order."
      },
      {
        "q": "Can a Timezone gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "tira": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Tira gift card?",
        "a": "On the Tira Beauty website and in Tira stores."
      },
      {
        "q": "Does a Tira gift card work with Tira's sale and offers?",
        "a": "No. Tira's terms say the gift card cannot be clubbed with any offers during purchase."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹500 to ₹50,000 on Dealo."
      },
      {
        "q": "Can a Tira gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "tods": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Tod's gift card?",
        "a": "In Tod's stores only. Tod's's terms say it is not redeemable at airport stores."
      },
      {
        "q": "Does a Tod's gift card work with Tod's's sale and offers?",
        "a": "No. Tod's's terms say the card can only be redeemed against full-priced merchandise."
      },
      {
        "q": "How many Tod's gift cards can I use in one order?",
        "a": "Several. Tod's's terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a Tod's gift card more than once?",
        "a": "No. Tod's's terms say it is a one-time-use card, so pick a card no bigger than your bill."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹50,000 on Dealo."
      },
      {
        "q": "Why is my Tod's gift card not working?",
        "a": "Check three things from Tod's's terms: you are paying in a Tod's store, not online or at an airport store; the items are full-priced, not on sale; and the card has not already been used once."
      }
    ]
  },
  "tory-burch": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Tory Burch gift card?",
        "a": "In Tory Burch stores only. Tory Burch's terms say it is not redeemable at airport stores."
      },
      {
        "q": "Does a Tory Burch gift card work with Tory Burch's sale and offers?",
        "a": "No. Tory Burch's terms say the card can only be redeemed against full-priced merchandise."
      },
      {
        "q": "How many Tory Burch gift cards can I use in one order?",
        "a": "Several. Tory Burch's terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a Tory Burch gift card more than once?",
        "a": "No. Tory Burch's terms say it is a one-time-use card, so pick a card no bigger than your bill."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹50,000 on Dealo."
      },
      {
        "q": "Why is my Tory Burch gift card not working?",
        "a": "Check three things from Tory Burch's terms: you are paying in a Tory Burch store, not online or at an airport store; the items are full-priced, not on sale; and the card has not already been used once."
      }
    ]
  },
  "tumi": {
    "questions": [
      {
        "q": "Where can I use a Tumi gift card?",
        "a": "In Tumi stores only, not online and not at airport stores. The card's terms say \"in-store use only\" and that it works on full-priced merchandise only."
      },
      {
        "q": "What can't I buy with a Tumi gift card?",
        "a": "Anything that is not full price. The terms say the card can only be used on full-priced merchandise."
      },
      {
        "q": "How many Tumi gift cards can I use in one order?",
        "a": "More than one. The terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a Tumi gift card more than once?",
        "a": "No. The terms say it is a one-time use gift card."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹10,000 on Dealo."
      }
    ]
  },
  "typsy-beauty": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Typsy Beauty gift card?",
        "a": "Online, only on typsybeauty.com."
      },
      {
        "q": "Does a Typsy Beauty gift card work with Typsy Beauty's sale and offers?",
        "a": "Yes. Typsy Beauty's terms say the gift voucher can be clubbed with existing offers."
      },
      {
        "q": "How many Typsy Beauty gift cards can I use in one order?",
        "a": "Up to 10 in one order."
      },
      {
        "q": "Can a Typsy Beauty gift card be converted to cash?",
        "a": "No. The balance cannot be exchanged for cash or moved to another e-Pay account."
      }
    ]
  },
  "uber": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use an Uber gift card?",
        "a": "Online, on Uber. The card is loaded into your Uber Wallet."
      },
      {
        "q": "Does an Uber gift card work with Uber's offers?",
        "a": "Yes. Uber's terms say all brand-funded offers can be clubbed during purchase."
      },
      {
        "q": "How many Uber gift cards can I add?",
        "a": "Several. Uber's terms say multiple gift cards can be added to an account, but at most ₹10,000 a month can be loaded into Uber Wallet."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹50 to ₹20,000 on Dealo."
      }
    ]
  },
  "urban-ladder": {
    "questions": [
      {
        "q": "Where can I use an Urban Ladder gift card?",
        "a": "Online, on Urban Ladder."
      },
      {
        "q": "How many Urban Ladder gift cards can I use in one order?",
        "a": "Up to 5. Urban Ladder's terms say up to 5 virtual cards can be clubbed in a single order."
      },
      {
        "q": "Can I use an Urban Ladder gift card more than once?",
        "a": "Yes. Urban Ladder's terms say the gift card can be used multiple times."
      },
      {
        "q": "Can an Urban Ladder gift card be cancelled or refunded?",
        "a": "No. Once issued, it can't be cancelled or refunded."
      }
    ]
  },
  "v-mart": {
    "questions": [
      {
        "q": "Where can I use a V-Mart gift card?",
        "a": "At all V-Mart and Unlimited stores across India."
      },
      {
        "q": "What can't I buy with a V-Mart gift card?",
        "a": "FMCG and kirana (grocery) items."
      },
      {
        "q": "How many V-Mart gift cards can I use in one order?",
        "a": "One voucher per order."
      },
      {
        "q": "Can I use a V-Mart gift card more than once?",
        "a": "No. V-Mart's terms say the gift card can be redeemed only once."
      }
    ]
  },
  "vaango": {
    "questions": [
      {
        "q": "Where can I use a Vaango gift card?",
        "a": "At listed Vaango restaurants in India."
      },
      {
        "q": "How many Vaango gift cards can I use in one order?",
        "a": "One voucher per order."
      },
      {
        "q": "Can a Vaango gift card be refunded as cash?",
        "a": "No. Vaango's terms say no cash refund is given against the card in any event, including if it is lost, stolen or expired."
      }
    ]
  },
  "valentino": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Valentino gift card?",
        "a": "In Valentino stores only. Valentino's terms say it is not redeemable at airport stores."
      },
      {
        "q": "Does a Valentino gift card work with Valentino's sale and offers?",
        "a": "No. Valentino's terms say the card can only be redeemed against full-priced merchandise."
      },
      {
        "q": "How many Valentino gift cards can I use in one order?",
        "a": "Several. Valentino's terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a Valentino gift card more than once?",
        "a": "No. Valentino's terms say it is a one-time-use card, so pick a card no bigger than your bill."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹50,000 on Dealo."
      },
      {
        "q": "Why is my Valentino gift card not working?",
        "a": "Check three things from Valentino's terms: you are paying in a Valentino store, not online or at an airport store; the items are full-priced, not on sale; and the card has not already been used once."
      }
    ]
  },
  "versace": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Versace gift card?",
        "a": "In Versace stores only. Versace's terms say it is not redeemable at airport stores."
      },
      {
        "q": "Does a Versace gift card work with Versace's sale and offers?",
        "a": "No. Versace's terms say the card can only be redeemed against full-priced merchandise."
      },
      {
        "q": "How many Versace gift cards can I use in one order?",
        "a": "Several. Versace's terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a Versace gift card more than once?",
        "a": "No. Versace's terms say it is a one-time-use card, so pick a card no bigger than your bill."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹50,000 on Dealo."
      },
      {
        "q": "Why is my Versace gift card not working?",
        "a": "Check three things from Versace's terms: you are paying in a Versace store, not online or at an airport store; the items are full-priced, not on sale; and the card has not already been used once."
      }
    ]
  },
  "victorias-secret": {
    "questions": [
      {
        "q": "Where can I use a Victoria's Secret gift card?",
        "a": "Only in stores: Aldo, Charles & Keith, Call It Spring, Beverly Hills Polo Club, Inglot, Victoria's Secret, Victoria's Secret Beauty, Bath & Body Works and R&B. The terms say it cannot be used online."
      },
      {
        "q": "How many Victoria's Secret gift cards can I use in one order?",
        "a": "More than one. The terms say several gift vouchers can be combined and added to your e-Pay balance."
      },
      {
        "q": "Can a Victoria's Secret gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "villeroy-and-boch": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Villeroy & Boch gift card?",
        "a": "In Villeroy & Boch stores only. Villeroy & Boch's terms say it is not redeemable at airport stores."
      },
      {
        "q": "Does a Villeroy & Boch gift card work with Villeroy & Boch's sale and offers?",
        "a": "No. Villeroy & Boch's terms say the card can only be redeemed against full-priced merchandise."
      },
      {
        "q": "How many Villeroy & Boch gift cards can I use in one order?",
        "a": "Several. Villeroy & Boch's terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a Villeroy & Boch gift card more than once?",
        "a": "No. Villeroy & Boch's terms say it is a one-time-use card, so pick a card no bigger than your bill."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹10,000 on Dealo."
      },
      {
        "q": "Why is my Villeroy & Boch gift card not working?",
        "a": "Check three things from Villeroy & Boch's terms: you are paying in a Villeroy & Boch store, not online or at an airport store; the items are full-priced, not on sale; and the card has not already been used once."
      }
    ]
  },
  "vitamin-haat": {
    "questions": [
      {
        "q": "Where can I use a Vitamin Haat gift card?",
        "a": "Online, on vitaminhaat.com."
      },
      {
        "q": "How many Vitamin Haat gift cards can I use in one order?",
        "a": "Up to 2. Vitamin Haat's terms say two vouchers can be clubbed in one bill."
      },
      {
        "q": "Can I use a Vitamin Haat gift card more than once?",
        "a": "No. It is a one-time-use card, and any unused balance lapses."
      }
    ]
  },
  "w-for-woman": {
    "questions": [
      {
        "q": "Where can I use a W gift card?",
        "a": "At W's exclusive brand outlets."
      },
      {
        "q": "How many W gift cards can I use in one order?",
        "a": "Several. W's terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a W gift card more than once?",
        "a": "No. W's terms say the gift voucher is valid in one transaction only."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹250 to ₹5,000 on Dealo."
      },
      {
        "q": "Can a W gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "wellbeing-nutrition": {
    "questions": [
      {
        "q": "Where can I use a Wellbeing Nutrition gift card?",
        "a": "Online, on wellbeingnutrition.com."
      },
      {
        "q": "Can I use a Wellbeing Nutrition gift card more than once?",
        "a": "Yes, after it is activated into Wellbeing Nutrition e-Pay. It is activated once, for its full value, and the e-Pay balance can then be used for several purchases."
      },
      {
        "q": "What if my order costs more than the gift card?",
        "a": "You pay the difference. Wellbeing Nutrition's terms say the extra amount is paid by the customer."
      }
    ]
  },
  "wendys": {
    "questions": [
      {
        "q": "Where can I use a Wendy's gift card?",
        "a": "Only on the EatSure app (iOS or Android). Wendy's's terms say you first add the gift card to your EatSure account."
      },
      {
        "q": "How many Wendy's gift cards can I use in one order?",
        "a": "One. The terms say multiple gift cards cannot be clubbed in one order, so buy a single card for the full amount."
      },
      {
        "q": "Can I use a Wendy's gift card more than once?",
        "a": "Yes. The terms say the EatSure gift card can be used multiple times until its value is used up."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹100 to ₹50,000 on Dealo."
      }
    ]
  },
  "west-elm": {
    "questions": [
      {
        "q": "Where can I use a West Elm gift card?",
        "a": "In West Elm stores only, not online and not at airport stores. The card's terms say \"in-store use only\" and that it works on full-priced merchandise only."
      },
      {
        "q": "What can't I buy with a West Elm gift card?",
        "a": "Anything that is not full price. The terms say the card can only be used on full-priced merchandise."
      },
      {
        "q": "How many West Elm gift cards can I use in one order?",
        "a": "More than one. The terms say multiple cards can be used in one transaction."
      },
      {
        "q": "Can I use a West Elm gift card more than once?",
        "a": "No. The terms say it is a one-time use gift card."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹50,000 on Dealo."
      }
    ]
  },
  "westside": {
    "questions": [
      {
        "q": "Where can I use a Westside gift card?",
        "a": "Only in Westside stores. Westside's terms say it cannot be redeemed for online purchases."
      },
      {
        "q": "What can't I buy with a Westside gift card?",
        "a": "Food from the food courts and cafes inside Westside stores, and online purchases."
      },
      {
        "q": "Can I use a Westside gift card more than once?",
        "a": "No. Westside's terms say it is a one-time use card and any unused balance will lapse."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹100 to ₹49,000 on Dealo."
      },
      {
        "q": "Why is my Westside gift card not working?",
        "a": "Westside's terms say a card can be used only 8 hours after it is activated, and only in Westside stores, not online."
      }
    ]
  },
  "whats-up-wellness": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a What's Up Wellness gift card?",
        "a": "Online, on whatsupwellness.in, for all products and services on the website."
      },
      {
        "q": "Does a What's Up Wellness gift card work with What's Up Wellness's sale and offers?",
        "a": "Yes, on top of the brand's website discounts. But the terms say only one code can be used with a brand offer: either the gift voucher or a promo code."
      },
      {
        "q": "How many What's Up Wellness gift cards can I use in one order?",
        "a": "One per order, so buy a single card for the amount you plan to spend."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹100 to ₹10,000 on Dealo."
      },
      {
        "q": "Can a What's Up Wellness gift card be cancelled?",
        "a": "No. The terms say it cannot be cancelled or blocked once issued."
      }
    ]
  },
  "wildcraft": {
    "questions": [
      {
        "q": "Where can I use a Wildcraft gift card?",
        "a": "Only at Wildcraft's company-owned stores."
      },
      {
        "q": "How many Wildcraft gift cards can I use in one order?",
        "a": "Up to 5. Wildcraft's terms say multiple vouchers can be used against one bill."
      },
      {
        "q": "Can I use a Wildcraft gift card during a sale?",
        "a": "Yes. Wildcraft's terms say gift vouchers can be used during the sale."
      }
    ]
  },
  "wonderchef": {
    "questions": [
      {
        "q": "Where can I use a Wonderchef gift card?",
        "a": "On Wonderchef.com, for products and services."
      },
      {
        "q": "How many Wonderchef gift cards can I use in one order?",
        "a": "More than one. Wonderchef's terms say multiple e-gift cards can be redeemed in the same bill."
      },
      {
        "q": "Can I use a Wonderchef gift card more than once?",
        "a": "No. It is a one-time use card, and any unused amount lapses, so pick a card no bigger than your order."
      }
    ]
  },
  "woodland": {
    "questions": [
      {
        "q": "Where can I use a Woodland gift card?",
        "a": "In Woodland's listed stores and on woodlandworldwide.com. Woodland's terms say once it is added to your e-Pay balance, it can no longer be used in stores."
      },
      {
        "q": "How many Woodland gift cards can I use?",
        "a": "Up to 3 in one bill."
      },
      {
        "q": "Can I use a Woodland gift card more than once?",
        "a": "Yes, after converting it into e-Pay. Woodland's terms say it can then be used partially."
      },
      {
        "q": "Can a Woodland gift card be refunded or returned?",
        "a": "No. Woodland's terms say there are no refunds and no returns on gift cards."
      }
    ]
  },
  "wow-chicken": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Wow! Chicken gift card?",
        "a": "At Wow! Chicken's listed outlets."
      },
      {
        "q": "Does a Wow! Chicken gift card work with Wow! Chicken's offers?",
        "a": "Yes. Wow! Chicken's terms say ongoing deals and discounts can be clubbed."
      },
      {
        "q": "How many Wow! Chicken gift cards can I use in one order?",
        "a": "Several. The terms say multiple gift cards can be combined."
      },
      {
        "q": "Can I use a Wow! Chicken gift card more than once?",
        "a": "No. It is a one-time-use card, and any balance left after the bill lapses."
      },
      {
        "q": "Can a Wow! Chicken gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "wow-china": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Wow! China gift card?",
        "a": "At Wow! China's listed outlets."
      },
      {
        "q": "Does a Wow! China gift card work with Wow! China's offers?",
        "a": "Yes. Wow! China's terms say ongoing deals and discounts can be clubbed."
      },
      {
        "q": "How many Wow! China gift cards can I use in one order?",
        "a": "Several. The terms say multiple gift cards can be combined."
      },
      {
        "q": "Can I use a Wow! China gift card more than once?",
        "a": "No. It is a one-time-use card, and any balance left after the bill lapses."
      },
      {
        "q": "Can a Wow! China gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "wow-momo": {
    "questions": [
      {
        "q": "Where can I use a Wow! Momo gift card?",
        "a": "At Wow! Momo outlets. Wow! Momo's terms say it cannot be used on the online website."
      },
      {
        "q": "How many Wow! Momo gift cards can I use in one order?",
        "a": "One. The terms say one voucher per invoice, so buy a single card for the full amount."
      },
      {
        "q": "Can I use a Wow! Momo gift card more than once?",
        "a": "No. It is a one-time-use card, and any unused balance lapses."
      }
    ]
  },
  "yatra": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Where can I use a Yatra gift card?",
        "a": "Online, on Yatra."
      },
      {
        "q": "Does a Yatra gift card work with Yatra's sale and offers?",
        "a": "No. Yatra's terms say no other offers can be clubbed while paying with this card."
      },
      {
        "q": "What can't I buy with a Yatra gift card?",
        "a": "Bus, rail, homestay and visa bookings."
      },
      {
        "q": "How many Yatra gift cards can I use in one order?",
        "a": "Up to 3 in one bill."
      }
    ]
  },
  "yatra-hotels": {
    "questions": [
      {
        "q": "Where can I use a Yatra Hotels & Holidays gift card?",
        "a": "Only on www.yatra.com, for booking hotels and holidays in India or abroad."
      },
      {
        "q": "How many Yatra Hotels & Holidays gift cards can I use in one order?",
        "a": "Up to 3 in one bill."
      },
      {
        "q": "Which amounts can I buy?",
        "a": "Any amount from ₹1,000 to ₹75,000 on Dealo."
      },
      {
        "q": "What happens if my Yatra booking fails after I apply the gift card?",
        "a": "Yatra's terms say the amount is refunded automatically to the same gift card."
      }
    ]
  },
  "zee5": {
    "questions": [
      {
        "q": "Where can I redeem a ZEE5 gift card?",
        "a": "On zee5.com and in the ZEE5 app."
      },
      {
        "q": "How many ZEE5 gift cards can I use at once?",
        "a": "One. The terms say only 1 gift voucher can be used in one transaction."
      },
      {
        "q": "Can I use a ZEE5 gift card more than once?",
        "a": "No. The terms say it can only be used once."
      }
    ]
  }
};
