/**
 * Upcoming sales and occasions, copied by hand from the Events page in the
 * Hubble partner dashboard (it sits behind a login, so the site can't read it
 * live). Last copied 17 Dec 2026. To update: edit this list; past events hide
 * themselves on the last day.
 *
 * `shops` are shop-page slugs (src/data/shopPages.json). A shop with no page,
 * an in-store-only card, or a discount under MIN_PCT is left out when shown, and an
 * event with no shop left is not shown at all.
 */
export const MIN_PCT = 3;

export const SALES = [
  { name: 'Westside Year-End Winter Markdown', start: '2026-12-20', end: '2026-12-31', shops: [] },
  { name: 'Christmas', start: '2026-12-25', end: '2026-12-25', shops: ['amazon-prime', 'pvr'] },
  { name: 'Nykaa Year-End Sale', start: '2026-12-26', end: '2026-12-31', shops: ['nykaa'] },
  { name: 'Amazon New Year Sale Preview', start: '2026-12-28', end: '2027-01-05', shops: ['amazon'] },
  { name: 'New Year’s Eve', start: '2026-12-31', end: '2026-12-31', shops: ['swiggy', 'bookmyshow'] },
];
