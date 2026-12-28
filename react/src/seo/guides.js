/**
 * Guides (/guides/<slug>/): answers to the questions people type into Google
 * and ask AI chats, from Google's own India search suggestions (18 Nov 2026):
 * "how to buy flipkart gift card at discount", "can i buy gift cards at a
 * discount", "is it safe to buy gift card online", "is buyhatke gift card legit".
 *
 * Owner's rule (18 Nov 2026): no seller-vs-seller comparison. Guides explain
 * the method and show today's rates; they never rank sellers against Dealo.
 *
 * Read by GuidePage.jsx and scripts/prerender.mjs (relative imports only).
 * Rates come from shopPages.json, so they move with every rebuild.
 */
import { SITE_NAME, SITE_URL, isSubscription, pct, planPrices, shownPct } from './pageMeta.js';
import { CATEGORIES, categoryShops, inr, payOn } from './categories.js';
import { MIN_MOVE, rateChanges } from './rateChanges.js';

const topShops = (shopPages, n) =>
  [...shopPages].filter((s) => shownPct(s) && !isSubscription(s)).sort((a, b) => shownPct(b) - shownPct(a)).slice(0, n);

const bySlug = (shopPages, slug) => shopPages.find((s) => s.slug === slug);

function example(shopPages) {
  const s = bySlug(shopPages, 'myntra') || topShops(shopPages, 1)[0];
  const r = shownPct(s);
  return { shop: s, rate: r, pay: inr(payOn(r)) };
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
/** "2026-11-23" → "23 November 2026". */
const niceDate = (iso) => {
  const [y, m, d] = String(iso).split('-').map(Number);
  return y && m && d ? `${d} ${MONTHS[m - 1]} ${y}` : String(iso);
};

/** When the Reddit threads behind the Reddit guide were last read. */
const REDDIT_READ = 'November 2026';

const names = (shops) => shops.map((s) => `${s.name} (${pct(shownPct(s))})`).join(', ');

/** Today's figures for the main guide, all counted from shopPages.json. */
function figures(shopPages) {
  const rated = shopPages.filter((s) => shownPct(s));
  const low = rated.filter((s) => shownPct(s) < 3).sort((a, b) => shownPct(a) - shownPct(b));
  return {
    total: rated.length,
    high: rated.filter((s) => shownPct(s) >= 8).length,
    low,
    onlineOnly: rated.filter((s) => s.online && !s.offline).length,
    storeOnly: rated.filter((s) => !s.online && s.offline),
    both: rated.filter((s) => s.online && s.offline).length,
    // What the shops' own rules say, for the Reddit guide.
    noClub: shopPages.filter((s) => s.canClub === false).length,
    club: shopPages.filter((s) => s.canClub === true).length,
    oneCard: shopPages.filter((s) => s.stack === 'One voucher per order').length,
    singleUse: shopPages.filter((s) => s.multiUse === false).length,
    multiUse: shopPages.filter((s) => s.multiUse === true).length,
    checked: niceDate(shopPages.map((s) => s.checked).sort().pop()),
    // The year the rates were last checked: turns to 2027 by itself with the first rebuild of January.
    year: String(shopPages.map((s) => s.checked).sort().pop()).slice(0, 4),
    // One row per kind of shop: how many, and today's biggest and smallest.
    byType: CATEGORIES.map((c) => {
      const shops = categoryShops(c, shopPages);
      if (!shops.length) return null;
      const best = shops[0];
      const least = shops[shops.length - 1];
      return {
        href: `/gift-cards/${c.slug}/`,
        label: c.name,
        count: shops.length,
        best: `${best.name} ${pct(shownPct(best))}`,
        least: `${least.name} ${pct(shownPct(least))}`,
      };
    }).filter(Boolean),
  };
}


/** Black Friday is the day after the fourth Thursday of November. Returns the
 * day of the month for Black Friday and for the Cyber Monday after it. */
function blackFriday(year) {
  const firstDay = new Date(Date.UTC(Number(year), 10, 1)).getUTCDay(); // 0 = Sunday
  const fri = 1 + ((4 - firstDay + 7) % 7) + 21 + 1;
  const mon = fri + 3;
  return { friday: `${fri} November ${year}`, monday: mon <= 30 ? `${mon} November ${year}` : `${mon - 30} December ${year}` };
}

/** Today's figures for the Black Friday guide: shops whose card works online. */
const STREAMING = ['amazon-prime', 'sonyliv', 'zee5', 'hoichoi', 'gaana', 'lionsgate-play'];

function saleFigures(shopPages) {
  const online = shopPages
    .filter((s) => s.online && shownPct(s) && !isSubscription(s))
    .sort((a, b) => shownPct(b) - shownPct(a));
  const pick = (catSlug, n) => {
    const cat = CATEGORIES.find((c) => c.slug === catSlug);
    // Under 3% belongs in "adds very little", not in a "biggest" list.
    return cat ? online.filter((s) => cat.shops.includes(s.slug) && shownPct(s) >= 3).slice(0, n) : [];
  };
  return {
    online,
    five: online.filter((s) => shownPct(s) >= 5).length,
    withOffers: online.filter((s) => s.canClub === true),
    noOffers: online.filter((s) => s.canClub === false).length,
    fashion: pick('fashion', 8),
    electronics: pick('electronics', 8),
    beauty: pick('beauty-jewellery', 8),
    food: pick('food', 8),
    gifts: pick('gifts-kids-health', 8),
    home: pick('home', 8),
    // Added 5 Dec 2026 for Christmas: movie tickets and streaming plans are
    // gifts too. Streaming plans are left out of `online` on purpose (they
    // buy a plan, not shopping), so they are picked here on their own.
    movies: pick('movies', 6),
    // Entertainment plans only (not Swiggy One or Mint), Prime first: the
    // gift people think of, then the rest by size of discount.
    streaming: shopPages
      .filter((s) => s.online && s.hubble && isSubscription(s) && s.hubble.pct >= 3 && STREAMING.includes(s.slug))
      .sort((a, b) => (b.slug === 'amazon-prime') - (a.slug === 'amazon-prime') || b.hubble.pct - a.hubble.pct)
      .slice(0, 6),
  };
}

/** "2026-11-09" → "November". */
const monthOf = (iso) => MONTHS[Number(String(iso).split('-')[1]) - 1];

/**
 * /guides/gift-card-discount-changes-india/: how the discounts moved since
 * the end of August. Every sentence is counted from rateChanges(), so it
 * stays true when the prices are re-read; none of it names a seller.
 */
/**
 * Republic Day guide (12 Dec 2026), same job as the Christmas guide for the
 * 26 January sales. Like it, it names no sale and no sale price: only Dealo's
 * own checked gift card rates, which change every morning. The year is the
 * next 26 January after the rates were read.
 */
function republicDayGuide(shopPages) {
  const sale = saleFigures(shopPages);
  const ex = example(shopPages);
  const f = figures(shopPages);
  const last = String(shopPages.map((s) => s.checked).sort().pop());
  const year = Number(last.slice(0, 4)) + (Number(last.slice(5, 7)) === 12 ? 1 : 0);
  return {
    slug: 'republic-day-gift-card-discounts-india',
    title: `Republic Day ${year} sale: pay less with a gift card at ${sale.online.length} Indian shops`,
    description: `Republic Day sales: pay the shop with its own discounted gift card. A ₹5,000 ${ex.shop.name} order costs ${inr(payOn(ex.rate, 5000))}. ${sale.online.length} online shops, checked ${f.checked}.`,
    heading: `Republic Day ${year} sales: take a little more off`,
    intro: 'A sale lowers the price at the shop. A gift card lowers what you pay the shop. You can do both where the shop allows it.',
    sections: [
      {
        h: 'The short answer',
        p: [
          `Republic Day is on 26 January ${year}. At the sale price, a discounted gift card for that shop takes a little more off, because you buy the card for less than its value and pay the shop with it.`,
          `Dealo checked the gift card price at ${sale.online.length} Indian shops whose card works online, on ${f.checked}. At ${sale.five} of them the card costs at least 5% less than its value. Today a ₹5,000 ${ex.shop.name} order paid with a gift card costs ${inr(payOn(ex.rate, 5000))}.`,
        ],
      },
      {
        h: 'How to use it in a sale',
        ol: [
          'Add what you want to the shop’s cart at the sale price and note the total.',
          'Search the shop on getdealo.in and buy its gift card for that amount. You pay less than the card’s value.',
          'Go back to the shop’s checkout, choose “gift card” as the payment method and enter the code.',
        ],
      },
      { h: 'Fashion: biggest gift card discounts today', shops: sale.fashion.map((s) => s.slug) },
      { h: 'Electronics: biggest gift card discounts today', shops: sale.electronics.map((s) => s.slug) },
      { h: 'Home and decor: biggest gift card discounts today', shops: sale.home.map((s) => s.slug) },
      { h: 'Beauty and jewellery: biggest gift card discounts today', shops: sale.beauty.map((s) => s.slug) },
      {
        h: 'Check this before you buy the card',
        p: [
          `Not every shop lets you use a gift card together with a sale or another offer. Of the ${sale.online.length} online shops, ${sale.withOffers.length} say the card works with other offers and ${sale.noOffers} say it does not. The rest do not say. Each shop page shows which.`,
          'A coupon code or a bank card offer may switch off when you pay with a gift card. If the bank offer is bigger than the gift card discount, take the bank offer.',
          'A gift card usually cannot be returned or turned back into money, and a refund for a returned order usually comes back as store credit. Buy the card only for an order you are about to place.',
          'Sale prices and sale dates are the shop’s to set and change. Look at the shop’s own page for them.',
        ],
        next: { text: 'How long each shop’s gift card lasts', href: '/guides/do-gift-cards-expire-in-india/' },
      },
      {
        h: 'Where a gift card adds very little',
        p: [`The biggest shops give the least: ${names(f.low)}. For those, the bank offer on their own payment page is often worth more.`],
      },
    ],
    note: `Disclosure: Dealo sells gift cards itself, issued through Hubble, an official gift card issuer. This page shows gift card prices only, read on ${f.checked}. It does not say which shops are running a sale or what their sale prices are. Rates change often, so check the shop’s page before you pay.`,
    faqs: [
      {
        q: `Can I use a gift card in the Republic Day ${year} sale?`,
        a: `At many shops, yes: the gift card is a way to pay, so it pays whatever price the shop shows. Of ${sale.online.length} online shops checked, ${sale.withOffers.length} say the card works with other offers and ${sale.noOffers} say it does not. Check the shop’s page first.`,
      },
      {
        q: 'Which shops give the biggest extra discount with a gift card?',
        a: `Among shops whose card works online, today’s biggest are ${names(sale.online.slice(0, 5))}.`,
      },
      {
        q: 'Is a gift card or a bank card offer better in a sale?',
        a: 'Compare the two for your order. A gift card discount is the same on any amount and with any bank. A bank offer is often bigger but has a minimum spend and a cap, and may not work together with a gift card.',
      },
      {
        q: 'Do gift card discounts go up during the Republic Day sale?',
        a: `Gift card prices change through the year for their own reasons, so do not count on a rise or fall. The numbers on this page are the prices on ${f.checked}.`,
      },
    ],
  };
}

/**
 * How long each shop's gift card lasts, read from the shop's own terms that
 * the issuer lists for Dealo's card (shopPages[].hubble.terms). Only the
 * sentence that says "valid"/"validity" counts; if a shop's terms give two
 * different lengths, it goes under "not clear" instead of a guess.
 */
function validityOf(shop) {
  const lengths = new Set();
  for (const t of shop.hubble?.terms || []) {
    if (!/\bvalid/i.test(t) || /invalid/i.test(t)) continue;
    const m = t.match(/(\d+)[\s-]*(year|month|day)s?/i);
    if (!m) continue;
    const n = Number(m[1]);
    // "180 days" is written by some shops for six months.
    lengths.add(/year/i.test(m[2]) ? n * 12 : /day/i.test(m[2]) ? Math.round(n / 30) : n);
  }
  return lengths.size === 1 ? [...lengths][0] : null;
}

function expiryGuide(shopPages) {
  const sold = shopPages.filter((s) => s.hubble && shownPct(s));
  const groups = new Map();
  const unclear = [];
  for (const s of sold) {
    const m = validityOf(s);
    if (m === null) unclear.push(s);
    else groups.set(m, [...(groups.get(m) || []), s]);
  }
  const label = (m) => (m % 12 === 0 ? `${m / 12} year${m === 12 ? '' : 's'}` : `${m} months`);
  const order = [...groups.keys()].sort((a, b) => b - a);
  const list = (shops) => shops.map((s) => s.name).sort((a, b) => a.localeCompare(b)).join(', ');
  const checked = niceDate(shopPages.map((s) => s.checked).sort().pop());
  const biggest = order.map((m) => `${groups.get(m).length} say ${label(m)}`).join(', ');
  const longest = order[0];
  return {
    slug: 'do-gift-cards-expire-in-india',
    title: 'Do gift cards expire in India? How long each shop’s card lasts',
    description: `Yes, shop gift cards expire. Of ${sold.length} shops, ${biggest}. Each shop’s own wording, read ${checked}.`,
    heading: 'Do gift cards expire in India?',
    intro: 'Yes. Almost every shop’s gift card has an end date, and it is set by the shop, not by the seller. Here is what each shop’s own terms say.',
    sections: [
      {
        h: 'The short answer',
        p: [
          `Gift cards do expire. Of the ${sold.length} shops whose card Dealo sells, ${biggest}. ${unclear.length ? `${unclear.length} do not give one clear length in the terms we read.` : ''}`.trim(),
          'The length comes from the shop’s own terms for that card. Most terms do not say whether the count starts when the card is issued or when you first use it, so look for the end date shown with your code and use the card well before it.',
        ],
      },
      ...order.map((m) => ({
        h: `Valid for ${label(m)} (${groups.get(m).length} shops)`,
        p: [list(groups.get(m))],
      })),
      ...(unclear.length
        ? [
            {
              h: 'Not clear from the terms',
              p: [`${list(unclear)}. For these, check the card’s own terms before you buy.`],
            },
          ]
        : []),
      {
        h: 'What to do about it',
        ol: [
          'Buy the card close to when you will use it. A card for an order you are about to place never has time to expire.',
          'Note the end date when the code arrives, and redeem it on the shop’s site or app soon after.',
          'Use the whole amount in one go where you can. Some shops let you use the balance in parts and some do not; each shop page on Dealo says which.',
        ],
      },
      {
        h: 'Where the length comes from',
        p: [
          `Dealo reads each shop’s card terms as the issuer lists them and shows them on the shop’s page. The lengths above are those words, read on ${checked}. Shops can change their terms, so the shop’s own page and the card are the final word.`,
        ],
      },
    ],
    note: `Disclosure: Dealo sells gift cards itself, issued through Hubble, an official gift card issuer. This page reports each shop’s own terms as listed for the card, read on ${checked}. It is not legal advice.`,
    faqs: [
      {
        q: 'Do gift cards expire in India?',
        a: `Yes. Of the ${sold.length} shops whose card Dealo sells, ${biggest}${unclear.length ? `, and ${unclear.length} do not give one clear length` : ''}. The shop sets it.`,
      },
      {
        q: 'How long are gift cards valid?',
        a: `Most are valid for ${label(longest)} or ${label(order[order.length - 1])}. The exact length is in each shop’s terms and on its Dealo page.`,
      },
      {
        q: 'What happens to the money on an expired gift card?',
        a: 'That depends on the shop. Some shops say in their terms that an unused balance lapses. Use the card before the end date, and ask the shop in writing before it passes if you need more time.',
      },
      {
        q: 'Does the validity start when I buy the card or when I first use it?',
        a: 'Most shops’ terms do not say. Look for the end date shown with your code, and assume it counts from the day you buy.',
      },
    ],
  };
}

/**
 * /guides/use-gift-card-with-bank-card-offer/ (14 Dec 2026): the question "can I
 * use a gift card and a bank card offer together?" Answered only from what the
 * shops' own card terms say (canClub, and the "balance paid by card" line), plus
 * today's gift card price. It never states a bank's offer: those are the bank's
 * to set, and cashback is never counted as a saving.
 */
function bankOfferGuide(shopPages) {
  const sale = saleFigures(shopPages);
  const ex = example(shopPages);
  const checked = niceDate(shopPages.map((s) => s.checked).sort().pop());
  const online = sale.online;
  const withOffers = online.filter((s) => s.canClub === true);
  const noOffers = online.filter((s) => s.canClub === false);
  const unsaid = online.length - withOffers.length - noOffers.length;
  const partPay = online.filter((s) => (s.hubble?.terms || []).some((t) => /balance|remaining|shortfall|difference/i.test(t) && /(paid|pay)/i.test(t)));
  // Well-known shops first, so the examples are ones readers recognise.
  const KNOWN = ['myntra', 'ajio', 'nykaa', 'amazon', 'flipkart', 'croma', 'dominos', 'pvr', 'lenskart', 'tata-cliq', 'bigbasket', 'decathlon', 'makemytrip', 'yatra', 'cleartrip', 'jiomart', 'cinepolis', 'goibibo-hotels'];
  const rank = (s) => (KNOWN.includes(s.slug) ? KNOWN.indexOf(s.slug) : 99);
  const known = (shops) => [...shops].sort((a, b) => rank(a) - rank(b));
  const list = (shops, n) => known(shops).slice(0, n).map((s) => s.name).join(', ');
  const low = figures(shopPages).low;
  return {
    slug: 'use-gift-card-with-bank-card-offer',
    title: 'Can you use a gift card with a bank card offer in India?',
    description: `Of ${online.length} online shops, ${withOffers.length} say their gift card works with other offers and ${noOffers.length} say it does not. How to pick the cheaper way to pay, from the shops’ own terms, read ${checked}.`,
    heading: 'Can you use a gift card with a bank card offer?',
    intro: 'It depends on the shop, and the shop’s own card terms say which. Here is what they say, and how to work out which way costs you less.',
    answer: `Usually no. A bank card offer needs the payment to be made with that bank card, and a gift card payment charges no card. Two exceptions: the shop’s own offers (${withOffers.length} of ${online.length} shops say their gift card works with other offers), and a bill where the gift card covers only part and the rest goes on a card.`,
    sections: [
      {
        h: 'What the shops’ own terms say',
        p: [
          `Dealo read the card terms for ${online.length} shops whose gift card works online. ${withOffers.length} say the card can be used together with other offers, ${noOffers.length} say no other offer can be clubbed with it, and ${unsaid} do not say.`,
          'A bank card offer is a different thing from a shop offer. It is the bank’s offer, on a bank card payment. When a gift card pays the whole bill, no bank card is charged, so a bank card offer has nothing to attach to. The bank offer only has a chance when part of the bill is paid with the card.',
        ],
      },
      {
        h: 'Shops that say the gift card works with other offers',
        p: [`Examples: ${list(withOffers, 12)}. The shop’s page on Dealo shows its own wording.`],
        shops: known(withOffers).slice(0, 8).map((s) => s.slug),
      },
      {
        h: 'Shops that say no other offer can be used with the gift card',
        p: [`Examples: ${list(noOffers, 12)}. At these shops, choose either the gift card or the other offer for an order.`],
      },
      {
        h: 'How to pick the cheaper way, step by step',
        ol: [
          'At the shop’s checkout, note the total you would pay with your usual card or UPI, and note any bank offer it shows for you (minimum order, maximum saving, dates).',
          `Work out the gift card saving. Today a ₹5,000 ${ex.shop.name} order paid with a gift card costs ${inr(payOn(ex.rate, 5000))}, because the card costs less than its value. The saving is the same on any bank and any amount.`,
          'Compare the two numbers in rupees, not percentages. Count only money off the price. Cashback that comes later is not a saving here.',
          'If the bank offer is clearly bigger and has no conflict with your order, take it. If the gift card is bigger, or the shop allows both, buy the card.',
        ],
        next: { text: 'Is it safe to buy discounted gift cards online?', href: '/guides/is-it-safe-to-buy-discounted-gift-cards/' },
      },
      {
        h: 'If the gift card covers only part of the bill',
        p: [
          `${partPay.length} of the ${online.length} shops say in their card terms that you pay the rest of the bill by another method. Which method (card, UPI, net banking) varies, and some shops rule out cash on delivery for the rest.`,
          'Whether a bank offer still applies to the card part of such a payment is decided by the bank’s own terms for that offer, and Dealo has not checked bank terms. Read the offer’s conditions at checkout, or ask the bank, before you count on it.',
        ],
      },
      {
        h: 'Where the gift card is the smaller saving',
        p: [`Where the card adds very little today: ${names(low.slice(0, 6))}. For those, a bank offer on the shop’s own payment page is often worth more. Each shop page on Dealo shows today’s gift card price next to the shop’s own terms.`],
        next: { text: 'How long each shop’s gift card lasts', href: '/guides/do-gift-cards-expire-in-india/' },
      },
    ],
    note: `Disclosure: Dealo sells gift cards itself, issued through Hubble, an official gift card issuer. This page reports each shop’s own card terms, read ${checked}. It does not state any bank’s offer. Rates change, so check the shop’s page before you pay.`,
    faqs: [
      {
        q: 'Can I use a gift card and a bank card offer together?',
        a: `Only when the shop allows it and some of the bill is paid with the bank card. Of ${online.length} online shops, ${withOffers.length} say their gift card works with other offers and ${noOffers.length} say it does not.`,
      },
      {
        q: 'Does a bank offer still work if I pay part of the bill with a gift card?',
        a: 'That is set by the bank’s own terms for the offer, so read them at checkout. The shop’s card terms only say that the rest is paid by another method.',
      },
      {
        q: 'Is a gift card or a bank card offer cheaper?',
        a: `Compare in rupees for your order. Today a ₹5,000 ${ex.shop.name} order paid with a gift card costs ${inr(payOn(ex.rate, 5000))} (read ${checked}). A bank offer is often bigger but has a minimum order and a maximum saving.`,
      },
      {
        q: 'Do I get cashback on a gift card payment?',
        a: 'That depends on the card or app you buy with. Dealo does not count cashback as a saving, because it arrives later and can be taken back.',
      },
    ],
  };
}

function changesGuide(shopPages) {
  const c = rateChanges(shopPages);
  const year = String(c.lastDay).slice(0, 4);
  const span = `August to ${monthOf(c.lastDay)} ${year}`;
  const last = niceDate(c.lastDay);
  const rise = c.rises[0];
  const fall = c.falls[0];
  const moved = (cat) => cat.up + cat.down;
  const sells = (cat) => cat.name.toLowerCase();
  return {
    slug: 'gift-card-discount-changes-india',
    title: `How gift card discounts in India changed: ${span}`,
    description: `We tracked the gift card discount at ${c.total} Indian shops from ${span}. ${c.same} did not move, ${c.up} went up and ${c.down} went down.`,
    heading: `How gift card discounts in India changed: ${span}`,
    intro: `We’ve been writing down what gift cards sell for at ${c.total} shops since ${monthOf(c.firstDay)}. This is what happened to those discounts between the end of August and ${last}.`,
    sections: [
      {
        h: 'The short version',
        p: [
          `If a shop’s gift card was ${pct(c.typical)} off in August, it is very likely still ${pct(c.typical)} off. ${c.same} of the ${c.total} didn’t move at all.`,
        ],
        split: { up: c.up, same: c.same, down: c.down },
      },
      rise && {
        h: 'Biggest rises',
        p: [`${rise.name} is the one that stands out. It was ${pct(rise.was)} off in August and is ${pct(rise.now)} off now.`],
        movers: c.rises,
      },
      fall && {
        h: 'Biggest falls',
        p: [
          `${c.mostFalls.name} took the most knocks: ${c.mostFalls.down} of the ${c.down} shops that fell are ${sells(c.mostFalls)} shops. ${fall.name} dropped the furthest, from ${pct(fall.was)} to ${pct(fall.now)}.`,
        ],
        movers: c.falls,
      },
      {
        h: 'By type of shop',
        p: [
          c.jumpy.name === c.biggest.name
            ? `${c.jumpy.name} moved the most. ${moved(c.jumpy)} of its ${c.jumpy.total} shops changed.`
            : `${c.jumpy.name} was the jumpy one. ${moved(c.jumpy)} of its ${c.jumpy.total} shops changed. In ${sells(c.biggest)} it was ${moved(c.biggest)} of ${c.biggest.total}.`,
        ],
        cats: c.byCat,
      },
      {
        h: 'How we got these numbers',
        ul: [
          `We look up what each shop’s gift card sells for and note the date. This page uses ${c.checks} of those checks, from ${niceDate(c.firstDay)} to ${last}.`,
          'A shop’s number is the best discount we found for it among the sellers we follow.',
          'We compare like with like. A seller only counts for a shop if we already had its price in August, so a seller we began reading later can’t make a discount look like it rose.',
          `A change only counts if it is ${MIN_MOVE === 0.5 ? 'half a point' : `${MIN_MOVE} points`} or more. A move from 10% to 10.2% doesn’t.`,
          'Our own prices aren’t in the up and down count. We only began noting them in November, so we can’t say what they were in August. Where Dealo is cheaper today, the shop has a blue tag.',
        ],
        cite: 'Use any number here. A link back lets your readers check the dates for themselves.',
      },
    ].filter(Boolean),
    note: `Disclosure: Dealo sells gift cards itself, issued through Hubble, an official gift card issuer. Other sellers’ prices on this page were last read on ${last}. Rates change, so check the shop’s page before you pay.`,
    faqs: [
      {
        q: 'Do gift card discounts in India change often?',
        a: `Not often. Between the end of August and ${last}, ${c.same} of the ${c.total} shops we follow stayed within half a point of where they were. ${c.up} went up and ${c.down} went down.`,
      },
      rise && {
        q: 'Which gift card discount went up the most?',
        a: `${rise.name}. Its gift card was ${pct(rise.was)} off at the end of August and ${pct(rise.now)} off on ${last}.`,
      },
      fall && {
        q: 'Which gift card discount fell the most?',
        a: `${fall.name}. Its gift card was ${pct(fall.was)} off at the end of August and ${pct(fall.now)} off on ${last}.`,
      },
      {
        q: 'Is it worth waiting for a better gift card discount?',
        a: `Usually not. Most discounts stay where they are for months: ${c.same} of ${c.total} did over this period.`,
      },
    ].filter(Boolean),
  };
}

export function buildGuides(shopPages) {
  const bf = blackFriday(figures(shopPages).year);
  const sale = saleFigures(shopPages);
  const ex = example(shopPages);
  const top = topShops(shopPages, 10);
  const f = figures(shopPages);
  const knownStoreOnly = ['skechers', 'westside', 'puma', 'bata', 'titan', 'woodland']
    .map((sl) => f.storeOnly.find((s) => s.slug === sl))
    .filter(Boolean)
    .map((s) => s.name);
  return [
    {
      slug: 'buy-gift-cards-at-discount',
      title: `How to buy gift cards at a discount in India (${f.year})`,
      description: `Today's gift card discount at ${f.total} Indian shops, checked ${f.checked}. A ₹1,000 ${ex.shop.name} gift card costs ${ex.pay}. Where it is worth it, where it is not, and how to buy one.`,
      heading: 'How to buy gift cards at a discount in India',
      intro: 'Pay less at the shop you already use, without a coupon or a special bank card.',
      sections: [
        {
          h: 'What is a discounted gift card?',
          p: [
            `Most Indian shops sell their own gift cards. Official gift card issuers sell many of them below face value, so a ₹1,000 card costs less than ₹1,000. Today a ₹1,000 ${ex.shop.name} gift card costs ${ex.pay} (${pct(ex.rate)} off).`,
            'You then pay at the shop with the gift card code, like store credit. The shop gets its full price, and you keep the difference.',
          ],
        },
        {
          h: 'Today’s numbers',
          p: [
            `Dealo checked the gift card price at ${f.total} Indian shops on ${f.checked}. At ${f.high} of them the card costs at least 8% less than its value. At ${f.low.length} it is under 3%.`,
            'Every number on this page is the price you pay today. Cashback is never counted, because it may or may not arrive later.',
          ],
        },
        {
          h: 'How to buy one, step by step',
          ol: [
            'Search the shop on getdealo.in, or paste a link to what you want to buy.',
            'Pick the gift card amount, close to what you plan to spend.',
            'Pay for the card. Where Dealo sells it, you pay from your bank app and the code arrives in seconds.',
            'At the shop’s checkout, choose “gift card” as the payment method and enter the code. Pay any balance the usual way.',
          ],
        },
        {
          h: 'Discount by type of shop',
          table: { cols: ['Type of shop', 'Shops', 'Biggest today', 'Smallest today'], rows: f.byType },
        },
        {
          h: 'Biggest gift card discounts today',
          shops: top.map((s) => s.slug),
        },
        {
          h: 'When a gift card is not worth it',
          p: [
            `The biggest shops give very little: ${names(f.low)}. On a ₹1,000 order that is ₹${Math.round(shownPct(f.low[0]) * 10)} to ₹${Math.round(shownPct(f.low[f.low.length - 1]) * 10)}.`,
            'At these shops a bank offer on the shop’s own payment page can be bigger than the gift card discount. Compare the two before you buy a card.',
            'A gift card usually cannot be returned or turned back into money. Buy one only for an order you are about to place, and for the amount you plan to spend.',
          ],
        },
        {
          h: 'Online or in a store: check first',
          p: [
            `Of the ${f.total} shops, ${f.onlineOnly} cards work only on the shop’s website or app, ${f.storeOnly.length} work only at the counter in a store, and ${f.both} work in both.`,
            `Cards that work only in a store today include ${knownStoreOnly.join(', ')}. You show the code at the billing counter. Each shop page says where its card works.`,
          ],
        },
        {
          h: 'Before you buy, check three things',
          ul: [
            'Can you add a coupon or other offer too? Many shops do not allow a gift card with other offers. Each shop page says which.',
            'Can it buy everything? Some cards cannot pay for other gift cards, subscriptions or certain brands. Each shop page lists what it cannot buy.',
            'One card or several per order? Some shops take only one gift card per order, so buy one card for the full amount.',
          ],
        },
      ],
      note: 'Disclosure: Dealo sells gift cards itself, issued through Hubble, an official gift card issuer. The numbers here are read from live prices on the date shown and change often, so check the shop’s page before you pay.',
      faqs: [
        {
          q: 'Which shops give the biggest gift card discount in India?',
          a: `Today the biggest are ${names(top.slice(0, 5))}. Smaller brands, food, salons and subscriptions usually give more than big marketplaces.`,
        },
        {
          q: 'Is a gift card worth it for Amazon or Flipkart?',
          a: `Barely. Today it is ${names(f.low.filter((s) => ['amazon', 'flipkart'].includes(s.slug)))}. A bank offer at checkout can be bigger.`,
        },
        {
          q: 'Can I use a discounted gift card in a physical store?',
          a: `At some shops, yes. Of ${f.total} shops checked, ${f.storeOnly.length} cards work only in a store and ${f.both} work both online and in a store. The rest are online only.`,
        },
        {
          q: 'Can I really buy a gift card for less than its value?',
          a: `Yes. Official gift card issuers sell many Indian shops’ cards below face value. Today a ₹1,000 ${ex.shop.name} card costs ${ex.pay}.`,
        },
        {
          q: 'Is a discounted gift card the same as a coupon?',
          a: 'No. A coupon is a code the shop gives you; a gift card is store credit you buy. Where the shop allows it, you can use both: apply the coupon, then pay with the gift card.',
        },
        {
          q: 'Do I need a credit card to buy one?',
          a: 'No. You can pay from your bank app.',
        },
        {
          q: 'Does Dealo count cashback as a saving?',
          a: 'No. Dealo only shows money you do not pay at checkout, never cashback that may or may not arrive later.',
        },
      ],
    },
    {
      slug: 'is-it-safe-to-buy-discounted-gift-cards',
      title: 'Is it safe to buy discounted gift cards in India?',
      description: 'Discounted gift cards are safe when bought from official issuers. The warning signs of a gift card scam, and five rules to keep your money safe.',
      heading: 'Is it safe to buy discounted gift cards?',
      intro: 'Yes, when the card comes from an official issuer. Here is how to tell the difference.',
      sections: [
        {
          h: 'Why the discount is real',
          p: [
            'Shops give official gift card sellers a discount for selling their cards, and the sellers pass part of it on to you. The card is the shop’s own, issued through its official gift card partner, and the shop accepts it like money at checkout.',
            'Dealo’s own gift cards are issued through Hubble, an official gift card issuer. You pay from your bank app and the code arrives in seconds. Dealo never sees your card number, UPI PIN or bank OTP.',
          ],
        },
        {
          h: 'Warning signs of a gift card scam',
          ul: [
            'Someone on Telegram, WhatsApp, OLX or Instagram selling codes at a big discount and asking you to pay them directly.',
            'A seller who asks for your card number, UPI PIN or an OTP.',
            'Anyone asking you to pay a bill, a fine or a “refund fee” with gift cards. Real companies and government offices never do this.',
            'A discount far bigger than every official seller shows for the same shop.',
          ],
        },
        {
          h: 'Is it legal in India?',
          p: [
            'Official issuers sell shops’ gift cards below face value openly, and the shop accepts the card at checkout like any other gift card. Dealo has not found a rule that bars buying one.',
            'A gift card that works only at the shop that issued it is what the Reserve Bank of India calls a closed system instrument. Section 2.1 of its Master Directions on Prepaid Payment Instruments (2021) says these are “not regulated or supervised by RBI”. So the rules that matter are the shop’s own terms: where the card works, what it cannot buy and how long it lasts.',
            'What is unsafe is the scam side described above, such as paying a person directly for a code. This page is not legal advice.',
          ],
        },
        {
          h: 'Who sells the voucher?',
          p: [
            'A gift card has two sides: the shop that honours it, and the seller that issues it to you. For cards sold on Dealo, the seller is Hubble, an official gift card issuer. You pay from your bank app and the code arrives in seconds.',
            'For some shops, Dealo shows the price of Gyftr, Maximize or Woohoo, which are official gift voucher sellers. If you buy there, you pay that seller, not Dealo, and you ask that seller for help.',
          ],
        },
        {
          h: 'What if the code does not work?',
          ol: [
            'Check the code, and the PIN if there is one, character by character. Copy and paste it if you can.',
            'Check where and how the card works. Each Dealo shop page says if it works online, in the shop or both, and what it cannot buy. Some cards can be redeemed on only one page of the shop’s site, and the shop page’s steps say which.',
            'Check the end date. See how long each shop’s card lasts in the gift card expiry guide.',
            'Do not share the code with anyone. Write to the seller you bought it from with your order details. For a card bought on Dealo, write on WhatsApp from the Contact page.',
          ],
        },
        {
          h: 'If something goes wrong: report it',
          p: ['Checked 16 Dec 2026. Do these in order, and do them fast: a code can be spent within minutes.'],
          ol: [
            'If you paid a scammer, call 1930, the national cyber crime helpline. The national cybercrime portal says any victim of financial cyber fraud can dial 1930.',
            'File the complaint online at cybercrime.gov.in. Keep screenshots of the chat, the seller’s number or ID, and your payment receipt.',
            'Tell your bank or UPI app straight away and ask how to dispute the payment.',
            'Write to the gift card seller at once and ask for the transaction details. Delhi Police’s cyber cell says a victim should complain to the gift card company immediately, and that a complaint can also go to the nearest police station.',
            'For a problem with a seller that is not a scam, such as a refused code, you can also complain to the National Consumer Helpline on 1915.',
          ],
          sources: [
            { label: 'National Cyber Crime Reporting Portal (Ministry of Home Affairs)', href: 'https://cybercrime.gov.in/' },
            { label: 'Delhi Police Cyber Crime Cell: gift card fraud', href: 'https://cyber.delhipolice.gov.in/Amazongiftcardfraud.html' },
            { label: 'National Consumer Helpline (Department of Consumer Affairs)', href: 'https://consumerhelpline.gov.in/public/' },
          ],
        },
        {
          h: 'What the RBI rules say',
          p: [
            'Checked 16 Dec 2026. The Reserve Bank of India’s Master Directions on Prepaid Payment Instruments say a closed system instrument, one that buys goods or services only from the entity that issued it, is not regulated or supervised by RBI (paragraph 2.1). That is why a shop’s own gift card is governed by the shop’s terms.',
            'The same directions have a separate rule for gift instruments issued under RBI’s rules (paragraph 10.1): each is capped at ₹10,000, cannot be reloaded, and allows no cash-out or fund transfer. RBI’s own FAQ on prepaid instruments says the same, and says issuers must give customers a 24x7 way to report an unauthorised transaction.',
            'RBI updates these directions. Read the current text on its page before you rely on a detail. This page is not legal advice.',
          ],
          sources: [
            { label: 'RBI: Master Directions on Prepaid Payment Instruments', href: 'https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12156' },
            { label: 'RBI: FAQ on Prepaid Payment Instruments', href: 'https://www.rbi.org.in/commonman/english/scripts/FAQs.aspx?Id=2812' },
          ],
        },
        {
          h: 'Five rules to stay safe',
          ol: [
            'Buy only from official gift card sellers or issuers, never from a person.',
            'Pay through your bank app or the seller’s own checkout, never to someone’s personal UPI ID.',
            'Never share a gift card code before you use it. Anyone with the code can spend it.',
            'Check what the card cannot buy before you pay. Each Dealo shop page lists it.',
            'Use the card soon. Every card has an expiry date in its terms.',
          ],
          next: { text: 'How long each shop’s gift card lasts', href: '/guides/do-gift-cards-expire-in-india/' },
        },
      ],
      faqs: [
        {
          q: 'Is buying a gift card at a discount legal in India?',
          a: 'Yes. Official issuers sell shops’ gift cards below face value openly, and the shop accepts the card at checkout like any other gift card.',
        },
        {
          q: 'What if the code does not work?',
          a: 'Contact the seller you bought it from with your order details. For a card bought on Dealo, write to Dealo on WhatsApp from the Contact page.',
        },
        {
          q: 'Who sells the gift card when I buy on Dealo?',
          a: 'Hubble, an official gift card issuer, for the cards Dealo sells. You pay from your bank app and the code arrives in seconds. For some shops Dealo shows Gyftr, Maximize or Woohoo prices, and then you pay that seller.',
        },
        {
          q: 'What should I do if I was scammed buying a gift card?',
          a: 'Call 1930, the national cyber crime helpline, as soon as you can, then file a complaint at cybercrime.gov.in. Tell your bank or UPI app, and write to the gift card seller for the transaction details. Checked 16 Dec 2026.',
        },
        {
          q: 'Does Dealo handle my money?',
          a: 'No. You pay the gift card seller from your bank app. Dealo never sees your card number, UPI PIN or OTP.',
        },
      ],
    },
    {
      // Search Console and Google's suggestions (Nov 2026): the questions end
      // in "reddit", and AI chats search the same way. This page is an honest
      // summary of public threads, each one linked. Owner's rules: no seller
      // is named or ranked; opinions are paraphrased, never quoted at length.
      slug: 'discounted-gift-cards-india-reddit',
      title: `Discounted gift cards in India: what Reddit users say (${f.year})`,
      description: 'What Indian Reddit users say about buying gift cards at a discount: is it a scam, why are they cheaper, and the catches people ran into. With links to the threads.',
      heading: 'Discounted gift cards in India: what Reddit users say',
      intro: 'We read the Reddit threads so you do not have to. Six things people keep asking, with links to the threads.',
      sections: [
        {
          h: 'The short answer',
          p: [
            'On Indian Reddit the common view is simple. Buying a gift card from an official seller works and saves real money. Buying one from a stranger is how people get cheated. And most bad experiences come from not reading the card’s rules before paying.',
            `This is Dealo’s own summary of public threads on r/CreditCardsIndia, r/Frugal_Ind, r/IsThisAScamIndia and other Indian subreddits, read in ${REDDIT_READ}. Dealo is not Reddit and Reddit has not approved this page. The opinions belong to the people who posted them; follow the links to read them in full.`,
          ],
        },
        {
          h: '1. “Is it a scam?”',
          p: [
            'The most upvoted answers draw one line: who is selling. When someone posted about a stranger on a marketplace offering Amazon and Flipkart vouchers far below value, the replies were close to unanimous that it was a scam, and that the seller blocks you once the money is sent.',
            'Another poster who was cheated explained what sat behind a “50% off” offer: the codes had been taken from other people, so they could be cancelled at any time.',
            'The rule people repeat: if the discount is much bigger than every official seller shows, walk away.',
          ],
          links: [
            { label: 'r/IsThisAScamIndia: a stranger offering discounted Amazon and Flipkart vouchers', href: 'https://www.reddit.com/r/IsThisAScamIndia/comments/1nvadgs/amazonflipkart_discounted_gift_vouchers/' },
            { label: 'r/IndiaDealsExchange: how a “huge discount” gift card seller operates', href: 'https://www.reddit.com/r/IndiaDealsExchange/comments/1pa9g77/beware_of_gift_card_sellers_offering_huge/' },
          ],
        },
        {
          h: '2. “Why would anyone sell a card for less than its value?”',
          p: [
            'People ask this often, because a real discount with no catch sounds wrong. The answer that gets the most agreement: the shop itself pays for most of the discount. A sold gift card is money the shop has already received, and any balance nobody spends is pure profit for it.',
            'That is also why the discount differs so much from shop to shop. Big marketplaces do not need to give much. Smaller brands give more to win the order.',
          ],
          links: [
            { label: 'r/CreditCardsIndia: how do gift voucher platforms make money?', href: 'https://www.reddit.com/r/CreditCardsIndia/comments/1q6ldvw/how_do_gift_voucher_platforms_like_maximize_money/' },
          ],
        },
        {
          h: '3. “Can I use it with a coupon or a bank offer?”',
          p: [
            'This is the most common regret. One poster bought a travel gift card for the cashback, then found that paying with it switched off every other offer at checkout, and ended up worse off. The replies: it was in the terms, read them first.',
            'On adding a bank card offer on top, people point out that the instant discount usually applies only to the part you pay by card, and often needs a minimum card spend. A gift card for the full amount can leave nothing for the bank offer to apply to.',
            `Dealo’s own data agrees that this varies. Of the ${f.total} shops checked on ${f.checked}, ${f.noClub} do not allow a gift card with other offers and ${f.club} do. Each shop page says which.`,
          ],
          links: [
            { label: 'r/CreditCardsIndia: a gift card that switched off every other offer', href: 'https://www.reddit.com/r/CreditCardsIndia/comments/18ycbnv/beware_of_the_gift_card_offers/' },
            { label: 'r/CreditCardsIndia: gift card plus a bank card offer at a fashion shop', href: 'https://www.reddit.com/r/CreditCardsIndia/comments/1h7fud0/can_i_combine_gift_voucher_and_credit_card/' },
          ],
        },
        {
          h: '4. “It would not cover my whole bill”',
          p: [
            'A widely read post describes buying several cards at an electronics store counter, only to learn that the bill was split in two and the cards could not be spread across both. Others added their own versions: a cap on how many cards one order accepts, cards that cannot pay for an extended warranty, cards that cannot buy gold or silver.',
            `What people advise: ask how the bill will be made before you buy the cards, and buy one small card first if you are unsure. In Dealo’s data, ${f.oneCard} of ${f.total} shops accept only one gift card per order, so there you buy a single card for the amount.`,
          ],
          links: [
            { label: 'r/CreditCardsIndia: gift cards and a split bill at an electronics store', href: 'https://www.reddit.com/r/CreditCardsIndia/comments/1k9uumc/double_check_before_buying_gyftr_vouchers/' },
          ],
        },
        {
          h: '5. “What if I return the order?”',
          p: [
            'In a thread recommending gift cards for everyday shopping, the caution that got the most agreement was about returns. Money paid with a gift card usually comes back as store credit, not to your bank. Some people avoid gift cards for clothes for this reason and keep them for food and groceries, where nothing goes back.',
            'A second point from the same discussions: cards that load into the shop’s wallet and can be spent across several orders cause fewer problems than single-use cards.',
            `In Dealo’s data, ${f.multiUse} of ${f.total} cards can be spent across several orders and ${f.singleUse} must be used in one go.`,
          ],
          links: [
            { label: 'r/Frugal_Ind: gift cards with discounts, and the returns warning', href: 'https://www.reddit.com/r/Frugal_Ind/comments/1hqdkbr/gift_cards_with_discounts/' },
          ],
        },
        {
          h: '6. “Is the credit card points maths worth it?”',
          p: [
            'Much of the Reddit discussion is about stacking card reward points on top of gift cards. The sums are long, they depend on which card you hold, and a convenience fee often eats part of the gain. One popular reply joked about paying real money in fees to earn it back as points.',
            'Dealo leaves this out on purpose. Every number on Dealo is the price you pay today, and it is the same whichever bank you use. Points and cashback are never counted.',
          ],
          links: [
            { label: 'r/CreditCardsIndia: does buying gift cards for points still make sense?', href: 'https://www.reddit.com/r/CreditCardsIndia/comments/1osp9vo/does_it_actually_make_sense_to_get_gyftr_cards/' },
          ],
        },
        {
          h: 'Reddit’s advice in one list',
          ul: [
            'Buy from an official seller, never from a person on a marketplace, Telegram or Reddit.',
            'A discount far above what official sellers show is a warning, not a deal.',
            'Read what the card cannot be combined with and cannot buy.',
            'Ask how the bill will be made before buying cards at a store counter.',
            'Buy the card only when you are about to pay, for the amount you will spend.',
            'Prefer cards for things you will not return.',
          ],
        },
        {
          h: 'Biggest gift card discounts today',
          shops: top.slice(0, 6).map((s) => s.slug),
        },
      ],
      note: 'Disclosure: Dealo sells gift cards itself, issued through Hubble, an official gift card issuer. This page summarises public Reddit threads in Dealo’s own words and links to each one. Reddit is a trademark of Reddit, Inc.; Dealo is not connected to it.',
      faqs: [
        {
          q: 'Is buying discounted gift cards legit, according to Reddit?',
          a: 'Yes, from official sellers. Reddit users in India buy them routinely. The scam warnings are about individuals selling codes on marketplaces, Telegram or Reddit itself at very large discounts.',
        },
        {
          q: 'Where does Reddit say to buy discounted gift cards in India?',
          a: 'Threads point to official gift card sellers and issuers, and warn against buying codes from a person. Dealo sells cards issued through Hubble, an official gift card issuer.',
        },
        {
          q: 'Which gift cards do Reddit users find least trouble?',
          a: 'Cards that load into the shop’s own wallet and can be spent across several orders, such as food delivery and big marketplaces. Single-use cards for one bill draw the most complaints.',
        },
        {
          q: 'What is the most common mistake Reddit users report?',
          a: 'Not reading the terms: finding out at checkout that the card cannot be combined with another offer, cannot be split across bills, or cannot pay for certain items.',
        },
        {
          q: 'Can I get my money back if I return something bought with a gift card?',
          a: 'Usually the refund comes back as store credit, not to your bank. Reddit users suggest using gift cards for things you will not return.',
        },
      ],
    },
    {
      // Newsjacking (25 Nov 2026): a page tied to Black Friday that other
      // sites can point to. Nothing here says which shops run a sale or what
      // their sale prices are: only Dealo's own checked gift card rates. The
      // dates and the year work themselves out, so the page is right again
      // next November without an edit.
      slug: 'black-friday-gift-card-discounts-india',
      // Search Console, 26 Nov 2026: shown for "black friday gift card deals"
      // at position 4 with no clicks. The title now uses those words.
      title: `Black Friday gift card deals ${f.year} India: ${sale.online.length} shops`,
      description: `A ₹5,000 ${ex.shop.name} order costs ${inr(payOn(ex.rate, 5000))} paid with the shop's gift card, on top of the Black Friday price. ${sale.online.length} Indian online shops, checked ${f.checked}.`,
      heading: `Black Friday ${f.year} in India: the extra discount on top`,
      intro: 'The sale price is not the lowest price. Pay it with the shop’s own gift card and you pay less again.',
      sections: [
        {
          h: 'The short answer',
          p: [
            `Black Friday is on ${bf.friday} and Cyber Monday on ${bf.monday}. Whatever the sale price is, a discounted gift card for that shop takes a little more off, because you buy the card for less than its value and pay the shop with it.`,
            `Dealo checked the gift card price at ${sale.online.length} Indian shops whose card works online, on ${f.checked}. At ${sale.five} of them the card costs at least 5% less than its value. Today a ₹5,000 ${ex.shop.name} order paid with a gift card costs ${inr(payOn(ex.rate, 5000))}.`,
          ],
        },
        {
          h: 'How it works on a sale day',
          ol: [
            'Add what you want to the shop’s cart and note the total at the sale price.',
            'Search the shop on getdealo.in and buy its gift card for that amount. You pay less than the card’s value.',
            'Go back to the shop’s checkout, choose “gift card” as the payment method and enter the code.',
          ],
        },
        {
          h: 'Fashion: biggest gift card discounts today',
          shops: sale.fashion.map((s) => s.slug),
        },
        {
          h: 'Electronics: biggest gift card discounts today',
          shops: sale.electronics.map((s) => s.slug),
        },
        {
          h: 'Beauty and jewellery: biggest gift card discounts today',
          shops: sale.beauty.map((s) => s.slug),
        },
        {
          h: 'Check this before you buy the card',
          p: [
            `Not every shop lets you use a gift card together with another offer. Of the ${sale.online.length} online shops, ${sale.withOffers.length} say the card works with other offers and ${sale.noOffers} say it does not. The rest do not say. Each shop page shows which.`,
            'A coupon code or a bank card offer may switch off when you pay with a gift card. If the bank offer is bigger than the gift card discount, take the bank offer.',
            'A gift card usually cannot be returned or turned back into money, and a refund for a returned order usually comes back as store credit. Buy the card only for an order you are about to place.',
          ],
        },
        {
          h: 'Where a gift card adds very little',
          p: [
            `The biggest shops give the least: ${names(f.low)}. During a big sale, the bank offer on their own payment page is often worth more.`,
          ],
        },
      ],
      note: `Disclosure: Dealo sells gift cards itself, issued through Hubble, an official gift card issuer. This page shows gift card prices only, read on ${f.checked}. It does not say which shops are running a sale or what their sale prices are. Rates change often, so check the shop’s page before you pay.`,
      faqs: [
        {
          q: 'Can I use a gift card on top of a Black Friday sale price?',
          a: `At many shops, yes: the gift card is a way to pay, so it pays whatever price the shop shows. Of ${sale.online.length} online shops checked, ${sale.withOffers.length} say the card works with other offers and ${sale.noOffers} say it does not. Check the shop’s page first.`,
        },
        {
          q: `When is Black Friday ${f.year} in India?`,
          a: `Black Friday is on ${bf.friday}. Cyber Monday is on ${bf.monday}. Many Indian shops start their sales a few days earlier.`,
        },
        {
          q: 'Which shops give the biggest extra discount with a gift card?',
          a: `Among shops whose card works online, today’s biggest are ${names(sale.online.slice(0, 5))}.`,
        },
        {
          q: 'Is a gift card or a bank card offer better during a sale?',
          a: 'Compare the two for your order. A gift card discount is the same on any amount and with any bank. A bank offer is often bigger but has a minimum spend and a cap, and may not work together with a gift card.',
        },
        {
          q: 'Do gift card discounts go up on Black Friday?',
          a: `Not as a rule. Gift card prices change through the year for their own reasons. The numbers on this page are the prices on ${f.checked}.`,
        },
      ],
    },
    {
      // Christmas guide (2 Dec 2026). Search Console showed the Black Friday
      // guide at position 5.6 with 239 views and 4 clicks: that sale is over,
      // so this page takes the same job for the next three weeks. Like the
      // Black Friday guide it names no sale and no sale prices, only Dealo's
      // own checked gift card rates. The year works itself out.
      slug: 'christmas-gift-card-discounts-india',
      title: `Christmas ${f.year} gift card discounts in India: extra savings at ${sale.online.length} shops`,
      description: `Buying Christmas gifts? Pay the shop with its own discounted gift card and it costs less again. A ₹5,000 ${ex.shop.name} order costs ${inr(payOn(ex.rate, 5000))}. ${sale.online.length} Indian online shops, checked ${f.checked}.`,
      heading: `Christmas ${f.year} in India: the extra discount on your gifts`,
      intro: 'You pick the gift at the shop’s price. Then you pay with that shop’s gift card, which you bought for less than its value.',
      sections: [
        {
          h: 'The short answer',
          p: [
            `Christmas is on 25 December ${f.year}. For the gifts you buy online, a discounted gift card for that shop takes a little more off, because you buy the card for less than its value and pay the shop with it.`,
            `Dealo checked the gift card price at ${sale.online.length} Indian shops whose card works online, on ${f.checked}. At ${sale.five} of them the card costs at least 5% less than its value. Today a ₹5,000 ${ex.shop.name} order paid with a gift card costs ${inr(payOn(ex.rate, 5000))}. Among the gift shops below, a ₹3,000 ${(sale.beauty[0] || sale.online[0]).name} order costs ${inr(payOn(shownPct(sale.beauty[0] || sale.online[0]), 3000))}.`,
          ],
        },
        {
          h: 'How to use it for your Christmas shopping',
          ol: [
            'Pick the gift in the shop’s own cart and note the total.',
            'Search the shop on getdealo.in and buy its gift card for that amount. You pay less than the card’s value.',
            'Go back to the shop’s checkout, choose “gift card” as the payment method and enter the code.',
          ],
        },
        {
          h: 'Fashion gifts: biggest gift card discounts today',
          shops: sale.fashion.map((s) => s.slug),
        },
        {
          h: 'Beauty and jewellery gifts: biggest gift card discounts today',
          shops: sale.beauty.map((s) => s.slug),
        },
        {
          h: 'Electronics gifts: biggest gift card discounts today',
          shops: sale.electronics.map((s) => s.slug),
        },
        {
          h: 'Kids, health and other gifts: biggest gift card discounts today',
          shops: sale.gifts.map((s) => s.slug),
        },
        {
          h: 'Food and treats: biggest gift card discounts today',
          shops: sale.food.map((s) => s.slug),
        },
        {
          h: 'Home and decor: biggest gift card discounts today',
          shops: sale.home.map((s) => s.slug),
        },
        ...(sale.movies.length
          ? [
              {
                h: 'Movie night gifts: cinema gift cards',
                p: [`A cinema gift card pays for tickets at the box office or in the app. Today the biggest discount among them is ${names(sale.movies.slice(0, 3))}.`],
                shops: sale.movies.map((s) => s.slug),
              },
            ]
          : []),
        ...(sale.streaming.length
          ? [
              {
                h: 'Streaming gifts: memberships for less',
                p: [
                  `A streaming membership is a gift that needs no wrapping and no delivery. ${sale.streaming[0].name} costs ${inr(planPrices(sale.streaming[0]).slice(-1)[0].pay)} for its ${inr(planPrices(sale.streaming[0]).slice(-1)[0].face)} plan today.`,
                  'Check the plan’s own rules before you buy. Some plans cannot be added to an account that already has balance on it.',
                ],
                shops: sale.streaming.map((s) => s.slug),
              },
            ]
          : []),
        {
          h: 'Check this before you buy the card',
          p: [
            `Not every shop lets you use a gift card together with another offer. Of the ${sale.online.length} online shops, ${sale.withOffers.length} say the card works with other offers and ${sale.noOffers} say it does not. The rest do not say. Each shop page shows which.`,
            'A coupon code or a bank card offer may switch off when you pay with a gift card. If the bank offer is bigger than the gift card discount, take the bank offer.',
            'A gift card usually cannot be returned or turned back into money, and a refund for a returned order usually comes back as store credit. If you think the person may swap the gift, remember that the swap may come back as store credit too. Buy the card only for an order you are about to place.',
          ],
        },
        {
          h: 'Where a gift card adds very little',
          p: [
            `The biggest shops give the least: ${names(f.low)}. For those, the bank offer on their own payment page is often worth more.`,
          ],
        },
      ],
      note: `Disclosure: Dealo sells gift cards itself, issued through Hubble, an official gift card issuer. This page shows gift card prices only, read on ${f.checked}. It does not say which shops are running a sale or what their sale prices are. Rates change often, so check the shop’s page before you pay.`,
      faqs: [
        {
          q: `Can I use a gift card to pay for Christmas gifts ${f.year}?`,
          a: `At many shops, yes: the gift card is a way to pay, so it pays whatever price the shop shows. Of ${sale.online.length} online shops checked, ${sale.withOffers.length} say the card works with other offers and ${sale.noOffers} say it does not. Check the shop’s page first.`,
        },
        {
          q: 'Which shops give the biggest extra discount with a gift card?',
          a: `Among shops whose card works online, today’s biggest are ${names(sale.online.slice(0, 5))}.`,
        },
        {
          q: 'Is a gift card or a bank card offer better for gift shopping?',
          a: 'Compare the two for your order. A gift card discount is the same on any amount and with any bank. A bank offer is often bigger but has a minimum spend and a cap, and may not work together with a gift card.',
        },
        {
          q: 'Do gift card discounts go up at Christmas?',
          a: `Gift card prices change through the year for their own reasons, so do not count on a Christmas rise or fall. The numbers on this page are the prices on ${f.checked}.`,
        },
      ],
    },
    republicDayGuide(shopPages),
    expiryGuide(shopPages),
    bankOfferGuide(shopPages),
    changesGuide(shopPages),
  ];
}

export const guideBySlug = (shopPages, slug) => buildGuides(shopPages).find((g) => g.slug === slug) || null;

export function guideJsonLd(guide, checked) {
  const url = `${SITE_URL}/guides/${guide.slug}/`;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: guide.title,
      description: guide.description,
      url,
      ...(checked ? { dateModified: checked } : {}),
      inLanguage: 'en-IN',
      author: { '@type': 'Organization', name: SITE_NAME, url: `${SITE_URL}/` },
      publisher: { '@type': 'Organization', name: SITE_NAME, url: `${SITE_URL}/` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: guide.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: guide.title, item: url },
      ],
    },
  ];
}
