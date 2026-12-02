/**
 * Questions people really type into Google about one shop's gift card (Google's own search suggestions, India, 2 Dec 2026), answered only from that card's own terms. A question the terms do not answer is left out, never guessed. 'replaces' names a general question (see GENERAL_IDS in seo/pageMeta.js) this shop's own answer takes the place of.
 *
 * Kept apart from shopPages.json so a rates rebuild never wipes it.
 */
export const SHOP_QUESTIONS = {
  "dominos": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "How many Domino's gift cards can I use in one order?",
        "a": "One. Domino's terms say: \"One Gift card can be used in a single transaction.\" Buy a single card for the full amount you plan to spend."
      },
      {
        "q": "Can I use a Domino's gift card at the outlet?",
        "a": "No. The card is accepted only on the Domino's India mobile app. Domino's terms say it cannot be redeemed directly at Domino's outlets."
      },
      {
        "q": "Can a Domino's gift card be used with Domino's offers?",
        "a": "Yes. Domino's terms say the gift card can be clubbed with existing offers, except on block-out dates Domino's announces on its website."
      },
      {
        "q": "Can I use part of a Domino's gift card now and keep the rest?",
        "a": "The card is activated once, for its full value, into Domino's e-Pay. Partial activation is not allowed and the card cannot be reloaded."
      },
      {
        "q": "Can a Domino's gift card be converted to cash?",
        "a": "No. The terms say the balance cannot be exchanged for cash or moved to another e-Pay account."
      }
    ]
  },
  "myntra": {
    "questions": [
      {
        "q": "How many Myntra gift cards can I use in one order?",
        "a": "Up to 15. Myntra's terms say up to 15 virtual cards can be clubbed in a single order."
      },
      {
        "q": "Can a Myntra gift card be used more than once?",
        "a": "Yes. It can be used on several orders as long as it still has a balance."
      },
      {
        "q": "Can I buy gold coins with a Myntra gift card?",
        "a": "No. Gold and silver coins and fine jewellery are left out, and the card cannot buy other gift cards."
      },
      {
        "q": "Can I pay the rest of a Myntra order with cash on delivery?",
        "a": "No. If the order costs more than the card, Myntra's terms say the rest must be paid by credit card, debit card or net banking. Cash on delivery cannot pay the balance."
      },
      {
        "q": "What happens to the gift card money if I cancel a Myntra order?",
        "a": "It goes back to the gift card it came from, not to your cashback account."
      }
    ]
  },
  "swiggy": {
    "questions": [
      {
        "q": "Can a Swiggy gift card be used more than once?",
        "a": "Yes. It can be used on several orders as long as it still has a balance."
      },
      {
        "q": "Can I add more than one Swiggy gift card?",
        "a": "Yes. Swiggy's terms say multiple gift cards can be added to one account."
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
        "q": "Can I use a Nykaa gift card in a Nykaa store?",
        "a": "Yes, online and in Nykaa stores. In a store, Nykaa's terms say the card is not applied if the bill is smaller than the card's value, so pick a card no bigger than your bill."
      },
      {
        "q": "Can a Nykaa gift card be used more than once?",
        "a": "Yes. Nykaa's terms say the gift card can be used multiple times."
      },
      {
        "q": "How many Nykaa gift cards can I use in one order?",
        "a": "One per order. Buy a single card for the amount you plan to spend."
      },
      {
        "q": "Can I buy gold coins or jewellery with a Nykaa gift card?",
        "a": "No. Gold and silver coins and bars, jewellery, cross-border products and other gift cards are left out."
      }
    ]
  },
  "amazon-prime": {
    "questions": [
      {
        "q": "Can an Amazon Prime gift card be used for shopping on Amazon?",
        "a": "No. It is a one-time-use card that pays for the Prime annual membership. It also does not work on the Amazon Business marketplace."
      },
      {
        "q": "I already have Prime voucher balance. Can I add this card?",
        "a": "Not yet. The terms say that if your Amazon account already has Prime voucher balance, you cannot add the annual membership card until that balance is used up."
      },
      {
        "q": "Can an Amazon Prime gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  },
  "flipkart": {
    "questions": [
      {
        "q": "Can a Flipkart gift card be used for flight booking?",
        "a": "No. Flipkart's terms say the gift card can't be used on flights."
      },
      {
        "q": "What can't I buy with a Flipkart gift card?",
        "a": "Flights, other Flipkart gift cards and Flipkart First subscriptions."
      },
      {
        "q": "How much Flipkart gift card can I buy?",
        "a": "Up to ₹10,000 in one card. Across 30 days, Flipkart allows up to 100 gift cards worth up to ₹1,00,000 in total; anything beyond that is cancelled."
      },
      {
        "q": "Does a Flipkart gift card work with Flipkart's own offers?",
        "a": "Yes. Flipkart's terms say all brand-funded offers can be clubbed with the gift card."
      }
    ]
  },
  "croma": {
    "questions": [
      {
        "q": "Can a Croma gift card be used in a Croma store?",
        "a": "Yes. The card works both on croma.com and in Croma stores."
      },
      {
        "q": "How many Croma gift cards can I use in one order?",
        "a": "Up to 5. Croma's terms say up to 5 virtual cards can be clubbed in a single order."
      },
      {
        "q": "Can I use a Croma gift card with Tata NeuCoins?",
        "a": "No. Croma's terms say brand offers can be clubbed, but the gift card cannot be used along with Tata Neu coins."
      },
      {
        "q": "What happens to the gift card money if I return something to Croma?",
        "a": "The part of the bill the gift card paid is refunded in proportion to what the card contributed to the sale."
      }
    ]
  },
  "zomato": {
    "questions": [
      {
        "q": "Can a Zomato gift card be used for dining out?",
        "a": "No. Zomato's terms say it cannot be used for dineout, meaning paying at a restaurant. It works on Zomato orders."
      },
      {
        "q": "How much Zomato gift card money can I add in a month?",
        "a": "Up to ₹25,000 a month can be loaded into Zomato Money. A card can sometimes take 24 hours to activate."
      },
      {
        "q": "Can I add more than one Zomato gift card?",
        "a": "Yes, several at once. Zomato uses the card that expires first on your next order."
      },
      {
        "q": "Can a Zomato gift card be used more than once?",
        "a": "Yes. It can be used on several orders until the balance runs out."
      }
    ]
  },
  "ajio": {
    "replaces": [
      "club"
    ],
    "questions": [
      {
        "q": "Can I buy gold coins with an AJIO gift card?",
        "a": "No. Fine jewellery and gold and silver coins are left out."
      },
      {
        "q": "Can an AJIO gift card be used on H&M products?",
        "a": "No. AJIO's terms say the gift card does not apply to H&M branded products."
      },
      {
        "q": "How many AJIO gift cards can I use in one order?",
        "a": "Up to 4 in one order, and one card can be used across several purchases."
      },
      {
        "q": "Does an AJIO gift card pay the delivery and platform fee?",
        "a": "No. AJIO's terms say those fees cannot be paid with the gift card."
      },
      {
        "q": "Can an AJIO gift card be cancelled or refunded?",
        "a": "No. Once bought, it cannot be cancelled or refunded."
      }
    ]
  }
};
