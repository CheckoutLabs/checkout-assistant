import { useEffect, useMemo, useState } from 'react';
import { Box, Flex, Grid, Link as ChakraLink, Popover, PopoverArrow, PopoverBody, PopoverContent, PopoverTrigger, Text, useBreakpointValue } from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';

import { I } from '@/components/common/icons';
import SaleLogos, { ShopLogo } from '@/components/common/SaleLogos';
import { MIN_PCT, SALES } from '@/data/salesCalendar';
import { usePageTitle } from '@/hooks/usePageTitle';
import { ROUTES } from '@/routes/paths';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const pad = (n) => String(n).padStart(2, '0');
const iso = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`;
const todayIso = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
const monthKey = (s) => s.slice(0, 7);
const dayLabel = (s) => `${Number(s.slice(8))} ${MONTHS[Number(s.slice(5, 7)) - 1].slice(0, 3)}`;
const rangeLabel = (e) => (e.start === e.end ? dayLabel(e.start) : `${dayLabel(e.start)} – ${dayLabel(e.end)}`);

const EVENTS = [...SALES].sort((a, b) => a.start.localeCompare(b.start));
// Phones: tall bars (a one-day sale stacks its logo above its name).
const BAR_H = { base: '62px', md: '48px' };

/** Weeks of the month, each as 7 ISO dates (null outside the month). */
function weeksOf(year, month) {
  const first = new Date(year, month, 1).getDay();
  const length = new Date(year, month + 1, 0).getDate();
  const cells = [...Array(first).fill(null), ...Array.from({ length }, (_, i) => iso(year, month, i + 1))];
  while (cells.length % 7) cells.push(null);
  return Array.from({ length: cells.length / 7 }, (_, w) => cells.slice(w * 7, w * 7 + 7));
}

/** One merged bar per sale per week, stacked in lanes so overlapping sales never collide. */
function barsOf(week) {
  const segs = [];
  EVENTS.forEach((e) => {
    const cols = week.map((d, c) => (d && e.start <= d && d <= e.end ? c : -1)).filter((c) => c >= 0);
    if (cols.length) {
      segs.push({ e, c1: cols[0], c2: cols[cols.length - 1], opens: week[cols[0]] === e.start, closes: week[cols[cols.length - 1]] === e.end });
    }
  });
  segs.sort((a, b) => a.c1 - b.c1 || b.c2 - b.c1 - (a.c2 - a.c1));
  const laneEnds = [];
  segs.forEach((s) => {
    let lane = laneEnds.findIndex((end) => end < s.c1);
    if (lane < 0) lane = laneEnds.length;
    laneEnds[lane] = s.c2;
    s.lane = lane;
  });
  return segs;
}

const pct = (n) => `${Number(n)}%`;

function Bar({ seg, today, deals, loaded }) {
  const { e, c1, c2, lane, opens, closes } = seg;
  const wide = c2 > c1;
  const best = Math.max(0, ...deals.map((p) => Number(p.hubble.pct)));
  const hasDeal = deals.length > 0;
  const live = e.start <= today && today <= e.end;
  const phone = useBreakpointValue({ base: true, md: false }, { ssr: false });

  return (
    <Popover isLazy placement="bottom" gutter={6}>
      <PopoverTrigger>
        <Flex
          as="button"
          type="button"
          direction={wide ? 'row' : { base: 'column', md: 'row' }}
          align="center"
          justify={wide ? 'flex-start' : { base: 'center', md: 'flex-start' }}
          gap={wide ? { base: '10px', md: '8px' } : { base: '3px', md: '8px' }}
          minW={0}
          textAlign={wide ? 'left' : { base: 'center', md: 'left' }}
          gridColumn={`${c1 + 1} / ${c2 + 2}`}
          gridRow={lane + 1}
          bg={hasDeal || !loaded ? 'brandSoft' : 'surface3'}
          color="text"
          borderLeftRadius={opens ? '10px' : 0}
          borderRightRadius={closes ? '10px' : 0}
          px={wide ? { base: '9px', md: '7px' } : { base: '1px', md: '7px' }}
          opacity={e.end < today ? 0.55 : 1}
          aria-label={`${e.name}, ${rangeLabel(e)}`}
          _hover={{ boxShadow: 'inset 0 0 0 1px var(--chakra-colors-borderStrong)' }}
        >
          <SaleLogos slugs={e.logos} size={wide ? (phone ? 38 : 30) : phone ? 26 : 24} />
          <Box minW={0} flex={wide ? '1' : { base: 'none', md: '1' }} maxW="100%">
            <Text
              m={0}
              fontSize={wide ? { base: '13px', md: '12.5px' } : { base: '9.5px', md: '12.5px' }}
              letterSpacing={wide ? 'normal' : { base: '-.02em', md: 'normal' }}
              fontWeight={700}
              lineHeight={1.15}
              noOfLines={wide ? (phone ? 2 : 1) : 2}
            >
              {wide ? e.name : phone ? e.tiny || e.short : e.short}
            </Text>
            {hasDeal && (
              <Box display={{ base: wide ? 'block' : 'none', md: 'block' }} mt="2px">
                <Text m={0} fontFamily="mono" fontSize={{ base: '11.5px', md: '11px' }} fontWeight={600} color="brand" noOfLines={1}>
                  {wide && deals.length > 1 ? deals.map((p) => `${p.name} ${pct(p.hubble.pct)}`).join(' · ') : wide ? `${deals[0].name} ${pct(deals[0].hubble.pct)} off` : `up to ${pct(best)}`}
                </Text>
              </Box>
            )}
          </Box>
        </Flex>
      </PopoverTrigger>

      <PopoverContent w="min(300px, 88vw)" bg="surface" borderColor="border" borderRadius="14px" boxShadow="0 14px 34px -14px rgba(18,21,26,.35)" _focusVisible={{ outline: 'none' }}>
        <PopoverArrow bg="surface" />
        <PopoverBody p="14px">
          <Flex gap="10px" align="center">
            <SaleLogos slugs={e.logos} size={34} />
            <Box minW={0}>
              <Text m={0} fontSize="14px" fontWeight={800} lineHeight={1.2}>
                {e.name}
              </Text>
              <Text m="3px 0 0" fontFamily="mono" fontSize="11.5px" color={live ? 'brand' : 'text3'}>
                {live ? `On now · ${rangeLabel(e)}` : rangeLabel(e)}
              </Text>
            </Box>
          </Flex>

          <Box mt="12px" borderTop="1px solid" borderColor="border">
            {deals.map((p) => (
              <ChakraLink
                key={p.slug}
                as={RouterLink}
                to={`${ROUTES.brandFor(p.slug)}/`}
                display="flex"
                alignItems="center"
                gap="10px"
                py="9px"
                borderBottom="1px solid"
                borderColor="border"
                color="text"
                _hover={{ textDecoration: 'none', bg: 'surface2' }}
              >
                <ShopLogo slug={p.slug} size={26} />
                <Text as="span" flex="1" fontSize="13px" fontWeight={700}>
                  {p.name}
                </Text>
                <Text as="span" fontFamily="mono" fontSize="13px" fontWeight={700} color="brand">
                  {pct(p.hubble.pct)} off
                </Text>
                <I.chevRight size={14} />
              </ChakraLink>
            ))}
            {loaded && deals.length === 0 && (
              <Text m="10px 0 0" fontSize="12.5px" color="text2" lineHeight={1.5}>
                No gift card deal worth it for this sale yet.
              </Text>
            )}
          </Box>
        </PopoverBody>
      </PopoverContent>
    </Popover>
  );
}

export default function SaleCalendarPage() {
  usePageTitle('Sale calendar: upcoming sales and gift card discounts | Dealo', 'Upcoming shopping sales in India on a calendar, with the gift card discount for each shop.');
  const today = todayIso();
  const startMonth = monthKey(today);
  const lastMonth = EVENTS.reduce((m, e) => (monthKey(e.end) > m ? monthKey(e.end) : m), startMonth);

  const [shown, setShown] = useState(startMonth);
  const [pages, setPages] = useState(null);
  useEffect(() => {
    let live = true;
    import('@/data/shopPages.json').then((m) => live && setPages(m.default));
    return () => {
      live = false;
    };
  }, []);
  const bySlug = useMemo(() => new Map((pages || []).map((p) => [p.slug, p])), [pages]);
  const dealsOf = (e) => e.shops.map((s) => bySlug.get(s)).filter((p) => p && p.hubble?.works?.includes('ONLINE') && p.hubble.pct >= MIN_PCT);

  const [year, month] = [Number(shown.slice(0, 4)), Number(shown.slice(5)) - 1];
  const step = (by) => {
    const d = new Date(year, month + by, 1);
    setShown(`${d.getFullYear()}-${pad(d.getMonth() + 1)}`);
  };
  const weeks = weeksOf(year, month);
  const canBack = shown > startMonth;
  const canNext = shown < lastMonth;
  const nav = (ok) => ({ as: 'button', type: 'button', w: '32px', h: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '8px', border: '1px solid', borderColor: 'border', bg: 'surface', color: 'text', opacity: ok ? 1 : 0.35, pointerEvents: ok ? 'auto' : 'none', _hover: { bg: 'surface3' } });

  return (
    <Box w="100%" maxW="900px" mx="auto">
      <Text as="h1" m="0 0 6px" fontSize={{ base: '26px', md: '32px' }} fontWeight={800} letterSpacing="-.025em" lineHeight={1.1}>
        Sale calendar
      </Text>
      <Text m="0 0 20px" fontSize="14px" color="text2" lineHeight={1.55}>
        Upcoming sales, and the gift cards that are cheaper around them. Tap a sale for the shops.
      </Text>

      <Flex align="baseline" justify="space-between" mb="10px">
        <Text as="h2" m={0} fontSize="18px" fontWeight={800} letterSpacing="-.01em">
          {MONTHS[month]}{' '}
          <Text as="span" fontFamily="mono" fontSize="14px" fontWeight={500} color="text3">
            {year}
          </Text>
        </Text>
        <Flex gap="6px">
          <Box {...nav(canBack)} aria-label="Previous month" onClick={() => step(-1)}>
            <I.arrowLeft size={15} />
          </Box>
          <Box {...nav(canNext)} aria-label="Next month" onClick={() => step(1)}>
            <I.arrowRight size={15} />
          </Box>
        </Flex>
      </Flex>

      <Box border="1px solid" borderColor="border" borderRadius="14px" overflow="hidden" bg="surface">
        <Grid templateColumns="repeat(7, 1fr)" borderBottom="1px solid" borderColor="border">
          {WEEKDAYS.map((w) => (
            <Text key={w} m={0} py="8px" pl={{ base: '6px', md: '10px' }} fontFamily="mono" fontSize="10.5px" fontWeight={500} letterSpacing=".06em" color="text3" textTransform="uppercase">
              {w}
            </Text>
          ))}
        </Grid>

        {weeks.map((week, wi) => (
          <Box key={week.find(Boolean)} position="relative" borderTop={wi ? '1px solid' : 'none'} borderColor="border" minH={barsOf(week).length ? undefined : { base: '44px', md: '64px' }}>
            <Grid templateColumns="repeat(7, 1fr)" position="absolute" inset={0} pointerEvents="none">
              {week.map((d, i) => (
                <Box key={i} borderLeft={i ? '1px solid' : 'none'} borderColor="border" bg={d ? 'transparent' : 'surface2'} pl={{ base: '5px', md: '9px' }} pt="6px">
                  {d && (
                    <Text
                      as="span"
                      display="inline-flex"
                      alignItems="center"
                      justifyContent="center"
                      minW="20px"
                      h="20px"
                      px={d === today ? 0 : '1px'}
                      borderRadius="999px"
                      fontFamily="mono"
                      fontSize={{ base: '12.5px', md: '11.5px' }}
                      fontWeight={d === today ? 700 : 500}
                      color={d === today ? 'white' : d < today ? 'text3' : 'text2'}
                      bg={d === today ? 'brand' : 'transparent'}
                    >
                      {Number(d.slice(8))}
                    </Text>
                  )}
                </Box>
              ))}
            </Grid>
            <Grid position="relative" templateColumns="repeat(7, 1fr)" gridAutoRows={BAR_H} rowGap="4px" pt={{ base: '32px', md: '34px' }} pb="6px">
              {barsOf(week).map((seg) => (
                <Bar key={seg.e.name} seg={seg} today={today} deals={dealsOf(seg.e)} loaded={Boolean(pages)} />
              ))}
            </Grid>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
