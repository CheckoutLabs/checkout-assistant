import { useState } from 'react';
import { Flex, Image } from '@chakra-ui/react';

import { I } from '@/components/common/icons';

/**
 * The shop's own logo (Hubble gives one per voucher, saved in
 * data/hubble_reviewed.json), as a rounded square (they come with their own colours). When the picture is missing or
 * Hubble's server no longer has it, the ticket icon takes its place.
 */
export default function BrandLogo({ src, name, size = 44, radius = '12px', onDark = false }) {
  const [broken, setBroken] = useState(false);
  if (!src || broken) {
    return (
      <Flex w={`${size}px`} h={`${size}px`} flex="0 0 auto" borderRadius={radius} bg={onDark ? 'rgba(255,255,255,.12)' : 'amberSoft'} color={onDark ? 'onBrand' : 'amber'} align="center" justify="center">
        <I.ticket size={Math.round(size / 2)} />
      </Flex>
    );
  }
  return (
    <Image src={src} alt={`${name} logo`} w={`${size}px`} h={`${size}px`} flex="0 0 auto" borderRadius={radius} objectFit="cover" loading="lazy" onError={() => setBroken(true)} />
  );
}
