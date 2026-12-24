import { useState } from "react";
import {
  Box,
  Flex,
  Grid,
  Image,
  Input,
  InputGroup,
  InputLeftElement,
  Text,
} from "@chakra-ui/react";
import { Navigate, Link as RouterLink, useParams } from "react-router-dom";

import { I } from "@/components/common/icons";
import SHOP_PAGES from "@/data/shopPages.json";
import { usePageTitle } from "@/hooks/usePageTitle";
import { ROUTES } from "@/routes/paths";
import { placeAreas, placeBySlug, placeMeta, walkLabel } from "@/seo/places";
import { shortDate } from "@/seo/pageMeta";
import { track } from "@/utils/analytics";

// The billboard's own colours, so the page that opens from the QR looks like
// the board the visitor just scanned.
const BOARD_BLUE = "#0A1B4D";
const BOARD_YELLOW = "#FFD60A";

const STEPS = ["Pick the shop", "Buy its gift card here", "Show it at billing"];

function areaNote(a) {
  if (a.oneBuilding) return "in one mall";
  const km = a.shops.map((s) => s.km);
  const hi = Math.max(...km);
  return hi < 1.6
    ? "walking distance"
    : `${Math.min(...km).toFixed(1)}–${hi.toFixed(1)} km`;
}

function ShopRow({ shop, place, area }) {
  const [logoOk, setLogoOk] = useState(Boolean(shop.logo));
  return (
    <Flex
      as={RouterLink}
      to={`${ROUTES.brandFor(shop.slug)}/`}
      onClick={() =>
        track("Place Shop Tapped", {
          place: place.slug,
          area: area.key,
          shop: shop.slug,
          pct: shop.pct,
        })
      }
      className="dealo-press"
      align="center"
      gap="12px"
      bg="surface"
      border="1px solid"
      borderColor="border"
      borderRadius="14px"
      px="14px"
      py="12px"
      mb="8px"
      _hover={{ textDecoration: "none", borderColor: "borderStrong" }}
    >
      {logoOk ? (
        <Image
          src={shop.logo}
          alt=""
          w="44px"
          h="44px"
          borderRadius="11px"
          objectFit="cover"
          flex="none"
          loading="lazy"
          onError={() => setLogoOk(false)}
        />
      ) : (
        <Flex
          w="44px"
          h="44px"
          borderRadius="11px"
          bg="surface2"
          flex="none"
          align="center"
          justify="center"
          fontWeight={800}
          color="text3"
        >
          {shop.name[0]}
        </Flex>
      )}
      <Box flex="1" minW={0}>
        <Text fontWeight={700} fontSize="16px" color="text" noOfLines={1}>
          {shop.name}
        </Text>
        <Text fontSize="13px" color="text3" noOfLines={1}>
          {shop.where} · {walkLabel(shop.km)}
        </Text>
      </Box>
      <Text
        flex="none"
        fontFamily="mono"
        fontSize="13px"
        color="text3"
        whiteSpace="nowrap"
      >
        <Text as="span" fontSize="20px" fontWeight={700} color="green">
          {shop.pct}%
        </Text>{" "}
        off
      </Text>
    </Flex>
  );
}

/**
 * /near/<slug>/ — the page a billboard's QR opens (see seo/places.js): shops
 * around one spot where a Dealo gift card works at the billing counter,
 * split into areas the visitor picks between.
 */
export default function PlacePage() {
  const { slug } = useParams();
  const place = placeBySlug(slug);
  const areas = place ? placeAreas(place, SHOP_PAGES) : [];
  const meta = place ? placeMeta(place, areas) : null;
  const [picked, setPicked] = useState(null);
  const [query, setQuery] = useState("");
  usePageTitle(meta ? meta.title : "Place not found", meta?.description);

  if (!place) return <Navigate to={ROUTES.home} replace />;
  const checked = areas
    .flatMap((a) => a.shops)
    .map((s) => SHOP_PAGES.find((p) => p.slug === s.slug)?.checked)
    .filter(Boolean)
    .sort()
    .pop();
  const shown = picked ? areas.filter((a) => a.key === picked) : areas;
  // The banner reads like the board for the place picked ("Pay less on Park
  // Street."), else like the board that was scanned.
  const pickedArea = picked ? shown[0] : null;
  const [prep, headName] = pickedArea?.board || [place.prep, place.name];
  // Search: the shop's nearest store across every area, else any Dealo shop of that name.
  const q = query
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
  const hits = q
    ? Object.values(
        areas
          .flatMap((a) => a.shops.map((s) => ({ ...s, area: a })))
          .filter((s) =>
            s.name
              .toLowerCase()
              .replace(/[^a-z0-9]/g, "")
              .includes(q),
          )
          .reduce(
            (best, s) => (
              (!best[s.slug] || s.km < best[s.slug].km) && (best[s.slug] = s),
              best
            ),
            {},
          ),
      ).sort((x, y) => x.km - y.km)
    : [];
  const elsewhere =
    q && !hits.length
      ? SHOP_PAGES.filter((p) =>
          p.name
            .toLowerCase()
            .replace(/[^a-z0-9]/g, "")
            .includes(q),
        ).slice(0, 5)
      : [];

  return (
    <Box w="100%" maxW="560px" mx="auto">
      <Box
        bg={BOARD_BLUE}
        color="white"
        borderRadius="24px"
        px="20px"
        pt="24px"
        pb="22px"
      >
        <Text
          fontFamily="mono"
          fontSize="12px"
          fontWeight={600}
          color={BOARD_YELLOW}
          textTransform="uppercase"
          letterSpacing=".04em"
        >
          ● {pickedArea ? "Showing" : "You’re near"} ·{" "}
          {pickedArea ? headName : place.name}, {place.city}
        </Text>
        <Text
          as="h1"
          mt="10px"
          fontSize={{ base: "46px", md: "54px" }}
          lineHeight=".95"
          fontWeight={800}
          letterSpacing="-.045em"
        >
          Pay less {prep}
          <Text
            key={headName}
            as="span"
            display="block"
            color={BOARD_YELLOW}
            className="place-board-name"
          >
            {headName}.
          </Text>
        </Text>
        <Text mt="12px" fontSize="16px" lineHeight="1.35" color="#C9D3F2">
          {pickedArea
            ? `${pickedArea.shops.length} shops here where a Dealo gift card saves you money. Pick your shop.`
            : meta.intro}
        </Text>
        <Grid mt="18px" templateColumns="repeat(3, minmax(0, 1fr))" gap="8px">
          {STEPS.map((s, i) => (
            <Box
              key={s}
              bg="#13296B"
              borderRadius="12px"
              p="10px"
              fontSize="13px"
              fontWeight={600}
              lineHeight="1.25"
            >
              <Text
                fontFamily="mono"
                fontSize="12px"
                color={BOARD_YELLOW}
                mb="4px"
              >
                {i + 1}
              </Text>
              {s}
            </Box>
          ))}
        </Grid>
      </Box>

      <InputGroup mt="16px">
        <InputLeftElement pointerEvents="none" h="48px">
          <Box color="text3">
            <I.search size={18} />
          </Box>
        </InputLeftElement>
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onBlur={() =>
            q &&
            track("Place Searched", {
              place: place.slug,
              query: query.trim(),
              found: hits.length,
            })
          }
          placeholder={`Search a shop, like ${areas[0]?.shops[0]?.name || 'Lenskart'}`}
          h="48px"
          borderRadius="14px"
          fontSize="16px"
          bg="surface"
        />
      </InputGroup>

      {q ? (
        <Box mt="14px">
          {hits.map((s) => (
            <ShopRow
              key={s.slug}
              shop={{ ...s, where: `${s.area.name} · ${s.where}` }}
              place={place}
              area={s.area}
            />
          ))}
          {!hits.length && (
            <Box>
              <Text fontSize="15px" fontWeight={700}>
                No “{query.trim()}” shop near {place.name} takes a Dealo gift
                card yet.
              </Text>
              {elsewhere.length > 0 && (
                <>
                  <Text mt="12px" mb="8px" fontSize="13px" color="text3">
                    On Dealo (online, or at other stores):
                  </Text>
                  {elsewhere.map((p) => (
                    <Text
                      key={p.slug}
                      as={RouterLink}
                      to={`${ROUTES.brandFor(p.slug)}/`}
                      display="block"
                      py="8px"
                      fontWeight={700}
                      color="brand"
                    >
                      {p.name} →
                    </Text>
                  ))}
                </>
              )}
            </Box>
          )}
        </Box>
      ) : (
        <>
          <Flex mt="22px" mb="10px" justify="space-between" align="baseline">
            <Box>
              <Text
                as="h2"
                fontSize="20px"
                fontWeight={800}
                letterSpacing="-.02em"
              >
                Where are you shopping?
              </Text>
              <Text fontSize="13px" color="text3">
                Tap one to see only its shops.
              </Text>
            </Box>
            {picked && (
              <Text
                as="button"
                type="button"
                onClick={() => setPicked(null)}
                fontSize="14px"
                fontWeight={700}
                color="brand"
                whiteSpace="nowrap"
                flex="none"
              >
                Show all
              </Text>
            )}
          </Flex>
          <Grid gap="8px">
            {areas.map((a) => {
              const on = picked === a.key;
              return (
                <Flex
                  key={a.key}
                  as="button"
                  type="button"
                  aria-pressed={on}
                  className="dealo-press"
                  textAlign="left"
                  align="center"
                  gap="12px"
                  onClick={() => {
                    setPicked(on ? null : a.key);
                    if (!on)
                      track("Place Area Picked", {
                        place: place.slug,
                        area: a.key,
                      });
                  }}
                  bg={on ? BOARD_BLUE : "surface"}
                  color={on ? "white" : "text"}
                  border="2px solid"
                  borderColor={on ? BOARD_BLUE : "borderStrong"}
                  borderRadius="14px"
                  px="14px"
                  py="12px"
                  minH="60px"
                  transition="background-color .15s ease, border-color .15s ease"
                >
                  <Flex
                    w="22px"
                    h="22px"
                    flex="none"
                    borderRadius="full"
                    border="2px solid"
                    borderColor={on ? BOARD_YELLOW : "borderStrong"}
                    bg={on ? BOARD_YELLOW : "transparent"}
                    align="center"
                    justify="center"
                  >
                    {on && (
                      <Box w="8px" h="8px" borderRadius="full" bg={BOARD_BLUE} />
                    )}
                  </Flex>
                  <Box minW={0}>
                    <Text fontWeight={800} fontSize="17px" lineHeight="1.2">
                      {a.name}
                    </Text>
                    <Text
                      mt="2px"
                      fontSize="13px"
                      fontWeight={600}
                      color={on ? BOARD_YELLOW : "text3"}
                    >
                      {a.shops.length} shops · {areaNote(a)}
                    </Text>
                  </Box>
                </Flex>
              );
            })}
          </Grid>

          {shown.map((a) => (
            <Box key={a.key} as="section" mt="22px">
              <Flex justify="space-between" align="baseline" mb="8px" gap="8px">
                <Text
                  as="h2"
                  fontSize="21px"
                  fontWeight={800}
                  letterSpacing="-.02em"
                >
                  {a.name}
                </Text>
                <Text
                  fontFamily="mono"
                  fontSize="11px"
                  color="text3"
                  whiteSpace="nowrap"
                >
                  {a.shops.length} shops
                </Text>
              </Flex>
              {a.shops.map((s) => (
                <ShopRow key={s.slug} shop={s} place={place} area={a} />
              ))}
            </Box>
          ))}
        </>
      )}

      <Text
        mt="18px"
        mb="28px"
        fontSize="12.5px"
        lineHeight="1.5"
        color="text3"
      >
        <b>Not on this list?</b> Dealo has no in-store discount there yet.
        {checked && ` Rates checked ${shortDate(checked)} and can change.`} Gift
        cards are bought on Dealo and used at the shop’s billing counter.
      </Text>
    </Box>
  );
}
