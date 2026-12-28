/**
 * The voucher baked into a /buy/<slug>/ file by scripts/prerender.mjs (rate,
 * amounts and rules as read that morning), so the page can show them at once
 * while the live rate loads. Buying always waits for the live price.
 */

// Same limit as KEEP_DAYS in scripts/build_buy_pages.py. The page's own small
// script (seo/buyFirstPaint.jsx) applies the same three checks.
export const SEED_DAYS = 3;

export function buySeed(slug, inStore) {
  try {
    const seed = JSON.parse(document.getElementById('buy-seed')?.textContent || 'null');
    if (!seed || seed.slug !== slug) return null;
    if (inStore && !seed.brand.in_store) return null; // the link wants the in-store card
    if (Date.now() - Date.parse(seed.checked) > (SEED_DAYS + 1) * 86400000) return null;
    return seed.brand;
  } catch {
    return null;
  }
}

/**
 * What one card of this amount costs at this rate, before /hubble/offer
 * answers. null when the amount would be split into several cards: only the
 * server works that out.
 */
export function estimate(brand, amount) {
  if (!(amount >= brand.min_amount) || (brand.max_amount && amount > brand.max_amount)) return null;
  if (brand.cards.length && !brand.cards.includes(amount)) return null;
  const pay = amount * (1 - brand.discount_pct / 100);
  return { you_pay: pay, you_save: amount - pay };
}
