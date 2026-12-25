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

// The rupee example on the top tiles: a round bill a shopper can picture.
const EXAMPLE_BILL = 2000;
const inr = (n) => `₹${Math.round(n).toLocaleString("en-IN")}`;

// The best discounts within walking distance of the board, one per shop.
function topShops(areas, n = 6) {
  const seen = new Set();
  return areas
    .flatMap((a) => a.shops.map((s) => ({ ...s, area: a })))
    .filter((s) => s.km < 1.6)
    .sort((x, y) => y.pct - x.pct || x.km - y.km)
    .filter((s) => !seen.has(s.slug) && seen.add(s.slug))
    .slice(0, n);
}

function TopTile({ shop, place }) {
  const [logoOk, setLogoOk] = useState(Boolean(shop.logo));
  return (
    <Flex
      as={RouterLink}
      to={`${ROUTES.brandFor(shop.slug)}/`}
      onClick={() =>
        track("Place Shop Tapped", {
          place: place.slug,
          area: shop.area.key,
          shop: shop.slug,
          pct: shop.pct,
          from: "top",
        })
      }
      className="dealo-press"
      direction="column"
      gap="6px"
      bg="surface"
      border="1px solid"
      borderColor="border"
      borderRadius="16px"
      p="12px"
      minW={0}
      _hover={{ textDecoration: "none", borderColor: "borderStrong" }}
    >
      <Flex align="center" gap="8px" minW={0}>
        {logoOk ? (
          <Image
            src={shop.logo}
            alt=""
            w="36px"
            h="36px"
            borderRadius="9px"
            objectFit="cover"
            flex="none"
            onError={() => setLogoOk(false)}
          />
        ) : (
          <Flex
            w="36px"
            h="36px"
            borderRadius="9px"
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
        <Text fontWeight={700} fontSize="15px" lineHeight="1.15" noOfLines={2}>
          {shop.name}
        </Text>
      </Flex>
      <Text fontSize="30px" fontWeight={800} color="green" lineHeight="1">
        {shop.pct}% off
      </Text>
      <Text fontSize="13px" fontWeight={600} color="text" lineHeight="1.3">
        {inr(EXAMPLE_BILL)} bill → save {inr((EXAMPLE_BILL * shop.pct) / 100)}
      </Text>
      <Text fontSize="12px" color="text3">
        {shop.area.oneBuilding ? `${shop.area.name} · ` : ""}
        {walkLabel(shop.km)}
      </Text>
    </Flex>
  );
}

const Arrow = () => (
  <Box as="svg" w="22px" h="16px" viewBox="0 0 22 16" flex="none" aria-hidden="true">
    <path d="M1 8h18M13 2l6 6-6 6" fill="none" stroke="#8A9089" strokeWidth="2" />
  </Box>
);

function HowStep({ children, label, green }) {
  return (
    <Flex direction="column" align="center" gap="4px" flex="1" minW={0}>
      <Box as="svg" w="40px" h="40px" viewBox="0 0 24 24" aria-hidden="true">
        {children}
      </Box>
      <Text
        fontSize="12px"
        fontWeight={700}
        textAlign="center"
        lineHeight="1.25"
        color={green ? "green" : "text"}
        whiteSpace="pre-line"
      >
        {label}
      </Text>
    </Flex>
  );
}

// Three pictures: buy the card for less, show it at billing, bill paid.
function HowItWorks({ shop }) {
  const pay = shop ? inr(EXAMPLE_BILL * (1 - shop.pct / 100)) : null;
  const ink = { fill: "none", stroke: "#1F3A5F", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" };
  return (
    <Flex
      mt="14px"
      bg="surface"
      border="1px solid"
      borderColor="border"
      borderRadius="16px"
      p="14px"
      align="center"
      gap="4px"
    >
      <HowStep label={pay ? `Buy ${inr(EXAMPLE_BILL)} card\nfor ${pay}` : "Buy the\ngift card"}>
        <rect x="6" y="2" width="12" height="20" rx="2.5" {...ink} />
        <rect x="8.5" y="7" width="7" height="5" rx="1" fill={BOARD_YELLOW} stroke="#1F3A5F" strokeWidth="1.6" />
      </HowStep>
      <Arrow />
      <HowStep label={"Show it\nat billing"}>
        <path d="M3 10h18v10H3zM6 10V6h12v4M9 15h6" {...ink} />
      </HowStep>
      <Arrow />
      <HowStep label={`${inr(EXAMPLE_BILL)} bill\npaid`} green>
        <path d="M5 3h14v18l-2.5-1.5L14 21l-2-1.5L10 21l-2.5-1.5L5 21zM8.5 12l2.5 2.5 4.5-5" {...ink} stroke="#1F7A52" />
      </HowStep>
    </Flex>
  );
}

const TRUST = ["The shop’s own gift card", "Pay by UPI", "Sent to your phone"];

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
  const top = topShops(areas);
  const total = areas.reduce((t, a) => t + a.shops.length, 0);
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
      </Box>

      {!picked && top.length > 0 && (
        <Box mt="16px">
          <Text fontSize="15px" fontWeight={700} color="text2" mb="10px">
            You save at these shops nearby
          </Text>
          <Grid templateColumns="repeat(2, minmax(0, 1fr))" gap="10px">
            {top.map((s) => (
              <TopTile key={s.slug} shop={s} place={place} />
            ))}
          </Grid>
          <Text
            as="a"
            href="#all-shops"
            display="block"
            textAlign="center"
            py="12px"
            fontSize="15px"
            fontWeight={700}
            color="brand"
          >
            See all {total} shops ↓
          </Text>
          <HowItWorks shop={top[0]} />
          <Flex mt="12px" direction="column" gap="6px">
            {TRUST.map((t) => (
              <Flex key={t} align="center" gap="8px" fontSize="14px" fontWeight={600}>
                <Box as="svg" w="18px" h="18px" viewBox="0 0 24 24" flex="none" aria-hidden="true">
                  <path d="M5 12l5 5 9-10" fill="none" stroke="#1F7A52" strokeWidth="2.4" />
                </Box>
                {t}
              </Flex>
            ))}
          </Flex>
        </Box>
      )}

      <InputGroup mt="16px" id="all-shops" scrollMarginTop="16px">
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
