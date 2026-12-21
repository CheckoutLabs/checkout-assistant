import { useState } from 'react';
import { Box, Flex, Link as ChakraLink, Text } from '@chakra-ui/react';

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

function DealCard({ deal }) {
  return (
    <Box bg="surface" border="1px solid" borderColor="border" borderRadius="20px" p={{ base: '18px', md: '22px' }}>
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

export default function ExclusiveDealsPage() {
  usePageTitle('Exclusive deals: offers only on Dealo | Dealo', 'Deals agreed directly with brands, found only on Dealo.');
  const today = todayIso();
  const deals = EXCLUSIVE_DEALS.filter((d) => d.offer && (!d.expires || d.expires >= today));

  return (
    <Box w="100%" maxW="900px" mx="auto">
      <Text as="h1" m="0 0 6px" fontSize={{ base: '26px', md: '32px' }} fontWeight={800} letterSpacing="-.025em" lineHeight={1.1}>
        Exclusive deals
      </Text>
      <Text m="0 0 20px" fontSize="14px" color="text2" lineHeight={1.55}>
        Deals we agreed directly with the brands. You won’t find these anywhere else.
      </Text>

      {deals.length ? (
        <Box display="grid" gridTemplateColumns={{ base: '1fr', md: '1fr 1fr' }} gap="14px">
          {deals.map((d) => (
            <DealCard key={d.name + d.offer} deal={d} />
          ))}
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
