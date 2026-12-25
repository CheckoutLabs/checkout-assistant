import { useEffect, useRef, useState } from 'react';
import {
  Box, Button, Flex, Input, Link, Portal, Skeleton, Text, VisuallyHidden,
} from '@chakra-ui/react';
import { Link as RouterLink, useNavigate, useSearchParams } from 'react-router-dom';

import { hubbleApi } from '@/api/hubble.api';
import { shopSearchApi } from '@/api/shopSearch.api';
import BackButton from '@/components/common/BackButton';
import Card from '@/components/common/Card';
import Chip from '@/components/common/Chip';
import { I } from '@/components/common/icons';
import BuyFlow from '@/components/hubble/BuyFlow';
import HowToRedeem from '@/components/hubble/HowToRedeem';
import { Glyph } from '@/components/hubble/VoucherFacts';
import { usePageHeader } from '@/hooks/usePageHeader';
import { usePageTitle } from '@/hooks/usePageTitle';
import { ROUTES } from '@/routes/paths';
import { useSearchStore } from '@/store/searchStore';
import { outboundLink, soldEventProps, track } from '@/utils/analytics';

const MODES = [
  { key: 'UPI', label: 'UPI' },
  { key: 'DEBIT', label: 'Debit card' },
  { key: 'CREDIT', label: 'Credit card' },
];

// Adds (or replaces) ?amount= on a same-site link like /buy/myntra or /buy/myntra?src=x.
const withAmount = (link, amount) => {
  const u = new URL(link, 'https://x.invalid');
  u.searchParams.set('amount', String(Math.round(amount)));
  return `${u.pathname}${u.search}${u.hash}`;
};
const rupees = (n) => { const v = Number(n); const paise = Math.round(v * 100) % 100 !== 0; return `₹${v.toLocaleString('en-IN', { minimumFractionDigits: paise ? 2 : 0, maximumFractionDigits: 2 })}`; };
const checkedOn = (iso) => {
  const d = iso ? new Date(iso) : null;
  return d && !Number.isNaN(d.getTime()) ? d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : '';
};

/**
 * One shop, four sellers. The address says where the shopper is:
 *   /shop?q=reliance                       -> "which shop?"
 *   /shop?q=candere&brand=345              -> what are you buying?
 *   /shop?q=candere&brand=345&option=346   -> the comparison (UPI / debit / credit, amount)
 * so Back, refresh and sharing all work.
 */
export default function ShopPage() {
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const runSearch = useSearchStore((s) => s.runSearch);
  const q = params.get('q') || '';
  const brandId = Number(params.get('brand')) || null;
  const optionId = Number(params.get('option')) || null;
  const mode = MODES.some((m) => m.key === params.get('mode')) ? params.get('mode') : 'UPI';
  const amount = Number(params.get('amount')) || null;

  const [data, setData] = useState(null);
  const [attempt, setAttempt] = useState(0);
  const [amountText, setAmountText] = useState(amount ? String(amount) : '');
  usePageTitle(data?.brand ? `${data.brand} gift card: compare prices` : 'Compare prices', 'See which seller has the cheapest voucher for this shop.');
  usePageHeader({ left: <BackButton fallback={ROUTES.home} iconOnly /> });

  // This page is a search result, not a page for Google: keep every /shop?... address out of the index.
  useEffect(() => {
    const tag = document.querySelector('meta[name="robots"]');
    if (!tag) return undefined;
    const before = tag.content;
    tag.content = 'noindex, follow';
    return () => { tag.content = before; };
  }, []);

  // A new shop blanks the page; a new payment tab or amount keeps it on screen (dimmed) until the new prices arrive.
  const [refreshing, setRefreshing] = useState(false);
  const shownFor = useRef('');
  useEffect(() => {
    const ctl = new AbortController();
    const key = `${q}|${brandId}|${optionId}`;
    if (key !== shownFor.current) setData(null);
    else setRefreshing(true);
    shopSearchApi.search({ q, brandId, optionId, mode, amount, signal: ctl.signal }).then((r) => {
      if (ctl.signal.aborted) return;
      shownFor.current = key;
      setRefreshing(false);
      setData(r);
      if (r.found) track('Shop Search Viewed', { shop: r.brand || q, step: r.step, mode });
      else if (r.unavailable) track('Shop Search Failed', { query: q });
    });
    return () => ctl.abort();
  }, [q, brandId, optionId, mode, amount, attempt]);

  // Typing an amount changes the address once the shopper pauses.
  useEffect(() => {
    const n = Number(amountText) || null;
    if (n === amount) return undefined;
    const t = setTimeout(() => update({ amount: n }), 500);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [amountText]);

  const update = (changes, { replace = true } = {}) => {
    const next = new URLSearchParams(params);
    Object.entries(changes).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)));
    setParams(next, { replace });
  };
  const pickShop = (s) => setParams({ q: s.name, brand: s.brandId });
  const pickOption = (o) => {
    const next = new URLSearchParams(params);
    next.set('option', o.optionId);
    setParams(next);
  };
  const searchProducts = () => {
    runSearch(q);
    navigate(ROUTES.select);
  };

  // Phones get Back in the top bar (usePageHeader above); larger screens get it here, as on the other pages.
  const backRow = (
    <Flex display={{ base: 'none', lg: 'flex' }} align="center" mb="14px">
      <BackButton fallback={ROUTES.home} />
    </Flex>
  );

  // First load: the page's shape in grey, no words (prices come from our own saved list, there is nothing to "check").
  if (!data) {
    return (
      <Box w="100%" maxW="560px" mx="auto" aria-busy="true" aria-label="Loading prices">
        {backRow}
        <Flex justify="space-between" mb="12px"><Skeleton h="30px" w="40%" borderRadius="8px" /><Skeleton h="48px" w="140px" borderRadius="12px" /></Flex>
        <Skeleton h="46px" borderRadius="12px" mb="12px" />
        <Skeleton h="330px" borderRadius="20px" mb="18px" />
        <Skeleton h="190px" borderRadius="16px" />
      </Box>
    );
  }

  if (data.unavailable) {
    return (
      <Box w="100%" maxW="560px" mx="auto" py="24px">
        {backRow}
        <Text as="h1" fontSize="22px" fontWeight={800} mb="8px">Slow connection</Text>
        <Text color="text2" fontSize="14px" mb="16px">Prices did not load. Try once more.</Text>
        <Button variant="primary" onClick={() => setAttempt((n) => n + 1)}>Try again</Button>
      </Box>
    );
  }

  if (!data.found) {
    return (
      <Box w="100%" maxW="560px" mx="auto" py="24px">
        {backRow}
        <Text as="h1" fontSize="22px" fontWeight={800} mb="8px">No vouchers found for “{q}”</Text>
        <Text color="text2" fontSize="14px" mb="16px">
          None of Dealo, Gyftr, Maximize or Woohoo sells a voucher for this shop.
        </Text>
        <Button variant="primary" onClick={searchProducts}>Search it as a product</Button>
      </Box>
    );
  }

  return (
    <Box w="100%" maxW="560px" mx="auto" pb="40px">
      {backRow}
      {data.step === 'pick-shop' && (
        <>
          <Text as="h1" fontSize="22px" fontWeight={800} mb="4px">Which shop?</Text>
          <Text color="text2" fontSize="14px" mb="14px">Several shops share this name.</Text>
          {data.shops.map((s) => (
            <Option key={s.brandId} title={s.name} onClick={() => pickShop(s)} />
          ))}
        </>
      )}

      {data.step === 'pick-option' && (
        <>
          <Text as="h1" fontSize="22px" fontWeight={800} mb="4px">{data.brand}</Text>
          <Text color="text2" fontSize="14px" mb="14px">What are you buying?</Text>
          {data.options.map((o) => (
            <Option key={o.optionId} title={o.option} sub={o.worksFor} onClick={() => pickOption(o)} />
          ))}
        </>
      )}

      {data.step === 'compare' && (
        <Compare
          data={data}
          mode={mode}
          amountText={amountText}
          onAmount={setAmountText}
          onMode={(m) => update({ mode: m === 'UPI' ? null : m })}
          onProducts={searchProducts}
          refreshing={refreshing}
        />
      )}
    </Box>
  );
}

function Option({ title, sub, onClick }) {
  return (
    <Card as="button" type="button" onClick={onClick} w="100%" textAlign="left" p="14px 16px" mb="10px" display="flex" alignItems="center" gap="12px" cursor="pointer" _hover={{ borderColor: 'brand' }}>
      <Box flex="1">
        <Text fontWeight={700} fontSize="16px">{title}</Text>
        {sub && <Text color="text2" fontSize="13px" mt="2px">{sub}</Text>}
      </Box>
      <Text color="text3" fontSize="20px" aria-hidden>›</Text>
    </Card>
  );
}

function Compare({ data, mode, amountText, onAmount, onMode, onProducts, refreshing }) {
  // Nothing fits an amount like ₹1,00,000 (cards limit how many vouchers one bill can use): `options` is then
  // empty, and the page still shows the tabs and the amount box so the shopper can change it.
  const option = data.options[0] || null;
  const [variant, setVariant] = useState(null);
  const [sheet, setSheet] = useState(null); // 'rules' | null
  const typed = Number(amountText) || 0;
  const showVariants = Boolean(option?.variants) && !typed;
  const rows = !option
    ? []
    : showVariants && variant
      ? option.variants.find((v) => v.amount === variant)?.platforms || []
      : showVariants
        ? option.variants.flatMap((v) => v.platforms).sort((a, b) => b.rateForMode - a.rateForMode).slice(0, 6)
        : option.platforms;

  // Rupees first: the shopper's own amount, or ₹1,000 as an example until they type one.
  const face = typed > 0 ? typed : 1000;
  // Dealo's own card facts (the same ones the buy page shows: where it works, how many per order, offers, validity, what it can't buy).
  const dealoBrand = useDealoBrand(rows.find((r) => r.platform === 'Dealo')?.link);
  const card = dealoBrand?.card || null;
  // What the whole bill costs through each seller. Fixed cards (Decathlon: ₹500, ₹1,000, ₹2,000…) can't match a bill
  // like ₹3,149: the cards cover ₹3,000 at a discount and the last ₹149 is paid on the shop as usual.
  // Dealo's own checkout knows its per-bill card limit (Decathlon: 3). It can only lower the price list's limit,
  // which already carries the shop's own rule (some shops take one voucher per bill, whoever sold it).
  const dealoMax = (p) => Math.min(...[p.maxPerOrder, dealoBrand?.max_cards].filter(Boolean));
  const priceOf = (p) => priced(p.platform === 'Dealo' && dealoBrand?.max_cards ? { ...p, maxPerOrder: dealoMax(p) } : p, typed > 0 ? typed : face);
  const payFor = (p) => priceOf(p).total;
  // "Cheapest" goes to the highest real rate whose price was checked in the last 30 days, Dealo or not.
  const fresh = rows.filter((r) => !r.greyed && daysOld(r.checkedOn) <= 30);
  const bestRow = fresh.length ? fresh.reduce((a, b) => (payFor(b) < payFor(a) ? b : a)) : undefined;
  const dealo = rows.find((r) => r.platform === 'Dealo');
  // Cheapest first; sellers that can't sell for this payment stay at the bottom.
  const others = rows.filter((r) => r.platform !== 'Dealo').sort((a, b) => (a.greyed ? 1 : 0) - (b.greyed ? 1 : 0) || payFor(a) - payFor(b));
  const latest = rows.map((r) => r.checkedOn).filter(Boolean).sort().pop();
  const title = `${data.brand}${option?.option && !['Standard', data.brand].includes(option.option) ? ` · ${option.option}` : ''}`;
  const shown = amountText ? Number(amountText).toLocaleString('en-IN') : '';

  return (
    <>
      <Flex align="center" gap="10px" mb="10px">
        <Text as="h1" flex="1" minW={0} fontSize="24px" fontWeight={800} lineHeight={1.15} sx={{ textWrap: 'balance' }}>{title}</Text>
        <Flex as="label" align="center" gap="4px" h="48px" px="12px" flex="none" bg="surface" border="1.5px solid" borderColor="brand" borderRadius="12px"
          _focusWithin={{ boxShadow: '0 0 0 3px #7FA6D9' }}>
          <Text color="text2" fontSize="14px">Bill</Text>
          <Text fontFamily="mono" fontWeight={600} fontSize="17px">₹</Text>
          <Input variant="unstyled" name="bill" inputMode="numeric" autoComplete="off" aria-label="Your bill amount in rupees" placeholder="1,000"
            value={shown} onChange={(e) => onAmount(e.target.value.replace(/[^\d]/g, ''))} w="78px" fontFamily="mono" fontWeight={600} fontSize="17px" />
        </Flex>
      </Flex>

      <Flex bg="surface3" borderRadius="12px" p="3px" mb="12px" role="tablist" aria-label="How will you pay?">
        {MODES.map((m) => (
          <Button key={m.key} role="tab" aria-selected={mode === m.key} flex="1" h="40px" fontSize="14px" fontWeight={mode === m.key ? 700 : 500}
            bg={mode === m.key ? 'surface' : 'transparent'} color={mode === m.key ? 'text' : 'text2'} boxShadow={mode === m.key ? 'sm' : 'none'}
            borderRadius="10px" onClick={() => onMode(m.key)}>{m.label}</Button>
        ))}
      </Flex>

      {showVariants && (
        <Flex gap="6px" overflowX="auto" mb="12px">
          {option.variants.map((v) => (
            <Chip key={v.amount} as="button" mono tone={variant === v.amount ? 'brand' : 'neutral'} cursor="pointer" onClick={() => setVariant(variant === v.amount ? null : v.amount)}>
              {rupees(v.amount)}
            </Chip>
          ))}
        </Flex>
      )}

      {!rows.length && (
        <Text color="text2" fontSize="14px" mb="8px">
          {typed
            ? `No single voucher covers ${rupees(typed)} on one bill: these vouchers limit how many can be used together. Try a smaller amount.`
            : 'No voucher is available for this payment method right now.'}
        </Text>
      )}

      {/* While new prices load, the old ones stay, dimmed and not tappable (no buying at a stale price). */}
      <Box opacity={refreshing ? 0.45 : 1} pointerEvents={refreshing ? 'none' : 'auto'} aria-busy={refreshing} transition="opacity .15s">
      {/* Dealo's own voucher always sits on top, in its own colour; every other seller is a row underneath. */}
      {dealo && (
        <DealoCard p={dealo} card={card} brand={dealoBrand} best={dealo === bestRow} pay={payFor(dealo)} split={priceOf(dealo)} typed={typed} face={face} shop={data.brand}
          mode={mode} onUpi={() => onMode('UPI')} onSheet={setSheet} />
      )}

      {others.length > 0 && (
        <>
          <Text as="h2" fontSize="14px" fontWeight={700} color="text2" mt={dealo ? '18px' : 0} mb="8px">{dealo ? 'Other sites' : 'Where to buy'}</Text>
          <Card p="0" overflow="hidden">
            {others.map((p, i) => (
              <OtherRow key={`${p.platform}-${p.voucher}-${(p.amounts.fixed || []).join(',')}`} p={p} best={p === bestRow} pay={payFor(p)} split={priceOf(p)}
                shop={data.brand} last={i === others.length - 1} />
            ))}
          </Card>
        </>
      )}

      </Box>
      {latest && <Text color="text2" fontSize="13px" mt="8px">Prices checked {checkedOn(latest)}</Text>}
      <Button variant="ghost" mt="10px" fontSize="13px" onClick={onProducts}>Looking for a specific product instead?</Button>

      {dealo && <RulesSheet open={sheet === 'rules'} onClose={() => setSheet(null)} p={dealo} card={card} shop={data.brand} />}
    </>
  );
}

// Fixed-amount cards for a bill: biggest cards first, never above what's left, up to the cards one order takes
// (the same split Dealo's own checkout makes: ₹3,149 -> ₹2,000 + ₹1,000, ₹149 paid on the shop).
function splitCards(amount, fixed, maxCards) {
  const d = [...fixed].sort((a, b) => b - a);
  const parts = [];
  let left = amount;
  const most = Math.min(maxCards || 10, 10);
  for (const c of d) {
    while (c <= left && parts.length < most) {
      parts.push(c);
      left -= c;
    }
  }
  return parts;
}

// { total, cards: [..] | null, covered, rest, toSeller, save } for one seller and one bill.
function priced(p, bill) {
  const r = p.rateForMode || 0;
  const round = (x) => Math.round(x * 100) / 100;
  const fixed = p.amounts?.fixed;
  if (!fixed?.length) return { total: round(bill * (1 - r / 100)), cards: null, covered: bill, rest: 0, toSeller: round(bill * (1 - r / 100)), save: round((bill * r) / 100) };
  const cards = splitCards(bill, fixed, p.maxPerOrder);
  const covered = cards.reduce((a, b) => a + b, 0);
  const toSeller = round(covered * (1 - r / 100));
  return { total: round(toSeller + bill - covered), cards, covered, rest: bill - covered, toSeller, save: round((covered * r) / 100) };
}

const GOLD = '#F2C14E'; // Dealo's buy button on the navy card, as in the approved mockups (ink text: 10:1).
const DAY = 86400000;
const daysOld = (iso) => {
  const d = iso ? new Date(iso) : null;
  return d && !Number.isNaN(d.getTime()) ? Math.floor((Date.now() - d.getTime()) / DAY) : 0;
};

// Every fact the price list can name (registry_search._catches), as an icon and two or three words.
// ok = helps the shopper, no = a limit, where = where it works. Anything new falls back to its own label.
const FACTS = {
  'Online only': { icon: 'monitor', short: 'Online only', kind: 'where' },
  'In stores only': { icon: 'store', short: 'In store only', kind: 'where' },
  'Several vouchers can be used together': { icon: 'layers', short: 'Combine cards', kind: 'ok' },
  'One voucher per order': { icon: 'ticket', short: '1 card per order', kind: 'no' },
  'Cannot be combined with other offers': { icon: 'tag', short: 'No other offers', kind: 'no' },
  'No other offers': { icon: 'tag', short: 'No other offers', kind: 'no' },
  'Full-price items only': { icon: 'tag', short: 'No sale items', kind: 'no' },
  'Not during sales': { icon: 'tag', short: 'Not in sales', kind: 'no' },
  'One-time use': { icon: 'zap', short: 'Use in one go', kind: 'no' },
  'Use it all in one go': { icon: 'zap', short: 'Use in one go', kind: 'no' },
  'Unused balance is lost': { icon: 'alert', short: 'Balance lost', kind: 'no' },
  'Cannot be cancelled or refunded': { icon: 'undo', short: 'No refund', kind: 'no' },
};
const fact = (label) => {
  const v = /^Valid (\d+) (\w+)/.exec(label);
  if (v) return { icon: 'calendar', short: v[1] === '12' && /^month/.test(v[2]) ? '1 year' : `${v[1]} ${v[2]}`, kind: 'ok' };
  return FACTS[label] || { icon: 'info', short: label, kind: 'where' };
};

function Pill({ children, ...rest }) {
  return (
    <Box as="span" display="inline-flex" alignItems="center" gap="4px" px="9px" py="3px" borderRadius="999px" fontSize="13px" fontWeight={700} whiteSpace="nowrap" {...rest}>
      {children}
    </Box>
  );
}

// /buy/myntra -> myntra: the buy page's own voucher, so the compare page shows the same facts.
function useDealoBrand(link) {
  const [brand, setBrand] = useState(null);
  const slug = link && link.startsWith('/buy/') ? link.slice(5).split(/[?#]/)[0] : null;
  useEffect(() => {
    let live = true;
    setBrand(null);
    if (!slug) return undefined;
    hubbleApi
      .brand(null, null, { slug })
      .then((res) => live && res?.available && setBrand(res.brand || null))
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [slug]);
  return brand;
}

const SOFT = 'rgba(247,245,239,0.8)';

// The voucher's facts as icons: from Dealo's card when it has loaded, else from the price list's own facts.
function FactIcons({ card, p }) {
  const facts = card?.facts?.length
    ? card.facts.slice(0, 5).map((f) => ({ key: f.title + f.sub, glyph: f.icon, title: f.title, sub: f.sub }))
    : (p.catches || []).map((c) => fact(c.label)).slice(0, 4).map((f) => ({ key: f.short, icon: f.icon, title: f.short }));
  const cant = card?.cant || [];
  if (!facts.length) return null;
  return (
    <Box>
      <Box as="ul" listStyleType="none" display="grid" gridTemplateColumns={`repeat(${facts.length}, minmax(0, 1fr))`} gap="4px">
        {facts.map((f) => {
          const Icon = f.icon ? I[f.icon] || I.info : null;
          return (
            <Flex as="li" key={f.key} direction="column" align="center" gap="6px" textAlign="center" fontSize="12.5px" fontWeight={700} lineHeight={1.2}>
              <Flex w="40px" h="40px" borderRadius="12px" bg="rgba(247,245,239,0.12)" align="center" justify="center">
                {Icon ? <Icon size={20} aria-hidden="true" /> : <Glyph name={f.glyph} size={20} />}
              </Flex>
              <Text overflowWrap="anywhere">
                {f.title}
                {f.sub && <Text as="span" display="block" fontWeight={500} fontSize="11.5px" color={SOFT}>{f.sub}</Text>}
              </Text>
            </Flex>
          );
        })}
      </Box>
      {cant.length > 0 && (
        <Flex gap="6px" wrap="wrap" mt="12px" align="center">
          <Text fontSize="13px" color={SOFT}>Not for</Text>
          {cant.map((c) => (
            <Pill key={c.label} bg="rgba(247,245,239,0.12)" fontSize="12.5px"><I.x size={12} aria-hidden="true" />{c.label}</Pill>
          ))}
        </Flex>
      )}
    </Box>
  );
}

function SheetButtons({ onSheet, card, shop }) {
  return (
    <Flex gap="8px">
      <Button flex="1" h="44px" borderRadius="12px" variant="outline" borderColor="rgba(247,245,239,0.35)" borderWidth="1.5px" color="onBrand"
        bg="transparent" _hover={{ bg: 'rgba(247,245,239,0.08)' }} _active={{ bg: 'rgba(247,245,239,0.14)' }} fontSize="15px" fontWeight={700}
        leftIcon={<I.info size={16} aria-hidden="true" />} onClick={() => onSheet('rules')}>Rules</Button>
      {/* The shop's own redeem steps, word for word (the same panel as on the buy page). */}
      <HowToRedeem card={card} brandName={shop} placement="shop_compare" look="onCard" />
    </Flex>
  );
}

function DealoCard({ p, card, brand, best, pay, split, typed, face, shop, mode, onUpi, onSheet }) {
  const save = split.save;
  const to = p.link && typed > 0 ? withAmount(p.link, typed) : p.link;
  const age = daysOld(p.checkedOn);
  const navigate = useNavigate();
  const [offer, setOffer] = useState(null); // set = the phone/UPI steps are open, right here
  const [starting, setStarting] = useState(false);
  // Buy goes straight to the phone number and UPI steps (the same ones the buy page opens), skipping the buy page.
  // Falls back to the buy page when the amount needs its card-limit notice, or Dealo's card hasn't loaded.
  const onBuy = async (e) => {
    track('Shop Voucher Clicked', { shop, platform: p.platform, voucher: p.voucher, rate: p.rateForMode });
    if (!(typed > 0) || !brand) return; // the link itself opens the buy page
    e.preventDefault();
    setStarting(true);
    try {
      const res = await hubbleApi.offer(brand.brand_name, typed, brand.in_store);
      if (res?.available && !res.offer?.card_limit) {
        track('Buy Voucher Tapped', soldEventProps(res.offer, { merchant: brand.brand_name, placement: 'shop_compare', amount: typed }));
        setOffer(res.offer);
      } else navigate(to);
    } catch {
      navigate(to);
    } finally {
      setStarting(false);
    }
  };
  // Dealo only sells for UPI today: on the card tabs the same box says the card is coming, and offers UPI instead.
  const soon = Boolean(p.greyed) && mode !== 'UPI';

  return (
    <Box as="section" aria-label="Dealo" bg="brand" color="onBrand" borderRadius="20px" p="18px" display="flex" flexDirection="column" gap="16px">
      <Flex align="center" gap="8px" wrap="wrap">
        <Text fontWeight={800} fontSize="17px">Dealo</Text>
        <Pill bg={GOLD} color="text"><I.zap size={12} aria-hidden="true" />1 tap</Pill>
        {!soon && (best ? <Pill bg="greenSoft" color="green">Cheapest</Pill> : <Pill bg="rgba(247,245,239,0.14)">No sign-up</Pill>)}
      </Flex>

      {soon ? (
        <Flex align="center" gap="12px">
          <Flex w="48px" h="48px" flex="none" borderRadius="14px" bg="rgba(247,245,239,0.12)" align="center" justify="center"><Glyph name="card" size={24} /></Flex>
          <Text fontSize="22px" fontWeight={800} lineHeight={1.2}>{mode === 'CREDIT' ? 'Credit cards' : 'Debit cards'} coming soon</Text>
        </Flex>
      ) : (
        <Flex align="flex-end" justify="space-between" gap="10px">
          <Box minW={0}>
            <Text fontFamily="mono" fontWeight={600} fontSize="40px" lineHeight={1}>{rupees(pay)}</Text>
            {!(typed > 0) && <Text fontSize="13px" color={SOFT} mt="6px">for a {rupees(face)} card</Text>}
          </Box>
          {save > 0 && <Box flex="none" bg="green" color="white" fontWeight={800} fontSize="16px" borderRadius="10px" px="10px" py="6px">Save {rupees(save)}</Box>}
        </Flex>
      )}

      {!soon && typed > 0 && split.cards && (split.cards.length > 1 || split.rest > 0) && <SplitBar split={split} bill={typed} shop={shop} />}

      <FactIcons card={card} p={p} />

      {!soon && age > 7 && (
        <Box bg="rgba(247,245,239,0.12)" borderRadius="10px" px="12px" py="8px" fontSize="13px">
          <b>Price from {checkedOn(p.checkedOn)}.</b> It may have changed.
        </Box>
      )}

      <SheetButtons onSheet={onSheet} card={card} shop={shop} />

      {soon ? (
        <Button onClick={onUpi} h="56px" borderRadius="14px" bg={GOLD} color="text" fontWeight={800} fontSize="17px"
          _hover={{ bg: '#E8B53C' }} _active={{ bg: '#DDA92F', transform: 'scale(0.98)' }}>
          Pay by UPI instead
        </Button>
      ) : p.link && (
        <Button as={RouterLink} to={to} onClick={onBuy} isLoading={starting} loadingText="Opening…" h="56px" borderRadius="14px" bg={GOLD} color="text" fontWeight={800} fontSize="17px"
          _hover={{ bg: '#E8B53C' }} _active={{ bg: '#DDA92F', transform: 'scale(0.98)' }}>
          {typed > 0 ? `Buy for ${rupees(split.toSeller)}` : 'Buy now'}
        </Button>
      )}
      {offer && brand && (
        <BuyFlow offer={offer} merchant={brand.brand_name} price={typed} placement="shop_compare" onClose={() => setOffer(null)} />
      )}
    </Box>
  );
}

// The bill as one bar: the part the cards pay (gold, one block per card) and the part paid on the shop (grey).
function SplitBar({ split, bill, shop }) {
  const pct = (x) => `${(x / bill) * 100}%`;
  return (
    <Box>
      <Flex h="34px" borderRadius="10px" overflow="hidden" gap="2px" role="img"
        aria-label={`${split.cards.map((c) => rupees(c)).join(' + ')} in cards${split.rest > 0 ? `, ${rupees(split.rest)} paid on ${shop}` : ''}`}>
        {split.cards.map((c, i) => (
          <Flex key={`${c}-${i}`} w={pct(c)} minW="28px" bg={GOLD} color="text" align="center" justify="center" fontFamily="mono" fontSize="12.5px" fontWeight={700}>
            {c / bill >= 0.18 ? rupees(c) : ''}
          </Flex>
        ))}
        {split.rest > 0 && <Box flex="1" minW="10px" bg="rgba(247,245,239,0.22)" />}
      </Flex>
      <Flex justify="space-between" mt="6px" fontSize="13px" color={SOFT}>
        <Text>{split.cards.length} {split.cards.length === 1 ? 'card' : 'cards'} · {rupees(split.toSeller)}</Text>
        {split.rest > 0 && <Text>{rupees(split.rest)} on {shop}</Text>}
      </Flex>
    </Box>
  );
}

function OtherRow({ p, best, pay, split, shop, last }) {
  const grey = Boolean(p.greyed);
  const age = daysOld(p.checkedOn);
  const href = p.link ? outboundLink(p.link, 'voucher', `shop-${p.platform.toLowerCase()}`) : null;
  const onClick = () => track('Shop Voucher Clicked', { shop, platform: p.platform, voucher: p.voucher, rate: p.rateForMode });
  const linked = !grey && href;
  return (
    <Flex as={linked ? Link : 'div'} {...(linked ? { href, isExternal: true, onClick } : {})} align="center" gap="10px" minH="64px" px="14px" py="10px"
      borderBottom={last ? 'none' : '1px solid'} borderColor="surface3" opacity={grey ? 0.6 : 1} color="text"
      _hover={linked ? { bg: 'surface2', textDecoration: 'none' } : undefined} _active={linked ? { bg: 'surface3' } : undefined}>
      <Flex flex="1" minW={0} direction="column" gap="4px">
        <Text fontWeight={700} fontSize="16px">{p.platform}</Text>
        <Flex gap="6px" wrap="wrap">
          {best && <Pill bg="greenSoft" color="green">Cheapest</Pill>}
          {!grey && <Pill bg="surface3" color="text2"><I.user size={12} aria-hidden="true" />Sign-up required</Pill>}
          {!grey && age > 7 && <Pill bg="amberSoft" color="text">Price from {checkedOn(p.checkedOn)}</Pill>}
          {grey && <Text color="text2" fontSize="13px">{p.greyed === 'UPI only' ? 'UPI only' : 'No discount with this payment'}</Text>}
        </Flex>
        {!grey && split?.cards && split.rest > 0 && (
          <Text color="text2" fontSize="12.5px" fontFamily="mono">{split.cards.map((c) => rupees(c)).join(' + ')} cards · {rupees(split.rest)} on {shop}</Text>
        )}
      </Flex>
      {!grey && <Text fontFamily="mono" fontWeight={600} fontSize="16px" flex="none">{rupees(pay)}</Text>}
      {linked && <I.arrowOut size={16} color="text2" aria-label="Opens their site" />}
    </Flex>
  );
}

function RulesSheet({ open, onClose, p, card, shop }) {
  const [full, setFull] = useState(false);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);
  const TONES = { yes: 'green', no: 'danger', info: 'brand' };
  // Dealo's card facts when loaded; otherwise the price list's own facts.
  const facts = card?.facts?.length
    ? card.facts.map((f) => ({ key: f.title + f.sub, glyph: f.icon, text: `${f.title} ${f.sub}`.trim(), color: TONES[f.tone] || 'brand', quote: f.quote }))
    : (p.catches || []).map((c) => {
        const f = fact(c.label);
        return { key: c.label, icon: f.icon, text: f.short, color: f.kind === 'no' ? 'danger' : f.kind === 'ok' ? 'green' : 'brand', quote: c.evidence };
      });
  const cant = card?.cant || [];
  if (!open) return null;
  const terms = card?.terms?.length ? card.terms : facts.map((f) => f.quote).filter(Boolean);
  return (
    // The same panel as "How to redeem" (HowToRedeem.jsx), so both buttons open alike.
    <Portal>
      <Box position="fixed" inset={0} zIndex={1700} bg="rgba(22,32,43,.45)" onClick={onClose}>
        <Box role="dialog" aria-modal="true" aria-label={`${shop} voucher rules`} position="absolute" left={0} right={0} bottom={0} maxW="520px" mx="auto"
          maxH="82vh" overflowY="auto" bg="surface" color="text" borderTopRadius="22px" px="16px" pt="10px" pb="calc(18px + env(safe-area-inset-bottom, 0px))"
          textAlign="left" sx={{ overscrollBehavior: 'contain' }} onClick={(e) => e.stopPropagation()}>
          <Box w="36px" h="4px" borderRadius="2px" bg="surface3" mx="auto" mb="12px" />
          <Flex justify="space-between" align="center" mb="12px" gap="10px">
            <Text fontSize="17px" fontWeight={800} minW={0}>{shop} voucher rules</Text>
            <Button size="sm" w="30px" h="30px" minW="30px" p={0} borderRadius="50%" bg="surface3" onClick={onClose} aria-label="Close" autoFocus>
              <I.x size={14} />
            </Button>
          </Flex>
          <Box as="ul" listStyleType="none">
            {facts.map((f) => {
              const Icon = f.icon ? I[f.icon] || I.info : null;
              return (
                <Flex as="li" key={f.key} align="center" gap="12px" py="7px">
                  <Flex w="36px" h="36px" flex="none" borderRadius="10px" bg="surface2" color={f.color} align="center" justify="center">
                    {Icon ? <Icon size={19} aria-hidden="true" /> : <Glyph name={f.glyph} size={19} />}
                  </Flex>
                  <Text fontSize="15px" fontWeight={600}>{f.text}</Text>
                </Flex>
              );
            })}
          </Box>
          {cant.length > 0 && (
            <>
              <Text fontSize="15px" fontWeight={800} color="danger" mt="14px" mb="8px">Can&apos;t buy</Text>
              <Flex gap="8px" wrap="wrap">
                {cant.map((c) => (
                  <Pill key={c.label} bg="dangerSoft" color="danger" fontSize="14px" py="6px"><Glyph name={c.icon} size={15} /><VisuallyHidden>Not allowed: </VisuallyHidden>{c.label}</Pill>
                ))}
              </Flex>
            </>
          )}
          {terms.length > 0 && (
            <>
              <Button variant="link" color="brandText" fontSize="15px" fontWeight={700} mt="14px" minH="44px" aria-expanded={full} onClick={() => setFull(!full)}>
                {full ? 'Hide the full terms' : 'Full terms, word for word'}
              </Button>
              {full && (
                <Box as="ol" pl="18px" fontSize="13.5px" lineHeight={1.5} color="text2">
                  {terms.map((t) => <Box as="li" key={t} mt="6px">{t.replace(/<[^>]+>/g, '')}</Box>)}
                </Box>
              )}
            </>
          )}
          <Text fontSize="11.5px" color="text3" mt="14px">From {shop}&apos;s own terms.</Text>
          <Button onClick={onClose} w="100%" h="48px" mt="12px" borderRadius="pill" bg="text" color="onBrand" fontWeight={800} _hover={{ bg: 'text' }}>
            Got it
          </Button>
        </Box>
      </Box>
    </Portal>
  );
}
