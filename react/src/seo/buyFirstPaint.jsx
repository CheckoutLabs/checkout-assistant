/**
 * Build-time picture of a buy page, for scripts/prerender.mjs: the real card,
 * drawn with that morning's rate, so a phone shows the discount, the price and
 * the rules before the app has loaded. createRoot() replaces it with the live
 * page, which starts from the same data (lib/buySeed.js), so nothing moves.
 */
import { Box, ChakraProvider, Flex } from '@chakra-ui/react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';

import BackButton from '@/components/common/BackButton';
import { I } from '@/components/common/icons';
import InfoPageShell from '@/components/common/InfoPageShell';
import Logo from '@/components/common/Logo';
import { HubbleBrandCard } from '@/components/dashboard/BrandVoucherCard';
import { SEED_DAYS } from '@/lib/buySeed';
import theme from '@/theme';

// Sizes match components/layout/AppLayout.jsx: top bar, side rail, page padding.
function Page({ brand, slug }) {
  const icon = { w: '40px', h: '40px', align: 'center', justify: 'center' };
  return (
    <Flex minH="100dvh" bg="bg" bgImage="radial-gradient(circle, var(--chakra-colors-bgGrid) 1.5px, transparent 1.6px)" bgSize="26px 26px" bgPosition="-13px -13px">
      <Box display={{ base: 'none', lg: 'block' }} w="264px" flex="0 0 auto" bg="sidebar" borderRight="1px solid" borderColor="border" />
      <Flex direction="column" flex={1} minW={0}>
        <Flex display={{ base: 'flex', lg: 'none' }} align="center" justify="space-between" px="16px" h="60px" bg="surface" borderBottom="1px solid" borderColor="border">
          <BackButton fallback="/" iconOnly />
          <a href="/"><Logo size={22} /></a>
          <Flex align="center" gap="4px" color="text2" aria-hidden="true">
            <Flex {...icon}><I.account size={20} /></Flex>
            <Flex {...icon}><I.info size={19} /></Flex>
          </Flex>
        </Flex>
        <Box as="main" flex={1} minW={0} w="100%">
          <Box minH="100dvh" display="flex" flexDirection="column" w="100%" maxW="1340px" mx="auto" p={{ base: '16px 16px 32px', md: '22px 34px 60px' }}>
            <InfoPageShell title={`${brand.brand_name} Gift Voucher`} subtitle="Pay through Hubble, our official partner." maxW="560px">
              <div id="fp-card">
                <HubbleBrandCard brand={brand} merchant={brand.brand_name} query={`buy:${slug}`} />
              </div>
            </InfoPageShell>
          </Box>
        </Box>
      </Flex>
    </Flex>
  );
}

// Runs in the page, before the app: hides a rate that is too old or for the
// wrong card, and shows the amount the link asked for (?amount=2000).
function firstPaint(days) {
  var seed = JSON.parse(document.getElementById('buy-seed').textContent);
  var b = seed.brand;
  var card = document.getElementById('fp-card');
  var q = new URLSearchParams(window.location.search);
  if ((q.get('store') === '1' && !b.in_store) || Date.now() - Date.parse(seed.checked) > (days + 1) * 86400000) {
    card.style.visibility = 'hidden';
    return;
  }
  var amount = Number(q.get('amount'));
  if (!(amount > 0 && amount >= b.min_amount && (!b.max_amount || amount <= b.max_amount))) return;
  var rupees = function (n) { return '₹' + Math.round(n).toLocaleString('en-IN'); };
  var on = card.querySelector('[data-fp="chip"][aria-pressed="true"]');
  var chips = [].slice.call(card.querySelectorAll('[data-fp="chip"]'));
  if (on) {
    var value = function (c) { return Number(c.textContent.replace(/\D/g, '')); };
    var hit = chips.filter(function (c) { return value(c) === amount; })[0];
    var off = chips.filter(function (c) { return c !== on; })[0];
    if (!hit) {
      var item = (off || on).parentNode.cloneNode(true);
      hit = item.firstElementChild;
      hit.textContent = rupees(amount);
      var next = chips.filter(function (c) { return value(c) > amount; })[0];
      var last = chips[chips.length - 1].parentNode;
      last.parentNode.insertBefore(item, next ? next.parentNode : last.nextSibling);
    }
    if (hit !== on) {
      var chosen = on.className;
      if (off) on.className = off.className;
      hit.className = chosen;
      on.setAttribute('aria-pressed', 'false');
      hit.setAttribute('aria-pressed', 'true');
    }
  }
  var one = !b.cards.length || b.cards.indexOf(amount) >= 0;
  var pay = amount * (1 - b.discount_pct / 100);
  var set = function (key, text) {
    var el = card.querySelector('[data-fp="' + key + '"]');
    if (el) el.textContent = text;
  };
  set('pay', one ? rupees(pay) : '…');
  set('save', one ? rupees(amount - pay) : '…');
  set('buy', one ? 'Buy for ' + rupees(pay) : 'Buy voucher');
}

/** The whole #root content for one buy page, its data, and the script above. */
export function renderBuyPage(slug, { brand, checked }) {
  const warn = console.error;
  console.error = (msg, ...rest) => {
    if (typeof msg === 'string' && msg.includes('useLayoutEffect does nothing on the server')) return;
    warn(msg, ...rest);
  };
  const html = renderToStaticMarkup(
    <ChakraProvider theme={theme}>
      <MemoryRouter initialEntries={[`/buy/${slug}/`]}>
        <Page brand={brand} slug={slug} />
      </MemoryRouter>
    </ChakraProvider>,
  );
  console.error = warn;
  const seed = JSON.stringify({ slug, checked, brand }).replace(/</g, '\\u003c');
  return {
    html,
    after: `<script type="application/json" id="buy-seed">${seed}</script>\n    <script>try{(${firstPaint})(${SEED_DAYS})}catch(e){}</script>`,
  };
}
