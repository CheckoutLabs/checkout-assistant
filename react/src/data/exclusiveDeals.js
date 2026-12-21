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
