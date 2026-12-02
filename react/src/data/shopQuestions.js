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
 * the place of. Kept apart from shopPages.json so a rates rebuild never wipes it.
 */
export const SHOP_QUESTIONS = {
  dominos: {
    replaces: ['club'],
    questions: [
      { q: "Where can I use a Domino's gift card?", a: "Only on the Domino's India mobile app. Domino's terms say it cannot be redeemed directly at Domino's outlets." },
      { q: "Does a Domino's gift card work with Domino's offers?", a: "Yes. Domino's terms say the gift card can be clubbed with existing offers, except on block-out dates Domino's announces on its website." },
      { q: "How many Domino's gift cards can I use in one order?", a: "One. Domino's terms say one gift card can be used in a single transaction, so buy a single card for the full amount." },
      { q: "Can I use a Domino's gift card more than once?", a: "The card is activated once, for its full value, into Domino's e-Pay, and that balance pays your orders. Partial activation is not allowed and the card cannot be reloaded." },
      { q: "Which amounts can I buy?", a: "Any amount from ₹100 to ₹10,000 on Dealo." },
      { q: "Why is my Domino's gift card not working?", a: "Check three things from Domino's terms: you are paying in the Domino's India app, not at an outlet; the card has not already been activated into e-Pay; and today is not a block-out date Domino's has announced." },
      { q: "Can a Domino's gift card be converted to cash?", a: "No. The balance cannot be exchanged for cash or moved to another e-Pay account." }
    ]
  },
  myntra: {
    replaces: ['club'],
    questions: [
      { q: "Where can I use a Myntra gift card?", a: "Online, on the Myntra app or website. Add it under Payments & Currencies → Gift cards, then pick it at checkout." },
      { q: "Does a Myntra gift card work with Myntra's sale and offers?", a: "Yes. Myntra's terms say all brand-funded offers can be clubbed during purchase." },
      { q: "What can't I buy with a Myntra gift card?", a: "Gold and silver coins, fine jewellery, and other gift cards." },
      { q: "How many Myntra gift cards can I use in one order?", a: "Up to 15. Myntra's terms say up to 15 virtual cards can be clubbed in a single order." },
      { q: "Can I use a Myntra gift card more than once?", a: "Yes, on several orders, as long as it still has a balance." },
      { q: "Which amounts can I buy?", a: "Any amount from ₹10 to ₹10,000 on Dealo." },
      { q: "Can I pay the rest of a Myntra order with cash on delivery?", a: "No. If the order costs more than the card, Myntra's terms say the rest must be paid by credit card, debit card or net banking." }
    ]
  },
  swiggy: {
    questions: [
      { q: "Where can I use a Swiggy gift card?", a: "Online, on Swiggy orders. Several gift cards can be added to one Swiggy account." },
      { q: "Can I use a Swiggy gift card more than once?", a: "Yes, on several orders, as long as it still has a balance." },
      { q: "Does a Swiggy gift card pay delivery fees and taxes?", a: "Yes. Swiggy's terms say the amount covers taxes, packing charges and delivery fees." }
    ]
  },
  nykaa: {
    questions: [
      { q: "Where can I use a Nykaa gift card?", a: "Online and in Nykaa stores. In a store, Nykaa's terms say the card is not applied if the bill is smaller than the card's value, so pick a card no bigger than your bill." },
      { q: "What can't I buy with a Nykaa gift card?", a: "Gold and silver coins and bars, jewellery, cross-border products and other gift cards." },
      { q: "How many Nykaa gift cards can I use in one order?", a: "One per order, so buy a single card for the amount you plan to spend." },
      { q: "Can I use a Nykaa gift card more than once?", a: "Yes. Nykaa's terms say the gift card can be used multiple times." },
      { q: "Which amounts can I buy?", a: "Any amount from ₹250 to ₹10,000 on Dealo." }
    ]
  },
  'amazon-prime': {
    questions: [
      { q: "What can I use an Amazon Prime gift card for?", a: "Only the Amazon Prime membership. It is a one-time-use card, and it does not work on the Amazon Business marketplace." },
      { q: "How many Amazon Prime gift cards can I use at once?", a: "One. The terms say only one gift card can be used in one transaction." },
      { q: "Why can't I add my Amazon Prime gift card?", a: "If your Amazon account already has Prime voucher balance, the terms say you cannot add the annual membership card until that balance is used up." },
      { q: "Can an Amazon Prime gift card be cancelled or refunded?", a: "No. Once bought, it cannot be cancelled or refunded." }
    ]
  },
  flipkart: {
    replaces: ['club'],
    questions: [
      { q: "Where can I use a Flipkart gift card?", a: "Online, on Flipkart. Flipkart's terms say it can't be used on flights." },
      { q: "Does a Flipkart gift card work with Flipkart's sale and offers?", a: "Yes. Flipkart's terms say all brand-funded offers can be clubbed during purchase." },
      { q: "What can't I buy with a Flipkart gift card?", a: "Flights, other Flipkart gift cards and Flipkart First subscriptions." },
      { q: "Which amounts can I buy?", a: "Any amount from ₹50 to ₹10,000 in one card. Across 30 days, Flipkart allows up to 100 gift cards worth up to ₹1,00,000 in total; anything beyond that is cancelled." }
    ]
  },
  croma: {
    replaces: ['club'],
    questions: [
      { q: "Where can I use a Croma gift card?", a: "On croma.com and in Croma stores." },
      { q: "Does a Croma gift card work with Croma's offers?", a: "Yes, Croma's terms say all brand-funded offers can be clubbed. It cannot be used along with Tata Neu coins." },
      { q: "How many Croma gift cards can I use in one order?", a: "Up to 5. Croma's terms say up to 5 virtual cards can be clubbed in a single order." },
      { q: "Can I use a Croma gift card more than once?", a: "Yes, as long as it still has a balance. Croma suggests buying a card for about the amount you plan to spend." },
      { q: "Which amounts can I buy?", a: "Any amount from ₹500 to ₹10,000 on Dealo." },
      { q: "What happens to the gift card money if I return something?", a: "The refund matches what the gift card contributed to the sale." }
    ]
  },
  zomato: {
    replaces: ['club'],
    questions: [
      { q: "Where can I use a Zomato gift card?", a: "On Zomato delivery orders. Zomato's terms say it cannot be used for dineout, meaning paying at a restaurant." },
      { q: "Does a Zomato gift card work with Zomato's offers?", a: "Brand-funded offers, yes. Zomato's terms say offers tied to a credit card, debit card or other payment mode cannot be clubbed." },
      { q: "How many Zomato gift cards can I add?", a: "Several at once. Zomato spends the card that expires first, and up to ₹25,000 a month can be loaded into Zomato Money." },
      { q: "Can I use a Zomato gift card more than once?", a: "Yes, on several orders until the balance runs out." },
      { q: "Which amounts can I buy?", a: "Any amount from ₹1,001 to ₹50,000 on Dealo." },
      { q: "Why is my Zomato gift card not working?", a: "Zomato's terms say a card can take up to 24 hours to activate, and it does not work for paying at a restaurant." }
    ]
  },
  ajio: {
    replaces: ['club'],
    questions: [
      { q: "Where can I use an AJIO gift card?", a: "Online, on AJIO. AJIO's terms say it does not apply to H&M branded products." },
      { q: "Does an AJIO gift card work with AJIO's sale and offers?", a: "Yes. AJIO's terms say all brand-funded offers can be clubbed during purchase." },
      { q: "What can't I buy with an AJIO gift card?", a: "Fine jewellery, gold and silver coins, H&M products and other gift cards. Delivery and platform fees also can't be paid with it." },
      { q: "How many AJIO gift cards can I use in one order?", a: "Up to 4 in one order." },
      { q: "Can I use an AJIO gift card more than once?", a: "Yes. AJIO's terms say a gift card can be used to make multiple purchases." },
      { q: "Which amounts can I buy?", a: "Any amount from ₹50 to ₹50,000 on Dealo." },
      { q: "Can an AJIO gift card be cancelled or refunded?", a: "No. Once bought, it cannot be cancelled or refunded." }
    ]
  }
};
