/**
 * Place pages: /near/<slug>/ — the shops around one spot in a city where a
 * Dealo gift card works at the billing counter, grouped by area.
 *
 * Made for the QR code on Dealo's Kolkata billboards (Dec 2026): the Park
 * Street board's QR (getdealo.in/b/2, see seo/shortLinks.js) opens
 * /near/park-street/.
 *
 * Shop list: every in-store shop in shopPages.json, looked up on Google Maps
 * (23 Dec 2026), kept within ~3 km of the board, wrong matches removed by
 * hand. `km` is the distance from the board; `where` is the street or mall
 * floor. The discount is NOT stored here: the page reads today's in-store
 * rate from shopPages.json, and hides a shop that no longer works in store
 * or pays less than MIN_PCT.
 */
export const MIN_PCT = 5;

export const PLACES = [
  {
    slug: 'park-street',
    name: 'Park Street',
    prep: 'on',
    city: 'Kolkata',
    areas: [
    {
      key: 'ps',
      name: "Park Street",
      oneBuilding: false,
      shops: [
      { slug: "giva", where: "12D Park St", km: 1.25, logo: "https://cdn.myhubble.money/voucher-products/giva/square-logo/active.webp" },
      { slug: "apollo-pharmacy", where: "1 Sarojini Naidu Sarani", km: 0.25, logo: "https://cdn.myhubble.money/voucher-products/apollo/square-logo/active.webp" },
      { slug: "baskin-robbins", where: "20F Park St", km: 1.07, logo: "https://cdn.myhubble.money/voucher-products/baskin-robbins/square-logo/active.webp" },
      { slug: "lenskart", where: "29 Park St", km: 1.21, logo: "https://cdn.myhubble.money/voucher-products/lenskart/square-logo/active.webp" },
      { slug: "o2-spa", where: "Little Russel St", km: 1.27, logo: "https://cdn.myhubble.money/voucher-products/o2-spa-salon/square-logo/active.webp" },
      { slug: "blue-tokai", where: "31 Chowringee Road", km: 1.44, logo: "https://cdn.myhubble.money/voucher-products/blue-tokai/square-logo/active.webp" },
      { slug: "raymond", where: "103 Park St", km: 0.41, logo: "https://cdn.myhubble.money/voucher-products/the-raymond-shop/square-logo/active.webp" },
      { slug: "helios", where: "20K Park St", km: 1.08, logo: "https://cdn.myhubble.money/voucher-products/helios/square-logo/active.webp" },
      { slug: "subway", where: "57A Park St", km: 1.08, logo: "https://cdn.myhubble.money/voucher-products/subway/square-logo/active.webp" },
      { slug: "starbucks", where: "57A Park St", km: 1.04, logo: "https://cdn.myhubble.money/voucher-products/starbucks/square-logo/active.webp" },
      { slug: "lawrence-and-mayo", where: "20E Park St", km: 1.06, logo: "https://cdn.myhubble.money/voucher-products/lawrence-and-mayo/square-logo/active.webp" },
      { slug: "snitch", where: "2 Russel St", km: 1.28, logo: "https://cdn.myhubble.money/voucher-products/snitch/square-logo/active.webp" },
      { slug: "wow-china", where: "Park Street area", km: 0.86, logo: "https://cdn.myhubble.money/voucher-products/wow-china/square-logo/active.webp" },
      { slug: "barbeque-nation", where: "24 Park St", km: 0.92, logo: "https://cdn.myhubble.money/voucher-products/barbeque-nation/square-logo/active.webp" },
      { slug: "beer-cafe", where: "24 Park St", km: 0.94, logo: "https://cdn.myhubble.money/voucher-products/beer-cafe/square-logo/active.webp" },
      { slug: "fastrack", where: "20 Park St", km: 1.05, logo: "https://cdn.myhubble.money/voucher-products/fastrack/square-logo/active.webp" },
      { slug: "kfc", where: "Sir William Jones Sarani", km: 1.09, logo: "https://cdn.myhubble.money/voucher-products/kfc/square-logo/active.webp" },
      { slug: "wow-momo", where: "57 Park St", km: 1.13, logo: "https://cdn.myhubble.money/voucher-products/wow-momo/square-logo/active.webp" },
      { slug: "nykaa-luxe", where: "55 Park St", km: 1.14, logo: "https://cdn.myhubble.money/voucher-products/nykaa-luxe/square-logo/active.webp" },
      { slug: "himalaya", where: "Jawaharlal Nehru Rd", km: 1.32, logo: "https://cdn.myhubble.money/voucher-products/himalaya/square-logo/active.webp" },
      { slug: "absolute-barbecues", where: "near Park Street", km: 1.38, logo: "https://cdn.myhubble.money/voucher-products/absolute-barbecues/square-logo/active.webp" },
      { slug: "bata", where: "7B Middleton St", km: 0.88, logo: "https://cdn.myhubble.money/voucher-products/bata/square-logo/active.webp" },
      { slug: "tasva", where: "24/1 Park St", km: 0.97, logo: "https://cdn.myhubble.money/voucher-products/tasva/square-logo/active.webp" },
      { slug: "titan-eye-plus", where: "20G Park St", km: 1.07, logo: "https://cdn.myhubble.money/voucher-products/titaneyeplus/square-logo/active.webp" },
      ],
    },
    {
      key: 'nm',
      name: "New Market & Esplanade",
      oneBuilding: false,
      shops: [
      { slug: "cafe-coffee-day", where: "6 Chittaranjan Ave", km: 2.34, logo: "https://cdn.myhubble.money/voucher-products/cafe-coffee-day/square-logo/active.webp" },
      { slug: "apollo-pharmacy", where: "Bentinck St", km: 2.59, logo: "https://cdn.myhubble.money/voucher-products/apollo/square-logo/active.webp" },
      { slug: "puma", where: "Jawaharlal Nehru Rd", km: 1.9, logo: "https://cdn.myhubble.money/voucher-products/puma/square-logo/active.webp" },
      { slug: "woodland", where: "11/1 Lindsay St", km: 1.59, logo: "https://cdn.myhubble.money/voucher-products/woodland/square-logo/active.webp" },
      { slug: "raymond", where: "7/1A Lindsay St", km: 1.64, logo: "https://cdn.myhubble.money/voucher-products/the-raymond-shop/square-logo/active.webp" },
      { slug: "wow-chicken", where: "61 Muzaffar Ahmed St", km: 0.71, logo: "https://cdn.myhubble.money/voucher-products/wow-chicken/square-logo/active.webp" },
      { slug: "fastrack", where: "12/1 Lindsay St", km: 1.56, logo: "https://cdn.myhubble.money/voucher-products/fastrack/square-logo/active.webp" },
      { slug: "firstcry", where: "20C Lindsay St", km: 1.74, logo: "https://cdn.myhubble.money/voucher-products/firstcry/square-logo/active.webp" },
      { slug: "barbeque-nation", where: "Lindsay St", km: 1.75, logo: "https://cdn.myhubble.money/voucher-products/barbeque-nation/square-logo/active.webp" },
      { slug: "wow-china", where: "Lindsay St", km: 1.75, logo: "https://cdn.myhubble.money/voucher-products/wow-china/square-logo/active.webp" },
      { slug: "wow-momo", where: "Lindsay St", km: 1.75, logo: "https://cdn.myhubble.money/voucher-products/wow-momo/square-logo/active.webp" },
      { slug: "kfc", where: "New Empire Cinema Building", km: 1.81, logo: "https://cdn.myhubble.money/voucher-products/kfc/square-logo/active.webp" },
      { slug: "v-mart", where: "Jawaharlal Nehru Rd", km: 2.1, logo: "https://cdn.myhubble.money/voucher-products/vmart/square-logo/active.webp" },
      { slug: "titan-eye-plus", where: "12/1 Lindsay St", km: 1.54, logo: "https://cdn.myhubble.money/voucher-products/titaneyeplus/square-logo/active.webp" },
      { slug: "wildcraft", where: "Lindsay St", km: 1.6, logo: "https://cdn.myhubble.money/voucher-products/wildcraft/square-logo/active.webp" },
      { slug: "tasva", where: "7A Lindsay St", km: 1.68, logo: "https://cdn.myhubble.money/voucher-products/tasva/square-logo/active.webp" },
      { slug: "bata", where: "Lindsay St", km: 1.74, logo: "https://cdn.myhubble.money/voucher-products/bata/square-logo/active.webp" },
      { slug: "soch", where: "20 Lindsay St", km: 1.75, logo: "https://cdn.myhubble.money/voucher-products/soch/square-logo/active.webp" },
      ],
    },
    {
      key: 'qm',
      name: "Quest Mall",
      oneBuilding: true,
      shops: [
      { slug: "pvr", where: "4th floor", km: 0.97, logo: "https://cdn.myhubble.money/voucher-products/pvr/square-logo/active.webp" },
      { slug: "brooks-brothers", where: "1st floor", km: 0.91, logo: "https://cdn.myhubble.money/voucher-products/brooks-brothers/square-logo/active.webp" },
      { slug: "ferragamo", where: "Quest Mall", km: 0.92, logo: "https://cdn.myhubble.money/voucher-products/ferragamo/square-logo/active.webp" },
      { slug: "diesel", where: "1st floor", km: 0.94, logo: "https://cdn.myhubble.money/voucher-products/diesel/square-logo/active.webp" },
      { slug: "paul-and-shark", where: "Quest Mall", km: 0.95, logo: "https://cdn.myhubble.money/voucher-products/paul-and-shark/square-logo/active.webp" },
      { slug: "ritu-kumar", where: "Quest Mall", km: 0.96, logo: "https://cdn.myhubble.money/voucher-products/ritu_kumar/square-logo/active.webp" },
      { slug: "satya-paul", where: "2nd floor", km: 0.96, logo: "https://cdn.myhubble.money/voucher-products/satya-paul/square-logo/active.webp" },
      { slug: "armani-exchange", where: "1st floor", km: 0.97, logo: "https://cdn.myhubble.money/voucher-products/armani-exchange/square-logo/active.webp" },
      { slug: "canali", where: "Ground floor", km: 0.98, logo: "https://cdn.myhubble.money/voucher-products/canali/square-logo/active.webp" },
      { slug: "villeroy-and-boch", where: "3rd floor", km: 0.98, logo: "https://cdn.myhubble.money/voucher-products/villeroy-and-boch/square-logo/active.webp" },
      { slug: "hugo-boss", where: "Ground floor", km: 0.99, logo: "https://cdn.myhubble.money/voucher-products/hugo-boss/square-logo/active.webp" },
      { slug: "michael-kors", where: "Quest Mall", km: 0.99, logo: "https://cdn.myhubble.money/voucher-products/micheal-kors/square-logo/active.webp" },
      { slug: "tods", where: "Ground floor", km: 0.99, logo: "https://cdn.myhubble.money/voucher-products/tods/square-logo/active.webp" },
      { slug: "dune-london", where: "1st floor", km: 1.0, logo: "https://cdn.myhubble.money/voucher-products/dune-london/square-logo/active.webp" },
      { slug: "emporio-armani", where: "Quest Mall", km: 1.0, logo: "https://cdn.myhubble.money/voucher-products/emporio-armani/square-logo/active.webp" },
      { slug: "hamleys", where: "3rd floor", km: 1.0, logo: "https://cdn.myhubble.money/voucher-products/hamleys/square-logo/active.webp" },
      { slug: "jimmy-choo", where: "Quest Mall", km: 1.0, logo: "https://cdn.myhubble.money/voucher-products/jimmy-choo/square-logo/active.webp" },
      { slug: "mothercare", where: "3rd floor", km: 1.0, logo: "https://cdn.myhubble.money/voucher-products/mothercare/square-logo/active.webp" },
      { slug: "scotch-and-soda", where: "2nd floor", km: 1.0, logo: "https://cdn.myhubble.money/voucher-products/scotch-and-soda/square-logo/active.webp" },
      { slug: "skechers", where: "2nd floor", km: 1.0, logo: "https://cdn.myhubble.money/voucher-products/sketchers/square-logo/active.webp" },
      { slug: "steve-madden", where: "2nd floor", km: 1.0, logo: "https://cdn.myhubble.money/voucher-products/steve-madden/square-logo/active.webp" },
      { slug: "tumi", where: "1st floor", km: 1.0, logo: "https://cdn.myhubble.money/voucher-products/tumi/square-logo/active.webp" },
      { slug: "coach", where: "Ground floor", km: 1.01, logo: "https://cdn.myhubble.money/voucher-products/coach/square-logo/active.webp" },
      { slug: "sunglass-hut", where: "1st floor", km: 1.02, logo: "https://cdn.myhubble.money/voucher-products/sunglass_hut/square-logo/active.webp" },
      { slug: "superdry", where: "1st floor", km: 1.02, logo: "https://cdn.myhubble.money/voucher-products/super-dry/square-logo/active.webp" },
      { slug: "puma", where: "Quest Mall", km: 1.01, logo: "https://cdn.myhubble.money/voucher-products/puma/square-logo/active.webp" },
      { slug: "pure-home-living", where: "3rd floor", km: 1.0, logo: "https://cdn.myhubble.money/voucher-products/pure_home_living/square-logo/active.webp" },
      { slug: "rare-rabbit", where: "Quest Mall", km: 0.91, logo: "https://cdn.myhubble.money/voucher-products/rare_rabit/square-logo/active.webp" },
      { slug: "charles-and-keith", where: "2nd floor", km: 0.98, logo: "https://cdn.myhubble.money/voucher-products/charles-and-keith/square-logo/active.webp" },
      { slug: "aldo", where: "Quest Mall", km: 1.0, logo: "https://cdn.myhubble.money/voucher-products/aldo/square-logo/active.webp" },
      { slug: "timezone", where: "Basement", km: 1.03, logo: "https://cdn.myhubble.money/voucher-products/time-zone/square-logo/active.webp" },
      { slug: "pizza-hut", where: "Quest Mall", km: 0.99, logo: "https://cdn.myhubble.money/voucher-products/pizza-hut/square-logo/active.webp" },
      { slug: "forever-new", where: "2nd floor", km: 1.0, logo: "https://cdn.myhubble.money/voucher-products/forever-new/square-logo/active.webp" },
      { slug: "starbucks", where: "6th floor", km: 1.0, logo: "https://cdn.myhubble.money/voucher-products/starbucks/square-logo/active.webp" },
      { slug: "william-penn", where: "3rd floor", km: 1.0, logo: "https://cdn.myhubble.money/voucher-products/willian-pen/square-logo/active.webp" },
      { slug: "kfc", where: "4th floor", km: 0.99, logo: "https://cdn.myhubble.money/voucher-products/kfc/square-logo/active.webp" },
      { slug: "wow-chicken", where: "Quest Mall", km: 1.0, logo: "https://cdn.myhubble.money/voucher-products/wow-chicken/square-logo/active.webp" },
      { slug: "rareism", where: "Quest Mall", km: 0.62, logo: "https://cdn.myhubble.money/voucher-products/rareism/square-logo/active.webp" },
      ],
    },
    {
      key: 'pc',
      name: "Park Circus & Ballygunge",
      oneBuilding: false,
      shops: [
      { slug: "archies", where: "18A Syed Amir Ali Ave", km: 0.73, logo: "https://cdn.myhubble.money/voucher-products/archies/square-logo/active.webp" },
      { slug: "apollo-pharmacy", where: "102 Karaya Rd", km: 0.83, logo: "https://cdn.myhubble.money/voucher-products/apollo/square-logo/active.webp" },
      { slug: "baskin-robbins", where: "Ballygunge Circular Rd", km: 0.91, logo: "https://cdn.myhubble.money/voucher-products/baskin-robbins/square-logo/active.webp" },
      { slug: "blue-tokai", where: "11 Palit St", km: 2.36, logo: "https://cdn.myhubble.money/voucher-products/blue-tokai/square-logo/active.webp" },
      { slug: "o2-spa", where: "17 Garcha 1st Ln", km: 2.64, logo: "https://cdn.myhubble.money/voucher-products/o2-spa-salon/square-logo/active.webp" },
      { slug: "lenskart", where: "8A Dover Ln", km: 2.89, logo: "https://cdn.myhubble.money/voucher-products/lenskart/square-logo/active.webp" },
      { slug: "mainland-china", where: "3A Gurusaday Dutta Rd", km: 1.14, logo: "https://cdn.myhubble.money/voucher-products/mainland-china/square-logo/active.webp" },
      { slug: "third-wave-coffee", where: "19 Ballygunge Park Rd", km: 1.58, logo: "https://cdn.myhubble.money/voucher-products/third-wave-coffee/square-logo/active.webp" },
      { slug: "linen-club", where: "Old Gariahat Rd", km: 2.33, logo: "https://cdn.myhubble.money/voucher-products/linen-club/square-logo/active.webp" },
      { slug: "starbucks", where: "95 Dr Amiya Bose Sarani Rd", km: 2.41, logo: "https://cdn.myhubble.money/voucher-products/starbucks/square-logo/active.webp" },
      { slug: "pantaloons", where: "49/1 Gariahat Rd", km: 2.68, logo: "https://cdn.myhubble.money/voucher-products/pantaloons/square-logo/active.webp" },
      { slug: "wow-momo", where: "Ashutosh Chowdary Avenue", km: 2.21, logo: "https://cdn.myhubble.money/voucher-products/wow-momo/square-logo/active.webp" },
      { slug: "bata", where: "54 Syed Amir Ali Ave", km: 1.09, logo: "https://cdn.myhubble.money/voucher-products/bata/square-logo/active.webp" },
      { slug: "titan-eye-plus", where: "6 Dover lane", km: 2.89, logo: "https://cdn.myhubble.money/voucher-products/titaneyeplus/square-logo/active.webp" },
      ],
    },
    ],
  },
];

export const placeBySlug = (slug) => PLACES.find((p) => p.slug === slug) || null;

/** Today's in-store rate for a shop page, or null when it no longer works in store. */
export function inStorePct(shop) {
  const h = shop?.hubble;
  if (!h || !(h.in_store || (h.works || []).includes('OFFLINE'))) return null;
  return typeof h.pct === 'number' ? h.pct : null;
}

/** The place's areas with each shop joined to its shop page, best rate first; empty areas dropped. */
export function placeAreas(place, shopPages) {
  const bySlug = new Map(shopPages.map((s) => [s.slug, s]));
  return place.areas
    .map((a) => ({
      ...a,
      shops: a.shops
        .map((s) => {
          const page = bySlug.get(s.slug);
          const pct = inStorePct(page);
          return page && pct != null && pct >= MIN_PCT ? { ...s, name: page.name, pct } : null;
        })
        .filter(Boolean)
        .sort((x, y) => y.pct - x.pct || x.km - y.km),
    }))
    .filter((a) => a.shops.length);
}

/** "5 min walk" near by, else "1.8 km". */
export const walkLabel = (km) => (km < 1.6 ? `${Math.max(1, Math.round(km * 13))} min walk` : `${km.toFixed(1)} km`);

export function placeMeta(place, areas) {
  const n = areas.reduce((t, a) => t + a.shops.length, 0);
  return {
    title: `Pay less ${place.prep} ${place.name}, ${place.city}: ${n} shops with gift card discounts`,
    description: `${n} shops around ${place.name}, ${place.city} where a Dealo gift card saves you money at the billing counter. Pick the shop, buy its gift card on Dealo, show it at billing.`,
    heading: `Pay less ${place.prep} ${place.name}.`,
    intro: `${n} shops around you where a Dealo gift card saves you money. Pick your shop.`,
  };
}
