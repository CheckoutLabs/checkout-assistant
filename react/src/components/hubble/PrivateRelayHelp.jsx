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


// Drawn lookalikes of the iPhone Settings pictures (Apple's own artwork is not
// ours to ship): grey Settings tile with the silver gear, blue iCloud tile
// with the white cloud, and the green/grey iOS switch.
function SettingsIcon({ size = 46 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        <linearGradient id="relay-set-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b3b6bd" />
          <stop offset="1" stopColor="#7d8189" />
        </linearGradient>
        <linearGradient id="relay-set-gear" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4f5f7" />
          <stop offset="1" stopColor="#c3c6cc" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="11" fill="url(#relay-set-bg)" />
      <g stroke="#6b6f77" strokeWidth="0.5">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <rect key={deg} x="20.500" y="4.500" width="7" height="9" rx="1.800" fill="url(#relay-set-gear)" transform={`rotate(${deg} 24 24)`} />
        ))}
        <circle cx="24" cy="24" r="15.500" fill="url(#relay-set-gear)" />
      </g>
      <circle cx="24" cy="24" r="8.500" fill="#8a8e96" />
      <circle cx="24" cy="24" r="6.200" fill="url(#relay-set-gear)" />
      <circle cx="24" cy="24" r="2.800" fill="#7d8189" />
    </svg>
  );
}

function CloudIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        <linearGradient id="relay-cloud-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4aa8ff" />
          <stop offset="1" stopColor="#1a73e8" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="11" fill="url(#relay-cloud-bg)" />
      <path d="M17 34c-4.4 0-8-3.2-8-7.300 0-3.600 2.800-6.600 6.500-7.200C16.700 15.400 20 13 24 13c4.600 0 8.300 3.300 8.800 7.600C36.200 21.300 39 24 39 27.700 39 31.300 36 34 32.300 34z" fill="#fff" />
    </svg>
  );
}

function RelayIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="11" fill="#8e8e93" />
      <circle cx="24" cy="24" r="11" fill="none" stroke="#fff" strokeWidth="3" />
      <circle cx="24" cy="24" r="3.600" fill="#fff" />
      <path d="M24 13v-4M24 39v-4M13 24H9M39 24h-4" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function Switch({ on }) {
  return (
    <Box position="relative" w="30px" h="18px" borderRadius="pill" bg={on ? '#34c759' : '#e5e5ea'} flex="0 0 auto" boxShadow="inset 0 0 0 1px rgba(0,0,0,.06)">
      <Box position="absolute" top="2px" left={on ? '14px' : '2px'} w="14px" h="14px" borderRadius="50%" bg="white" boxShadow="0 1px 2px rgba(0,0,0,.3)" />
    </Box>
  );
}

const rowCard = { bg: 'surface', borderRadius: '9px', w: '92%', px: '6px', py: '5px', align: 'center', gap: '5px', fontSize: '9.5px', fontWeight: 700, lineHeight: 1.1 };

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
              <SettingsIcon />
            </Step>
            <Arrow />
            <Step n={2} label="Tap your name">
              <Flex {...rowCard} direction="column" py="7px" gap="3px">
                <Flex w="22px" h="22px" borderRadius="50%" bg="#c7c7cc" align="center" justify="center">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
                    <circle cx="12" cy="8" r="4.200" />
                    <path d="M3.500 21c.6-4.600 4-7 8.500-7s7.900 2.400 8.500 7z" />
                  </svg>
                </Flex>
                <Text fontSize="10px">Your name</Text>
                <Text fontSize="7.500px" fontWeight={500} color="text2">
                  Apple Account
                </Text>
              </Flex>
            </Step>
            <Arrow />
            <Step n={3} label="iCloud, then Private Relay">
              <Flex direction="column" w="100%" align="center" gap="4px">
                <Flex {...rowCard}>
                  <CloudIcon size={16} />
                  iCloud
                </Flex>
                <Flex {...rowCard}>
                  <RelayIcon size={16} />
                  <Text flex="1" fontSize="8.500px">
                    Private Relay
                  </Text>
                </Flex>
              </Flex>
            </Step>
            <Arrow />
            <Step n={4} label="Switch it off">
              <Flex {...rowCard} direction="column" py="7px" gap="5px">
                <Text fontSize="9.500px">Private Relay</Text>
                <Switch on={false} />
              </Flex>
              <Box position="absolute" right="14px" bottom="9px" w="20px" h="20px" borderRadius="50%" border="2px solid" borderColor="amber" bg="amberSoft" opacity={0.9} />
            </Step>
          </Flex>

          <Text fontSize="12.5px" color="text2">
            Seeing “Looks like you’re using a VPN”? That’s usually Private Relay. Then come back and tap Try again. If you pay on Wi-Fi, also turn off any VPN app.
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
