/**
 * "Add Dealo to your home screen" — who gets asked, and what the tap does.
 *
 * Two kinds of phone, two different jobs:
 *  - Android Chrome hands the page a one-tap install, but only if the page
 *    catches the browser's `beforeinstallprompt` event, which fires once, early.
 *    That is why the listener lives here, loaded at boot, and not inside the
 *    component that shows the strip.
 *  - iPhone Safari has no install button for a page to press. All we can do is
 *    show the two taps (Share, then Add to Home Screen).
 *
 * Asked at most once: any close, tap or install writes the flag below and the
 * prompt never comes back on this phone.
 *
 * Testing on a laptop: add ?a2hs=android or ?a2hs=ios to the address. It
 * ignores the "must be a phone" and "already asked" checks so the prompt can
 * be seen at all. Real shoppers never carry it.
 */
import { useSyncExternalStore } from 'react';

import { track } from '@/utils/analytics';

const DONE_KEY = 'dealo-a2hs-done';

let deferredPrompt = null;
const listeners = new Set();
let version = 0;
function notify() {
  version += 1;
  listeners.forEach((fn) => fn());
}

// Read once at load: the tag is on the first address only, and the visitor
// moves to /results (without it) after searching.
const TEST_MODE = (() => {
  if (typeof window === 'undefined') return null;
  const v = new URLSearchParams(window.location.search).get('a2hs');
  return v === 'android' || v === 'ios' ? v : null;
})();

function alreadyDone() {
  try {
    return window.localStorage.getItem(DONE_KEY) !== null;
  } catch {
    // No storage (private mode): treat as done rather than risk asking on every page.
    return true;
  }
}

function markDone(how) {
  try {
    window.localStorage.setItem(DONE_KEY, how);
  } catch {
    /* nothing to remember it with */
  }
  notify();
}

/** Opened from the home icon already: nothing left to ask. */
export function isStandalone() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true;
}

function isIosSafari() {
  const ua = window.navigator.userAgent;
  if (!/iPhone|iPod/.test(ua)) return false;
  // Chrome, Firefox, Edge, Opera and in-app browsers on iPhone: the Safari
  // steps below would not match what they see.
  return !/CriOS|FxiOS|EdgiOS|OPiOS|GSA|FBAN|FBAV|Instagram|Line\//.test(ua);
}

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    notify();
  });
  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    track('Install Completed', { platform: 'android' });
    markDone('installed');
  });
}

/** 'android' | 'ios' | null — which prompt, if any, this visitor should see now. */
export function installKind() {
  if (typeof window === 'undefined') return null;
  if (TEST_MODE) return TEST_MODE;
  if (isStandalone() || alreadyDone()) return null;
  if (deferredPrompt && /Android/i.test(window.navigator.userAgent)) return 'android';
  if (isIosSafari()) return 'ios';
  return null;
}

/** Re-renders the caller when the browser offers the install or the visitor answers. */
export function useInstallKind() {
  useSyncExternalStore(
    (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    () => version,
  );
  return installKind();
}

/** The Add button on Android: opens Chrome's own confirm box. */
export async function runInstall() {
  track('Install Prompt Tapped', { platform: 'android' });
  if (!deferredPrompt) {
    // Test mode on a laptop with no offer from the browser: nothing to open.
    markDone('tapped');
    return;
  }
  const offer = deferredPrompt;
  deferredPrompt = null;
  try {
    await offer.prompt();
    const { outcome } = await offer.userChoice;
    track(outcome === 'accepted' ? 'Install Accepted' : 'Install Declined', { platform: 'android' });
  } catch {
    /* the browser refused to open the box: treat as asked */
  }
  markDone('tapped');
}

/** The ✕ / Not now / Got it buttons. */
export function dismissInstall(platform, how) {
  track('Install Prompt Closed', { platform, how });
  markDone(how);
}

/** Once per visit, when the app was opened from the home icon: the number that says the icon gets used. */
export function trackHomeScreenOpen() {
  if (!isStandalone()) return;
  try {
    if (window.sessionStorage.getItem('dealo-a2hs-open')) return;
    window.sessionStorage.setItem('dealo-a2hs-open', '1');
  } catch {
    /* fine: may count twice */
  }
  track('Opened From Home Screen');
}
