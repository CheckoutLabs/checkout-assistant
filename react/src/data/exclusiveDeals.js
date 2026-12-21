/**
 * Exclusive Deals — deals the owner agreed directly with a brand, found nowhere
 * else. This file is the whole list: add a block, ship, and the card appears.
 *
 * Fields (all plain text):
 *   name      shop name shown on the card
 *   offer     the deal in one line, e.g. "20% off your first order"
 *   details   optional, one or two sentences of conditions
 *   code      optional promo code (shown with a copy button)
 *   url       the link people tap to get the deal (the brand's own page)
 *   theme     optional: the brand's own look for its card (logo, photo, colours, fonts)
 *   expires   optional last day, 'YYYY-MM-DD' (IST). The card disappears after it.
 *
 * A deal with no `offer` is skipped, so a half-filled block never goes live.
 */
export const EXCLUSIVE_DEALS = [
  {
    name: 'Pocket Grooming',
    offer: '10% off your order',
    details: 'No minimum order. One use per phone number or email.',
    code: 'DEALO10',
    url: 'https://pocketgrooming.com/discount/DEALO10',
    // Taken from pocketgrooming.com: their logo, a product photo, colours and fonts.
    theme: {
      logo: '/exclusive/pocket-grooming/logo.png',
      photo: '/exclusive/pocket-grooming/box.jpg',
      photoAlt: 'Pocket Grooming shaving foam box on a wooden stool',
      tagline: 'Micro format, full function.',
      bg: '#F2EEE3',
      ink: '#14120F',
      accent: '#B5502B',
      accent2: '#7B7F4C',
      heading: "'Archivo', sans-serif",
      mono: "'IBM Plex Mono', monospace",
      fontsUrl: 'https://fonts.googleapis.com/css2?family=Archivo:wght@500;700;800&family=IBM+Plex+Mono:wght@500;600&display=swap',
    },
  },
  // {
  //   name: 'Pocket Grooming',
  //   offer: '',
  //   details: '',
  //   code: '',
  //   url: '',
  //   expires: '',
  // },
];

/** Web address ending for a brand: "Pocket Grooming" becomes "pocket-grooming". */
export const dealSlug = (d) => d.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Deals that are filled in and not past their last day (today as 'YYYY-MM-DD', India time). */
export const liveDeals = (today) => EXCLUSIVE_DEALS.filter((d) => d.offer && (!d.expires || d.expires >= today));
