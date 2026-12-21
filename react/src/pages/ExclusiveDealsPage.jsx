import { useEffect, useState } from 'react';
import { Box, Flex, Link as ChakraLink, Text } from '@chakra-ui/react';
import { useSearchParams } from 'react-router-dom';

import { I } from '@/components/common/icons';
import { EXCLUSIVE_DEALS } from '@/data/exclusiveDeals';
import { usePageTitle } from '@/hooks/usePageTitle';
import { track } from '@/utils/analytics';

const todayIso = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dayLabel = (s) => `${Number(s.slice(8))} ${MONTHS[Number(s.slice(5, 7)) - 1]}`;

function CodeChip({ code, shop }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopied(true);
    track('Copied Exclusive Deal Code', { shop });
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <Flex
      as="button"
      type="button"
      onClick={copy}
      align="center"
      gap="8px"
      px="12px"
      h="36px"
      borderRadius="10px"
      border="1px dashed"
      borderColor="borderStrong"
      bg="surface2"
      color="text"
      fontFamily="mono"
      fontSize="13px"
      fontWeight={700}
      aria-label={`Copy code ${code}`}
    >
      {code}
      {copied ? <I.check size={14} /> : <I.copy size={14} />}
    </Flex>
  );
}

/** Loads a brand's own font file once, only when its card is on screen. */
function useBrandFonts(url) {
  useEffect(() => {
    if (!url || document.querySelector(`link[href="${url}"]`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = url;
    document.head.appendChild(link);
  }, [url]);
}

/** A deal dressed in the brand's own look: their photo, logo, colours and fonts. */
function BrandedDealCard({ deal, flatLeft }) {
  const t = deal.theme;
  useBrandFonts(t.fontsUrl);
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(deal.code).catch(() => {});
    setCopied(true);
    track('Copied Exclusive Deal Code', { shop: deal.name });
    setTimeout(() => setCopied(false), 1800);
  };
  const [pctNum, ...rest] = deal.offer.split(' ');

  return (
    <Flex
      direction={{ base: 'column', md: 'row' }}
      bg={t.bg}
      color={t.ink}
      borderRadius="24px"
      borderTopLeftRadius={flatLeft ? 0 : '24px'}
      overflow="hidden"
      border="1px solid"
      borderColor="rgba(20,18,15,.12)"
      boxShadow="0 24px 52px -26px rgba(20,18,15,.45)"
    >
      <Box flex={{ md: '0 0 46%' }} h={{ base: '240px', md: 'auto' }} minH={{ md: '380px' }} bg={`url(${t.photo}) center / cover`} role="img" aria-label={t.photoAlt} />

      <Flex flex="1" direction="column" justify="center" p={{ base: '24px', md: '36px' }} fontFamily={t.heading}>
        <Flex align="center" justify="space-between" gap="12px" mb="22px">
          <Box as="img" src={t.logo} alt={deal.name} h={{ base: '38px', md: '46px' }} w="auto" />
          <Text m={0} fontFamily={t.mono} fontSize="10.5px" fontWeight={600} letterSpacing=".14em" textTransform="uppercase" color={t.accent} border="1px solid" borderColor={t.accent} borderRadius="999px" px="10px" py="4px" whiteSpace="nowrap">
            Only on Dealo
          </Text>
        </Flex>

        <Text m={0} fontSize={{ base: '56px', md: '76px' }} fontWeight={800} letterSpacing="-.04em" lineHeight={0.95} color={t.accent}>
          {pctNum}
        </Text>
        <Text m="4px 0 0" fontSize={{ base: '22px', md: '26px' }} fontWeight={800} letterSpacing="-.02em" lineHeight={1.1}>
          {rest.join(' ')}
        </Text>
        {t.tagline && (
          <Text m="8px 0 0" fontFamily={t.mono} fontSize="12.5px" fontWeight={500} color={t.accent2}>
            {t.tagline}
          </Text>
        )}
        {deal.details && (
          <Text m="14px 0 0" fontSize="14px" fontWeight={500} lineHeight={1.5} opacity={0.78}>
            {deal.details}
          </Text>
        )}

        <Flex mt="22px" gap="10px" wrap="wrap" align="center">
          {deal.code && (
            <Flex
              as="button"
              type="button"
              onClick={copy}
              align="center"
              gap="8px"
              px="14px"
              h="44px"
              borderRadius="12px"
              border="1.5px dashed"
              borderColor={t.ink}
              fontFamily={t.mono}
              fontSize="14px"
              fontWeight={600}
              aria-label={`Copy code ${deal.code}`}
            >
              {deal.code}
              {copied ? <I.check size={15} /> : <I.copy size={15} />}
            </Flex>
          )}
          <ChakraLink
            href={deal.url}
            isExternal
            rel="noopener noreferrer"
            onClick={() => track('Clicked Exclusive Deal', { shop: deal.name })}
            display="inline-flex"
            alignItems="center"
            gap="8px"
            px="22px"
            h="44px"
            borderRadius="12px"
            bg={t.ink}
            color={t.bg}
            fontSize="14px"
            fontWeight={700}
            _hover={{ textDecoration: 'none', bg: t.accent }}
          >
            Get this deal
            <I.external size={14} />
          </ChakraLink>
        </Flex>
      </Flex>
    </Flex>
  );
}

function DealCard({ deal, flatLeft }) {
  if (deal.theme) return <BrandedDealCard deal={deal} flatLeft={flatLeft} />;
  return (
    <Box bg="surface" border="1px solid" borderColor="border" borderRadius="20px" borderTopLeftRadius={flatLeft ? 0 : '20px'} p={{ base: '18px', md: '22px' }}>
      <Flex gap="12px" align="center" mb="12px">
        <Flex w="40px" h="40px" borderRadius="12px" bg="brandSoft" color="brand" align="center" justify="center" fontWeight={800} fontSize="17px" flex="0 0 auto" aria-hidden>
          {deal.name.charAt(0)}
        </Flex>
        <Box minW={0}>
          <Text m={0} fontSize="15px" fontWeight={800} lineHeight={1.2}>
            {deal.name}
          </Text>
          {deal.expires && (
            <Text m="2px 0 0" fontFamily="mono" fontSize="11.5px" color="text3">
              Until {dayLabel(deal.expires)}
            </Text>
          )}
        </Box>
      </Flex>

      <Text m={0} fontSize="20px" fontWeight={800} letterSpacing="-.015em" lineHeight={1.25}>
        {deal.offer}
      </Text>
      {deal.details && (
        <Text m="6px 0 0" fontSize="13.5px" color="text2" lineHeight={1.55}>
          {deal.details}
        </Text>
      )}

      <Flex mt="16px" gap="10px" wrap="wrap" align="center">
        {deal.code && <CodeChip code={deal.code} shop={deal.name} />}
        {deal.url && (
          <ChakraLink
            href={deal.url}
            isExternal
            rel="noopener noreferrer"
            onClick={() => track('Clicked Exclusive Deal', { shop: deal.name })}
            display="inline-flex"
            alignItems="center"
            gap="6px"
            px="16px"
            h="36px"
            borderRadius="10px"
            bg="brand"
            color="white"
            fontSize="13px"
            fontWeight={700}
            _hover={{ textDecoration: 'none', opacity: 0.92 }}
          >
            Get this deal
            <I.external size={13} />
          </ChakraLink>
        )}
      </Flex>
    </Box>
  );
}

const slugOf = (d) => d.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** One binder divider tab. The open one shares its colour with the page below it, so they look like one piece. */
function BinderTab({ deal, open, onOpen }) {
  const t = deal.theme;
  return (
    <Box
      as="button"
      type="button"
      role="tab"
      aria-selected={open}
      onClick={onOpen}
      flex="0 0 auto"
      px={{ base: '16px', md: '22px' }}
      pt={open ? '11px' : '8px'}
      pb={open ? '11px' : '7px'}
      mb={open ? '-1px' : 0}
      position="relative"
      zIndex={open ? 2 : 1}
      borderTopRadius="14px"
      border="1px solid"
      borderBottom="none"
      borderColor={open ? 'rgba(20,18,15,.12)' : 'transparent'}
      bg={open ? t?.bg || 'surface' : t?.accent || 'surface3'}
      color={open ? t?.ink || 'text' : t?.bg || 'text2'}
      fontFamily={t?.heading}
      fontSize="14px"
      fontWeight={800}
      letterSpacing="-.01em"
      whiteSpace="nowrap"
      transition="padding .12s ease"
      _hover={open ? undefined : { pt: '10px' }}
    >
      {deal.name}
    </Box>
  );
}

export default function ExclusiveDealsPage() {
  usePageTitle('Exclusive deals: offers only on Dealo | Dealo', 'Deals agreed directly with brands, found only on Dealo.');
  const today = todayIso();
  const deals = EXCLUSIVE_DEALS.filter((d) => d.offer && (!d.expires || d.expires >= today));
  const [params, setParams] = useSearchParams();
  const idx = Math.max(0, deals.findIndex((d) => slugOf(d) === params.get('brand')));
  const open = deals[idx];

  // Every tab is drawn in its brand's font, so load them all, not just the open one.
  useEffect(() => {
    new Set(deals.map((d) => d.theme?.fontsUrl).filter(Boolean)).forEach((url) => {
      if (document.querySelector(`link[href="${url}"]`)) return;
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = url;
      document.head.appendChild(link);
    });
  }, [deals]);

  const choose = (d) => {
    setParams({ brand: slugOf(d) }, { replace: true });
    track('Opened Exclusive Deal Tab', { shop: d.name });
  };

  return (
    <Box w="100%" maxW="900px" mx="auto">
      <Text as="h1" m="0 0 6px" fontSize={{ base: '26px', md: '32px' }} fontWeight={800} letterSpacing="-.025em" lineHeight={1.1}>
        Exclusive deals
      </Text>
      <Text m="0 0 20px" fontSize="14px" color="text2" lineHeight={1.55}>
        Deals we agreed directly with the brands. You won’t find these anywhere else.
      </Text>

      {open ? (
        <Box>
          <Flex role="tablist" aria-label="Brands with an exclusive deal" gap="4px" overflowX="auto" pl="2px" pt="4px" sx={{ scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' } }}>
            {deals.map((d, i) => (
              <BinderTab key={d.name} deal={d} open={i === idx} onOpen={() => choose(d)} />
            ))}
          </Flex>
          <Box role="tabpanel" position="relative" zIndex={1}>
            <DealCard key={open.name} deal={open} flatLeft={idx === 0} />
          </Box>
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
