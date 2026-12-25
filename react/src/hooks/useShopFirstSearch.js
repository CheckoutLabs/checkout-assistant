import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { isShopAnswer, shopSearchApi } from '@/api/shopSearch.api';
import { ROUTES } from '@/routes/paths';
import { track } from '@/utils/analytics';

/**
 * Every search box on the site asks the shop comparison first. A shop's name on its own
 * (including "make my trip" or "mmt") opens the comparison of Dealo, Gyftr, Maximize and
 * Woohoo; anything else (a product, a link, a shop we have no voucher for, or the price
 * list being unreachable) runs `fallback(q)`, the search as it always was.
 */
export function useShopFirstSearch(fallback) {
  const navigate = useNavigate();
  const [checking, setChecking] = useState(false);

  const submit = async (q) => {
    setChecking(true);
    try {
      const shop = await shopSearchApi.search({ q });
      if (shop.unavailable) track('Shop Search Failed', { query: q });
      if (isShopAnswer(q, shop)) {
        navigate(`${ROUTES.shop}?q=${encodeURIComponent(q)}${shop.step === 'pick-shop' ? '' : `&brand=${shop.brandId}`}${shop.step === 'compare' ? `&option=${shop.options[0].optionId}` : ''}`);
        return;
      }
    } catch {
      // fall through to the normal search
    } finally {
      setChecking(false);
    }
    fallback(q);
  };

  return { submit, checking };
}
