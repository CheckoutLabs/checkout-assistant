import { useEffect, useState } from 'react';
import { Box, Button, Flex, Text } from '@chakra-ui/react';
import { Navigate, Link as RouterLink, useParams } from 'react-router-dom';

import InfoPageShell from '@/components/common/InfoPageShell';
import { I } from '@/components/common/icons';
import { ShopGrid, ShopLogo } from '@/components/common/ShopLinkRow';
import SHOP_PAGES from '@/data/shopPages.json';
import SHOP_EXTRAS from '@/data/shopExtras.json';
import { getBrandDeal } from '@/data/brandDeals';
import { hubbleApi } from '@/api/hubble.api';
import { useJsonLd } from '@/hooks/useJsonLd';
import { usePageTitle } from '@/hooks/usePageTitle';
import { BILL, categoryOf, inr, moreHeading, payOn, similarShops } from '@/seo/categories';
import {
  HISTORY_EXPLAINED,
  OTHERS_EXPLAINED,
  SELLER_NAME,
  SELLERS_EXPLAINED,
  cardFacts,
  cardTerms,
  isSubscription,
  payExamples,
  pct,
  planPrices,
  rateHistory,
  sellerRows,
  shortDate,
  showsComparison,
  shopFaqs,
  shopRoutes,
  shopJsonLd,
  shopPageMeta,
  whereToRedeemShop,
} from '@/seo/pageMeta';
import { outboundLink, track } from '@/utils/analytics';
import { ROUTES } from '@/routes/paths';

const HUBBLE_ON = import.meta.env.VITE_HUBBLE_ENABLED === 'true';
const SHOP_BY_SLUG = new Map(SHOP_PAGES.map((s) => [s.slug, s]));
// Same slug rule as buy_slug() in src/services/hubble_service.py.
const buySlug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

/**
 * /brands/<slug>/ — the page Google sends people to for "<shop> gift card
 * discount". Where Dealo sells the voucher, its row comes first with the
 * way to buy; the other sellers are listed under it (rate and the day it
 * was read, nothing to tap) only where Dealo's rate is the best or close
 * to it (showsComparison in seo/pageMeta.js). Where Dealo cannot sell it,
 * the sellers are the table, cheapest first, each with a link out. The
 * partner rates are baked in at build time (scripts/build_shop_pages.py);
 * Dealo's rate is re-read live when the page opens, since it is the one
 * the page can sell.
 */

function Badge({ children, ...props }) {
  return (
    <Flex align="center" gap="5px" px="10px" py="4px" borderRadius="999px" bg="surface3" color="text2" fontSize="11.5px" fontWeight={700} {...props}>
      {children}
    </Flex>
  );
}

/** One line of "About this voucher": the question in bold, the answer under it. */
function FactRow({ icon, q, a }) {
  return (
    <Flex align="flex-start" gap="12px" py="10px" borderBottom="1px dashed" borderColor="border" _last={{ borderBottom: 'none' }}>
      <Box color="brass" mt="2px" flex="0 0 auto">
        {icon}
      </Box>
      <Box minW={0}>
        <Text m={0} fontSize="13.5px" fontWeight={700}>
          {q}
        </Text>
        <Text m={0} fontSize="12.5px" color="text2" lineHeight={1.45}>
          {a}
        </Text>
      </Box>
    </Flex>
  );
}

/** A section folded behind its heading, the way Maximize keeps "How to
 * redeem" and the terms off the first screen.
 *
 * The text stays on the page while the box is closed, only hidden from view.
 * Google reads the page after our JavaScript has run, not just the prerendered
 * copy, and on 26 Nov 2026 that left it 354 of a shop page's 812 words: the
 * rate history, the steps, the terms and every question were missing. */
function Fold({ title, children }) {
  const [open, setOpen] = useState(false);
  return (
    <Box border="1px solid" borderColor="border" borderRadius="14px" mb="10px" overflow="hidden">
      <Flex className="dealo-press" as="button" type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} w="100%" align="center" justify="space-between" px="14px" py="12px" bg="surface2" fontSize="14px" fontWeight={700} textAlign="left">
        {title}
        <Box color="text2" transform={open ? 'rotate(180deg)' : 'none'} transition="transform .15s">
          <I.chevDown size={16} />
        </Box>
      </Flex>
      <Box px="14px" py="12px" display={open ? 'block' : 'none'}>
        {children}
      </Box>
    </Box>
  );
}

function H2({ children }) {
  return (
    <Text as="h2" m="0 0 12px" fontSize="15px" fontWeight={800} letterSpacing="-.01em">
      {children}
    </Text>
  );
}

const GOLD = '#F2C14E'; // Dealo's buy button on the navy card, as in shop search (ShopPage).

/** Dealo's own voucher: the biggest thing on the page, navy, first, and the
 * only one with a button. Same look as the Dealo card in shop search. */
function DealoCard({ shop, seller }) {
  const labels = shop.hubble?.labels || [];
  return (
    <Box
      as={RouterLink}
      to={`${ROUTES.buyFor(buySlug(seller.brand_name || shop.name))}?src=page`}
      onClick={() => track('Clicked Brand Voucher Link', { brand: shop.name, source: 'dealo', pct: seller.pct, placement: 'brand-page' })}
      className="dealo-press" aria-label={`Buy the ${shop.name} gift card on Dealo, ${pct(seller.pct)} off`}
      display="flex" flexDirection="column" gap="14px" bg="brand" color="onBrand" borderRadius="20px" p="20px" mb="10px"
      boxShadow="0 10px 28px rgba(31,58,95,0.28)" _hover={{ textDecoration: 'none' }}
    >
      <Flex align="center" gap="8px">
        <Text fontWeight={800} fontSize="20px">Dealo</Text>
        <Flex align="center" gap="4px" px="10px" py="3px" borderRadius="999px" bg={GOLD} color="text" fontSize="12px" fontWeight={800}>
          <I.zap size={12} />1 tap
        </Flex>
      </Flex>
      <Flex align="flex-end" justify="space-between" gap="10px" flexWrap="wrap">
        <Text fontFamily="mono" fontWeight={800} fontSize="44px" lineHeight={1}>{pct(seller.pct)} off</Text>
        <Text fontSize="14px" fontWeight={700} opacity={0.85}>
          {inr(BILL)} card for {inr(payOn(seller.pct))}
        </Text>
      </Flex>
      {labels.length > 0 && (
        <Flex gap="6px" flexWrap="wrap">
          {labels.map((l) => (
            <Text key={l.label} title={l.quote} fontSize="11.5px" fontWeight={600} px="8px" py="2px" borderRadius="999px" bg="rgba(247,245,239,0.14)">
              {l.label}
            </Text>
          ))}
        </Flex>
      )}
      <Flex h="56px" align="center" justify="center" gap="8px" borderRadius="14px" bg={GOLD} color="text" fontWeight={800} fontSize="17px">
        Buy on Dealo <I.arrowRight size={18} />
      </Flex>
      <Text fontSize="12.5px" textAlign="center" opacity={0.8}>
        Pay from your bank app · code in seconds
      </Text>
    </Box>
  );
}

/** One seller's row: who, today's rate, what happens on tap. */
function SellerRow({ shop, seller, cheapest, plain = false }) {
  const name = SELLER_NAME[seller.source];
  const labels = seller.labels || [];
  const sub = plain
      ? `${seller.card_pct === 0 ? 'Bank app only' : 'Official seller'}${seller.checked ? ` · checked ${shortDate(seller.checked)}` : ''}`
      : seller.card_pct > 0 && seller.card_pct < seller.pct
      ? `${pct(seller.pct)} from your bank app · ${pct(seller.card_pct)} by card`
      : seller.card_pct === 0
        ? 'Pay from your bank app, not by card'
        : 'Official gift voucher seller';
  const common = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    p: '12px 14px',
    borderRadius: '14px',
    border: '1.5px solid',
    borderColor: cheapest ? 'green' : 'border',
    bg: cheapest ? 'greenSoft' : 'surface2',
    _hover: plain ? undefined : { textDecoration: 'none', borderColor: cheapest ? 'green' : 'borderStrong' },
  };
  const body = (
    <>
      <Box flex="1" minW={0}>
        <Flex align="center" gap="8px" flexWrap="wrap">
          <Text fontSize="14px" fontWeight={800}>
            {name}
          </Text>
          {cheapest && (
            <Badge bg="green" color="white">
              Cheapest today
            </Badge>
          )}
        </Flex>
        <Text fontSize="12px" color="text2" mt="2px">
          {sub}
        </Text>
        {/* This seller's card's own rules: one shop's cards can differ by seller. */}
        {labels.length > 0 && (
          <Flex gap="4px" mt="6px" flexWrap="wrap">
            {labels.map((l) => (
              <Text key={l.label} title={l.quote} fontSize="11px" fontWeight={600} px="7px" py="2px" borderRadius="999px"
                bg={/Works with/.test(l.label) ? 'greenSoft' : 'amberSoft'} color={/Works with/.test(l.label) ? 'green' : 'text'}>
                {l.label}
              </Text>
            ))}
          </Flex>
        )}
      </Box>
      <Text fontFamily="mono" fontWeight={800} fontSize="20px" color={cheapest ? 'green' : 'text'} flexShrink={0}>
        {pct(seller.pct)} off
      </Text>
      {/* Same width whether or not there is an arrow, so the rates line up. */}
      <Box color="text2" flexShrink={0} w="16px">
        {plain ? null : <I.external size={14} />}
      </Box>
    </>
  );
  // Listed for comparison only: a rate to read, nothing to tap.
  if (plain) {
    return (
      <Box {...common} border="1px solid" opacity={0.92}>
        {body}
      </Box>
    );
  }
  return (
    <Box
      className="dealo-press" as="a"
      href={outboundLink(seller.url, 'voucher_site', 'brand_page')}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track('Clicked Brand Voucher Link', { brand: shop.name, source: seller.source, pct: seller.pct, placement: 'brand-page' })}
      {...common}
    >
      {body}
    </Box>
  );
}

export default function BrandPage() {
  const { slug } = useParams();
  const shop = SHOP_BY_SLUG.get(slug);
  // The six original pages carry hand-written copy; keep it where it exists.
  const curated = getBrandDeal(slug);

  // Dealo's own rate, live: it is the one this page sells.
  const [hubble, setHubble] = useState(shop?.hubble || null);
  useEffect(() => {
    if (!HUBBLE_ON || !shop) return undefined;
    let live = true;
    hubbleApi
      // Ask by the name Dealo's catalogue lists the voucher under ("MakeMyTrip
      // Hotel", "Superdry-Luxe Gift Card"), which is not always the page's name.
      // Asking by the page's name made the Buy row vanish on those pages.
      .brand(shop.hubble?.brand_name || shop.name)
      .then((res) => {
        if (!live) return;
        setHubble(res.available && res.brand?.discount_pct ? { ...shop.hubble, ...res.brand, pct: res.brand.discount_pct } : null);
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [shop]);

  const meta = shop ? shopPageMeta(shop) : null;
  useJsonLd(shop ? shopJsonLd(shop) : null);
  usePageTitle(meta ? meta.title : 'Store not found', meta?.description);

  if (!shop) return <Navigate to={ROUTES.brands} replace />;

  // Dealo first where Dealo sells it, the other sellers under it only where
  // Dealo's rate is best or close (showsComparison); the sellers alone for
  // shops Dealo cannot sell. Decided on the live rate, so the page stops
  // comparing the moment Dealo's rate falls behind.
  const rows = sellerRows(shop, hubble);
  const compare = Boolean(hubble) && showsComparison(shop, hubble.pct);
  const topPct = rows[0]?.pct;
  const examples = hubble ? payExamples(shop, hubble.pct, SHOP_EXTRAS[shop.slug]?.amounts) : [];
  const faqs = shopFaqs(shop);
  const cat = categoryOf(shop.slug);
  const similar = similarShops(shop, SHOP_PAGES);
  // A subscription voucher buys a plan, not shopping: the page lists what
  // each plan costs and gives the service's own terms and steps, word for word.
  const sub = isSubscription(shop);
  const plans = planPrices(shop, hubble?.pct);
  const extras = SHOP_EXTRAS[shop.slug];
  const routes = sub ? shopRoutes(shop) : null;
  const subSteps = hubble?.steps?.length ? hubble.steps : shop.steps;
  const subTerms = hubble?.terms || [];
  // This shop's own rate history and the card's own terms: the parts of the
  // page no other shop's page has (see rateHistory in seo/pageMeta.js).
  const history = sub ? [] : rateHistory(shop, rows);
  const terms = sub ? [] : cardTerms(shop, hubble);
  const firstStep = hubble ? 'Tap Dealo above and pick the voucher amount.' : 'Pick the seller above with the best rate.';
  const steps = sub
    ? [hubble ? 'Tap Dealo above and pick the plan amount.' : 'Pick the seller above with the best rate.', ...(subSteps.length ? subSteps : [`Redeem the code on ${shop.name}.`])]
    : curated?.steps?.length
    ? [firstStep, ...curated.steps]
    : [
        firstStep,
        `Buy a ${shop.name} gift voucher for the amount you plan to spend.`,
        // Where Dealo sells the voucher, the steps are the ones for Dealo's own
        // voucher, not a partner's (a partner's can name its own app).
        ...(hubble?.steps?.length ? hubble.steps : shop.steps.length ? shop.steps.slice(0, 2) : [`Pay at ${shop.name} with the voucher code and keep the difference.`]),
      ];

  return (
    <InfoPageShell title={meta.heading} subtitle={meta.intro}>
      <Flex align="center" gap="14px" mb="18px">
        <ShopLogo shop={shop} />
        <Flex gap="8px" flexWrap="wrap">
          {shop.online && !sub && <Badge>Works online</Badge>}
          {shop.offline && <Badge>Works in store</Badge>}
          <Badge>Checked {shortDate(shop.checked)}</Badge>
        </Flex>
      </Flex>

      {routes && (
        <Box border="1px solid" borderColor="brass" bg="brassSoft" borderRadius="12px" p="12px 14px" mb="18px">
          <Text m={0} fontSize="15px" lineHeight={1.55}>
            <Text as="span" fontWeight={800}>
              Short answer:{' '}
            </Text>
            {routes.answer}
          </Text>
        </Box>
      )}

      <H2>{compare ? 'Every seller Dealo checks' : hubble ? 'Today’s rate' : 'Today’s rate, every seller'}</H2>
      <Flex direction="column" gap="8px" mb="10px">
        {rows.map((r) => (
          r.source === 'dealo' ? (
            <Box key={r.source}>
              <DealoCard shop={shop} seller={r} />
              {compare && <Text m="14px 0 0" fontSize="13px" fontWeight={700} color="text2">Other sites</Text>}
            </Box>
          ) : (
            <SellerRow key={r.source} shop={shop} seller={r} cheapest={!hubble && r.pct === topPct} plain={compare} />
          )
        ))}
      </Flex>
      {sub && plans.length > 0 && (
        <Box px="14px" borderRadius="14px" bg="surface2" border="1px solid" borderColor="border" mb="10px">
          {plans.map((x) => (
            <Flex key={x.face} justify="space-between" align="center" py="10px" borderBottom="1px dashed" borderColor="border" _last={{ borderBottom: 'none' }}>
              <Text m={0} fontSize="13.5px" fontWeight={700}>
                {inr(x.face)} plan
              </Text>
              <Text m={0} fontSize="13.5px" fontWeight={800} color="green" fontFamily="mono">
                You pay {inr(x.pay)}
              </Text>
            </Flex>
          ))}
        </Box>
      )}
      {sub && extras?.plans?.length > 0 && (
        <>
          <H2>{extras.heading}</H2>
          <Box px="14px" borderRadius="14px" bg="surface2" border="1px solid" borderColor="border" mb="8px">
            {extras.plans.map((x) => {
              const dealo = hubble && x.voucher ? plans.find((p) => p.face === x.price) : null;
              return (
                <Box key={x.name} py="10px" borderBottom="1px dashed" borderColor="border" _last={{ borderBottom: 'none' }}>
                  <Flex justify="space-between" align="center" gap="10px">
                    <Text m={0} fontSize="13.5px" fontWeight={700}>
                      {x.name}
                    </Text>
                    <Text m={0} fontSize="13.5px" fontWeight={800} fontFamily="mono">
                      {inr(x.price)} {x.unit || 'a year'}
                    </Text>
                  </Flex>
                  <Text m="2px 0 0" fontSize="12.5px" color="text2" lineHeight={1.45}>
                    {x.note}
                  </Text>
                  {dealo && (
                    <Text m="4px 0 0" fontSize="12.5px" fontWeight={800} color="green">
                      On Dealo you pay {inr(dealo.pay)}, save {inr(dealo.face - dealo.pay)}
                    </Text>
                  )}
                </Box>
              );
            })}
          </Box>
          <Text fontSize="12px" color="text2" lineHeight={1.5} mb="22px">
            {extras.after}
          </Text>
        </>
      )}
      {routes && (
        <>
          <H2>{routes.heading}</H2>
          {routes.table ? (
            <>
              {routes.order && (
                <Text fontSize="12.5px" color="text2" lineHeight={1.5} mb="8px">
                  {routes.order}
                </Text>
              )}
              {/* A real table: a phone shows each row as a card, a crawler reads it as a table. */}
              <Box
                as="table"
                w="100%"
                mb="22px"
                borderRadius="14px"
                bg="surface2"
                border="1px solid"
                borderColor="border"
                sx={{
                  borderCollapse: 'collapse',
                  'thead': { position: 'absolute', left: '-9999px' },
                  'tr': { display: 'block', padding: '10px 14px', borderBottom: '1px dashed var(--chakra-colors-border)' },
                  'tr:last-of-type': { borderBottom: 'none' },
                  'td': { display: 'block', padding: '3px 0', fontSize: '13px', lineHeight: 1.5 },
                  'td::before': { content: 'attr(data-label)', display: 'block', fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '.04em', opacity: 0.6 },
                  'td:first-of-type': { fontSize: '13.5px', fontWeight: 800 },
                  'td:first-of-type::before': { display: 'none' },
                }}
              >
                <thead>
                  <tr>
                    {routes.table.cols.map((c) => (
                      <th key={c}>{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {routes.table.rows.map((r) => (
                    <tr key={r.name}>
                      <td data-label={routes.table.cols[0]}>{r.name}</td>
                      <td data-label={routes.table.cols[1]}>{r.cost}</td>
                      <td data-label={routes.table.cols[2]}>
                        {r.catch}
                        {r.link && (
                          <Text as={RouterLink} to={r.link.href} display="block" mt="4px" fontSize="13px" fontWeight={700} color="brand">
                            {r.link.text}
                          </Text>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Box>
            </>
          ) : (
            <Box px="14px" borderRadius="14px" bg="surface2" border="1px solid" borderColor="border" mb="22px">
              {routes.rows.map((r) => (
                <Box key={r.name} py="10px" borderBottom="1px dashed" borderColor="border" _last={{ borderBottom: 'none' }}>
                  <Text m={0} fontSize="13.5px" fontWeight={800}>
                    {r.name}
                  </Text>
                  <Text m="2px 0 0" fontSize="13px" color="text2" lineHeight={1.5}>
                    {r.text}
                  </Text>
                  {r.link && (
                    <Text as={RouterLink} to={r.link.href} display="inline-block" mt="4px" fontSize="13px" fontWeight={700} color="brand">
                      {r.link.text}
                    </Text>
                  )}
                </Box>
              ))}
            </Box>
          )}
          {routes.sections.map((sec) => (
            <Box key={sec.heading}>
              <H2>{sec.heading}</H2>
              <Box px="14px" borderRadius="14px" bg="surface2" border="1px solid" borderColor="border" mb="22px">
                {sec.rows.map((r) => (
                  <Box key={r.name} py="10px" borderBottom="1px dashed" borderColor="border" _last={{ borderBottom: 'none' }}>
                    <Text m={0} fontSize="13.5px" fontWeight={800}>
                      {r.name}
                    </Text>
                    <Text m="2px 0 0" fontSize="13px" color="text2" lineHeight={1.5}>
                      {r.text}
                    </Text>
                  </Box>
                ))}
              </Box>
            </Box>
          ))}
        </>
      )}
      {!sub && topPct > 0 && examples.length < 2 && (
        <Text fontSize="13.5px" fontWeight={700} mb="6px">
          Every {inr(BILL)} you spend at {shop.name} costs {inr(payOn(topPct))} with the gift card.
        </Text>
      )}
      {!sub && examples.length > 1 && (
        <Flex gap="8px" mb="10px" flexWrap="wrap">
          {examples.map((x) => (
            <Box key={x.face} flex="1 1 90px" minW={0} p="9px 10px" borderRadius="12px" bg="surface2" border="1px solid" borderColor="border">
              <Text m={0} fontSize="11.5px" color="text2" textDecoration="line-through">
                {inr(x.face)}
              </Text>
              <Text m={0} fontSize="15px" fontWeight={800} fontFamily="mono">
                {inr(x.pay)}
              </Text>
              <Text m={0} fontSize="11px" fontWeight={700} color="green">
                save {inr(x.save)}
              </Text>
            </Box>
          ))}
        </Flex>
      )}
      <Text fontSize="12px" color="text2" lineHeight={1.5} mb={compare ? '6px' : '22px'}>
        {!hubble
          ? SELLERS_EXPLAINED
          : sub
            ? `Issued through Hubble, an official gift voucher issuer. You redeem the code on ${shop.name} itself.`
            : 'Issued through Hubble, an official gift voucher issuer. The shop accepts it like store credit.'}
      </Text>
      {compare && (
        <Text fontSize="12px" color="text2" lineHeight={1.5} mb="22px">
          {OTHERS_EXPLAINED}
        </Text>
      )}


      {sub && subTerms.length > 0 && (
        <>
          <H2>Good to know, in {shop.name}’s words</H2>
          <Box px="14px" borderRadius="14px" bg="surface2" border="1px solid" borderColor="border" mb="18px">
            {subTerms.map((t) => (
              <FactRow key={t} icon={<I.doc size={15} />} q="" a={t} />
            ))}
          </Box>
        </>
      )}
      {!sub && <H2>{shop.hubble ? 'About Dealo’s card' : 'About this voucher'}</H2>}
      <Box display={sub ? 'none' : 'block'} px="14px" borderRadius="14px" bg="surface2" border="1px solid" borderColor="border" mb="18px">
        <FactRow icon={<I.globe size={15} />} q="Where to redeem?" a={whereToRedeemShop(shop)} />
        {cardFacts(shop).map((f) => (
          <FactRow key={f.q} icon={<I.ticket size={15} />} q={f.q} a={f.a} />
        ))}
        <FactRow icon={<I.pay size={15} />} q="How do I pay?" a={hubble ? 'From your bank app; the code arrives in seconds' : 'On the seller’s site, best rate from your bank app'} />
        <FactRow
          icon={<I.doc size={15} />}
          q="Multi-use or single-use?"
          a={typeof shop.multiUse === 'string' ? shop.multiUse : shop.multiUse === true ? 'Multi-use, spend it across orders' : shop.multiUse === false ? 'Must use the full value in one go' : 'Not stated by the shop'}
        />
        <FactRow
          icon={<I.check size={15} />}
          q="Can it be clubbed with other offers?"
          a={shop.fullPriceOnly ? 'No, full-price items only, not sale items' : shop.noSale ? 'No, not while a sale is on' : shop.canClub === true ? 'Yes, it pays the price after sale and coupons' : shop.canClub === false ? 'No, not with other offers' : 'Not stated, treat it as store credit'}
        />
        {shop.stack && <FactRow icon={<I.ticket size={15} />} q="Several vouchers in one order?" a={shop.stack} />}
        {shop.restrictions.length > 0 && <FactRow icon={<I.alert size={15} />} q="Not valid for" a={shop.restrictions.join(' · ')} />}
      </Box>

      {history.length > 0 && (
        <Fold title="How the rate has moved">
          {history.map((l) => (
            <Box key={l.source} mb="10px">
              <Text m={0} fontSize="13px" fontWeight={700}>
                {SELLER_NAME[l.source]}
              </Text>
              <Flex gap="6px" flexWrap="wrap" mt="4px">
                {l.points.map(([day, rate], i) => (
                  <Box key={day} px="9px" py="5px" borderRadius="10px" bg="surface2" border="1px solid" borderColor={i === l.points.length - 1 ? 'borderStrong' : 'border'}>
                    <Text m={0} fontSize="13px" fontWeight={800} fontFamily="mono">
                      {pct(rate)}
                    </Text>
                    <Text m={0} fontSize="11px" color="text2">
                      {l.points.length === 1 ? 'since' : 'from'} {shortDate(day)}
                    </Text>
                  </Box>
                ))}
              </Flex>
            </Box>
          ))}
          <Text m={0} fontSize="12px" color="text2">
            {HISTORY_EXPLAINED}
          </Text>
        </Fold>
      )}
      <Fold title="How to redeem">
        {steps.map((st, i) => (
          <Flex key={st} align="flex-start" gap="10px" mb="8px">
            <Text flex="0 0 auto" w="20px" fontSize="13px" fontWeight={800} color="brand">
              {i + 1}.
            </Text>
            <Text m={0} fontSize="13px" color="text2" lineHeight={1.55}>
              {st}
            </Text>
          </Flex>
        ))}
        {curated?.notes && (
          <Text mt="6px" fontSize="12.5px" color="text2">
            {curated.notes}
          </Text>
        )}
      </Fold>
      {terms.length > 0 && (
        <Fold title="The card’s terms, word for word">
          {terms.map((t) => (
            <Text key={t} fontSize="12.5px" color="text2" lineHeight={1.55} mb="8px">
              {t}
            </Text>
          ))}
        </Fold>
      )}
      <Fold title="Questions people ask">
        {faqs.map((f) => (
          <Box key={f.q} mb="12px">
            <Text fontSize="13px" fontWeight={700} mb="2px">
              {f.q}
            </Text>
            <Text fontSize="12.5px" color="text2" lineHeight={1.55}>
              {f.a}
            </Text>
          </Box>
        ))}
      </Fold>

      {similar.length > 0 && (
        <>
          <H2>{moreHeading(cat)}</H2>
          <ShopGrid shops={similar} />
          <Text as={RouterLink} to={`${ROUTES.categoryFor(cat.slug)}/`} display="inline-block" mt="10px" mb="22px" fontSize="13px" fontWeight={700} color="brand">
            All {cat.name.toLowerCase()} →
          </Text>
        </>
      )}

      <Button as={RouterLink} to={ROUTES.home} variant="outline" h="46px" w="100%" borderRadius="14px" fontSize="14px" fontWeight={700}>
        Buying something specific? Search it on Dealo
      </Button>
    </InfoPageShell>
  );
}
