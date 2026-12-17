/**
 * Upcoming sales and occasions, copied by hand from the Events page in the
 * Hubble partner dashboard (it sits behind a login, so the site can't read it
 * live). Last copied 17 Dec 2026. To update: edit this list; the calendar
 * shows whatever is here.
 *
 * `short` is the label inside a calendar square (`tiny`: the even shorter one for phones). `logos` are the shops' pictures (public/brand-logos/sales/<name>.webp, Hubble's own thumbnails). `shops` are shop-page slugs
 * (src/data/shopPages.json); a shop only gets a button if it has a page, sells
 * online, and its discount is at least MIN_PCT.
 */
export const MIN_PCT = 3;

export const SALES = [
  { name: 'Westside Year-End Winter Markdown', short: 'Westside', start: '2026-12-20', end: '2026-12-31', shops: [], logos: ['westside'] },
  { name: 'Christmas', short: 'Christmas', start: '2026-12-25', end: '2026-12-25', shops: ['amazon-prime', 'pvr'], logos: ['amazon-prime', 'pvr'] },
  { name: 'Nykaa Year-End Sale', short: 'Nykaa', start: '2026-12-26', end: '2026-12-31', shops: ['nykaa'], logos: ['nykaa'] },
  { name: 'Amazon New Year Sale Preview', short: 'Amazon', start: '2026-12-28', end: '2027-01-05', shops: ['amazon'], logos: ['amazon'] },
  { name: 'New Year’s Eve', short: 'New Year’s Eve', tiny: 'NYE', start: '2026-12-31', end: '2026-12-31', shops: ['swiggy', 'bookmyshow'], logos: ['swiggy', 'bookmyshow'] },
];
