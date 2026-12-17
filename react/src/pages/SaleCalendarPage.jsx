import { useEffect, useMemo, useState } from 'react';
import { Box, Flex, Grid, Link as ChakraLink, Text } from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';

import { I } from '@/components/common/icons';
import { SaleBadge, SaleIcon, saleGradient } from '@/components/common/SaleArt';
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

// Every sale gets one colour for good, so a square and the list below agree.
const EVENTS = [...SALES].sort((a, b) => a.start.localeCompare(b.start));

// A day with several sales is filled by the shortest one (the most specific); the rest show as small badges.
const span = (e) => (new Date(e.end) - new Date(e.start)) / 864e5;

function MonthGrid({ year, month, today }) {
  const first = new Date(year, month, 1).getDay();
  const length = new Date(year, month + 1, 0).getDate();
  const cells = [...Array(first).fill(null), ...Array.from({ length }, (_, i) => i + 1)];
  while (cells.length % 7) cells.push(null);

  return (
    <Box border="1px solid" borderColor="border" borderRadius="16px" overflow="hidden" bg="surface">
      <Grid templateColumns="repeat(7, 1fr)" bg="surface2">
        {WEEKDAYS.map((w) => (
          <Text key={w} m={0} py="7px" textAlign="center" fontFamily="mono" fontSize="10.5px" fontWeight={600} color="text3" textTransform="uppercase">
            {w}
          </Text>
        ))}
      </Grid>
      <Grid templateColumns="repeat(7, 1fr)">
        {cells.map((d, i) => {
          const date = d && iso(year, month, d);
          const events = (date ? EVENTS.filter((e) => e.start <= date && date <= e.end) : []).sort((x, y) => span(x) - span(y));
          const [main, ...rest] = events;
          const isToday = date === today;
          return (
            <Box
              key={i}
              position="relative"
              overflow="hidden"
              minH={{ base: '62px', md: '96px' }}
              borderTop="1px solid"
              borderColor="border"
              borderLeftWidth={i % 7 ? '1px' : 0}
              borderLeftStyle="solid"
              borderLeftColor="border"
              bg={d ? 'transparent' : 'surface2'}
              bgImage={main ? saleGradient(main.look) : undefined}
              opacity={date && date < today ? 0.5 : 1}
            >
              {main && (
                <Box position="absolute" right="-6px" bottom="-6px" transform="rotate(-10deg)">
                  <SaleIcon art={main.look.art} size={58} opacity={0.28} />
                </Box>
              )}
              {d && (
                <Flex position="relative" direction="column" justify="space-between" h="100%" minH={{ base: '62px', md: '96px' }} p={{ base: '5px', md: '7px' }}>
                  <Text
                    as="span"
                    alignSelf="flex-start"
                    display="inline-flex"
                    alignItems="center"
                    justifyContent="center"
                    minW="22px"
                    h="22px"
                    borderRadius="999px"
                    fontSize="12px"
                    fontWeight={isToday || main ? 800 : 600}
                    color={isToday ? (main ? 'text' : 'white') : main ? 'white' : 'text2'}
                    bg={isToday ? (main ? 'white' : 'brand') : 'transparent'}
                  >
                    {d}
                  </Text>
                  <Box>
                    {main && (
                      <Text m={0} display={{ base: 'none', md: 'block' }} color="white" fontSize="11.5px" fontWeight={800} lineHeight={1.2} noOfLines={2}>
                        {main.short}
                      </Text>
                    )}
                    {rest.length > 0 && (
                      <Flex gap="3px" mt="4px">
                        {rest.map((e) => (
                          <Box key={e.name} title={e.name} borderRadius="6px" boxShadow="0 0 0 1.5px rgba(255,255,255,.9)">
                            <SaleBadge look={e.look} size={20} />
                          </Box>
                        ))}
                      </Flex>
                    )}
                  </Box>
                </Flex>
              )}
            </Box>
          );
        })}
      </Grid>
    </Box>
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

  const [year, month] = [Number(shown.slice(0, 4)), Number(shown.slice(5)) - 1];
  const step = (by) => {
    const d = new Date(year, month + by, 1);
    setShown(`${d.getFullYear()}-${pad(d.getMonth() + 1)}`);
  };

  const inMonth = EVENTS.filter((e) => monthKey(e.start) <= shown && shown <= monthKey(e.end) && e.end >= today);
  const bySlug = useMemo(() => new Map((pages || []).map((p) => [p.slug, p])), [pages]);
  const deals = (e) => e.shops.map((s) => bySlug.get(s)).filter((p) => p && p.hubble?.works?.includes('ONLINE') && p.hubble.pct >= MIN_PCT);

  const arrow = { as: 'button', type: 'button', w: '36px', h: '36px', borderRadius: '999px', border: '1px solid', borderColor: 'border', display: 'flex', alignItems: 'center', justifyContent: 'center', bg: 'surface' };

  return (
    <Box w="100%" maxW="860px" mx="auto">
      <Text as="h1" m="0 0 6px" fontSize={{ base: '26px', md: '32px' }} fontWeight={800} letterSpacing="-.025em" lineHeight={1.1}>
        Sale calendar
      </Text>
      <Text m="0 0 18px" fontSize="14px" color="text2" lineHeight={1.55}>
        Sales coming up, and which shops&rsquo; gift cards are cheaper to buy around them.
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

      <MonthGrid year={year} month={month} today={today} />

      <Flex direction="column" gap="12px" mt="20px">
        {inMonth.length === 0 && (
          <Text fontSize="13px" color="text3">
            No sales listed for this month yet.
          </Text>
        )}
        {inMonth.map((e) => {
          const d = deals(e);
          return (
            <Box key={e.name} bg="surface" border="1px solid" borderColor="border" borderRadius="14px" p="14px">
              <Flex justify="space-between" gap="10px" align="baseline">
                <Flex align="center" gap="8px" minW={0}>
                  <SaleBadge look={e.look} size={32} />
                  <Text m={0} fontSize="14px" fontWeight={800} color="text">
                    {e.name}
                  </Text>
                </Flex>
                <Text as="span" flex="0 0 auto" fontSize="12px" fontWeight={700} color={e.start <= today ? 'green' : 'text3'}>
                  {e.start <= today ? 'On now' : rangeLabel(e)}
                </Text>
              </Flex>
              {e.start <= today && (
                <Text m="2px 0 0 18px" fontSize="11.5px" color="text3">
                  {rangeLabel(e)}
                </Text>
              )}
              <Flex gap="6px" wrap="wrap" mt="10px">
                {d.map((p) => (
                  <ChakraLink
                    key={p.slug}
                    as={RouterLink}
                    to={`${ROUTES.brandFor(p.slug)}/`}
                    fontSize="12px"
                    fontWeight={700}
                    color="brand"
                    bg="brandSoft"
                    borderRadius="999px"
                    px="10px"
                    py="5px"
                    _hover={{ textDecoration: 'none', opacity: 0.85 }}
                  >
                    {p.name} · {Number(p.hubble.pct)}% off
                  </ChakraLink>
                ))}
                {pages && d.length === 0 && (
                  <Text m={0} fontSize="12px" color="text3">
                    No gift card deal worth it for this sale yet.
                  </Text>
                )}
              </Flex>
            </Box>
          );
        })}
      </Flex>
    </Box>
  );
}
