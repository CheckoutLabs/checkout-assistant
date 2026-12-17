/**
 * Upcoming sales and occasions, copied by hand from the Events page in the
 * Hubble partner dashboard (it sits behind a login, so the site can't read it
 * live). Last copied 17 Dec 2026. To update: edit this list; the calendar
 * shows whatever is here.
 *
 * `short` is the label inside a calendar square. `logos` are the shops' pictures (public/brand-logos/sales/<name>.webp, Hubble's own thumbnails). `look` is the sale's own design (picture + two colours for the gradient); pictures live in components/common/SaleArt.jsx. `shops` are shop-page slugs
 * (src/data/shopPages.json); a shop only gets a button if it has a page, sells
 * online, and its discount is at least MIN_PCT.
 */
export const MIN_PCT = 3;

export const SALES = [
  { name: 'Westside Year-End Winter Markdown', short: 'Westside', start: '2026-12-20', end: '2026-12-31', shops: [], logos: ['westside'], look: { art: 'hanger', from: '#0B4F6C', to: '#2A8FA8' } },
  { name: 'Christmas', short: 'Christmas', start: '2026-12-25', end: '2026-12-25', shops: ['amazon-prime', 'pvr'], logos: ['amazon-prime', 'pvr'], look: { art: 'tree', from: '#B3261E', to: '#6E1410' } },
  { name: 'Nykaa Year-End Sale', short: 'Nykaa', start: '2026-12-26', end: '2026-12-31', shops: ['nykaa'], logos: ['nykaa'], look: { art: 'sparkle', from: '#E5258B', to: '#A3135F' } },
  { name: 'Amazon New Year Sale Preview', short: 'Amazon', start: '2026-12-28', end: '2027-01-05', shops: ['amazon'], logos: ['amazon'], look: { art: 'box', from: '#2B3A4F', to: '#4A6280' } },
  { name: 'New Year’s Eve', short: 'New Year’s Eve', start: '2026-12-31', end: '2026-12-31', shops: ['swiggy', 'bookmyshow'], logos: ['swiggy', 'bookmyshow'], look: { art: 'burst', from: '#2A1B6B', to: '#6B3FA0' } },
];
