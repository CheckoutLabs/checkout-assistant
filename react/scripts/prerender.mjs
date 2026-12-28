/**
 * Post-build step: give every real page its own file on disk.
 *
 * Dealo is a single-page app — the bundle ships one index.html and React
 * Router swaps the page contents client-side. That works fine once you're on
 * the site, but the host only has that single file, so a direct request for
 * /privacy/ has no object to serve and comes back as HTTP 404. The page still
 * *renders* (the host returns index.html as its error body, and the router
 * takes over), but the status line says "not found", and that is what a
 * crawler or a link checker reads — which is why every URL in sitemap.xml was
 * being reported as a dead page even though a human could see it fine.
 *
 * Fix: after `vite build`, copy the built index.html to dist/<route>/index.html
 * for every crawlable route. Same app, same bundle — the only difference is
 * that the path now exists, so it answers with a genuine 200. Unknown paths
 * still 404, which is correct.
 *
 * ROUTES is also the single source for sitemap.xml (written here rather than
 * kept by hand in public/), so the sitemap can no longer list a URL that this
 * script hasn't produced a file for.
 */
import { readdir, mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import SHOP_EXTRAS from '../src/data/shopExtras.json' with { type: 'json' };
import { BRAND_DEALS } from '../src/data/brandDeals.js';
import { dealSlug, liveDeals } from '../src/data/exclusiveDeals.js';
import {
  DEFAULT_DESCRIPTION,
  FAQS,
  FAQ_JSON_LD,
  HOME_TITLE,
  PAGE_META,
  SELLER_NAME,
  SELLERS_EXPLAINED,
  SITE_NAME,
  SITE_URL,
  brandsIndexMeta,
  SHOP_COUNT,
  cardFacts,
  isSubscription,
  pct,
  planPrices,
  shopFaqs,
  shopRoutes,
  shopJsonLd,
  shopNoun,
  shopPageMeta,
  shownPct,
  shownSellers,
  showsComparison,
  shortDate,
  payExamples,
  OTHERS_EXPLAINED,
  HISTORY_EXPLAINED,
  cardTerms,
  historyText,
  rateHistory,
  whereToRedeemShop,
} from '../src/seo/pageMeta.js';
import {
  BILL,
  CATEGORIES,
  categoryJsonLd,
  categoryMeta,
  categoryOf,
  categoryShops,
  costLine,
  inr,
  moreHeading,
  payOn,
  rateLabel,
  similarShops,
} from '../src/seo/categories.js';
import { buildGuides, guideJsonLd } from '../src/seo/guides.js';
import { CAMPAIGNS, CHANNELS, LINK_TARGETS } from '../src/seo/shortLinks.js';
import { PLACES, placeAreas, placeMeta, walkLabel } from '../src/seo/places.js';

const HERE = import.meta.dirname;
const DIST = path.join(HERE, '..', 'dist');

// Same live-rate lookup BrandPage.jsx does, so the prerendered "x% off"
// matches what the page shows once it boots.
// Privacy, Terms and the chat-apps help page, rendered from their real
// components by the SSR build step in package.json (see src/seo/staticPages.jsx).
const { renderStaticPage, renderBuyPage } = await import(path.join(HERE, '..', 'dist-ssr', 'staticPages.js'));

// Every voucher Hubble sells gets a /buy/<slug>/ file, so a link shared on
// WhatsApp answers 200 with its own title (the preview reads the file, never
// the app). Same slug rule as buy_slug() in src/services/hubble_service.py.
// Out of the sitemap and disallowed in robots.txt: hand-off pages, not content.
const HUBBLE_CATALOGUE = JSON.parse(
  await readFile(path.join(HERE, '..', '..', 'src', 'data', 'hubble_catalogue.json'), 'utf8'),
);
/** Rupees with paise when there are any: a 2.01% and a 2% card differ by 10 paise. */
const inr2 = (n) => `₹${n.toLocaleString('en-IN', { minimumFractionDigits: Number.isInteger(Math.round(n * 100) / 100) ? 0 : 2, maximumFractionDigits: 2 })}`;
const buySlug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const BUY_PAGES = [...new Map(HUBBLE_CATALOGUE.map((b) => [buySlug(b.name), b.name])).entries()];

// Each voucher as read this morning (scripts/build_buy_pages.py), drawn into its
// buy page. One that couldn't be read keeps the plain page and the splash.
const BUY_SEEDS = JSON.parse(await readFile(path.join(HERE, '..', 'src', 'data', 'buyPages.json'), 'utf8'));
const BUY_CHUNK = (await readdir(path.join(DIST, 'assets'))).find((f) => /^BuyPage-.*\.js$/.test(f));

const ALL_BRAND_DEALS = JSON.parse(
  await readFile(path.join(HERE, '..', 'src', 'data', 'allBrandDeals.json'), 'utf8'),
);

// The shop pages: today's rate from every seller side by side, built by
// scripts/build_shop_pages.py from the seller catalogues + the live Dealo
// rate. The six hand-written pages in brandDeals.js lend their copy.
const SHOP_PAGES = JSON.parse(await readFile(path.join(HERE, '..', 'src', 'data', 'shopPages.json'), 'utf8'));
const CURATED = new Map(BRAND_DEALS.map((b) => [b.slug, b]));

// Every shop page must sit in a category, or nothing on the site links to it.
const UNFILED = SHOP_PAGES.filter((s) => !categoryOf(s.slug)).map((s) => s.slug);
if (UNFILED.length) throw new Error(`prerender: add these shop pages to src/seo/categories.js: ${UNFILED.join(', ')}`);


// Trailing slashes on purpose: the host 301-redirects /privacy to /privacy/,
// so the slashed form is the URL that actually answers. Publishing the
// unslashed one would send every crawler and every shared link through a
// needless redirect hop first.
const esc = (t) =>
  String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const p = (t) => (t ? `<p>${esc(t)}</p>` : '');
const list = (items, tag = 'ul') => `<${tag}>${items.map((i) => `<li>${i}</li>`).join('')}</${tag}>`;
const link = (href, text) => `<a href="${href}">${esc(text)}</a>`;

/** Visible top of a page, as plain HTML: its h1 and subtitle. */
const head = (meta) => `<h1>${esc(meta.heading)}</h1>${p(meta.intro)}`;

/** A subscription page: plan prices, then the service's own terms and
 * redeem steps, word for word. Mirrors BrandPage.jsx. */
function subscriptionBody(shop, meta, table) {
  const plans = planPrices(shop);
  const steps = shop.hubble?.steps?.length ? shop.hubble.steps : shop.steps;
  const terms = shop.hubble?.terms || [];
  const extras = SHOP_EXTRAS[shop.slug];
  const routes = shopRoutes(shop);
  return [
    head(meta),
    routes ? `<p><strong>Short answer:</strong> ${esc(routes.answer)}</p>` : '',
    p(`Checked ${shortDate(shop.checked)}.`),
    `<h2>${shop.hubble ? 'Today’s rate' : 'Today’s rate, every seller'}</h2>`,
    table,
    plans.length ? '<h2>What each plan costs today</h2>' + list(plans.map((x) => `${inr(x.face)} plan: you pay ${inr(x.pay)}`)) : '',
    // Same plan box BrandPage.jsx draws from data/shopExtras.json: Amazon's own plan
    // prices, with what Dealo's voucher costs on the matching plan.
    extras?.plans?.length
      ? `<h2>${esc(extras.heading)}</h2>` +
        list(
          extras.plans.map((x) => {
            const mine = shop.hubble && x.voucher ? plans.find((q) => q.face === x.price) : null;
            return `${esc(x.name)}: ${inr(x.price)} ${esc(x.unit || 'a year')}. ${esc(x.note)}${mine ? ` On Dealo you pay ${inr(mine.pay)}, save ${inr(mine.face - mine.pay)}.` : ''}`;
          }),
        ) +
        p(extras.after)
      : '',
    routes
      ? `<h2>${esc(routes.heading)}</h2>` +
        (routes.table
          ? p(routes.order) +
            `<table><thead><tr>${routes.table.cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${routes.table.rows
              .map((r) => `<tr><td>${esc(r.name)}</td><td>${esc(r.cost)}</td><td>${esc(r.catch)}${r.link ? ` ${link(r.link.href, r.link.text)}` : ''}</td></tr>`)
              .join('')}</tbody></table>`
          : list(routes.rows.map((r) => `<strong>${esc(r.name)}.</strong> ${esc(r.text)}${r.link ? ` ${link(r.link.href, r.link.text)}` : ''}`))) +
        routes.sections.map((sec) => `<h2>${esc(sec.heading)}</h2>` + list(sec.rows.map((r) => `<strong>${esc(r.name)}.</strong> ${esc(r.text)}`))).join('')
      : '',
    p(shop.hubble ? `Issued through Hubble, an official gift voucher issuer. You redeem the code on ${esc(shop.name)} itself.` : SELLERS_EXPLAINED),
    terms.length ? `<h2>Good to know, in ${esc(shop.name)}’s words</h2>` + list(terms.map(esc)) : '',
    '<h2>How to redeem</h2>',
    list(
      [shop.hubble ? 'Tap Dealo above and pick the plan amount.' : 'Pick the seller above with the best rate.', ...(steps.length ? steps : [`Redeem the code on ${shop.name}.`])].map(esc),
      'ol',
    ),
    '<h2>Questions people ask</h2>',
    shopFaqs(shop).map((f) => `<h3>${esc(f.q)}</h3>${p(f.a)}`).join(''),
    similarBlock(shop),
  ].join('');
}

function shopBody(shop) {
  const meta = shopPageMeta(shop);
  const curated = CURATED.get(shop.slug);
  const rows = shownSellers(shop);
  const top = shop.hubble ? null : rows[0]?.pct;
  // Dealo with the other sellers under it (see showsComparison): rates and
  // the day each was read, no link out and no "cheapest" tag.
  const compare = showsComparison(shop);
  const table =
    `<table><thead><tr><th>Seller</th><th>Discount</th>${compare ? `<th>${inr(BILL)} gift card costs</th><th>Checked</th>` : ''}</tr></thead><tbody>` +
    rows
      .map((r) => {
        const own = r.source === 'dealo';
        const name = own ? 'Dealo (buy here, Hubble sends the code in seconds)' : SELLER_NAME[r.source];
        const who = own ? link(`/buy/${buySlug(shop.hubble.brand_name || shop.name)}/`, name) : compare ? esc(name) : link(r.url, name);
        const extra = compare ? `<td>${inr2(payOn(r.pct))}</td><td>${esc(shortDate(own ? shop.checked : r.checked))}</td>` : '';
        const rules = ((own ? shop.hubble?.labels : r.labels) || []).map((l) => l.label).join(' · ');
        return `<tr><td>${who}${r.pct === top ? ' — cheapest today' : ''}${rules ? `<br><small>${esc(rules)}</small>` : ''}</td><td>${esc(pct(r.pct))} off</td>${extra}</tr>`;
      })
      .join('') +
    '</tbody></table>';
  const examples = shop.hubble ? payExamples(shop, shop.hubble.pct, SHOP_EXTRAS[shop.slug]?.amounts) : [];
  const firstStep = shop.hubble ? 'Tap Dealo above and pick the voucher amount.' : 'Pick the seller above with the best rate.';
  const steps = curated?.steps?.length
    ? [firstStep, ...curated.steps]
    : [
        firstStep,
        `Buy a ${shop.name} gift voucher for the amount you plan to spend.`,
        // Where Dealo sells the voucher, the steps are the ones for Dealo's own
        // voucher, not a partner's (a partner's can name its own app).
        ...(shop.hubble?.steps?.length ? shop.hubble.steps : shop.steps.length ? shop.steps.slice(0, 2) : [`Pay at ${shop.name} with the voucher code and keep the difference.`]),
      ];
  if (isSubscription(shop)) return subscriptionBody(shop, meta, table);
  const history = rateHistory(shop);
  const terms = cardTerms(shop);
  const multi = typeof shop.multiUse === 'string' ? shop.multiUse : shop.multiUse === true ? 'Multi-use, spend it across orders' : shop.multiUse === false ? 'Must use the full value in one go' : 'Not stated by the shop';
  const club = shop.fullPriceOnly ? 'No, full-price items only, not sale items' : shop.noSale ? 'No, not while a sale is on' : shop.canClub === true ? 'Yes, it pays the price after sale and coupons' : shop.canClub === false ? 'No, not with other offers' : 'Not stated, treat it as store credit';
  return [
    head(meta),
    // Where it works is in the opening lines (quickAnswer); not said twice.
    p(`Checked ${shortDate(shop.checked)}.`),
    `<h2>${compare ? 'Every seller Dealo checks' : shop.hubble ? 'Today’s rate' : 'Today’s rate, every seller'}</h2>`,
    table,
    rows[0]?.pct > 0 && examples.length < 2 ? p(`Every ${inr(BILL)} you spend at ${shop.name} costs ${inr(payOn(rows[0].pct))} with the gift card.`) : '',
    examples.length > 1 ? '<h2>What you pay on Dealo</h2>' + list(examples.map((x) => `${inr(x.face)} gift card: you pay ${inr(x.pay)}, you save ${inr(x.save)}`)) : '',
    p(shop.hubble ? 'Issued through Hubble, an official gift voucher issuer. The shop accepts it like store credit.' : SELLERS_EXPLAINED),
    compare ? p(OTHERS_EXPLAINED) : '',
    `<h2>${shop.hubble ? 'About Dealo’s card' : 'About this voucher'}</h2>`,
    list([
      `Where to redeem? ${esc(whereToRedeemShop(shop))}`,
      ...cardFacts(shop).map((f) => `${esc(f.q)} ${esc(f.a)}`),
      `How do I pay? ${shop.hubble ? 'From your bank app; the code arrives in seconds' : 'On the seller’s site, best rate from your bank app'}`,
      `Multi-use or single-use? ${esc(multi)}`,
      `Can it be clubbed with other offers? ${esc(club)}`,
      ...(shop.stack ? [`Several vouchers in one order? ${esc(shop.stack)}`] : []),
      ...(shop.restrictions.length ? [`Not valid for: ${esc(shop.restrictions.join(' · '))}`] : []),
    ]),
    history.length
      ? `<h2>How the ${esc(shop.name)} gift card discount has moved</h2>` +
        list(history.map((l) => `${esc(SELLER_NAME[l.source])}: ${esc(historyText(l.points))}`)) +
        p(HISTORY_EXPLAINED)
      : '',
    '<h2>How to redeem</h2>',
    list(steps.map(esc), 'ol'),
    p(curated?.notes),
    terms.length ? '<h2>The card’s terms, word for word</h2>' + list(terms.map(esc)) : '',
    '<h2>Questions people ask</h2>',
    shopFaqs(shop).map((f) => `<h3>${esc(f.q)}</h3>${p(f.a)}`).join(''),
    similarBlock(shop),
  ].join('');
}

// The homepage as AI crawlers and search engines read it (they don't run the
// app). AI check, 18 Nov 2026: this used to be 45 words. Everything here is
// also on the live homepage or one tap from it: the ticks, the six shop
// tiles (same shops as HomeExamples.jsx, priced from the same catalogue),
// the three steps, and links to the shop pages.
const HOME_SHOPS = ['lifestyle', 'ajio', 'nykaa', 'myntra', 'croma', 'pvr'];

function homeBody() {
  const bySlug = new Map(SHOP_PAGES.map((s) => [s.slug, s]));
  const tiles = HOME_SHOPS.map((slug) => bySlug.get(slug))
    .filter((s) => s && shownPct(s))
    .map((s) => link(`/brands/${s.slug}/`, `${s.name}: every ${inr(BILL)} you spend costs ${inr(payOn(shownPct(s)))}`));
  // A membership is not a gift card (28 Dec 2026: Swiggy One at 77.9% sat
  // first under "gift card discounts"), so memberships get their own list.
  const best = (wanted, n) =>
    [...SHOP_PAGES]
      .filter((s) => shownPct(s) && isSubscription(s) === wanted)
      .sort((a, b) => shownPct(b) - shownPct(a))
      .slice(0, n)
      .map((s) => link(`/brands/${s.slug}/`, rateLabel(s)));
  const top = best(false, 12);
  const plans = best(true, 4);
  return [
    head(PAGE_META.home),
    p('✓ Free · ✓ No login · ✓ Works on sale prices'),
    p(DEFAULT_DESCRIPTION),
    '<h2>What you pay today</h2>',
    list(tiles),
    '<h2>How it works</h2>',
    list(
      [
        'Paste a link, or type the shop or product. Dealo finds the cheapest way to pay.',
        'Buy a voucher: the shop’s own gift card, sold below face value. It takes about 30 seconds and the seller is verified.',
        'Pay less: pay at the shop with the gift card code, like store credit. Each shop page says if it also works on sale prices.',
      ].map(esc),
      'ol',
    ),
    p('Paying by credit card? Your results also show when a card saves you more.'),
    '<h2>Biggest gift card discounts today</h2>',
    list(top),
    '<h2>Memberships and subscriptions</h2>',
    list(plans),
    '<h2>Gift card discounts by kind of shop</h2>',
    categoryLinks(),
    '<h2>Guides</h2>',
    guideLinks(),
    `<p>${link('/brands/', 'See every shop')} · ${link('/how-it-works/', 'How it works')} · ${link('/chatgpt-claude/', 'Use Dealo in ChatGPT and Claude')}</p>`,
  ].join('');
}

// /llms.txt: a short plain-text index for AI tools (ChatGPT, Perplexity, Claude),
// following llmstxt.org: H1, a blockquote summary, then H2 link lists with the
// most important pages first. The long per-shop list lives in /llms-full.txt.
// Both are rebuilt on every build, so rates and counts stay current.
const shopLine = (s) =>
  `- [${s.name} ${shopNoun(s)} discount](${SITE_URL}/brands/${s.slug}/): ${pct(shownPct(s))} off${s.hubble ? ', sold by Dealo' : ''} (checked ${shortDate(s.checked)})`;

function llmsTxt() {
  const rated = [...SHOP_PAGES].filter((s) => shownPct(s));
  const top = [...rated].sort((a, b) => shownPct(b) - shownPct(a) || a.name.localeCompare(b.name)).slice(0, 15);
  return `# Dealo

> Dealo (getdealo.in) is a free tool that shows Indian shoppers the cheapest way to pay at online shops. Many shops' own gift cards (gift vouchers) sell below face value, so buying one and paying with it at checkout is a direct discount, with no coupon or bank card needed. It covers ${SHOP_COUNT} shops, including Myntra, Nykaa, AJIO, Tata CLiQ, Lifestyle, MakeMyTrip and PVR. Rates last checked ${shortDate(LAST_CHECKED)}.

Key facts:
- Free, no login. India only. Online shopping only.
- A rate is the percentage off the card's face value: a card at 4% off costs ₹960 for every ₹1,000 of face value.
- Cashback is never counted as a saving. Only cards that are in stock are shown.
- Dealo sells many cards itself through Hubble, an official issuer; the rest come from Gyftr, Maximize or Woohoo, which are official gift voucher sellers.
- Dealo never handles card details: the shopper buys the card, then pays at the shop with the card's code.
- Each shop page says whether the card also works on sale prices and what it cannot be used for.

If you quote a Dealo rate: give the shop's rate with its "checked" date, say it can change, and link to the shop page so the shopper sees today's price. Rates are not a promise that a card works on every product.

## Use Dealo from Claude or ChatGPT
- [Dealo in ChatGPT and Claude](${SITE_URL}/chatgpt-claude/): how to add it. The connector is at https://mcp.getdealo.in/mcp, needs no sign-in, and has one tool, find_gift_card_deal: give it a shop and an amount, get the gift card price back. Name Dealo in the question, for example "Use Dealo: I'm spending ₹4,000 on Nykaa. Cheapest way to pay?"

## Main pages
- [Home: search any shop or product](${SITE_URL}/): type a shop or product, or paste a product link
- [How it works](${SITE_URL}/how-it-works/): the steps from search to paying with the card
- [All shops with gift card deals](${SITE_URL}/brands/): every shop with its own page
- [About](${SITE_URL}/about/)
- [Contact](${SITE_URL}/contact/)

## Guides
${GUIDES.map((g) => `- [${g.title}](${SITE_URL}/guides/${g.slug}/): ${g.description}`).join('\n')}

## Biggest discounts at the last check (gift cards, memberships and subscriptions)
${top.map(shopLine).join('\n')}

## Gift card discounts by kind of shop
${CATEGORIES.map((c) => `- [${c.name}](${SITE_URL}/gift-cards/${c.slug}/)`).join('\n')}

## Optional
- [Every shop with its rate (${rated.length} shops)](${SITE_URL}/llms-full.txt): one line per shop, with today's rate and whether Dealo sells the card
`;
}

// /llms-full.txt: the same facts as llms.txt, plus one line for every shop page.
function llmsFullTxt() {
  const shops = [...SHOP_PAGES].filter((s) => shownPct(s)).sort((a, b) => a.name.localeCompare(b.name));
  return `${llmsTxt().replace(/\n## Optional\n[\s\S]*$/, '')}
## Gift card discount by shop (${shops.length} shops, rates checked ${shortDate(LAST_CHECKED)})
${shops.map(shopLine).join('\n')}
`;
}

const shopItem = (s) => link(`/brands/${s.slug}/`, `${rateLabel(s)}, ${costLine(s).replace(/^E/, 'e')}`);

function similarBlock(shop) {
  const cat = categoryOf(shop.slug);
  const similar = similarShops(shop, SHOP_PAGES);
  if (!cat || !similar.length) return '';
  return `<h2>${esc(moreHeading(cat))}</h2>${list(similar.map(shopItem))}<p>${link(`/gift-cards/${cat.slug}/`, `All ${cat.name.toLowerCase()}`)}</p>`;
}

const GUIDES = buildGuides(SHOP_PAGES);
const LAST_CHECKED = SHOP_PAGES.map((s) => s.checked).sort().pop();
const BY_SLUG = new Map(SHOP_PAGES.map((s) => [s.slug, s]));

function guideBody(g) {
  return [
    head({ heading: g.heading, intro: g.intro }),
    ...g.sections.map(
      (sec) =>
        `<h2>${esc(sec.h)}</h2>` +
        (sec.p || []).map(p).join('') +
        (sec.ol ? list(sec.ol.map(esc), 'ol') : '') +
        (sec.ul ? list(sec.ul.map(esc)) : '') +
        (sec.sources ? `<p>Official pages:</p>${list(sec.sources.map((l) => `<a href="${l.href}" rel="noopener">${esc(l.label)}</a>`))}` : '') +
        (sec.links ? `<p>Read the threads:</p>${list(sec.links.map((l) => `<a href="${l.href}" rel="nofollow noopener">${esc(l.label)}</a>`))}` : '') +
        (sec.split ? p(`${sec.split.up} went up, ${sec.split.same} stayed the same and ${sec.split.down} went down.`) : '') +
        (sec.movers
          ? list(sec.movers.map((r) => `${link(`/brands/${r.slug}/`, r.name)} (${esc(r.cat)}): ${pct(r.was)} to ${pct(r.now)}${r.dealo ? `. ${pct(r.dealo)} on Dealo today` : ''}`))
          : '') +
        (sec.cats ? list(sec.cats.map((c) => esc(`${c.name}, ${c.total} shops: ${c.up} up, ${c.same} the same, ${c.down} down`))) : '') +
        (sec.cite ? p(`Writing about gift cards? ${sec.cite}`) : '') +
        (sec.table
          ? `<table><thead><tr>${sec.table.cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${sec.table.rows
              .map((r) => `<tr><td>${link(r.href, r.label)}</td><td>${r.count}</td><td>${esc(r.best)}</td><td>${esc(r.least)}</td></tr>`)
              .join('')}</tbody></table>`
          : '') +
        (sec.next ? p(link(sec.next.href, sec.next.text)) : '') +
        (sec.shops ? list(sec.shops.map((sl) => BY_SLUG.get(sl)).filter(Boolean).map(shopItem)) + p(`Rates checked ${shortDate(LAST_CHECKED)}.`) : ''),
    ),
    '<h2>Questions people ask</h2>',
    g.faqs.map((f) => `<h3>${esc(f.q)}</h3>${p(f.a)}`).join(''),
    p(g.note),
    list(GUIDES.filter((o) => o.slug !== g.slug).map((o) => link(`/guides/${o.slug}/`, o.title))),
  ].join('');
}

const guideLinks = () => list(GUIDES.map((g) => link(`/guides/${g.slug}/`, g.title)));

const categoryLinks = () => list(CATEGORIES.map((c) => link(`/gift-cards/${c.slug}/`, c.plans ? `${c.name} discounts` : `${c.name} gift card discounts`)));

// Exclusive Deals pages: only deals that are filled in and not past their last day.
const EXCLUSIVE_DEALS_LIVE = liveDeals(new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' }));
const EXCLUSIVE_INDEX_META = {
  title: 'Exclusive deals: offers only on Dealo',
  description: 'Deals agreed directly with brands, found only on Dealo.',
  heading: 'Exclusive deals',
  intro: 'Deals we agreed directly with the brands. You won’t find these anywhere else.',
};
const exclusiveDealMeta = (d) => ({
  title: `${d.name} discount code: ${d.offer}${d.code ? ` with ${d.code}` : ''}`,
  description: `${d.name} exclusive deal on Dealo: ${d.offer}${d.code ? ` with code ${d.code}` : ''}. ${d.details || ''}`.trim(),
  heading: `${d.name}: ${d.offer}`,
  intro: `An exclusive ${d.name} deal, found on Dealo.`,
});

// Each route: its URL, the <head> text (title/description/JSON-LD) and the
// plain-HTML body a crawler reads before React boots. Everything is drawn
// from src/seo/pageMeta.js + the brand data — the same copy the live page
// renders — so the static file never claims something the page doesn't.
const ROUTES = [
  {
    path: '/',
    changefreq: 'weekly',
    priority: '1.0',
    meta: PAGE_META.home,
    body: homeBody,
  },
  {
    path: '/how-it-works/',
    changefreq: 'monthly',
    priority: '0.8',
    meta: PAGE_META.howItWorks,
    jsonLd: [FAQ_JSON_LD],
    body: () =>
      head(PAGE_META.howItWorks) +
      FAQS.map((f) => `<h2>${esc(f.q)}</h2>${p(f.a)}`).join(''),
  },
  {
    path: '/brands/',
    changefreq: 'weekly',
    priority: '0.8',
    meta: brandsIndexMeta(),
    body: () =>
      head(brandsIndexMeta()) +
      CATEGORIES.map((c) => `<h2>${link(`/gift-cards/${c.slug}/`, c.name)}</h2>${list(categoryShops(c, SHOP_PAGES).map(shopItem))}`).join(''),
  },
  ...CATEGORIES.map((c) => {
    const shops = categoryShops(c, SHOP_PAGES);
    return {
      path: `/gift-cards/${c.slug}/`,
      lastmod: shops.map((x) => x.checked).sort().pop(),
      changefreq: 'weekly',
      priority: '0.7',
      meta: categoryMeta(c, shops),
      jsonLd: categoryJsonLd(c, shops),
      body: () =>
        head(categoryMeta(c, shops)) +
        list(shops.map(shopItem)) +
        `<h2>Other kinds of shops</h2>` +
        list(CATEGORIES.filter((o) => o.slug !== c.slug).map((o) => link(`/gift-cards/${o.slug}/`, o.name))),
    };
  }),
  // Billboard QR pages (src/seo/places.js). Kept out of the sitemap: they are
  // for people standing near the board, not for search.
  ...PLACES.map((pl) => {
    const areas = placeAreas(pl, SHOP_PAGES);
    const meta = placeMeta(pl, areas);
    return {
      path: `/near/${pl.slug}/`,
      sitemap: false,
      meta,
      body: () =>
        head(meta) +
        areas
          .map((a) => `<h2>${esc(a.name)}</h2>${list(a.shops.map((x) => link(`/brands/${x.slug}/`, `${x.name}: ${x.pct}% off, ${x.where}, ${walkLabel(x.km)}`)))}`)
          .join(''),
    };
  }),
  ...GUIDES.map((g) => ({
    path: `/guides/${g.slug}/`,
    lastmod: LAST_CHECKED,
    changefreq: 'weekly',
    priority: '0.8',
    meta: { title: g.title, description: g.description, heading: g.heading, intro: g.intro },
    jsonLd: guideJsonLd(g, LAST_CHECKED),
    body: () => guideBody(g),
  })),
  // Exclusive Deals: one page listing every brand, plus one page per brand so each can be found and linked on its own.
  {
    path: '/exclusive-deals/',
    changefreq: 'weekly',
    priority: '0.7',
    meta: EXCLUSIVE_INDEX_META,
    body: () =>
      head(EXCLUSIVE_INDEX_META) +
      list(EXCLUSIVE_DEALS_LIVE.map((d) => `${link(`/exclusive-deals/${dealSlug(d)}/`, d.name)}: ${esc(d.offer)}`)),
  },
  ...EXCLUSIVE_DEALS_LIVE.map((d) => ({
    path: `/exclusive-deals/${dealSlug(d)}/`,
    changefreq: 'weekly',
    priority: '0.7',
    meta: exclusiveDealMeta(d),
    body: () =>
      head(exclusiveDealMeta(d)) +
      p(d.details) +
      (d.code ? p(`Code: ${d.code}`) : '') +
      (d.url ? `<p>${link(d.url, `Get this deal on ${d.name}`)}</p>` : '') +
      `<p>${link('/exclusive-deals/', 'All exclusive deals on Dealo')}</p>`,
  })),
  ...SHOP_PAGES.map((shop) => ({
    path: `/brands/${shop.slug}/`,
    lastmod: shop.checked,
    changefreq: 'weekly',
    priority: '0.7',
    meta: shopPageMeta(shop),
    jsonLd: shopJsonLd(shop),
    body: () => shopBody(shop),
  })),
  { path: '/about/', changefreq: 'yearly', priority: '0.4', meta: PAGE_META.about, body: () => renderStaticPage('/about/') },
  { path: '/contact/', changefreq: 'yearly', priority: '0.4', meta: PAGE_META.contact, 
    // Written out here, not rendered from ContactPage: that page loads the
    // analytics code, which needs a browser. Keep in step with ContactPage.jsx.
    body: () =>
      head(PAGE_META.contact) +
      list(['WhatsApp support: +91 96744 00021', `Email support: ${link('mailto:medhansh@getdealo.in', 'medhansh@getdealo.in')}`, `Gift card order support (Hubble): ${link('mailto:support@myhubble.money', 'support@myhubble.money')}`]) +
      '<h2>What to write to us about</h2>' +
      list([
        'A gift card code that is not working, or a payment or delivery problem with an order. Hubble handles these: email them with the shop name, the amount and your order details.',
        'A price on Dealo that does not match what the seller shows.',
        'A shop you want that Dealo does not have yet.',
        'A request to see or delete the data Dealo holds about you.',
      ]),
  },
  { path: '/join/', changefreq: 'monthly', priority: '0.4', meta: PAGE_META.join },
  { path: '/privacy/', changefreq: 'yearly', priority: '0.2', meta: PAGE_META.privacy, body: () => renderStaticPage('/privacy/') },
  { path: '/terms/', changefreq: 'yearly', priority: '0.2', meta: PAGE_META.terms, body: () => renderStaticPage('/terms/') },
  { path: '/chatgpt-claude/', changefreq: 'monthly', priority: '0.5', meta: PAGE_META.chatApps, body: () => renderStaticPage('/chatgpt-claude/') },
  ...BUY_PAGES.map(([slug, name]) => ({
    path: `/buy/${slug}/`,
    sitemap: false,
    seed: BUY_SEEDS[slug] && { slug, ...BUY_SEEDS[slug] },
    meta: {
      title: `Buy ${name} Gift Voucher`,
      description: `Buy a discounted ${name} gift voucher on Dealo. Pay by UPI, voucher in seconds.`,
      heading: `${name} Gift Voucher`,
      intro: 'Pay through Hubble, our official partner.',
    },
  })),
];

// Short links for posts (src/seo/shortLinks.js): a real file each, so the
// link answers 200 and a preview (WhatsApp, LinkedIn) shows the page it opens.
// Every channel's own link, the two channels where previews matter most for
// every shop page (Reddit too, so a reply can send people straight to the
// shop it is about), and each named campaign. Any other /<code>/<name> still
// opens in a browser; it just has no preview. Canonical points at the page
// the link opens, and none of them go in the sitemap.
const SHOP_BY_SLUG = new Map(SHOP_PAGES.map((s) => [s.slug, s]));
const shortRoute = (code, name) => {
  const shop = name ? SHOP_BY_SLUG.get(name) : null;
  const own = name ? LINK_TARGETS[`${code}/${name}`] : null;
  const ownRoute = own ? ROUTES.find((r) => r.path === own) : null;
  return {
    path: name ? `/${code}/${name}/` : `/${code}/`,
    sitemap: false,
    canonical: own || (shop ? `/brands/${shop.slug}/` : '/'),
    meta: ownRoute ? ownRoute.meta : shop ? shopPageMeta(shop) : PAGE_META.home,
  };
};
const PREVIEW_CHANNELS = ['ig', 'wa', 'rd'];
const SHORT_ROUTES = [
  ...Object.keys(CHANNELS).map((code) => shortRoute(code)),
  ...PREVIEW_CHANNELS.flatMap((code) => SHOP_PAGES.map((s) => shortRoute(code, s.slug))),
  ...CAMPAIGNS.map((c) => shortRoute(...c.split('/'))),
];
const TAKEN = new Set(ROUTES.map((r) => r.path));
for (const r of SHORT_ROUTES) {
  if (TAKEN.has(r.path)) continue;
  TAKEN.add(r.path);
  ROUTES.push(r);
}

// Deliberately absent: /select and /results. They only mean anything with a
// live search behind them, so they stay out of the sitemap and out of the
// crawler's way (robots.txt disallows both).

const shell = await readFile(path.join(DIST, 'index.html'), 'utf8');

/** Replace a <meta> tag's content whether it's written on one line or several. */
function setMeta(html, attr, key, value) {
  const re = new RegExp(`<meta\\s+${attr}="${key}"\\s+content="[^"]*"\\s*/>`);
  if (!re.test(html)) throw new Error(`prerender: index.html has no <meta ${attr}="${key}">`);
  return html.replace(re, `<meta ${attr}="${key}" content="${esc(value)}" />`);
}

const NAV = [
  ['/', SITE_NAME],
  ['/how-it-works/', 'How it works'],
  ['/brands/', 'Store deals'],
  ['/about/', 'About'],
  ['/contact/', 'Contact'],
];

/**
 * Give the copy its own title, description, canonical URL, structured data
 * and readable text. index.html hardcodes all of these to the homepage;
 * usePageTitle / useJsonLd rewrite them once React boots, but a crawler that
 * reads the raw file (and every link preview — WhatsApp, Slack, LinkedIn —
 * which never runs the JS at all) sees only what's in the file as served.
 *
 * The body goes inside #root, so createRoot() replaces it on first render —
 * visitors see the app. While the bundle loads, the #boot-splash logo
 * screen from index.html covers this plain text, so people never see it. The JSON-LD blocks are tagged
 * data-prerendered and removed by main.jsx on boot, because useJsonLd adds
 * its own copy and a page must not carry two FAQ blocks.
 */
function renderRoute(html, route) {
  const url = `${SITE_URL}${route.canonical ?? route.path}`;
  const title = route.meta.title ? `${route.meta.title} — ${SITE_NAME}` : HOME_TITLE;
  const { description } = route.meta;

  let out = html
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`);
  out = setMeta(out, 'name', 'description', description);
  out = setMeta(out, 'property', 'og:title', title);
  out = setMeta(out, 'property', 'og:description', description);
  out = setMeta(out, 'property', 'og:url', url);
  out = setMeta(out, 'name', 'twitter:title', title);
  out = setMeta(out, 'name', 'twitter:description', description);

  const jsonLd = (route.jsonLd ?? [])
    .map((d) => `<script type="application/ld+json" data-prerendered>${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`)
    .join('\n    ');
  if (jsonLd) out = out.replace('</head>', `    ${jsonLd}\n  </head>`);

  if (route.seed) {
    const { html: page, after } = renderBuyPage(route.seed.slug, route.seed);
    if (BUY_CHUNK) out = out.replace('</head>', `  <link rel="modulepreload" crossorigin href="/assets/${BUY_CHUNK}">\n  </head>`);
    const root = /<div id="root">[\s\S]*?<\/svg><\/div><\/div>/;
    if (!root.test(out)) throw new Error('prerender: index.html #root should hold only the boot splash');
    return out.replace(root, () => `<div id="root">${page}</div>\n    ${after}`);
  }

  const body = route.body ? route.body() : head(route.meta);
  const nav = `<nav>${NAV.map(([href, text]) => link(href, text)).join(' · ')}</nav>`;
  const block =
    '<div data-prerendered style="max-width:600px;margin:0 auto;padding:56px 16px;' +
    'font-family:system-ui,sans-serif;color:#16202B;line-height:1.55">' +
    `${nav}${body}</div>`;
  // After the first-second splash (index.html), which covers this text until
  // the app boots. createRoot() then replaces both.
  const ROOT_END = '</svg></div></div>';
  if (out.split(ROOT_END).length !== 2) throw new Error('prerender: index.html #root should hold only the boot splash');
  return out.replace(ROOT_END, `</svg></div>${block}</div>`);
}

for (const route of ROUTES) {
  const dir = path.join(DIST, route.path);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, 'index.html'), renderRoute(shell, route));
}

// Shops Dealo no longer sells. Their old page would otherwise answer 404 with
// the homepage as its canonical (Westside, 11 Dec 2026: 8 clicks from Google's
// AI answers in 3 months). A zero-second refresh plus a canonical tells Google
// and visitors the page moved to the shop list; the host cannot do a true 301
// from this repo.
const RETIRED_SHOPS = { westside: '/brands/' };
for (const [slug, to] of Object.entries(RETIRED_SHOPS)) {
  const dir = path.join(DIST, 'brands', slug);
  await mkdir(dir, { recursive: true });
  await writeFile(
    path.join(dir, 'index.html'),
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Moved: shops on Dealo</title>` +
      `<meta http-equiv="refresh" content="0;url=${to}"><link rel="canonical" href="${SITE_URL}${to}">` +
      `<meta name="robots" content="noindex, follow"></head><body><a href="${to}">All shops on Dealo</a></body></html>\n`,
  );
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<!-- Generated by scripts/prerender.mjs on every build. Don't edit by hand. -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.filter((r) => r.sitemap !== false).map(
  (r) => `  <url>
    <loc>${SITE_URL}${r.path}</loc>${r.lastmod ? `\n    <lastmod>${r.lastmod}</lastmod>` : ''}
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`,
).join('\n')}
</urlset>
`;
await writeFile(path.join(DIST, 'sitemap.xml'), sitemap);
await writeFile(path.join(DIST, 'llms.txt'), llmsTxt());
await writeFile(path.join(DIST, 'llms-full.txt'), llmsFullTxt());

console.log(`prerender: wrote ${ROUTES.length} pages (${BUY_PAGES.length} buy pages, ${SHORT_ROUTES.length} short links) + sitemap.xml + llms.txt + llms-full.txt`);
