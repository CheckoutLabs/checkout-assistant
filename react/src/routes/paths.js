/**
 * Single source of truth for route paths. Always reference ROUTES.* instead of
 * hardcoding strings so links and redirects stay in sync.
 */
export const ROUTES = {
  home: '/',
  select: '/select',
  results: '/results',
  // One shop's voucher compared across Dealo, Gyftr, Maximize and Woohoo (src/pages/ShopPage.jsx).
  shop: '/shop',
  howItWorks: '/how-it-works',
  saleCalendar: '/sale-calendar',
  exclusiveDeals: '/exclusive-deals',
  // One page per brand, so each can be found (and linked to) on its own.
  // Same page as above; the optional ending picks which brand it opens on.
  exclusiveDeal: '/exclusive-deals/:slug?',
  exclusiveDealFor: (slug) => `/exclusive-deals/${slug}`,
  brands: '/brands',
  brand: '/brands/:slug',
  brandFor: (slug) => `/brands/${slug}`,
  // Shop pages grouped by kind of shop (food, fashion…), see src/seo/categories.js.
  category: '/gift-cards/:slug',
  categoryFor: (slug) => `/gift-cards/${slug}`,
  // Plain-language guides, see src/seo/guides.js.
  guide: '/guides/:slug',
  guideFor: (slug) => `/guides/${slug}`,
  // Buy a voucher inside Dealo. The address every other surface sends people to.
  buy: '/buy/:slug',
  buyFor: (slug) => `/buy/${slug}`,
  // Shops around one spot, for a billboard's QR (src/seo/places.js).
  place: '/near/:slug',
  placeFor: (slug) => `/near/${slug}`,
  about: '/about',
  contact: '/contact',
  join: '/join',
  privacy: '/privacy',
  terms: '/terms',
  chatApps: '/chatgpt-claude',
};
