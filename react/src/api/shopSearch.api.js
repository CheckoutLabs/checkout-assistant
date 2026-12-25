/** Shop search: one shop's voucher compared across Dealo, Gyftr, Maximize and Woohoo.
 *  GET /shop-search -> { found, step: 'pick-shop' | 'pick-option' | 'compare', ... }
 *  (see src/services/registry_search.py). Free to answer, so no rate limit to worry about. */
import { apiClient } from './client';

// One slow or dropped reply must not become "no result": ask again before giving up.
const TRIES_MS = [7000, 7000, 10000];
const PAUSE_MS = 600;
const pause = () => new Promise((resolve) => { setTimeout(resolve, PAUSE_MS); });

export const shopSearchApi = {
  /** Everything optional except q (or brandId). Never throws: `unavailable` means every try failed,
   *  which is not the same as the shop having no voucher. */
  search: async ({ q = '', brandId = null, optionId = null, mode = 'UPI', amount = null, signal } = {}) => {
    const params = { q, mode };
    if (brandId) params.brand_id = brandId;
    if (optionId) params.option_id = optionId;
    if (amount) params.amount = amount;
    for (let i = 0; i < TRIES_MS.length; i += 1) {
      if (i) await pause();
      if (signal?.aborted) break;
      try {
        const { data } = await apiClient.get('/shop-search', { params, signal, timeout: TRIES_MS[i] });
        if (data && !data.unavailable) return data;
      } catch {
        // try again
      }
    }
    return { found: false, unavailable: true };
  },
};

const LINK_RE = /https?:\/\/|www\./i;

/**
 * Does this search name just a shop (maybe with one of its options or an amount)?
 * Then the shop page answers it. Anything that looks like a product ("amazon echo dot")
 * or a link goes to the normal product search, as before.
 */
export function isShopAnswer(query, data) {
  if (LINK_RE.test(query || '')) return false;
  if (!data?.found) return false;
  if (data.step === 'pick-shop') return true;
  if (data.step !== 'pick-option' && data.step !== 'compare') return false;
  return !(data.unmatchedWords || []).length;
}
