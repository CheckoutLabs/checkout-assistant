import { useEffect, useMemo, useState } from 'react';
import {
  Box,
  Flex,
  Grid,
  Link as ChakraLink,
  Popover,
  PopoverArrow,
  PopoverBody,
  PopoverContent,
  PopoverTrigger,
  Text,
} from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';

import { I } from '@/components/common/icons';
import SaleLogos, { ShopLogo } from '@/components/common/SaleLogos';
import { SaleIcon, saleGradient } from '@/components/common/SaleArt';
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
const BAND_H = { base: '34px', md: '66px' };

/** Weeks of the month, each as 7 ISO dates (null outside the month). */
function weeksOf(year, month) {
  const first = new Date(year, month, 1).getDay();
  const length = new Date(year, month + 1, 0).getDate();
  const cells = [...Array(first).fill(null), ...Array.from({ length }, (_, i) => iso(year, month, i + 1))];
  while (cells.length % 7) cells.push(null);
  return Array.from({ length: cells.length / 7 }, (_, w) => cells.slice(w * 7, w * 7 + 7));
}

/** One merged block per sale per week, stacked in lanes so overlapping sales never collide. */
function bandsOf(week) {
  const segs = [];
  EVENTS.forEach((e) => {
    const cols = week.map((d, c) => (d && e.start <= d && d <= e.end ? c : -1)).filter((c) => c >= 0);
    if (cols.length) segs.push({ e, c1: cols[0], c2: cols[cols.length - 1], opensHere: week[cols[0]] === e.start, closesHere: week[cols[cols.length - 1]] === e.end });
  });
  segs.sort((a, b) => a.c1 - b.c1 || b.c2 - b.c1 - (a.c2 - a.c1));
  const laneEnds = [];
  segs.forEach((s) => {
    let lane = laneEnds.findIndex((end) => end < s.c1);
    if (lane < 0) lane = laneEnds.length;
    laneEnds[lane] = s.c2;
    s.lane = lane;
  });
  return { segs, lanes: laneEnds.length };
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
  const arrow = { as: 'button', type: 'button', w: '36px', h: '36px', borderRadius: '999px', border: '1px solid', borderColor: 'border', display: 'flex', alignItems: 'center', justifyContent: 'center', bg: 'surface' };

  return (
    <Box w="100%" maxW="900px" mx="auto">
      <Text as="h1" m="0 0 6px" fontSize={{ base: '26px', md: '32px' }} fontWeight={800} letterSpacing="-.025em" lineHeight={1.1}>
        Sale calendar
      </Text>
      <Text m="0 0 18px" fontSize="14px" color="text2" lineHeight={1.55}>
        Tap a sale to see which shops&rsquo; gift cards are cheaper around it.
      </Text>

      <Flex align="center" justify="space-between" mb="12px">
        <Box {...arrow} aria-label="Previous month" onClick={() => step(-1)} opacity={shown <= startMonth ? 0.35 : 1} pointerEvents={shown <= startMonth ? 'none' : 'auto'}>
          <I.arrowLeft size={16} />
        </Box>
        <Text m={0} fontSize="18px" fontWeight={800} letterSpacing="-.01em">
          {MONTHS[month]} {year}
        </Text>
        <Box {...arrow} aria-label="Next month" onClick={() => step(1)} opacity={shown >= lastMonth ? 0.35 : 1} pointerEvents={shown >= lastMonth ? 'none' : 'auto'}>
          <I.arrowRight size={16} />
        </Box>
      </Flex>

      <Box border="1px solid" borderColor="border" borderRadius="16px" overflow="hidden" bg="surface">
        <Grid templateColumns="repeat(7, 1fr)" bg="surface2">
          {WEEKDAYS.map((w) => (
            <Text key={w} m={0} py="7px" textAlign="center" fontFamily="mono" fontSize="10.5px" fontWeight={600} color="text3" textTransform="uppercase">
              {w}
            </Text>
          ))}
        </Grid>

        {weeks.map((week) => {
          const { segs, lanes } = bandsOf(week);
          return (
            <Box key={week.find(Boolean)} position="relative" borderTop="1px solid" borderColor="border" minH={{ base: '58px', md: '84px' }}>
              {/* day squares, behind */}
              <Grid templateColumns="repeat(7, 1fr)" position="absolute" inset={0}>
                {week.map((d, i) => (
                  <Box key={i} borderLeftWidth={i ? '1px' : 0} borderLeftStyle="solid" borderLeftColor="border" bg={d ? 'transparent' : 'surface2'} p={{ base: '4px', md: '6px' }}>
                    {d && (
                      <Text
                        as="span"
                        display="inline-flex"
                        alignItems="center"
                        justifyContent="center"
                        minW="22px"
                        h="22px"
                        borderRadius="999px"
                        fontSize="12px"
                        fontWeight={d === today ? 800 : 600}
                        color={d === today ? 'white' : d < today ? 'text3' : 'text2'}
                        bg={d === today ? 'brand' : 'transparent'}
                      >
                        {Number(d.slice(8))}
                      </Text>
                    )}
                  </Box>
                ))}
              </Grid>
              {/* merged sale blocks, in front */}
              <Grid
                position="relative"
                templateColumns="repeat(7, 1fr)"
                gridAutoRows={BAND_H}
                gap="3px"
                px="2px"
                pt={{ base: '30px', md: '34px' }}
                pb="4px"
                pointerEvents="none"
                sx={{ '& > *': { pointerEvents: 'auto' } }}
                data-lanes={lanes}
              >
                {segs.map((seg) => (
                  <SaleBlock key={seg.e.name} seg={seg} today={today} dealList={dealsOf(seg.e)} loaded={Boolean(pages)} />
                ))}
              </Grid>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}

/** A merged sale block plus the card that opens when it is tapped. */
function SaleBlock({ seg, today, dealList, loaded }) {
  const { e, c1, c2, lane, opensHere, closesHere } = seg;
  const wide = c2 - c1 >= 1;
  const best = Math.max(0, ...dealList.map((p) => Number(p.hubble.pct)));
  const summary = wide ? dealList.map((p) => `${p.name} ${Number(p.hubble.pct)}% off`).join(' · ') : best ? `Up to ${best}% off` : '';
  const radius = { l: opensHere ? '10px' : '0', r: closesHere ? '10px' : '0' };
  return (
    <Popover isLazy placement="bottom" gutter={6}>
      <PopoverTrigger>
        <Box
          as="button"
          type="button"
          position="relative"
          overflow="hidden"
          textAlign="left"
          gridColumn={`${c1 + 1} / ${c2 + 2}`}
          gridRow={lane + 1}
          bgImage={saleGradient(e.look)}
          color="white"
          borderLeftRadius={radius.l}
          borderRightRadius={radius.r}
          px={{ base: '5px', md: wide ? '10px' : '8px' }}
          py="4px"
          opacity={e.end < today ? 0.5 : 1}
          aria-label={`${e.name}, ${rangeLabel(e)}`}
          _hover={{ filter: 'brightness(1.08)' }}
        >
          <Box position="absolute" right="-4px" bottom="-8px" transform="rotate(-10deg)" pointerEvents="none">
            <SaleIcon art={e.look.art} size={46} opacity={0.2} />
          </Box>
          <Flex position="relative" direction={wide ? 'row' : { base: 'row', md: 'column' }} align={wide ? 'center' : { base: 'center', md: 'flex-start' }} justify={wide ? 'flex-start' : { md: 'center' }} gap={{ base: '6px', md: wide ? '10px' : '3px' }} h="100%">
            {/* Logos: always on wide blocks; on a one-day block only where there is room (not phones). */}
            <Box display={wide ? 'block' : { base: 'none', md: 'block' }}>
              <SaleLogos slugs={e.logos} size={wide ? 38 : 24} />
            </Box>
            <Box minW={0}>
              <Text m={0} fontSize={{ base: '10px', md: wide ? '13px' : '11.5px' }} fontWeight={800} lineHeight={1.15} noOfLines={wide ? 1 : 2}>
                {wide ? e.name : e.short}
              </Text>
              {summary && (
                <Text m="2px 0 0" display={{ base: 'none', md: 'block' }} fontSize={wide ? '11px' : '10px'} fontWeight={600} opacity={0.92} noOfLines={1}>
                  {summary}
                </Text>
              )}
            </Box>
          </Flex>
        </Box>
      </PopoverTrigger>
      <PopoverContent w="min(290px, 86vw)" borderColor="border" borderRadius="14px" boxShadow="0 14px 34px -12px rgba(22,32,43,.35)" _focusVisible={{ outline: 'none' }}>
        <PopoverArrow />
        <PopoverBody p="14px">
          <Flex gap="10px" align="center">
            <SaleLogos slugs={e.logos} size={34} />
            <Box minW={0}>
              <Text m={0} fontSize="14px" fontWeight={800} color="text" lineHeight={1.2}>
                {e.name}
              </Text>
              <Text m="2px 0 0" fontSize="12px" fontWeight={700} color={e.start <= today && today <= e.end ? 'green' : 'text3'}>
                {e.start <= today && today <= e.end ? `On now · ${rangeLabel(e)}` : rangeLabel(e)}
              </Text>
            </Box>
          </Flex>
          <Flex gap="6px" wrap="wrap" mt="12px">
            {dealList.map((p) => (
              <ChakraLink
                key={p.slug}
                as={RouterLink}
                to={`${ROUTES.brandFor(p.slug)}/`}
                display="inline-flex"
                alignItems="center"
                gap="6px"
                fontSize="12px"
                fontWeight={700}
                color="brand"
                bg="brandSoft"
                borderRadius="999px"
                pl="5px"
                pr="10px"
                py="4px"
                _hover={{ textDecoration: 'none', opacity: 0.85 }}
              >
                <ShopLogo slug={p.slug} size={20} ring={false} />
                {p.name} · {Number(p.hubble.pct)}% off
              </ChakraLink>
            ))}
            {loaded && dealList.length === 0 && (
              <Text m={0} fontSize="12px" color="text3">
                No gift card deal worth it for this sale yet.
              </Text>
            )}
          </Flex>
        </PopoverBody>
      </PopoverContent>
    </Popover>
  );
}
