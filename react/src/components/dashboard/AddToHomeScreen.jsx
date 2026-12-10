import { useEffect, useRef, useState } from 'react';
import { Box, Button, Flex, Text } from '@chakra-ui/react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

import { I } from '@/components/common/icons';
import LogoIcon from '@/components/common/LogoIcon';
import { dismissInstall, runInstall, useInstallKind } from '@/lib/installPrompt';
import { track } from '@/utils/analytics';

/**
 * "Add Dealo to your home screen", shown once, after the first result.
 *
 * Android: a slim strip at the top of the results. It sits in the page, so it
 * pushes the content down a row and never covers anything.
 * iPhone: Safari has no install button to press, so a small card at the foot
 * of the screen shows the two taps.
 *
 * It waits a beat after the result appears so it doesn't fight the result's
 * own fade-in, and never comes back once closed (see lib/installPrompt).
 */

const SHOW_AFTER_MS = 1500;
const MotionBox = motion(Box);

export default function AddToHomeScreen({ spaceBelow = 0 }) {
  const kind = useInstallKind();
  const prefersReduced = useReducedMotion();
  const [ready, setReady] = useState(false);
  const [closed, setClosed] = useState(false);
  const shownFor = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), SHOW_AFTER_MS);
    return () => clearTimeout(t);
  }, []);

  const visible = Boolean(kind) && ready && !closed;

  useEffect(() => {
    if (visible && shownFor.current !== kind) {
      shownFor.current = kind;
      track('Install Prompt Shown', { platform: kind });
    }
  }, [visible, kind]);

  const close = (how) => {
    dismissInstall(kind, how);
    setClosed(true);
  };

  const add = async () => {
    setClosed(true);
    await runInstall();
  };

  if (kind === 'ios') {
    return (
      <AnimatePresence>
        {visible && (
          <MotionBox
            role="dialog"
            aria-label="Add Dealo to your home screen"
            position="fixed"
            left="12px"
            right="12px"
            bottom="calc(env(safe-area-inset-bottom) + 72px)"
            zIndex={30}
            maxW="420px"
            mx="auto"
            bg="surface"
            border="1px solid"
            borderColor="border"
            borderRadius="18px"
            boxShadow="0 10px 30px rgba(22,32,43,0.18)"
            p="14px"
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <Flex align="center" gap="10px">
              <Box flex="0 0 auto" w="40px" h="40px" borderRadius="10px" bg="#FAFAF7" display="grid" placeItems="center" boxShadow="0 1px 4px rgba(22,32,43,0.2)">
                <LogoIcon size={30} />
              </Box>
              <Box flex={1} minW={0}>
                <Text fontSize="14px" fontWeight={800} lineHeight="1.2" color="text">
                  Add Dealo to your home screen
                </Text>
                <Text fontSize="12px" color="text2" mt="2px">
                  Open it in one tap next time.
                </Text>
              </Box>
            </Flex>

            <Flex align="stretch" gap="6px" mt="12px">
              <Step n={1} label="Tap Share">
                <Box as="svg" viewBox="0 0 24 24" w="28px" h="28px" fill="none" stroke="var(--chakra-colors-brand)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 15V3m0 0L8 7m4-4 4 4M7 11H6a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2h-1" />
                </Box>
              </Step>
              <Flex align="center" color="text3" fontWeight={700} aria-hidden="true">
                →
              </Flex>
              <Step n={2} label="Tap this">
                <Flex align="center" gap="5px" bg="surface" border="1px solid" borderColor="border" borderRadius="8px" px="7px" py="4px" fontSize="10px" fontWeight={600} whiteSpace="nowrap" color="text">
                  Add to Home Screen
                  <Box as="svg" viewBox="0 0 24 24" w="14px" h="14px" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
                    <path d="M12 8v8M8 12h8" />
                  </Box>
                </Flex>
              </Step>
            </Flex>

            <Flex gap="8px" mt="12px">
              <Button variant="ghost" flex={1} h="40px" onClick={() => close('not_now')}>
                Not now
              </Button>
              <Button variant="primary" flex={1} h="40px" onClick={() => close('got_it')}>
                Got it
              </Button>
            </Flex>
          </MotionBox>
        )}
      </AnimatePresence>
    );
  }

  return (
    <AnimatePresence initial={false}>
      {visible && kind === 'android' && (
        <MotionBox
          role="region"
          aria-label="Add Dealo to your home screen"
          overflow="hidden"
          initial={prefersReduced ? false : { height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <Flex
            align="center"
            gap="8px"
            mb={spaceBelow}
            bg="brandSoft"
            border="1px solid"
            borderColor="border"
            borderRadius="12px"
            pl="12px"
            pr="6px"
            py="6px"
          >
            <Text flex={1} minW={0} fontSize="13px" fontWeight={700} lineHeight="1.25" color="text">
              Add Dealo to home screen
            </Text>
            <Button variant="primary" h="32px" minH="32px" px="14px" fontSize="13px" borderRadius="999px" onClick={add}>
              Add
            </Button>
            <Button
              variant="iconSubtle"
              aria-label="Close"
              w="32px"
              h="32px"
              minW="32px"
              p={0}
              borderRadius="10px"
              onClick={() => close('closed')}
            >
              <I.x size={16} />
            </Button>
          </Flex>
        </MotionBox>
      )}
    </AnimatePresence>
  );
}

function Step({ n, label, children }) {
  return (
    <Flex
      flex="1 1 0"
      minW={0}
      direction="column"
      align="center"
      gap="6px"
      bg="surface3"
      borderRadius="12px"
      px="6px"
      pt="8px"
      pb="9px"
      textAlign="center"
    >
      <Text fontSize="10px" fontWeight={700} color="text3">
        Step {n}
      </Text>
      <Flex h="30px" align="center" justify="center">
        {children}
      </Flex>
      <Text fontSize="11px" fontWeight={700} color="text">
        {label}
      </Text>
    </Flex>
  );
}
