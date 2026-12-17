import { Box, Flex, Link as ChakraLink } from '@chakra-ui/react';

import { SOCIALS } from '@/data/socials';
import { track } from '@/utils/analytics';

// The three networks' own marks, drawn on a 24 grid.
const MARKS = {
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
    </>
  ),
  x: <path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />,
  youtube: (
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.3 5 12 5 12 5s-6.3 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.76 1.77C5.7 19 12 19 12 19s6.3 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 9.2v5.6l4.8-2.8Z"
    />
  ),
};

/** Instagram / X / YouTube as round logo buttons that open Dealo's own page in a new tab. */
export default function SocialLinks({ where }) {
  return (
    <Flex gap="10px">
      {SOCIALS.map((s) => (
        <ChakraLink
          key={s.key}
          href={s.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Dealo on ${s.label}`}
          title={s.label}
          onClick={() => track('Social Link Tapped', { network: s.key, where })}
          display="flex"
          alignItems="center"
          justifyContent="center"
          w="38px"
          h="38px"
          borderRadius="999px"
          border="1px solid"
          borderColor="border"
          bg="surface"
          color="text"
          _hover={{ textDecoration: 'none', borderColor: 'brand', color: 'brand' }}
        >
          <Box as="svg" viewBox="0 0 24 24" w="18px" h="18px" aria-hidden="true">
            {MARKS[s.key]}
          </Box>
        </ChakraLink>
      ))}
    </Flex>
  );
}
