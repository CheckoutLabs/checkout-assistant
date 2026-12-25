import { useEffect, useState } from 'react';
import {
  Box, Button, Drawer, DrawerBody, DrawerCloseButton, DrawerContent, DrawerHeader, DrawerOverlay, Flex, Input, Link, Text, VisuallyHidden,
} from '@chakra-ui/react';
import { Link as RouterLink, useNavigate, useSearchParams } from 'react-router-dom';

import { hubbleApi } from '@/api/hubble.api';
import { shopSearchApi } from '@/api/shopSearch.api';
import BackButton from '@/components/common/BackButton';
import Card from '@/components/common/Card';
import Chip from '@/components/common/Chip';
import { I } from '@/components/common/icons';
import { Glyph } from '@/components/hubble/VoucherFacts';
import { usePageHeader } from '@/hooks/usePageHeader';
import { usePageTitle } from '@/hooks/usePageTitle';
import { ROUTES } from '@/routes/paths';
import { useSearchStore } from '@/store/searchStore';
import { outboundLink, track } from '@/utils/analytics';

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

  useEffect(() => {
    const ctl = new AbortController();
    setData(null);
    shopSearchApi.search({ q, brandId, optionId, mode, amount, signal: ctl.signal }).then((r) => {
      if (ctl.signal.aborted) return;
      setData(r);
      if (r.found) track('Shop Search Viewed', { shop: r.brand || q, step: r.step, mode });
    });
    return () => ctl.abort();
  }, [q, brandId, optionId, mode, amount]);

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

  if (!data) return <Box w="100%" maxW="560px" mx="auto" py="40px">{backRow}<Text color="text2" fontSize="14px">Checking the sellers…</Text></Box>;

  if (!data.found) {
    return (
      <Box w="100%" maxW="560px" mx="auto" py="24px">
        {backRow}
        <Text as="h1" fontSize="22px" fontWeight={800} mb="8px">No vouchers found for “{q}”</Text>
        <Text color="text2" fontSize="14px" mb="16px">
          {data.unavailable ? 'We could not reach the price list just now.' : 'None of Dealo, Gyftr, Maximize or Woohoo sells a voucher for this shop.'}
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

function Compare({ data, mode, amountText, onAmount, onMode, onProducts }) {
  // Nothing fits an amount like ₹1,00,000 (cards limit how many vouchers one bill can use): `options` is then
  // empty, and the page still shows the tabs and the amount box so the shopper can change it.
  const option = data.options[0] || null;
  const [variant, setVariant] = useState(null);
  const [sheet, setSheet] = useState(null); // 'rules' | 'how' | null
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
  const payFor = (p) => (typed > 0 && p.youPay != null ? p.youPay : Math.round(face * (100 - p.rateForMode)) / 100);
  // "Cheapest" goes to the highest real rate whose price was checked in the last 30 days, Dealo or not.
  const bestRow = rows.find((r) => !r.greyed && daysOld(r.checkedOn) <= 30);
  const dealo = rows.find((r) => r.platform === 'Dealo');
  const others = rows.filter((r) => r.platform !== 'Dealo');
  const latest = rows.map((r) => r.checkedOn).filter(Boolean).sort().pop();
  // Dealo's own card facts (the same ones the buy page shows: where it works, how many per order, offers, validity, what it can't buy).
  const card = useDealoCard(dealo?.link);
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

      {/* Dealo's own voucher always sits on top, in its own colour; every other seller is a row underneath. */}
      {dealo && (
        <DealoCard p={dealo} card={card} best={dealo === bestRow} pay={payFor(dealo)} typed={typed} face={face} shop={data.brand}
          mode={mode} onUpi={() => onMode('UPI')} onSheet={setSheet} />
      )}

      {others.length > 0 && (
        <>
          <Text as="h2" fontSize="14px" fontWeight={700} color="text2" mt={dealo ? '18px' : 0} mb="8px">{dealo ? 'Other sites' : 'Where to buy'}</Text>
          <Card p="0" overflow="hidden">
            {others.map((p, i) => (
              <OtherRow key={`${p.platform}-${p.voucher}-${(p.amounts.fixed || []).join(',')}`} p={p} best={p === bestRow} pay={payFor(p)}
                shop={data.brand} last={i === others.length - 1} />
            ))}
          </Card>
        </>
      )}

      {latest && <Text color="text2" fontSize="13px" mt="8px">Prices checked {checkedOn(latest)}</Text>}
      <Button variant="ghost" mt="10px" fontSize="13px" onClick={onProducts}>Looking for a specific product instead?</Button>

      {dealo && <RulesSheet open={sheet === 'rules'} onClose={() => setSheet(null)} p={dealo} card={card} shop={data.brand} />}
      {dealo && <HowSheet open={sheet === 'how'} onClose={() => setSheet(null)} shop={data.brand} />}
    </>
  );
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
function useDealoCard(link) {
  const [card, setCard] = useState(null);
  const slug = link && link.startsWith('/buy/') ? link.slice(5).split(/[?#]/)[0] : null;
  useEffect(() => {
    let live = true;
    setCard(null);
    if (!slug) return undefined;
    hubbleApi
      .brand(null, null, { slug })
      .then((res) => live && res?.available && setCard(res.brand?.card || null))
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [slug]);
  return card;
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

function SheetButtons({ onSheet }) {
  return (
    <Flex gap="8px">
      {[['rules', 'Rules', I.info], ['how', 'How it works', I.arrowRight]].map(([k, label, Icon]) => (
        <Button key={k} flex="1" h="44px" borderRadius="12px" variant="outline" borderColor="rgba(247,245,239,0.35)" borderWidth="1.5px" color="onBrand"
          bg="transparent" _hover={{ bg: 'rgba(247,245,239,0.08)' }} _active={{ bg: 'rgba(247,245,239,0.14)' }} fontSize="15px" fontWeight={700}
          leftIcon={<Icon size={16} aria-hidden="true" />} onClick={() => onSheet(k)}>{label}</Button>
      ))}
    </Flex>
  );
}

function DealoCard({ p, card, best, pay, typed, face, shop, mode, onUpi, onSheet }) {
  const save = Math.round((face - pay) * 100) / 100;
  const to = p.link && typed > 0 ? withAmount(p.link, typed) : p.link;
  const age = daysOld(p.checkedOn);
  const onBuy = () => track('Shop Voucher Clicked', { shop, platform: p.platform, voucher: p.voucher, rate: p.rateForMode });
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

      <FactIcons card={card} p={p} />

      {!soon && age > 7 && (
        <Box bg="rgba(247,245,239,0.12)" borderRadius="10px" px="12px" py="8px" fontSize="13px">
          <b>Price from {checkedOn(p.checkedOn)}.</b> It may have changed.
        </Box>
      )}

      <SheetButtons onSheet={onSheet} />

      {soon ? (
        <Button onClick={onUpi} h="56px" borderRadius="14px" bg={GOLD} color="text" fontWeight={800} fontSize="17px"
          _hover={{ bg: '#E8B53C' }} _active={{ bg: '#DDA92F', transform: 'scale(0.98)' }}>
          Pay by UPI instead
        </Button>
      ) : p.link && (
        <Button as={RouterLink} to={to} onClick={onBuy} h="56px" borderRadius="14px" bg={GOLD} color="text" fontWeight={800} fontSize="17px"
          _hover={{ bg: '#E8B53C' }} _active={{ bg: '#DDA92F', transform: 'scale(0.98)' }}>
          {typed > 0 ? `Buy for ${rupees(pay)}` : 'Buy now'}
        </Button>
      )}
    </Box>
  );
}

function OtherRow({ p, best, pay, shop, last }) {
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
      </Flex>
      {!grey && <Text fontFamily="mono" fontWeight={600} fontSize="16px" flex="none">{rupees(pay)}</Text>}
      {linked && <I.external size={16} color="text2" aria-label="Opens their site" />}
    </Flex>
  );
}

function RulesSheet({ open, onClose, p, card, shop }) {
  const [full, setFull] = useState(false);
  const TONES = { yes: 'green', no: 'danger', info: 'brand' };
  // Dealo's card facts when loaded; otherwise the price list's own facts.
  const facts = card?.facts?.length
    ? card.facts.map((f) => ({ key: f.title + f.sub, glyph: f.icon, text: `${f.title} ${f.sub}`.trim(), color: TONES[f.tone] || 'brand', quote: f.quote }))
    : (p.catches || []).map((c) => {
        const f = fact(c.label);
        return { key: c.label, icon: f.icon, text: f.short, color: f.kind === 'no' ? 'danger' : f.kind === 'ok' ? 'green' : 'brand', quote: c.evidence };
      });
  const cant = card?.cant || [];
  const terms = card?.terms?.length ? card.terms : facts.map((f) => f.quote).filter(Boolean);
  return (
    <Drawer isOpen={open} placement="bottom" onClose={onClose}>
      <DrawerOverlay />
      <DrawerContent borderTopRadius="20px" bg="bg" maxW="560px" mx="auto" maxH="85vh" sx={{ overscrollBehavior: 'contain' }}>
        <DrawerCloseButton size="lg" top="12px" />
        <DrawerHeader fontSize="24px" fontWeight={800} pb="6px">{shop} voucher rules</DrawerHeader>
        <DrawerBody pb="24px">
          <Box as="ul" listStyleType="none">
            {facts.map((f) => {
              const Icon = f.icon ? I[f.icon] || I.info : null;
              return (
                <Flex as="li" key={f.key} align="center" gap="12px" py="7px">
                  <Flex w="36px" h="36px" flex="none" borderRadius="10px" bg="surface2" color={f.color} align="center" justify="center">
                    {Icon ? <Icon size={19} aria-hidden="true" /> : <Glyph name={f.glyph} size={19} />}
                  </Flex>
                  <Text fontSize="17px" fontWeight={600}>{f.text}</Text>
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
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
}

function HowSheet({ open, onClose, shop }) {
  const steps = [
    { icon: I.user, label: 'Your number' },
    { icon: I.pay, label: 'Pay in UPI app' },
    { icon: I.ticket, label: 'Voucher here' },
  ];
  return (
    <Drawer isOpen={open} placement="bottom" onClose={onClose}>
      <DrawerOverlay />
      <DrawerContent borderTopRadius="20px" bg="bg" maxW="560px" mx="auto" sx={{ overscrollBehavior: 'contain' }}>
        <DrawerCloseButton size="lg" top="12px" />
        <DrawerHeader fontSize="24px" fontWeight={800} pb="6px">About 1 minute</DrawerHeader>
        <DrawerBody pb="28px">
          <Box as="ol" listStyleType="none" display="grid" gridTemplateColumns="repeat(3, minmax(0, 1fr))" gap="8px" textAlign="center">
            {steps.map(({ icon: Icon, label }) => (
              <Flex as="li" key={label} direction="column" align="center" gap="8px" fontSize="15px" fontWeight={700}>
                <Flex w="56px" h="56px" borderRadius="16px" bg="greenSoft" color="green" align="center" justify="center"><Icon size={26} aria-hidden="true" /></Flex>
                {label}
              </Flex>
            ))}
          </Box>
          <Text color="text2" fontSize="15px" textAlign="center" mt="16px">Issued by Hubble, {shop}&apos;s voucher partner</Text>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
}
