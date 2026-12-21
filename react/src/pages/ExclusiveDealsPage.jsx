import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Box, Flex, Link as ChakraLink, Text } from '@chakra-ui/react';
import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';

import { I } from '@/components/common/icons';
import { dealSlug as slugOf, liveDeals } from '@/data/exclusiveDeals';
import { usePageTitle } from '@/hooks/usePageTitle';
import { ROUTES } from '@/routes/paths';
import { track } from '@/utils/analytics';

const todayIso = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });

const SPRING = { type: 'spring', stiffness: 380, damping: 30, mass: 0.8 };
const GAP = 16;

function loadFonts(url) {
  if (!url || document.querySelector(`link[href="${url}"]`)) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = url;
  document.head.appendChild(link);
}

/**
 * -1 … 0 … 1: how far this slide is from the middle of the carousel, in slide-widths.
 * Drives the scale, fade and photo drift, so every effect follows the finger exactly.
 */
function useSlideProgress(trackRef, slideRef, scrollX) {
  const tick = useMotionValue(0);
  useLayoutEffect(() => {
    const bump = () => tick.set(tick.get() + 1);
    bump();
    const ro = new ResizeObserver(bump);
    if (trackRef.current) ro.observe(trackRef.current);
    return () => ro.disconnect();
  }, [tick, trackRef]);
  return useTransform([scrollX, tick], ([sx]) => {
    const el = slideRef.current;
    const box = trackRef.current;
    if (!el || !box) return 0;
    const delta = el.offsetLeft + el.offsetWidth / 2 - sx - box.clientWidth / 2;
    return Math.max(-1, Math.min(1, delta / (el.offsetWidth + GAP)));
  });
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
function BrandedDealCard({ deal, active, first, progress, calm }) {
  const t = deal.theme;
  const [copied, copy] = useCopy(deal.code, deal.name);
  const [head, ...rest] = deal.offer.split(' ');
  const drift = useTransform(progress, [-1, 1], calm ? [0, 0] : [48, -48]);
  const zoom = useSpring(active && !calm ? 1.04 : 1.12, { stiffness: 60, damping: 20 });

  return (
    <Flex direction={{ base: 'column', md: 'row' }} h="100%" bg={t.bg} color={t.ink} borderRadius="24px" overflow="hidden" border="1px solid" borderColor="rgba(20,18,15,.12)" boxShadow="0 24px 52px -26px rgba(20,18,15,.45)">
      <Box position="relative" overflow="hidden" flex={{ md: '0 0 46%' }} h={{ base: '230px', md: 'auto' }} minH={{ md: '380px' }} role="img" aria-label={t.photoAlt}>
        <motion.div style={{ position: 'absolute', inset: '0 -60px', x: drift, scale: zoom, backgroundImage: `url(${t.photo})`, backgroundSize: 'cover', backgroundPosition: t.photoPos || 'center' }} />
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

/** One slide: sits to the side a little smaller and faded, and swells to full size as it reaches the middle. */
function Slide({ deal, index, active, trackRef, scrollX, calm, onPick }) {
  const ref = useRef(null);
  const progress = useSlideProgress(trackRef, ref, scrollX);
  const scale = useTransform(progress, [-1, 0, 1], calm ? [1, 1, 1] : [0.9, 1, 0.9]);
  const opacity = useTransform(progress, [-1, 0, 1], calm ? [1, 1, 1] : [0.45, 1, 0.45]);
  const lift = useTransform(progress, [-1, 0, 1], calm ? [0, 0, 0] : [10, 0, 10]);

  return (
    <motion.div
      ref={ref}
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1}: ${deal.name}`}
      onClick={active ? undefined : onPick}
      style={{ scale, opacity, y: lift, flex: '0 0 var(--slide-w)', scrollSnapAlign: 'center', scrollSnapStop: 'always', cursor: active ? 'auto' : 'pointer', transformOrigin: 'center bottom' }}
    >
      {deal.theme ? <BrandedDealCard deal={deal} active={active} first={index === 0} progress={progress} calm={calm} /> : <PlainDealCard deal={deal} active={active} calm={calm} />}
    </motion.div>
  );
}

function Arrow({ dir, show, onClick }) {
  const Icon = dir < 0 ? I.arrowLeft : I.arrowRight;
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={dir < 0 ? 'Previous deal' : 'Next deal'}
      animate={{ opacity: show ? 1 : 0, scale: show ? 1 : 0.7 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      transition={SPRING}
      style={{ position: 'absolute', top: '50%', [dir < 0 ? 'left' : 'right']: -6, marginTop: -22, width: 44, height: 44, borderRadius: 999, background: 'var(--chakra-colors-surface)', border: '1px solid var(--chakra-colors-border)', boxShadow: '0 8px 22px -8px rgba(18,21,26,.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 5, pointerEvents: show ? 'auto' : 'none' }}
      className="exclusive-arrow"
    >
      <Icon size={18} />
    </motion.button>
  );
}

export default function ExclusiveDealsPage() {
  const calm = !!useReducedMotion();
  const today = todayIso();
  const deals = liveDeals(today);
  const { slug } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  // An address names a brand; an older "?brand=" link still works too.
  const wanted = slug || params.get('brand');
  const named = deals.find((d) => slugOf(d) === wanted);
  usePageTitle(
    named ? `${named.name} discount code: ${named.offer} with ${named.code || 'Dealo'}` : 'Exclusive deals: offers only on Dealo',
    named ? `${named.name} exclusive deal on Dealo: ${named.offer}${named.code ? ` with code ${named.code}` : ''}. ${named.details || ''}`.trim() : 'Deals agreed directly with brands, found only on Dealo.',
  );
  const trackRef = useRef(null);
  const { scrollX } = useScroll({ container: trackRef });
  const [active, setActive] = useState(() => Math.max(0, deals.findIndex((d) => slugOf(d) === wanted)));
  const [moved, setMoved] = useState(false);

  useEffect(() => deals.forEach((d) => loadFonts(d.theme?.fontsUrl)), [deals]);

  const slideAt = useCallback((i) => trackRef.current?.children[i], []);
  const goTo = useCallback(
    (i, smooth = true) => {
      const el = slideAt(Math.max(0, Math.min(deals.length - 1, i)));
      const box = trackRef.current;
      if (!el || !box) return;
      box.scrollTo({ left: el.offsetLeft + el.offsetWidth / 2 - box.clientWidth / 2, behavior: smooth && !calm ? 'smooth' : 'auto' });
    },
    [slideAt, deals.length, calm],
  );

  // Open on the brand named in the link.
  useLayoutEffect(() => {
    if (active > 0) goTo(active, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Whichever slide is closest to the middle is the open one.
  useMotionValueEvent(scrollX, 'change', (sx) => {
    const box = trackRef.current;
    if (!box || deals.length < 2) return;
    if (sx > 8) setMoved(true);
    let best = 0;
    let bestDist = Infinity;
    for (let i = 0; i < deals.length; i += 1) {
      const el = slideAt(i);
      const d = Math.abs(el.offsetLeft + el.offsetWidth / 2 - sx - box.clientWidth / 2);
      if (d < bestDist) {
        best = i;
        bestDist = d;
      }
    }
    setActive((cur) => {
      if (cur !== best) {
        track('Opened Exclusive Deal Slide', { shop: deals[best].name });
        navigate(ROUTES.exclusiveDealFor(slugOf(deals[best])), { replace: true, preventScrollReset: true });
      }
      return best;
    });
  });

  const onKey = (e) => {
    if (e.key === 'ArrowRight') goTo(active + 1);
    if (e.key === 'ArrowLeft') goTo(active - 1);
  };

  const many = deals.length > 1;
  const accent = deals[active]?.theme?.accent || 'var(--chakra-colors-brand)';

  return (
    <Box w="100%" maxW="900px" mx="auto">
      <Text as="h1" m="0 0 6px" fontSize={{ base: '26px', md: '32px' }} fontWeight={800} letterSpacing="-.025em" lineHeight={1.1}>
        Exclusive deals
      </Text>
      <Text m="0 0 14px" fontSize="14px" color="text2" lineHeight={1.55}>
        Deals we agreed directly with the brands. You won’t find these anywhere else.
      </Text>

      {deals.length ? (
        <Box position="relative" css={{ '--slide-w': many ? '88%' : '100%', '@media (min-width: 48em)': { '--slide-w': many ? '80%' : '100%' } }}>
          <Flex
            ref={trackRef}
            role="region"
            aria-roledescription="carousel"
            aria-label="Exclusive deals"
            tabIndex={0}
            onKeyDown={onKey}
            gap={`${GAP}px`}
            overflowX="auto"
            align="stretch"
            position="relative"
            pt="6px"
            pb="30px"
            px={many ? { base: '6%', md: '10%' } : 0}
            sx={{ scrollSnapType: 'x mandatory', scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' }, overscrollBehaviorX: 'contain', WebkitOverflowScrolling: 'touch', outline: 'none' }}
          >
            {deals.map((d, i) => (
              <Slide key={d.name} deal={d} index={i} active={i === active} trackRef={trackRef} scrollX={scrollX} calm={calm} onPick={() => goTo(i)} />
            ))}
          </Flex>

          {many && (
            <>
              <Box display={{ base: 'none', md: 'block' }}>
                <Arrow dir={-1} show={active > 0} onClick={() => goTo(active - 1)} />
                <Arrow dir={1} show={active < deals.length - 1} onClick={() => goTo(active + 1)} />
              </Box>

              <Flex justify="center" align="center" gap="7px" mt="-6px" role="tablist" aria-label="Choose a deal">
                {deals.map((d, i) => (
                  <motion.button
                    key={d.name}
                    type="button"
                    role="tab"
                    aria-selected={i === active}
                    aria-label={d.name}
                    onClick={() => goTo(i)}
                    animate={{ width: i === active ? 28 : 8, backgroundColor: i === active ? accent : 'rgba(110,118,130,.35)' }}
                    transition={SPRING}
                    style={{ height: 8, borderRadius: 999, border: 0, padding: 0 }}
                  />
                ))}
              </Flex>

              <Flex justify="center" mt="14px" h="22px">
                <motion.div animate={{ opacity: moved ? 0 : 1, y: moved ? 4 : 0 }} transition={{ duration: 0.3 }} style={{ pointerEvents: 'none' }}>
                  <Flex align="center" gap="8px" fontSize="12.5px" fontWeight={600} color="text3" fontFamily="mono">
                    <motion.span animate={calm ? {} : { x: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }} style={{ display: 'inline-flex' }}>
                      <I.arrowRight size={14} />
                    </motion.span>
                    Swipe for more deals
                  </Flex>
                </motion.div>
              </Flex>
            </>
          )}
        </Box>
      ) : (
        <Box bg="surface" border="1px solid" borderColor="border" borderRadius="20px" p="26px" textAlign="center">
          <Text m={0} fontSize="15px" fontWeight={700}>
            New deals are on the way.
          </Text>
          <Text m="4px 0 0" fontSize="13.5px" color="text2">
            Check back soon.
          </Text>
        </Box>
      )}
    </Box>
  );
}
