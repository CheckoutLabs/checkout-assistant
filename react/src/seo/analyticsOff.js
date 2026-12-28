/**
 * Tracking, switched off, for the build-time render only (vite.config.js swaps
 * this in for utils/analytics.js there). The real one needs a browser and
 * counts a visit as soon as it loads, so a website build must never run it.
 * Same names as the real file; a missing one fails the build.
 */
export const PRIVATE_TEXT_ATTR = 'data-dealo-private';
export const visitId = () => null;
export const visitSource = () => null;
export const getDealoId = () => null;
export const linkParams = () => null;
export const shopLink = () => null;
export const outboundLink = (url) => url;
export const trackPageView = () => null;
export const syncAnalyticsToConsent = () => null;
export const soldEventProps = () => null;
export const track = () => null;
export const registerCampaignProps = () => null;
