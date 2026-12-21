import { useEffect, useRef, useState } from 'react';
import { Box, Flex, Link as ChakraLink, Text } from '@chakra-ui/react';
import { AnimatePresence, animate, motion, useReducedMotion, useSpring } from 'framer-motion';
import { Link as RouterLink, useParams, useSearchParams } from 'react-router-dom';

import { I } from '@/components/common/icons';
import { dealSlug as slugOf, liveDeals } from '@/data/exclusiveDeals';
import { usePageTitle } from '@/hooks/usePageTitle';
import { ROUTES } from '@/routes/paths';
import { track } from '@/utils/analytics';

const todayIso = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });

const SPRING = { type: 'spring', stiffness: 380, damping: 30, mass: 0.8 };

function loadFonts(url) {
  if (!url || document.querySelector(`link[href="${url}"]`)) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = url;
  document.head.appendChild(link);
}

/** The big number: counts up the first time it appears, and pops whenever its slide arrives. */
function BigNumber({ text, active, first, color, family, calm }) {
  const m = text.match(/^(\D*)(\d[\d,]*)(.*)$/);
  const target = m ? Number(m[2].replace(/,/g, '')) : null;
  const [shown, setShown] = useState(first && !calm && target !== null ? 0 : target);

  useEffect(() => {
    if (target === null || calm || !first) return undefined;
    // Always lands on the real number, even if the effect restarts or the tab was in the background.
    const c = animate(0, target, { duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.25, onUpdate: (v) => setShown(Math.round(v)), onComplete: () => setShown(target) });
    return () => {
      c.stop();
      setShown(target);
    };
  }, [target, calm, first]);

  const out = m ? `${m[1]}${shown.toLocaleString('en-IN')}${m[3]}` : text;
  return (
    <motion.div
      animate={active && !calm ? { scale: [1, 1.07, 1], rotate: [0, -1.2, 0] } : { scale: 1, rotate: 0 }}
      transition={{ duration: 0.55, ease: [0.34, 1.56, 0.64, 1] }}
      style={{ transformOrigin: 'left bottom', display: 'inline-block' }}
    >
      <Text m={0} fontFamily={family} fontSize={{ base: '56px', md: '76px' }} fontWeight={800} letterSpacing="-.04em" lineHeight={0.95} color={color} sx={{ fontVariantNumeric: 'tabular-nums' }}>
        {out}
      </Text>
    </motion.div>
  );
}

/** Rises into place the moment its slide becomes the open one. */
function Rise({ active, order = 0, calm, children, ...rest }) {
  return (
    <motion.div
      animate={active || calm ? { y: 0, opacity: 1 } : { y: 6, opacity: 0.92 }}
      transition={{ ...SPRING, delay: active ? 0.05 + order * 0.06 : 0 }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

function useCopy(code, shop) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopied(true);
    track('Copied Exclusive Deal Code', { shop });
    setTimeout(() => setCopied(false), 1800);
  };
  return [copied, copy];
}

/** The tick that replaces the copy icon: it draws itself. */
function DrawnTick({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <motion.path d="M4 12.5l5 5 11-11" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.28, ease: 'easeOut' }} />
    </svg>
  );
}

/** A deal dressed in the brand's own look: their photo, logo, colours and fonts. */
function BrandedDealCard({ deal, active, first, calm }) {
  const t = deal.theme;
  const [copied, copy] = useCopy(deal.code, deal.name);
  const [head, ...rest] = deal.offer.split(' ');
  const zoom = useSpring(1.12, { stiffness: 60, damping: 20 });
  useEffect(() => {
    if (!calm) zoom.set(1.03);
  }, [zoom, calm]);

  return (
    <Flex direction={{ base: 'column', md: 'row' }} h="100%" bg={t.bg} color={t.ink} borderRadius="24px" overflow="hidden" border="1px solid" borderColor="rgba(20,18,15,.12)" boxShadow="0 24px 52px -26px rgba(20,18,15,.45)">
      <Box position="relative" overflow="hidden" flex={{ md: '0 0 46%' }} h={{ base: '230px', md: 'auto' }} minH={{ md: '380px' }} role="img" aria-label={t.photoAlt}>
        <motion.div style={{ position: 'absolute', inset: 0, scale: zoom, backgroundImage: `url(${t.photo})`, backgroundSize: 'cover', backgroundPosition: t.photoPos || 'center' }} />
      </Box>

      <Flex flex="1" direction="column" justify="center" p={{ base: '22px', md: '34px' }} fontFamily={t.heading} minW={0}>
        <Rise active={active} calm={calm} order={0}>
          <Flex align="center" justify="space-between" gap="12px" mb="20px">
            <Box as="img" src={t.logo} alt={deal.name} h={{ base: '36px', md: '44px' }} w="auto" />
          </Flex>
        </Rise>

        <BigNumber text={head} active={active} first={first} calm={calm} color={t.accent} family={t.heading} />
        <Rise active={active} calm={calm} order={1}>
          <Text m="4px 0 0" fontSize={{ base: '22px', md: '26px' }} fontWeight={800} letterSpacing="-.02em" lineHeight={1.1}>
            {rest.join(' ')}
          </Text>
          {t.tagline && (
            <Text m="8px 0 0" fontFamily={t.mono} fontSize="12.5px" fontWeight={500} color={t.accent2}>
              {t.tagline}
            </Text>
          )}
          {deal.details && (
            <Text m="12px 0 0" fontSize="14px" fontWeight={500} lineHeight={1.5} opacity={0.78}>
              {deal.details}
            </Text>
          )}
        </Rise>

        <Rise active={active} calm={calm} order={2}>
          <Flex mt="20px" gap="10px" wrap="wrap" align="center">
            {deal.code && (
              <motion.button
                type="button"
                onClick={copy}
                whileTap={{ scale: 0.95 }}
                aria-label={`Copy code ${deal.code}`}
                style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '0 14px', height: 44, borderRadius: 12, border: `1.5px dashed ${t.ink}`, fontFamily: t.mono, fontSize: 14, fontWeight: 600, background: copied ? t.ink : 'transparent', color: copied ? t.bg : t.ink, transition: 'background .2s, color .2s' }}
              >
                {deal.code}
                {copied ? <DrawnTick /> : <I.copy size={15} />}
              </motion.button>
            )}
            <motion.a
              href={deal.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('Clicked Exclusive Deal', { shop: deal.name })}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={SPRING}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '0 22px', height: 44, borderRadius: 12, background: t.ink, color: t.bg, fontSize: 14, fontWeight: 700, textDecoration: 'none' }}
            >
              Get this deal
              <I.external size={14} />
            </motion.a>
          </Flex>
        </Rise>
      </Flex>
    </Flex>
  );
}

function PlainDealCard({ deal, active, calm }) {
  const [copied, copy] = useCopy(deal.code, deal.name);
  return (
    <Flex direction="column" h="100%" bg="surface" border="1px solid" borderColor="border" borderRadius="24px" p={{ base: '22px', md: '28px' }}>
      <Flex gap="12px" align="center" mb="14px">
        <Flex w="40px" h="40px" borderRadius="12px" bg="brandSoft" color="brand" align="center" justify="center" fontWeight={800} fontSize="17px" flex="0 0 auto" aria-hidden>
          {deal.name.charAt(0)}
        </Flex>
        <Text m={0} fontSize="15px" fontWeight={800}>
          {deal.name}
        </Text>
      </Flex>
      <BigNumber text={deal.offer.split(' ')[0]} active={active} first={false} calm={calm} color="var(--chakra-colors-brand)" />
      <Text m="4px 0 0" fontSize="20px" fontWeight={800} letterSpacing="-.015em">
        {deal.offer.split(' ').slice(1).join(' ')}
      </Text>
      {deal.details && (
        <Text m="8px 0 0" fontSize="13.5px" color="text2" lineHeight={1.55}>
          {deal.details}
        </Text>
      )}
      <Flex mt="auto" pt="18px" gap="10px" wrap="wrap" align="center">
        {deal.code && (
          <Flex as="button" type="button" onClick={copy} align="center" gap="8px" px="12px" h="40px" borderRadius="10px" border="1px dashed" borderColor="borderStrong" bg="surface2" fontFamily="mono" fontSize="13px" fontWeight={700} aria-label={`Copy code ${deal.code}`}>
            {deal.code}
            {copied ? <DrawnTick size={14} /> : <I.copy size={14} />}
          </Flex>
        )}
        {deal.url && (
          <ChakraLink href={deal.url} isExternal rel="noopener noreferrer" onClick={() => track('Clicked Exclusive Deal', { shop: deal.name })} display="inline-flex" alignItems="center" gap="6px" px="16px" h="40px" borderRadius="10px" bg="brand" color="white" fontSize="13px" fontWeight={700} _hover={{ textDecoration: 'none', opacity: 0.92 }}>
            Get this deal
            <I.external size={13} />
          </ChakraLink>
        )}
      </Flex>
    </Flex>
  );
}

/** Shuffled once per visit (not on every redraw), so each brand gets the first place about equally often. */
let SHUFFLED = null;
function shuffled(deals) {
  const key = deals.map(slugOf).join('|');
  if (SHUFFLED?.key !== key) {
    const order = [...deals];
    for (let i = order.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    SHUFFLED = { key, order };
  }
  return SHUFFLED.order;
}

/** A brand's tile. Every brand gets the same size and the same layout, so none looks like the main one. */
function BrandTile({ deal, index, calm }) {
  const t = deal.theme;
  const [head, ...rest] = deal.offer.split(' ');
  return (
    <motion.div
      initial={calm ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...SPRING, delay: calm ? 0 : 0.06 * index }}
      whileHover={calm ? undefined : { y: -5 }}
      whileTap={{ scale: 0.97 }}
      style={{ height: '100%' }}
    >
      <ChakraLink
        as={RouterLink}
        to={ROUTES.exclusiveDealFor(slugOf(deal))}
        onClick={() => track('Opened Exclusive Deal', { shop: deal.name })}
        role="group"
        display="flex"
        flexDirection="column"
        h="100%"
        bg={t?.bg || 'surface'}
        color={t?.ink || 'text'}
        borderRadius="20px"
        overflow="hidden"
        border="1px solid"
        borderColor="rgba(20,18,15,.12)"
        boxShadow="0 18px 38px -24px rgba(20,18,15,.5)"
        _hover={{ textDecoration: 'none' }}
      >
        <Box position="relative" overflow="hidden" pt="72%" bg="surface3">
          {t?.photo ? (
            <Box position="absolute" inset={0} bgImage={`url(${t.photo})`} bgSize="cover" bgPosition={t.photoPos || 'center'} transition="transform .5s cubic-bezier(.16,1,.3,1)" _groupHover={{ transform: 'scale(1.06)' }} role="img" aria-label={t.photoAlt} />
          ) : (
            <Flex position="absolute" inset={0} align="center" justify="center" bg="brandSoft" color="brand" fontWeight={800} fontSize="40px">
              {deal.name.charAt(0)}
            </Flex>
          )}
        </Box>
        <Flex direction="column" gap="8px" p={{ base: '13px 14px 15px', md: '16px 18px 18px' }} fontFamily={t?.heading} flex="1">
          {t?.logo ? <Box as="img" src={t.logo} alt={deal.name} h={{ base: '20px', md: '26px' }} w="auto" alignSelf="flex-start" /> : <Text m={0} fontWeight={800} fontSize="15px">{deal.name}</Text>}
          <Flex align="baseline" gap="7px" wrap="wrap">
            <Text as="span" fontSize={{ base: '34px', md: '42px' }} fontWeight={800} letterSpacing="-.035em" lineHeight={1} color={t?.accent || 'brand'}>
              {head}
            </Text>
            <Text as="span" fontSize={{ base: '13px', md: '14px' }} fontWeight={700} lineHeight={1.2} noOfLines={1}>
              {rest.join(' ')}
            </Text>
          </Flex>
          <Flex mt="auto" pt="2px" align="center" gap="5px" fontSize="12.5px" fontWeight={700} color={t?.accent2 || 'text2'}>
            See the deal
            <Box as="span" display="inline-flex" transition="transform .25s cubic-bezier(.16,1,.3,1)" _groupHover={{ transform: 'translateX(4px)' }}>
              <I.arrowRight size={13} />
            </Box>
          </Flex>
        </Flex>
      </ChakraLink>
    </motion.div>
  );
}

export default function ExclusiveDealsPage() {
  const calm = !!useReducedMotion();
  const deals = liveDeals(todayIso());
  const { slug } = useParams();
  const [params] = useSearchParams();
  // An address names a brand; an older "?brand=" link still works too.
  const wanted = slug || params.get('brand');
  const open = deals.find((d) => slugOf(d) === wanted);
  const order = shuffled(deals);
  const top = useRef(null);

  usePageTitle(
    open ? `${open.name} discount code: ${open.offer} with ${open.code || 'Dealo'}` : 'Exclusive deals: offers only on Dealo',
    open ? `${open.name} exclusive deal on Dealo: ${open.offer}${open.code ? ` with code ${open.code}` : ''}. ${open.details || ''}`.trim() : 'Deals agreed directly with brands, found only on Dealo.',
  );
  useEffect(() => deals.forEach((d) => loadFonts(d.theme?.fontsUrl)), [deals]);
  // Moving between the list and a brand's card starts at the top; the first load is left alone.
  const firstLoad = useRef(true);
  useEffect(() => {
    if (firstLoad.current) {
      firstLoad.current = false;
      return;
    }
    top.current?.scrollIntoView({ block: 'start' });
  }, [open]);

  const others = order.filter((d) => d !== open);

  return (
    <Box ref={top} w="100%" maxW="900px" mx="auto" scrollMarginTop={{ base: '76px', md: '12px' }}>
      {open ? (
        <ChakraLink as={RouterLink} to={ROUTES.exclusiveDeals} display="inline-flex" alignItems="center" gap="6px" mb="14px" fontSize="13.5px" fontWeight={700} color="text2" _hover={{ textDecoration: 'none', color: 'text' }}>
          <I.arrowLeft size={15} />
          All exclusive deals
        </ChakraLink>
      ) : (
        <>
          <Text as="h1" m="0 0 6px" fontSize={{ base: '26px', md: '32px' }} fontWeight={800} letterSpacing="-.025em" lineHeight={1.1}>
            Exclusive deals
          </Text>
          <Text m="0 0 18px" fontSize="14px" color="text2" lineHeight={1.55}>
            Deals we agreed directly with the brands. You won’t find these anywhere else.
          </Text>
        </>
      )}

      {!deals.length && (
        <Box bg="surface" border="1px solid" borderColor="border" borderRadius="20px" p="26px" textAlign="center">
          <Text m={0} fontSize="15px" fontWeight={700}>
            New deals are on the way.
          </Text>
          <Text m="4px 0 0" fontSize="13.5px" color="text2">
            Check back soon.
          </Text>
        </Box>
      )}

      <AnimatePresence mode="wait" initial={false}>
        {open ? (
          <motion.div key={`open-${slugOf(open)}`} initial={calm ? false : { opacity: 0, y: 24, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }} transition={SPRING}>
            {open.theme ? <BrandedDealCard deal={open} active first calm={calm} /> : <PlainDealCard deal={open} active calm={calm} />}
            {others.length > 0 && (
              <Box mt="34px">
                <Text as="h2" m="0 0 12px" fontSize="16px" fontWeight={800} letterSpacing="-.01em">
                  More exclusive deals
                </Text>
                <Box display="grid" gridTemplateColumns={{ base: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' }} gap={{ base: '12px', md: '16px' }}>
                  {others.map((d, i) => (
                    <BrandTile key={d.name} deal={d} index={i} calm={calm} />
                  ))}
                </Box>
              </Box>
            )}
          </motion.div>
        ) : (
          <motion.div key="all" exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
            <Box display="grid" gridTemplateColumns={{ base: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' }} gap={{ base: '12px', md: '16px' }}>
              {order.map((d, i) => (
                <BrandTile key={d.name} deal={d} index={i} calm={calm} />
              ))}
            </Box>
          </motion.div>
        )}
      </AnimatePresence>
    </Box>
  );
}
