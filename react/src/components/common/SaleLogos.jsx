import { Box, Flex } from '@chakra-ui/react';

/** One shop's picture in a rounded square. Files: public/brand-logos/sales/<slug>.webp (Hubble's thumbnails for the shops it sells). */
export function ShopLogo({ slug, size = 28, ring = true }) {
  return (
    <Box
      as="img"
      src={`/brand-logos/sales/${slug}.webp`}
      alt=""
      loading="lazy"
      w={`${size}px`}
      h={`${size}px`}
      flex="0 0 auto"
      objectFit="cover"
      bg="white"
      borderRadius={`${Math.round(size * 0.28)}px`}
      boxShadow={ring ? '0 0 0 2px rgba(255,255,255,.95), 0 2px 6px rgba(0,0,0,.25)' : 'none'}
      onError={(e) => {
        e.currentTarget.style.display = 'none';
      }}
    />
  );
}

/** Several shops, overlapping like a stack of cards. */
export default function SaleLogos({ slugs, size = 28 }) {
  return (
    <Flex align="center" flex="0 0 auto" pl="2px">
      {slugs.map((s, i) => (
        <Box key={s} ml={i ? `-${Math.round(size * 0.3)}px` : 0} position="relative" zIndex={slugs.length - i}>
          <ShopLogo slug={s} size={size} />
        </Box>
      ))}
    </Flex>
  );
}
