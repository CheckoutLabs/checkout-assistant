import { Box, Flex } from '@chakra-ui/react';

/** Our own simple pictures, one per kind of sale (no shop logos on purpose). White lines, drawn on a 24 grid. */
const PATHS = {
  tree: ['M12 2.5 17 9h-3l4 5.5h-4L19 19H5l4-4.5H5L10 9H7z', 'M11 19v3h2v-3'],
  sparkle: ['M12 3l2.2 6.3L20.5 11.5 14.2 13.7 12 21l-2.2-7.3L3.5 11.5 9.8 9.3z', 'M19 3v4M17 5h4'],
  box: ['M3 8l9-5 9 5v8l-9 5-9-5z', 'M3 8l9 5 9-5', 'M12 13v8'],
  burst: ['M12 2v5M12 17v5M2 12h5M17 12h5', 'M5 5l3.5 3.5M15.5 15.5 19 19M19 5l-3.5 3.5M8.5 15.5 5 19'],
  hanger: ['M12 7.5a2.2 2.2 0 1 1 2.2 2.2c-1.3.4-2.2 1-2.2 2.3v.5', 'M12 12.5 3.2 18a1 1 0 0 0 .5 1.8h16.6a1 1 0 0 0 .5-1.8z'],
};

export const saleGradient = (look) => `linear-gradient(135deg, ${look.from}, ${look.to})`;

/** The picture alone, in white. */
export function SaleIcon({ art, size = 24, opacity = 1 }) {
  return (
    <Box
      as="svg"
      viewBox="0 0 24 24"
      w={`${size}px`}
      h={`${size}px`}
      flex="0 0 auto"
      fill="none"
      stroke="#fff"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity={opacity}
      aria-hidden="true"
    >
      {PATHS[art].map((d) => (
        <path key={d} d={d} />
      ))}
    </Box>
  );
}

/** A small rounded tile in the sale's colours, for the list. */
export function SaleBadge({ look, size = 34 }) {
  return (
    <Flex w={`${size}px`} h={`${size}px`} flex="0 0 auto" align="center" justify="center" borderRadius={size < 24 ? "6px" : "10px"} bgImage={saleGradient(look)}>
      <SaleIcon art={look.art} size={Math.round(size * 0.6)} />
    </Flex>
  );
}
