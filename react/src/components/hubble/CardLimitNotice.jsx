import { Box, Button, Flex, Text } from '@chakra-ui/react';

/**
 * The warning when an amount needs more vouchers than the shop takes on one
 * bill (the red "1 card per bill" icon from the voucher box, so it reads as
 * the same rule). The page already sells only what one bill takes and pays
 * the rest at the shop; this tells the shopper why, and lets them buy more
 * anyway for separate bills. Mockup approved by the owner, 1 Dec 2026.
 */
export default function CardLimitNotice({ brandName, limit, wanted, onKeep, onAnyway }) {
  const s = limit === 1 ? '' : 's';
  const extra = wanted - limit;
  return (
    <Flex position="fixed" inset={0} zIndex={1800} bg="rgba(22,32,43,.55)" align="flex-end" justify="center" role="dialog" aria-modal="true" aria-labelledby="card-limit-title">
      <Box bg="surface" w="100%" maxW="480px" borderTopRadius="26px" px="20px" pt="10px" pb="22px" textAlign="center">
        <Box w="40px" h="4px" borderRadius="4px" bg="border" mx="auto" mb="16px" />
        <Flex w="52px" h="52px" borderRadius="16px" bg="dangerSoft" color="danger" align="center" justify="center" mx="auto" mb="10px">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="5" y="7" width="14" height="10" rx="2" />
            <path d="M12 10v4" />
          </svg>
        </Flex>
        <Text id="card-limit-title" fontSize="20px" fontWeight={800} letterSpacing="-.01em" mb="6px">
          Only {limit} voucher{s} work{limit === 1 ? 's' : ''} per bill
        </Text>
        <Text fontSize="14px" color="text2" lineHeight={1.45} mb="14px">
          {brandName} accepts only {limit} voucher{s} on one bill. This amount needs {wanted}, so the extra {extra > 1 ? 'ones' : 'one'} can’t be used on the same order.
        </Text>
        <Button onClick={onKeep} w="100%" h="52px" borderRadius="pill" bg="text" color="onBrand" fontSize="16px" fontWeight={700} _hover={{ filter: 'brightness(1.15)' }}>
          Keep {limit} voucher{s}
        </Button>
        <Box as="button" type="button" onClick={onAnyway} w="100%" minH="48px" mt="4px" color="text2" fontSize="14px" fontWeight={600} textDecoration="underline" textUnderlineOffset="3px">
          Buy {wanted} anyway
        </Box>
      </Box>
    </Flex>
  );
}
