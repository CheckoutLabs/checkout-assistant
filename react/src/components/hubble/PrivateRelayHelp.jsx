import { Box, Button, Flex, Portal, Text } from '@chakra-ui/react';

import { I } from '@/components/common/icons';

// Dealo's support WhatsApp (same number as the Contact page).
const SUPPORT_WHATSAPP_NUMBER = '919674400021';

/** One line above Hubble's payment screen. */
export function RelayTip({ onShow }) {
  return (
    <Flex
      align="center"
      gap="10px"
      mx="12px"
      mt="10px"
      px="12px"
      py="10px"
      bg="amberSoft"
      border="1px solid"
      borderColor="amber"
      borderRadius="14px"
      data-testid="relay-tip"
    >
      <Box color="amber" flex="0 0 auto">
        <I.info size={22} />
      </Box>
      <Text flex="1" fontSize="13px" fontWeight={600} lineHeight="1.3" color="text">
        <Text as="span" fontWeight={800} display="block">
          Paying from an iPhone?
        </Text>
        Switch off Private Relay first.
      </Text>
      <Button size="sm" h="32px" px="12px" borderRadius="pill" bg="text" color="white" fontSize="12px" fontWeight={800} _hover={{ bg: 'text' }} onClick={onShow}>
        Show me
      </Button>
    </Flex>
  );
}

// A small picture of one Settings screen, so people see what to tap.
function Pic({ n, children }) {
  return (
    <Flex position="relative" w="100%" h="86px" bg="surface3" borderRadius="12px" align="center" justify="center" overflow="hidden">
      <Flex position="absolute" top="5px" left="5px" w="17px" h="17px" borderRadius="50%" bg="text" color="white" fontSize="10px" fontWeight={800} align="center" justify="center">
        {n}
      </Flex>
      {children}
    </Flex>
  );
}

const miniCard = { bg: 'surface', borderRadius: '10px', w: '84%', px: '4px', py: '8px', direction: 'column', align: 'center', gap: '4px', fontSize: '10px', fontWeight: 700, textAlign: 'center', lineHeight: 1.1 };

function Step({ n, label, children }) {
  return (
    <Flex direction="column" align="center" gap="6px" flex="1 1 0" minW={0} textAlign="center">
      <Pic n={n}>{children}</Pic>
      <Text fontSize="10.5px" fontWeight={800} lineHeight="1.2">
        {label}
      </Text>
    </Flex>
  );
}

const Arrow = () => (
  <Text flex="0 0 8px" w="8px" alignSelf="flex-start" mt="30px" textAlign="center" color="amber" fontWeight={800} aria-hidden="true">
    ›
  </Text>
);

/** The "how to switch it off" sheet: four pictures, Try again, Not now. */
export function RelayHelp({ busy, onTryAgain, onNotNow }) {
  const wa = `https://wa.me/${SUPPORT_WHATSAPP_NUMBER}?text=${encodeURIComponent('Hi! My payment is blocked on Dealo even after switching off Private Relay.')}`;
  return (
    <Portal>
      <Box position="fixed" inset={0} zIndex={1500} bg="rgba(22,32,43,.55)" onClick={onNotNow}>
        <Flex
          direction="column"
          gap="12px"
          position="absolute"
          left={0}
          right={0}
          bottom={0}
          mx="auto"
          maxW="480px"
          bg="surface"
          borderTopRadius="28px"
          px="14px"
          pt="18px"
          pb="22px"
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-label="Switch off Private Relay"
        >
          <Text fontSize="19px" fontWeight={800} lineHeight="1.25" letterSpacing="-.01em">
            Payment blocked? Turn off Private Relay in 4 taps.
          </Text>

          <Flex align="stretch" gap="2px">
            <Step n={1} label="Open Settings">
              <Flex w="44px" h="44px" borderRadius="11px" bg="linear-gradient(#9da3ad,#6c727d)" align="center" justify="center" color="white">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                  <circle cx="14" cy="14" r="5" />
                  <path d="M14 2v4M14 22v4M2 14h4M22 14h4M5.5 5.5l2.8 2.8M19.7 19.7l2.8 2.8M5.5 22.5l2.8-2.8M19.7 8.3l2.8-2.8" />
                </svg>
              </Flex>
            </Step>
            <Arrow />
            <Step n={2} label="Tap your name">
              <Flex {...miniCard}>
                <Box w="22px" h="22px" borderRadius="50%" bg="borderStrong" />
                Your name
              </Flex>
            </Step>
            <Arrow />
            <Step n={3} label="iCloud, then Private Relay">
              <Flex {...miniCard}>
                <Box w="18px" h="18px" borderRadius="5px" bg="#3b9bff" />
                iCloud
              </Flex>
            </Step>
            <Arrow />
            <Step n={4} label="Switch it off">
              <Flex {...miniCard}>
                Private Relay
                <Box position="relative" w="34px" h="20px" borderRadius="pill" bg="borderStrong">
                  <Box position="absolute" left="2px" top="2px" w="16px" h="16px" borderRadius="50%" bg="white" />
                </Box>
              </Flex>
              <Box position="absolute" right="12px" bottom="6px" w="20px" h="20px" borderRadius="50%" border="2px solid" borderColor="amber" bg="amberSoft" opacity={0.9} />
            </Step>
          </Flex>

          <Text fontSize="12.5px" color="text2">
            Then come back and tap Try again. If you pay on Wi-Fi, also turn off any VPN app.
          </Text>

          <Button onClick={onTryAgain} isLoading={busy} h="52px" borderRadius="pill" bg="text" color="white" fontWeight={800} _hover={{ bg: 'text' }}>
            Try again
          </Button>
          <Flex justify="center" gap="14px" fontSize="12.5px" fontWeight={600} color="text2">
            <Box as="button" type="button" onClick={onNotNow} textDecoration="underline">
              Not now
            </Box>
            <Box as="a" href={wa} target="_blank" rel="noopener" textDecoration="underline">
              Still blocked? Tell us on WhatsApp
            </Box>
          </Flex>
        </Flex>
      </Box>
    </Portal>
  );
}
