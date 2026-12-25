import { useEffect, useRef, useState } from 'react';
import { Box, Button, Checkbox, Flex, Input, InputGroup, InputLeftAddon, Link, Portal, Text } from '@chakra-ui/react';

import { I } from '@/components/common/icons';
import { hubbleApi } from '@/api/hubble.api';
import { currentUser, idToken } from '@/lib/firebase';
import { markPending, readBuyerName as readName, saveOrder, setSignedIn, setVouchersOpen } from '@/lib/myVouchers';
import { getDealoId, soldEventProps, track, visitId, visitSource } from '@/utils/analytics';
import { fmt } from '@/utils/format';

import HeardFrom from './HeardFrom';
import PhoneLogin from './PhoneLogin';
import HowToRedeem from './HowToRedeem';
import isAppleSafari from '@/utils/isAppleSafari';
import { RelayHelp, RelayTip } from './PrivateRelayHelp';

// Web pages open in a new tab; app links (upi://, phonepe://, myntra://) are
// handed to the phone, which opens the app.
const openHubbleLink = (link) => {
  if (typeof link !== 'string' || !link || /^(javascript|data):/i.test(link)) return;
  if (/^https?:/i.test(link)) window.open(link, '_blank', 'noopener');
  else window.location.href = link;
};

/**
 * Buying the voucher without leaving Dealo:
 *   details (name, mobile, deals tick) → SMS code → Hubble's payment screen
 *   inside Dealo → voucher ready.
 * A shopper already logged in on this browser skips straight to payment.
 */
// Dealo's support line on WhatsApp (a person, not the bot).
const SUPPORT_WHATSAPP_NUMBER = '919674400021';
const supportLink = (text) => `https://wa.me/${SUPPORT_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

// Over Hubble's page while the shopper pays in their UPI app, then while the voucher is made.
function Waiting({ state, pay, brand, onNotOpened, onHelp }) {
  const paidAlready = state === 'paid';
  return (
    <Flex position="absolute" inset={0} bg="surface" direction="column" align="center" justify="center" gap="14px" px="24px" textAlign="center" role="status" aria-live="polite">
      <Box w="100%" maxW="320px"><StepBar at={paidAlready ? 2 : 1} pay={pay} /></Box>
      <Box className="dealo-spin" w="44px" h="44px" mt="18px" borderRadius="50%" border="4px solid" borderColor="brandSoft" borderTopColor="brand" aria-hidden="true" />
      <Text fontSize="22px" fontWeight={800}>{paidAlready ? 'Payment received' : 'Pay in your UPI app'}</Text>
      <Text fontFamily="mono" fontSize="26px" fontWeight={700}>{pay}</Text>
      {paidAlready ? (
        <Text fontSize="15px" color="text2">Making your {brand} voucher…</Text>
      ) : (
        <Button onClick={onNotOpened} variant="outline" h="48px" borderRadius="14px" borderWidth="1.5px" fontSize="15px" fontWeight={700} mt="6px">
          UPI app didn&apos;t open
        </Button>
      )}
      <Button variant="link" onClick={onHelp} color="brand" fontSize="14px" fontWeight={700} textDecoration="underline" minH="44px">
        Paid but no voucher?
      </Button>
    </Flex>
  );
}

// "Money cut from bank?" Two big answers. No: back to Hubble's page to pay. Yes: don't pay again, message us
// (support WhatsApp, the order already written in). Refund time per Hubble (Yash, 27 Oct 2026).
function MoneyCut({ pay, brand, at, order, onNo, onYes }) {
  const time = (at || new Date()).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  const ref = order ? String(order).slice(-8).toUpperCase() : null;
  const msg = `Hi! Money was cut from my bank for a ${brand} voucher on Dealo but I didn't get it. ${pay} at ${time}${ref ? `, order ${ref}` : ''}.`;
  const tile = { w: '100%', minH: '76px', px: '16px', borderRadius: '16px', border: '1.5px solid', borderColor: 'border', bg: 'surface', textAlign: 'left',
    display: 'flex', alignItems: 'center', gap: '14px', _hover: { borderColor: 'borderStrong', textDecoration: 'none' }, _active: { transform: 'scale(0.98)' } };
  return (
    <Flex position="absolute" inset={0} bg="bg" direction="column" gap="12px" px="18px" pt="20px" pb="24px" role="dialog" aria-labelledby="money-cut-title">
      <Text id="money-cut-title" fontSize="24px" fontWeight={800}>Money cut from bank?</Text>
      <Box as="button" type="button" onClick={onNo} {...tile}>
        <Flex w="44px" h="44px" borderRadius="12px" bg="surface3" align="center" justify="center" flex="none"><I.x size={20} aria-hidden="true" /></Flex>
        <Box flex="1"><Text fontSize="17px" fontWeight={800}>No</Text><Text fontSize="13.5px" color="text2">Try again</Text></Box>
        <I.chevRight size={18} aria-hidden="true" />
      </Box>
      <Link href={supportLink(msg)} isExternal onClick={onYes} {...tile}>
        <Flex w="44px" h="44px" borderRadius="12px" bg="greenSoft" color="green" align="center" justify="center" flex="none"><I.check size={20} aria-hidden="true" /></Flex>
        <Box flex="1"><Text fontSize="17px" fontWeight={800}>Yes</Text><Text fontSize="13.5px" color="text2">Don&apos;t pay again · message us</Text></Box>
        <I.chevRight size={18} aria-hidden="true" />
      </Link>
      <Flex align="flex-start" gap="10px" bg="greenSoft" color="green" borderRadius="12px" px="14px" py="12px" fontSize="14px" fontWeight={700}>
        <I.lock size={16} aria-hidden="true" />
        <Text>Money safe: you get the voucher, or Hubble refunds it in 5–7 working days</Text>
      </Flex>
      <Text mt="auto" textAlign="center" fontFamily="mono" fontSize="12.5px" color="text2">
        {ref ? `Order ${ref} · ` : ''}{pay} · {time}
      </Text>
    </Flex>
  );
}

// How to use the code, as three icons. Online: checkout -> Gift Card -> paste. Wallet shops: wallet -> add card
// -> pay. In a shop: show it at the counter. The shop's own words stay one tap away (How to redeem).
function UseSteps({ inStore, wallet }) {
  const steps = inStore
    ? [{ i: <I.store size={20} />, t: 'At the counter' }, { i: <I.ticket size={20} />, t: 'Show code + PIN' }, { i: <I.check size={20} />, t: 'Paid' }]
    : wallet
      ? [{ i: <I.pay size={20} />, t: 'Wallet' }, { i: <I.ticket size={20} />, t: 'Add card' }, { i: <I.cart size={20} />, t: 'Pay with it' }]
      : [{ i: <I.cart size={20} />, t: 'Bag' }, { i: <I.ticket size={20} />, t: 'Gift Card' }, { i: <I.paste size={20} />, t: 'Paste' }];
  return (
    <Flex as="ol" listStyleType="none" align="flex-start" justify="space-between" px="6px" aria-label="How to use it">
      {steps.map((st, k) => (
        <Flex as="li" key={st.t} align="flex-start" flex={k < steps.length - 1 ? '1' : 'none'}>
          <Flex direction="column" align="center" gap="6px" w="76px" textAlign="center">
            <Flex w="44px" h="44px" borderRadius="12px" bg="greenSoft" color="green" align="center" justify="center" aria-hidden="true">{st.i}</Flex>
            <Text fontSize="13px" fontWeight={700} lineHeight={1.2}>{st.t}</Text>
          </Flex>
          {k < steps.length - 1 && <Box flex="1" mt="22px" borderTop="2px dashed" borderColor="border" aria-hidden="true" />}
        </Flex>
      ))}
    </Flex>
  );
}

// Copy with a word on it, the way bank apps show it: "Copy" -> "✓ Copied" for two seconds.
function CopyRow({ label, value, copied, onCopy }) {
  return (
    <Flex align="center" gap="10px" py="10px" borderTop="1px solid" borderColor="border" _first={{ borderTop: 'none' }}>
      <Text fontSize="12.5px" color="text2" w="36px" flex="none">{label}</Text>
      {/* Long card numbers in fours, easier to check by eye; Copy still copies it without spaces. */}
      <Text flex="1" minW={0} fontFamily="mono" fontWeight={600} fontSize="17px" wordBreak="break-word">
        {/^\d{12,}$/.test(value) ? value.replace(/(\d{4})(?=\d)/g, '$1 ') : value}
      </Text>
      <Button onClick={onCopy} h="40px" minW="84px" px="12px" borderRadius="10px" border="1.5px solid" flex="none"
        borderColor={copied ? 'green' : 'brand'} bg={copied ? 'greenSoft' : 'surface'} color={copied ? 'green' : 'brand'} fontSize="14px" fontWeight={800}
        aria-label={copied ? `${label} copied` : `Copy ${label}`}>
        {copied ? '✓ Copied' : 'Copy'}
      </Button>
    </Flex>
  );
}

// Where the shopper is in the purchase: number -> pay -> voucher, as three icons joined by a line.
const STEPS = [
  { key: 'phone', label: 'Your number', icon: (p) => <I.user {...p} /> },
  { key: 'pay', label: 'Pay', icon: (p) => <Box as="span" fontFamily="mono" fontWeight={700} fontSize="15px" {...p}>₹</Box> },
  { key: 'voucher', label: 'Voucher', icon: (p) => <I.ticket {...p} /> },
];

function StepBar({ at, pay }) {
  return (
    <Flex as="ol" listStyleType="none" align="flex-start" aria-label={`Step ${at + 1} of 3: ${STEPS[at].label}`}>
      {STEPS.map((st, i) => {
        const Icon = st.icon;
        const now = i === at;
        const done = i < at;
        return (
          <Flex as="li" key={st.key} align="flex-start" flex={i < STEPS.length - 1 ? '1' : 'none'} aria-current={now ? 'step' : undefined}>
            <Flex direction="column" align="center" gap="4px">
              <Flex w="36px" h="36px" borderRadius="50%" align="center" justify="center"
                bg={now ? 'brand' : done ? 'greenSoft' : 'surface2'} color={now ? 'onBrand' : done ? 'green' : 'text2'}>
                {done ? <I.check size={16} aria-hidden="true" /> : <Icon size={16} aria-hidden="true" />}
              </Flex>
              {st.key === 'pay' && pay && <Text fontFamily="mono" fontSize="12px" fontWeight={700} color="text2">{pay}</Text>}
            </Flex>
            {i < STEPS.length - 1 && <Box flex="1" h="2px" mx="8px" mt="17px" bg={done ? 'green' : 'border'} />}
          </Flex>
        );
      })}
    </Flex>
  );
}

export default function BuyFlow({ offer, merchant, storeLink, price, shopLink, placement, bestPct, src, overLimit = false, onClose, onBought }) {
  // The same facts on every event of this purchase, so Mixpanel can line
  // them up as one funnel (see soldEventProps).
  const ev = soldEventProps(offer, { merchant, placement, bestPct, src });
  // Kept beside the code on this phone, so "Your vouchers" can reopen it
  // with the right button later (see lib/myVouchers).
  const keepWith = {
    brand: offer.brand_name,
    add_voucher_url: offer.add_voucher_url || null,
    shop_link: shopLink || offer.shop_url || null,
    in_store: Boolean(offer.in_store),
  };
  const [step, setStep] = useState('loading');
  const [name, setName] = useState(readName);
  const [optin, setOptin] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [storeUrl, setStoreUrl] = useState('');
  const [order, setOrder] = useState(null);
  const [slow, setSlow] = useState(false);
  // 'upi' once Hubble has opened the UPI app, 'paid' once the payment arrived: a Dealo screen covers
  // Hubble's page meanwhile, so coming back from the UPI app never lands on a confusing half-loaded page.
  const [waiting, setWaiting] = useState(null);
  const [payFailed, setPayFailed] = useState(false);
  // "Money cut from bank?": after the UPI app opened, leaving without a voucher asks this first, so nobody
  // pays twice. Drawn over Hubble's page (which stays loaded), so a late payment still lands.
  const [problem, setProblem] = useState(false);
  const openedAt = useRef(null);
  const askProblem = (from) => {
    track('Money Cut Asked', { ...ev, from });
    setProblem(true);
  };
  const paid = useRef(false);
  // Which payment screen this is (from /session): the code fetched after
  // paying must be this purchase's, never an earlier one's.
  const session = useRef(null);
  // The server says when this buyer has not yet told us how they heard of Dealo.
  const [askHeardFrom, setAskHeardFrom] = useState(false);
  // Safari on iPhone/Mac: Hubble's fraud check can read iCloud Private Relay
  // as a VPN and block the payment. A tip shows above the payment screen, and
  // the how-to-switch-it-off sheet opens from it, or once if the shopper
  // closes the payment screen within a minute without paying.
  const apple = useRef(isAppleSafari()).current;
  const [relayHelp, setRelayHelp] = useState(false);
  const storeOpenedAt = useRef(0);
  const relayAutoShown = useRef(false);
  const showRelayHelp = (trigger) => {
    track('Private Relay Help Opened', { ...ev, trigger });
    setRelayHelp(true);
  };
  // True when this close should open the help instead of closing (once).
  const relayHelpInstead = () => {
    if (!apple || paid.current || relayAutoShown.current) return false;
    if (Date.now() - storeOpenedAt.current > 60000) return false;
    relayAutoShown.current = true;
    showRelayHelp('auto');
    return true;
  };

  const openStore = async (token, buyerName = name) => {
    setBusy(true);
    try {
      const { url, session: sid, ask_heard_from: ask } = await hubbleApi.session({
        id_token: token,
        name: (buyerName || '').trim() || readName(),
        marketing_optin: optin,
        merchant,
        link: storeLink || null,
        price,
        in_store: Boolean(offer.in_store),
        over_limit: Boolean(overLimit),
        // So the sale Hubble reports later can be joined to this visit and
        // to the link that brought the shopper (null without consent).
        dealo_id: getDealoId(),
        // Without consent: this visit's in-memory tag, so the sale still
        // joins the visit that led to it (never stored, see visitId).
        visit_id: visitId(),
        src: src || null,
        placement: placement || null,
        // Where the visit came from (google, instagram, a shop page...), so
        // the sale record says which source brought the buyer.
        ...visitSource(),
      });
      session.current = sid || null;
      setAskHeardFrom(Boolean(ask));
      setSignedIn(true);
      setStoreUrl(url);
      // "Next, 3 quick steps" first, so the Hubble page and the UPI app don't come as a surprise.
      track('Pay Steps Shown', ev);
      setStep('handoff');
    } catch {
      track('Store Open Failed', { ...ev, reason: 'session' });
      setError('Something went wrong. Please try again.');
      setStep('retry');
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    let live = true;
    (async () => {
      const user = await currentUser();
      if (!live) return;
      // Logged in on this browser already: straight to payment.
      if (user) openStore(await user.getIdToken());
      else setStep('details');
    })();
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Hubble's screen reports payment and its own close button by postMessage.
  useEffect(() => {
    if (step !== 'store') return undefined;
    const onMessage = (e) => {
      if (!/myhubble\.money$/.test(new URL(e.origin).hostname)) return;
      let msg = e.data;
      if (typeof msg === 'string') {
        try {
          msg = JSON.parse(msg);
        } catch {
          return;
        }
      }
      const kind = msg?.event || msg?.action || msg?.type;
      // Inside a frame Hubble can't open apps itself: it asks us to open the
      // UPI app (upi://, phonepe://…) or the brand's app/site for it.
      if (kind === 'launch_link') {
        const link = msg.properties?.link;
        openHubbleLink(link);
        // An app link (upi://, phonepe://…) means the shopper is off to pay in their UPI app.
        if (typeof link === 'string' && !/^https?:/i.test(link) && !paid.current) {
          setPayFailed(false);
          setWaiting('upi');
          openedAt.current = openedAt.current || new Date();
          track('UPI App Opened', ev);
        }
      }
      if (kind === 'payment_success') {
        paid.current = true;
        markPending({ ...keepWith, session: session.current });
        track('Hubble Payment Success', ev);
        setWaiting('paid');
      }
      if (kind === 'payment_fail') {
        track('Hubble Payment Failed', ev);
        setWaiting(null);
        setPayFailed(true);
      }
      // Paid, but Hubble couldn't make the card: Hubble refunds the payment
      // itself (5–7 working days per Yash, 27 Oct 2026). Say so plainly
      // rather than leaving the shopper on a blank "generating" screen.
      if (kind === 'voucher_generation_fail') {
        track('Hubble Voucher Failed', ev);
        setStep('failed');
      }
      // Hubble's screen itself failed to load (bad keys, network, login).
      if (kind === 'error' && msg?.type === 'action') {
        track('Store Open Failed', { ...ev, reason: 'error' });
        setError("Couldn't open the payment screen. Please try again.");
        setStep('details');
      }
      // The card exists: Dealo's own "voucher ready" screen takes over
      // straight away, instead of waiting for the shopper to close Hubble's.
      if (kind === 'voucher_generation_success') {
        paid.current = true;
        markPending({ ...keepWith, session: session.current });
        setStep('done');
      }
      if (kind === 'close') {
        if (!paid.current) track('Store Closed Without Payment', { ...ev, closed_by: 'hubble_screen' });
        if (paid.current) setStep('done');
        else if (openedAt.current) askProblem('hubble_close');
        else if (!relayHelpInstead()) onClose();
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, merchant, offer.voucher_total, onClose]);

  useEffect(() => {
    if (step === 'store' && apple) track('Private Relay Tip Shown', ev);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step === 'store']);

  // "Pay ₹X" on the 3-steps screen: Hubble's payment page opens.
  const goPay = () => {
    track('Hubble Store Opened', ev);
    storeOpenedAt.current = Date.now();
    setStep('store');
  };

  // Dealo's own close button on the payment screen, before paying.
  const closeStore = () => {
    if (paid.current) {
      setStep('done');
      return;
    }
    track('Store Closed Without Payment', { ...ev, closed_by: 'dealo_button' });
    // The UPI app was opened: ask "money cut?" before letting go (closing that screen closes for real).
    if (openedAt.current && !problem) {
      askProblem('close_button');
      return;
    }
    if (!relayHelpInstead()) onClose();
  };

  // The voucher code reaches Dealo through Hubble's order webhook a moment
  // after payment; ask a few times before falling back to Hubble's own copy.
  const readyOnce = useRef(false);
  useEffect(() => {
    if (step !== 'done' || order) return undefined;
    if (!readyOnce.current) {
      readyOnce.current = true;
      track('Voucher Ready', ev);
      onBought?.();
    }
    let tries = 0;
    let timer;
    const poll = async () => {
      const token = await idToken();
      const res = token
        ? await hubbleApi.latestOrder(token, { session: session.current, brand: offer.brand_name }).catch(() => null)
        : null;
      if (res?.found) {
        setOrder(res);
        saveOrder(res, keepWith);
      } else if (++tries < 10) timer = setTimeout(poll, 2000);
      else setSlow(true);
    };
    poll();
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  const retry = async () => {
    setError('');
    const user = await currentUser().catch(() => null);
    if (user) openStore(await user.getIdToken());
    else setStep('details');
  };

  // An order can hold several cards (e.g. 2 × ₹500): show every one.
  const cards = (order?.vouchers || []).filter((v) => v?.code);
  const voucher = cards[0];
  const copy = (text) => navigator.clipboard?.writeText(text).catch(() => {});
  // Which field's copy button just fired ('code' | 'pin'), so it can read
  // a tick for a moment — the same tap-to-copy people know from bank apps.
  const [copied, setCopied] = useState(null);
  const copiedTimer = useRef(null);
  const copyField = (field, text) => {
    copy(text);
    setCopied(field);
    clearTimeout(copiedTimer.current);
    copiedTimer.current = setTimeout(() => setCopied(null), 2000);
  };
  useEffect(() => () => clearTimeout(copiedTimer.current), []);

  // Both screens are attached to the page body (Portal): inside a page
  // section with its own layer (ProductSelectPage's zIndex 1 wrapper) the
  // laptop left menu (zIndex 16) covered the left of Hubble's payment screen.
  if (step === 'store') {
    return (
      <Portal>
        <Box position="fixed" inset={0} zIndex={1400} bg="rgba(22,32,43,.6)">
          <Flex direction="column" position="absolute" top="24px" left={0} right={0} bottom={0} bg="surface" borderTopRadius="24px" overflow="hidden">
            <Flex h="52px" align="center" justify="space-between" px="14px" borderBottom="1px solid" borderColor="border">
              <Flex align="center" gap="8px" fontSize="13px" fontWeight={700} color="text2">
                <Box color="green">
                  <I.check size={14} />
                </Box>
                Secure payment · Hubble
              </Flex>
              <Button aria-label="Close" variant="ghost" size="sm" onClick={closeStore}>
                <I.x size={18} />
              </Button>
            </Flex>
            {apple && !paid.current && <RelayTip onShow={() => showRelayHelp('tip')} />}
            {payFailed && (
              <Flex role="alert" align="center" gap="8px" bg="dangerSoft" color="danger" px="14px" py="10px" fontSize="14px" fontWeight={700}>
                <I.alert size={16} aria-hidden="true" />
                Payment didn&apos;t go through. No money taken? Try again below.
              </Flex>
            )}
            <Box position="relative" flex="1" display="flex">
              <Box as="iframe" title="Hubble payment" src={storeUrl} allow="payment; clipboard-write" flex="1" w="100%" border={0} />
              {waiting && (
                <Waiting state={waiting} pay={fmt(Math.round(offer.you_pay))} brand={offer.brand_name}
                  onNotOpened={() => {
                    track('UPI App Not Opened Tapped', ev);
                    setWaiting(null);
                  }}
                  onHelp={() => {
                    track('Paid No Voucher Tapped', ev);
                    askProblem('waiting_link');
                  }} />
              )}
              {problem && (
                <MoneyCut pay={fmt(Math.round(offer.you_pay))} brand={offer.brand_name} at={openedAt.current} order={session.current}
                  onNo={() => {
                    track('Money Cut No', ev);
                    setProblem(false);
                    setWaiting(null);
                  }}
                  onYes={() => track('Money Cut Yes', ev)} />
              )}
            </Box>
          </Flex>
        </Box>
        {relayHelp && (
          <RelayHelp
            busy={busy}
            onTryAgain={async () => {
              track('Private Relay Retry Tapped', ev);
              setRelayHelp(false);
              await retry();
            }}
            onNotNow={() => {
              setRelayHelp(false);
              if (relayAutoShown.current) onClose();
            }}
          />
        )}
      </Portal>
    );
  }

  return (
    <Portal>
      <Box position="fixed" inset={0} zIndex={1400} bg="rgba(22,32,43,.55)" onClick={step === 'done' || step === 'failed' ? undefined : onClose}>
        <Box
          position="absolute"
          left={0}
          right={0}
          bottom={0}
          mx="auto"
          maxW="480px"
          bg="surface"
          borderTopRadius="28px"
          px="20px"
          pt="10px"
          pb="28px"
          onClick={(e) => e.stopPropagation()}
        >
          <Box w="38px" h="5px" borderRadius="3px" bg="borderStrong" mx="auto" mb="14px" />

          {step === 'loading' && (
            <Text textAlign="center" py="40px" color="text2" fontWeight={600}>
              Opening…
            </Text>
          )}

          {step === 'details' && (
            <Flex direction="column" gap="16px">
              <StepBar at={0} pay={fmt(Math.round(offer.you_pay))} />
              {busy ? (
                <Text textAlign="center" py="24px" fontSize="15px" fontWeight={700} color="brand">
                  Opening payment…
                </Text>
              ) : (
                <PhoneLogin
                  place="buy"
                  trackProps={ev}
                  phoneExtra={
                    <Checkbox isChecked={optin} onChange={(e) => setOptin(e.target.checked)} size="lg" colorScheme="blue">
                      <Flex as="span" align="center" gap="8px" fontSize="14px" fontWeight={600}>
                        {/* WhatsApp's logo: a white phone-in-bubble on its green circle (same drawing as the site's WhatsApp button). */}
                        <Flex as="span" w="22px" h="22px" borderRadius="50%" bg="#25D366" color="white" align="center" justify="center" flex="none" aria-hidden="true">
                          <svg width="14" height="14" viewBox="0 0 32 32" fill="currentColor">
                            <path d="M16 3C9.1 3 3.5 8.6 3.5 15.5c0 2.4.7 4.7 1.9 6.7L3 29l7-1.9c1.9 1.1 4 1.6 6 1.6 6.9 0 12.5-5.6 12.5-12.5S22.9 3 16 3zm0 2c5.8 0 10.5 4.7 10.5 10.5S21.8 26 16 26c-1.9 0-3.7-.5-5.3-1.5l-.4-.2-4.2 1.1 1.1-4.1-.2-.4c-1.1-1.7-1.6-3.6-1.6-5.6C5.5 9.7 10.2 5 16 5z" />
                            <path d="M12.2 10.4c-.3-.6-.5-.6-.8-.6h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.3 2.4 3.9 5.9 5.3 2.9 1.2 3.5 1 4.1.9.6-.1 2-.8 2.2-1.6.3-.8.3-1.5.2-1.6-.1-.2-.3-.3-.6-.4-.3-.2-2-1-2.3-1.1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.3-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.2.3-.4.5-.6.1-.2.2-.3.3-.5.1-.2 0-.4 0-.6-.1-.2-.7-1.9-1-2.6z" />
                          </svg>
                        </Flex>
                        Deals on WhatsApp
                      </Flex>
                    </Checkbox>
                  }
                  onDone={({ token, name: buyerName }) => {
                    setName(buyerName);
                    openStore(token, buyerName);
                  }}
                />
              )}
            </Flex>
          )}

          {step === 'handoff' && (
            <Flex direction="column" gap="18px">
              <StepBar at={1} pay={fmt(Math.round(offer.you_pay))} />
              <Text fontSize="24px" fontWeight={800} letterSpacing="-.01em">
                Next, 3 quick steps
              </Text>
              <Box as="ol" listStyleType="none" display="grid" gridTemplateColumns="repeat(3, minmax(0, 1fr))" gap="8px" textAlign="center">
                {[
                  { icon: <I.lock size={24} aria-hidden="true" />, label: 'Hubble’s page', sub: 'secure payment' },
                  { icon: <Text as="span" fontFamily="mono" fontWeight={700} fontSize="22px" aria-hidden="true">₹</Text>, label: 'Your UPI app', sub: 'approve' },
                  { icon: <I.ticket size={24} aria-hidden="true" />, label: 'Voucher here', sub: 'in seconds' },
                ].map((it, i) => (
                  <Flex as="li" key={it.label} direction="column" align="center" gap="8px">
                    <Flex position="relative" w="60px" h="60px" borderRadius="18px" bg="greenSoft" color="green" align="center" justify="center">
                      {it.icon}
                      <Flex position="absolute" top="-6px" left="-6px" w="22px" h="22px" borderRadius="50%" bg="brand" color="onBrand" fontSize="12px" fontWeight={800} align="center" justify="center">
                        {i + 1}
                      </Flex>
                    </Flex>
                    <Text fontSize="14.5px" fontWeight={700} lineHeight={1.2}>
                      {it.label}
                      <Text as="span" display="block" fontSize="12.5px" fontWeight={500} color="text2" mt="2px">{it.sub}</Text>
                    </Text>
                  </Flex>
                ))}
              </Box>
              <Button onClick={goPay} h="56px" borderRadius="14px" bg="#F2C14E" color="text" fontSize="17px" fontWeight={800}
                _hover={{ bg: '#E8B53C' }} _active={{ bg: '#DDA92F', transform: 'scale(0.98)' }}>
                Pay {fmt(Math.round(offer.you_pay))}
              </Button>
              <Flex justify="center" gap="6px" fontSize="13px" color="text2">
                <Text>Hubble is {offer.brand_name}&apos;s voucher partner ·</Text>
                <Link href={supportLink('Hi! I need help paying for a voucher on Dealo.')} isExternal color="brand" fontWeight={700}
                  onClick={() => track('Pay Steps Help Tapped', ev)}>Help</Link>
              </Flex>
            </Flex>
          )}

          {step === 'retry' && (
            <Flex direction="column" gap="14px" py="12px" textAlign="center">
              <Text fontSize="15px" fontWeight={700}>
                {error || 'Something went wrong. Please try again.'}
              </Text>
              <Button onClick={retry} isLoading={busy} h="52px" borderRadius="pill" bg="amber" color="white" fontWeight={800} _hover={{ bg: 'amber' }}>
                Try again
              </Button>
            </Flex>
          )}

          {step === 'failed' && (
            <Flex direction="column" gap="14px" py="8px">
              <Text fontSize="22px" fontWeight={800}>
                Voucher couldn’t be made
              </Text>
              <Text fontSize="14px" color="text2">
                {offer.brand_name} didn’t issue the voucher this time. If your payment went through, Hubble refunds it
                to the same account automatically within 5–7 working days. You don’t need to do anything.
              </Text>
              <Button onClick={onClose} h="52px" borderRadius="pill" bg="text" color="white" fontWeight={800} _hover={{ bg: 'text' }}>
                OK
              </Button>
            </Flex>
          )}

          {step === 'done' && (
            <Flex direction="column" gap="16px">
              <Flex direction="column" align="center" gap="8px">
                <Flex w="56px" h="56px" borderRadius="50%" bg="brassSoft" color="brass" align="center" justify="center">
                  <I.check size={28} sw={2.4} aria-hidden="true" />
                </Flex>
                <Text fontSize="24px" fontWeight={800}>Voucher ready</Text>
                {offer.you_save > 0 && (
                  <Box bg="green" color="white" fontWeight={800} fontSize="14px" borderRadius="8px" px="10px" py="3px">
                    Saved {fmt(Math.round(offer.you_save))}
                  </Box>
                )}
              </Flex>
              <Box aria-live="polite" position="absolute" w="1px" h="1px" overflow="hidden">{copied ? 'Copied' : ''}</Box>
              {voucher ? (
                cards.map((v, i) => (
                  <Box key={v.code} borderRadius="18px" border="2px solid" borderColor="brass" bg="surface" px="16px" pt="12px" pb="6px">
                    <Flex justify="space-between" align="baseline" mb="2px">
                      <Text fontWeight={800} fontSize="15px">
                        {offer.brand_name}
                        {cards.length > 1 && <Text as="span" fontWeight={500} color="text2"> · card {i + 1} of {cards.length}</Text>}
                      </Text>
                      {(v.amount || (cards.length === 1 && price)) && <Text fontFamily="mono" fontWeight={700} fontSize="18px">{fmt(v.amount || price)}</Text>}
                    </Flex>
                    <CopyRow label="No." value={v.code} copied={copied === `code${i}`} onCopy={() => copyField(`code${i}`, v.code)} />
                    {v.pin && <CopyRow label="PIN" value={v.pin} copied={copied === `pin${i}`} onCopy={() => copyField(`pin${i}`, v.pin)} />}
                  </Box>
                ))
              ) : (                <Flex direction="column" align="center" gap="8px">
                  <Text fontSize="13px" color="text2" textAlign="center">
                    {slow ? 'Your code is on its way. It will show under “Your vouchers” in the menu.' : 'Fetching your code…'}
                  </Text>
                  {slow && (
                    // Never a dead end: Hubble's own page with every card this
                    // number bought (code + PIN), in the same window; closing
                    // it comes back here.
                    <Button
                      size="sm"
                      variant="outline"
                      borderRadius="pill"
                      onClick={async () => {
                        track('Code Slow Opened Hubble', ev);
                        try {
                          const token = await idToken();
                          const { url } = await hubbleApi.card(token);
                          setStoreUrl(url);
                          setStep('store');
                        } catch {
                          onClose();
                          setVouchersOpen(true);
                        }
                      }}
                    >
                      See my code now
                    </Button>
                  )}
                </Flex>
              )}
              {voucher && <UseSteps inStore={offer.in_store} wallet={Boolean(offer.add_voucher_url)} />}
              {offer.in_store || !(offer.add_voucher_url || shopLink || offer.shop_url) ? (
                <Text fontSize="14px" fontWeight={700} textAlign="center">
                  {offer.in_store
                    ? `Show this code and PIN at the ${offer.brand_name} counter when you pay.`
                    : `Use this code at ${offer.brand_name} checkout.`}
                </Text>
              ) : (
                <Button
                  as="a"
                  href={offer.add_voucher_url || shopLink || offer.shop_url}
                  target="_blank"
                  rel="noopener"
                  onClick={() => voucher && copy(voucher.code)}
                  h="56px"
                  borderRadius="14px"
                  bg="brand"
                  color="onBrand"
                  fontSize="17px"
                  fontWeight={800}
                  rightIcon={<I.external size={16} />}
                  _hover={{ bg: 'brand', filter: 'brightness(1.1)' }}
                  _active={{ transform: 'scale(0.98)' }}
                >
                  {offer.add_voucher_url ? `Add to ${offer.brand_name} wallet` : `Open ${offer.brand_name}`}
                </Button>
              )}
              <HowToRedeem card={offer.card} brandName={offer.brand_name} inStore={offer.in_store} placement={placement} />
              {voucher && askHeardFrom && <HeardFrom ev={ev} />}
              {voucher && (
                <Text fontSize="12px" color="text2" textAlign="center">
                  Saved in{' '}
                  <Box
                    as="button"
                    type="button"
                    textDecoration="underline"
                    onClick={() => {
                      onClose();
                      setVouchersOpen(true);
                    }}
                  >
                    Your account
                  </Box>
                </Text>
              )}
              <Button variant="ghost" onClick={onClose}>
                Done
              </Button>
            </Flex>
          )}
        </Box>
      </Box>
    </Portal>
  );
}
