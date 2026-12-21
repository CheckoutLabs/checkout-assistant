/** Shop search: one shop's voucher compared across Dealo, Gyftr, Maximize and Woohoo.
 *  GET /shop-search -> { found, step: 'pick-shop' | 'pick-option' | 'compare', ... }
 *  (see src/services/registry_search.py). Free to answer, so no rate limit to worry about. */
import { apiClient } from './client';

export const shopSearchApi = {
  /** Everything optional except q (or brandId). Never throws: a failure reads as "not found". */
  search: async ({ q = '', brandId = null, optionId = null, mode = 'UPI', amount = null, signal } = {}) => {
    const params = { q, mode };
    if (brandId) params.brand_id = brandId;
    if (optionId) params.option_id = optionId;
    if (amount) params.amount = amount;
    try {
      const { data } = await apiClient.get('/shop-search', { params, signal, timeout: 8000 });
      return data || { found: false };
    } catch {
      return { found: false, unavailable: true };
    }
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
