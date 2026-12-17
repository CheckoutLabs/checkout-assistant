import { Flex, Link as ChakraLink } from '@chakra-ui/react';

import { SOCIALS } from '@/data/socials';
import { track } from '@/utils/analytics';

/** Instagram / X / YouTube as tappable pills that open Dealo's own page in a new tab. */
export default function SocialLinks({ where }) {
  return (
    <Flex gap="8px" wrap="wrap">
      {SOCIALS.map((s) => (
        <ChakraLink
          key={s.key}
          href={s.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track('Social Link Tapped', { network: s.key, where })}
          fontSize="12.5px"
          fontWeight={700}
          color="text"
          border="1px solid"
          borderColor="border"
          borderRadius="999px"
          px="12px"
          py="6px"
          _hover={{ textDecoration: 'none', borderColor: 'brand', color: 'brand' }}
        >
          {s.label}
        </ChakraLink>
      ))}
    </Flex>
  );
}
