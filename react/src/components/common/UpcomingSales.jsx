import { useEffect, useState } from 'react';
import { Box, Flex, Link as ChakraLink, Text } from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';

import { MIN_PCT, SALES } from '@/data/salesCalendar';
import { ROUTES } from '@/routes/paths';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const todayIso = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });

function day(iso) {
  const [, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]}`;
}

function when(sale, today) {
  if (sale.start <= today) return 'On now';
  return sale.start === sale.end ? day(sale.start) : `${day(sale.start)} – ${day(sale.end)}`;
}

/**
 * "Sales coming up": each upcoming sale with the shops whose gift cards are
 * cheap around it, and today's discount, taken from the shop pages so it never
 * drifts from them. The shop data loads on its own so the homepage stays light.
 */
export default function UpcomingSales() {
  const [pages, setPages] = useState(null);
  useEffect(() => {
    let live = true;
    import('@/data/shopPages.json').then((m) => live && setPages(m.default));
    return () => {
      live = false;
    };
  }, []);
  if (!pages) return null;

  const today = todayIso();
  const bySlug = new Map(pages.map((p) => [p.slug, p]));
  const rows = SALES.filter((s) => s.end >= today)
    .map((s) => ({
      ...s,
      deals: s.shops
        .map((slug) => bySlug.get(slug))
        .filter((p) => p && p.hubble?.works?.includes('ONLINE') && p.hubble.pct >= MIN_PCT),
    }))
    .filter((s) => s.deals.length)
    .sort((a, b) => a.start.localeCompare(b.start))
    .slice(0, 3);
  if (!rows.length) return null;

  return (
    <Box w="100%" textAlign="left" bg="surface" border="1px solid" borderColor="border" borderRadius="lg" p={{ base: '14px', md: '18px' }}>
      <Text m="0 0 10px" fontFamily="mono" fontSize="11px" fontWeight={600} letterSpacing=".08em" textTransform="uppercase" color="text3">
        Sales coming up
      </Text>
      <Flex direction="column" gap="14px">
        {rows.map((s) => (
          <Box key={s.name}>
            <Flex justify="space-between" gap="10px" align="baseline">
              <Text m={0} fontSize="14px" fontWeight={800} color="text" letterSpacing="-.01em">
                {s.name}
              </Text>
              <Text as="span" flex="0 0 auto" fontSize="12px" fontWeight={700} color={s.start <= today ? 'green' : 'text3'}>
                {when(s, today)}
              </Text>
            </Flex>
            <Flex gap="6px" wrap="wrap" mt="8px">
              {s.deals.map((p) => (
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
            </Flex>
          </Box>
        ))}
      </Flex>
    </Box>
  );
}
