/**
 * Safari on an iPhone, iPad or Mac. Hubble's fraud check reads Apple's iCloud
 * Private Relay as a VPN / datacentre and blocks the payment ("Transaction
 * could not be processed", 2 Dec 2026), and Private Relay only applies to
 * Safari. Chrome, Edge, Firefox and Opera on the same phone are left alone.
 */
export default function isAppleSafari() {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  const apple = /iPhone|iPad|iPod|Macintosh/.test(ua);
  const other = /CriOS|FxiOS|EdgiOS|OPiOS|Chrome|Chromium|Edg\/|OPR\//.test(ua);
  return apple && /Safari/.test(ua) && !other;
}
