import { useEffect, useState } from 'react';
import { Box, Button, Flex, Input, Link, Text } from '@chakra-ui/react';
import { Link as RouterLink, useNavigate, useSearchParams } from 'react-router-dom';

import { shopSearchApi } from '@/api/shopSearch.api';
import BackButton from '@/components/common/BackButton';
import Card from '@/components/common/Card';
import Chip from '@/components/common/Chip';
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
  const typed = Number(amountText) || 0;
  const showVariants = Boolean(option?.variants) && !typed;
  const rows = !option
    ? []
    : showVariants && variant
      ? option.variants.find((v) => v.amount === variant)?.platforms || []
      : showVariants
        ? option.variants.flatMap((v) => v.platforms).sort((a, b) => b.rateForMode - a.rateForMode).slice(0, 6)
        : option.platforms;

  return (
    <>
      <Text as="h1" fontSize="22px" fontWeight={800} mb="2px">{data.brand}{option?.option && option.option !== 'Standard' ? ` · ${option.option}` : ''}</Text>
      {option?.worksFor && <Text color="text2" fontSize="14px" mb="12px">{option.worksFor}</Text>}

      <Flex bg="surface3" borderRadius="12px" p="3px" mb="10px" role="tablist" aria-label="How will you pay?">
        {MODES.map((m) => (
          <Button key={m.key} role="tab" aria-selected={mode === m.key} flex="1" h="34px" fontSize="13px" fontWeight={mode === m.key ? 700 : 500}
            bg={mode === m.key ? 'surface' : 'transparent'} color={mode === m.key ? 'text' : 'text2'} boxShadow={mode === m.key ? 'sm' : 'none'}
            borderRadius="10px" onClick={() => onMode(m.key)}>{m.label}</Button>
        ))}
      </Flex>

      <Flex align="center" gap="8px" bg="surface" border="1px solid" borderColor="border" borderRadius="12px" px="12px" mb="14px">
        <Text color="text2">₹</Text>
        <Input variant="unstyled" inputMode="numeric" aria-label="Your bill amount" placeholder="Your bill amount (we show ₹1,000 until you type)"
          value={amountText} onChange={(e) => onAmount(e.target.value.replace(/[^\d]/g, ''))} h="44px" fontSize="16px" />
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
      {/* Dealo's own voucher always sits on top, in its own colour. "Best rate" still goes to the highest real rate. */}
      {(() => {
        const bestRow = rows.find((r) => !r.greyed && daysOld(r.checkedOn) <= 30);
        const ordered = [...rows.filter((r) => r.platform === 'Dealo'), ...rows.filter((r) => r.platform !== 'Dealo')];
        return ordered.map((p) => (
          <SellerCard key={`${p.platform}-${p.voucher}-${(p.amounts.fixed || []).join(',')}`} p={p} best={p === bestRow} amount={typed} shop={data.brand} />
        ));
      })()}

      <Text color="text2" fontSize="13px" lineHeight={1.5} mt="6px">
        Dealo&apos;s own card is always shown first, and Dealo earns a small share when you buy it. <Text as="b" color="text">&quot;Best rate&quot; always marks the cheapest.</Text> Prices are shown as they were on the date checked.
      </Text>
      <Button variant="ghost" mt="10px" fontSize="13px" onClick={onProducts}>Looking for a specific product instead?</Button>
    </>
  );
}

// Plain words for the catches the price list names.
const PLAIN = {
  'One-time use': 'Use it all in one go',
  'Cannot be cancelled or refunded': "Can't be refunded",
  'Unused balance is lost': 'Leftover balance is lost',
};
const plain = (label) => PLAIN[label] || label;
const DAY = 86400000;
const daysOld = (iso) => {
  const d = iso ? new Date(iso) : null;
  return d && !Number.isNaN(d.getTime()) ? Math.floor((Date.now() - d.getTime()) / DAY) : 0;
};

function SellerCard({ p, best, amount, shop }) {
  const [open, setOpen] = useState(false);
  const grey = Boolean(p.greyed);
  const isDealo = p.platform === 'Dealo';
  const ctx = `shop-${p.platform.toLowerCase()}`;
  const href = !p.link ? null : isDealo ? p.link : outboundLink(p.link, 'voucher', ctx);
  const onClick = () => track('Shop Voucher Clicked', { shop, platform: p.platform, voucher: p.voucher, rate: p.rateForMode });

  // Rupees first: the shopper's own amount, or ₹1,000 as an example until they type one.
  const face = amount > 0 ? amount : 1000;
  const pay = amount > 0 && p.youPay != null ? p.youPay : Math.round(face * (100 - p.rateForMode)) / 100;
  const save = Math.round((face - pay) * 100) / 100;
  const ctaLabel = isDealo
    ? (amount > 0 ? `Pay ${rupees(pay)} with UPI` : 'Pay with UPI')
    : (amount > 0 ? `Buy on ${p.platform} for ${rupees(pay)} ↗` : `Buy on ${p.platform} ↗`);
  // Dealo's own buy page takes ?amount=, so the shopper's typed bill carries over instead of resetting to ₹1,000.
  const dealoTo = isDealo && p.link && amount > 0 ? withAmount(p.link, amount) : p.link;
  const cta = isDealo ? { as: RouterLink, to: dealoTo } : { as: Link, href, isExternal: true };
  const age = daysOld(p.checkedOn);

  const dark = isDealo && !grey; // Dealo's own card: navy, light text
  const soft = dark ? 'rgba(247,245,239,0.8)' : undefined;
  return (
    <Card p="16px" mb="12px" opacity={grey ? 0.6 : 1} borderColor={dark ? 'brand' : best ? 'green' : 'border'} borderWidth={best && !dark ? '1.5px' : '1px'}
      bg={dark ? 'brand' : undefined} color={dark ? 'onBrand' : undefined}>
      <Flex justify="space-between" align="center" gap="10px">
        <Flex align="center" gap="8px" wrap="wrap">
          <Text fontWeight={800} fontSize="17px">{p.platform}</Text>
          {dark && <Box as="span" px="8px" py="2px" borderRadius="999px" border="1px solid" borderColor="rgba(247,245,239,0.5)" fontSize="11px" fontWeight={700}>Sold by Dealo</Box>}
          {best && (dark
            ? <Box as="span" px="8px" py="2px" borderRadius="999px" bg="onBrand" color="brand" fontSize="11px" fontWeight={700}>Best rate</Box>
            : <Chip tone="green" mono={false}>Best rate</Chip>)}
        </Flex>
        <Text fontFamily="mono" fontSize="13px" color={soft || 'text2'}>{grey ? '' : `${p.rateForMode}% off`}</Text>
      </Flex>

      {grey ? (
        <Text color="text2" fontSize="13px" mt="8px">{p.greyed === 'UPI only' ? 'Only sold for UPI payments.' : 'No discount with this payment.'}</Text>
      ) : (
        <Box mt="8px">
          <Text fontSize="13px" color={soft || 'text2'}>You pay</Text>
          <Text fontFamily="mono" fontWeight={700} fontSize={dark ? '32px' : '28px'} lineHeight={1.1}>{rupees(pay)}</Text>
          <Text fontSize="14px" mt="2px">
            {amount > 0 ? `for ${rupees(face)} of ${shop} shopping` : `for a ${rupees(face)} ${shop} card`} · <Text as="b" color={dark ? 'onBrand' : 'green'}>you save {rupees(save)}</Text>
          </Text>
        </Box>
      )}

      {!grey && p.catches.length > 0 && (
        <Flex wrap="wrap" gap="6px" mt="10px">
          {p.catches.slice(0, 3).map((c) => (dark
            ? <Box key={c.label} as="span" px="9px" py="3px" borderRadius="999px" bg="rgba(247,245,239,0.12)" fontSize="12px">{plain(c.label)}</Box>
            : <Box key={c.label} as="span" px="9px" py="3px" borderRadius="999px" bg="amberSoft" color="text" fontSize="12px">{plain(c.label)}</Box>))}
        </Flex>
      )}

      {!grey && age > 7 && (
        <Box mt="10px" bg={dark ? 'rgba(247,245,239,0.12)' : 'amberSoft'} borderRadius="10px" px="12px" py="8px" fontSize="13px" lineHeight={1.4}>
          <b>Checked {checkedOn(p.checkedOn)}, {age} days ago.</b> The price may have changed.
        </Box>
      )}

      {!grey && (href || (isDealo && p.link)) && (
        <Button mt="14px" w="100%" h={dark ? '52px' : '48px'} borderRadius="12px" fontSize={dark ? '16px' : '15px'} fontWeight={800} onClick={onClick}
          {...(dark
            ? { bg: 'onBrand', color: 'brand', _hover: { bg: 'brandSoft' } }
            : { variant: 'outline', borderColor: 'brand', borderWidth: '1.5px', color: 'brand', bg: 'transparent' })}
          {...cta}>{ctaLabel}</Button>
      )}

      {dark && (
        <Flex mt="12px" gap="6px" textAlign="center" fontSize="12px" lineHeight={1.3}>
          {['Pay in your UPI app', 'Code shows here in seconds', `Show it at ${shop}`].map((t, i) => (
            <Flex key={t} flex="1" direction="column" align="center" gap="4px">
              <Box as="span" fontFamily="mono" w="24px" h="24px" borderRadius="999px" bg="rgba(247,245,239,0.18)" display="flex" alignItems="center" justifyContent="center">{i + 1}</Box>
              {t}
            </Flex>
          ))}
        </Flex>
      )}

      <Box as="button" type="button" color={dark ? 'onBrand' : 'brandText'} textDecoration="underline" fontSize="13px" fontWeight={700} mt="12px" minH="32px" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? 'Hide the full terms' : 'Full terms, word for word'}
      </Box>
      {open && (
        <Box mt="4px">
          {p.catches.map((c) => (
            <Box key={c.label} borderLeft="3px solid" borderColor="amber" pl="9px" mt="8px">
              <Text fontWeight={600} fontSize="13px">{plain(c.label)}</Text>
              <Text color={soft || 'text2'} fontSize="12.5px">“{c.evidence}”</Text>
            </Box>
          ))}
          <Box borderLeft="3px solid" borderColor="amber" pl="9px" mt="8px">
            <Text fontWeight={600} fontSize="13px">Amounts</Text>
            <Text color={soft || 'text2'} fontSize="12.5px">{p.amounts.fixed ? p.amounts.fixed.map(rupees).join(', ') : `${rupees(p.amounts.min || 0)} to ${rupees(p.amounts.max || 0)}`}</Text>
          </Box>
        </Box>
      )}

      <Flex justify="space-between" mt="10px" pt={dark ? '10px' : 0} borderTop={dark ? '1px solid rgba(247,245,239,0.18)' : 'none'} fontSize="12px" color={soft || 'text2'} gap="10px">
        <Text>{isDealo ? 'No sign-up · no other website' : `You finish payment on ${p.platform}`}</Text>
        <Text flex="none">{checkedOn(p.checkedOn) && `Checked ${checkedOn(p.checkedOn)}`}</Text>
      </Flex>
    </Card>
  );
}
