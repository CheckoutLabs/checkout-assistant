/**
 * Place pages: /near/<slug>/ — the shops around one spot in a city where a
 * Dealo gift card works at the billing counter, grouped by area.
 *
 * Made for the QR code on Dealo's Kolkata billboards (Dec 2026): the Park
 * Street board's QR (getdealo.in/b/2, see seo/shortLinks.js) opens
 * /near/park-street/; the Lake Gardens board's (b/4) opens /near/south-city/; the Theatre Road
 * board's (b/3) opens /near/camac-street/.
 * The first area of each place is listed first: the one the board names.
 *
 * Shop list: every in-store shop in shopPages.json, looked up on Google Maps
 * (23 Dec 2026), kept within ~3 km of the board, wrong matches removed by
 * hand. `km` is the distance from the board; `where` is the street or mall
 * floor. The discount is NOT stored here: the page reads today's in-store
 * rate from shopPages.json, and hides a shop that no longer works in store
 * or pays less than MIN_PCT.
 */
export const MIN_PCT = 5;

export const PLACES = [
  {
    slug: 'park-street',
    name: 'Park Street',
    prep: 'on',
    city: 'Kolkata',
    areas: [
    {
      key: 'ps',
      name: "Park Street",

      board: ["on", "Park Street"], // headline when picked: "Pay less on Park Street."
      oneBuilding: false,
      shops: [
      { slug: "giva", where: "12D Park St", km: 1.25, logo: "https://cdn.myhubble.money/voucher-products/giva/square-logo/active.webp" },
      { slug: "apollo-pharmacy", where: "1 Sarojini Naidu Sarani", km: 0.25, logo: "https://cdn.myhubble.money/voucher-products/apollo/square-logo/active.webp" },
      { slug: "baskin-robbins", where: "20F Park St", km: 1.07, logo: "https://cdn.myhubble.money/voucher-products/baskin-robbins/square-logo/active.webp" },
      { slug: "lenskart", where: "29 Park St", km: 1.21, logo: "https://cdn.myhubble.money/voucher-products/lenskart/square-logo/active.webp" },
      { slug: "o2-spa", where: "Little Russel St", km: 1.27, logo: "https://cdn.myhubble.money/voucher-products/o2-spa-salon/square-logo/active.webp" },
      { slug: "blue-tokai", where: "31 Chowringee Road", km: 1.44, logo: "https://cdn.myhubble.money/voucher-products/blue-tokai/square-logo/active.webp" },
      { slug: "raymond", where: "103 Park St", km: 0.41, logo: "https://cdn.myhubble.money/voucher-products/the-raymond-shop/square-logo/active.webp" },
      { slug: "helios", where: "20K Park St", km: 1.08, logo: "https://cdn.myhubble.money/voucher-products/helios/square-logo/active.webp" },
      { slug: "subway", where: "57A Park St", km: 1.08, logo: "https://cdn.myhubble.money/voucher-products/subway/square-logo/active.webp" },
      { slug: "starbucks", where: "57A Park St", km: 1.04, logo: "https://cdn.myhubble.money/voucher-products/starbucks/square-logo/active.webp" },
      { slug: "lawrence-and-mayo", where: "20E Park St", km: 1.06, logo: "https://cdn.myhubble.money/voucher-products/lawrence-and-mayo/square-logo/active.webp" },
      { slug: "snitch", where: "2 Russel St", km: 1.28, logo: "https://cdn.myhubble.money/voucher-products/snitch/square-logo/active.webp" },
      { slug: "wow-china", where: "Park Street area", km: 0.86, logo: "https://cdn.myhubble.money/voucher-products/wow-china/square-logo/active.webp" },
      { slug: "barbeque-nation", where: "24 Park St", km: 0.92, logo: "https://cdn.myhubble.money/voucher-products/barbeque-nation/square-logo/active.webp" },
      { slug: "beer-cafe", where: "24 Park St", km: 0.94, logo: "https://cdn.myhubble.money/voucher-products/beer-cafe/square-logo/active.webp" },
      { slug: "fastrack", where: "20 Park St", km: 1.05, logo: "https://cdn.myhubble.money/voucher-products/fastrack/square-logo/active.webp" },
      { slug: "kfc", where: "Sir William Jones Sarani", km: 1.09, logo: "https://cdn.myhubble.money/voucher-products/kfc/square-logo/active.webp" },
      { slug: "wow-momo", where: "57 Park St", km: 1.13, logo: "https://cdn.myhubble.money/voucher-products/wow-momo/square-logo/active.webp" },
      { slug: "nykaa-luxe", where: "55 Park St", km: 1.14, logo: "https://cdn.myhubble.money/voucher-products/nykaa-luxe/square-logo/active.webp" },
      { slug: "himalaya", where: "Jawaharlal Nehru Rd", km: 1.32, logo: "https://cdn.myhubble.money/voucher-products/himalaya/square-logo/active.webp" },
      { slug: "absolute-barbecues", where: "near Park Street", km: 1.38, logo: "https://cdn.myhubble.money/voucher-products/absolute-barbecues/square-logo/active.webp" },
      { slug: "bata", where: "7B Middleton St", km: 0.88, logo: "https://cdn.myhubble.money/voucher-products/bata/square-logo/active.webp" },
      { slug: "tasva", where: "24/1 Park St", km: 0.97, logo: "https://cdn.myhubble.money/voucher-products/tasva/square-logo/active.webp" },
      { slug: "titan-eye-plus", where: "20G Park St", km: 1.07, logo: "https://cdn.myhubble.money/voucher-products/titaneyeplus/square-logo/active.webp" },
      { slug: "westside", where: "57B Mirza Ghalib St", km: 1.2, logo: "https://cdn.myhubble.money/voucher-products/westside/square-logo/active.webp" },
      ],
    },
    {
      key: 'nm',
      name: "New Market & Esplanade",

      board: ["at", "New Market"], // headline when picked: "Pay less at New Market."
      oneBuilding: false,
      shops: [
      { slug: "cafe-coffee-day", where: "6 Chittaranjan Ave", km: 2.34, logo: "https://cdn.myhubble.money/voucher-products/cafe-coffee-day/square-logo/active.webp" },
      { slug: "apollo-pharmacy", where: "Bentinck St", km: 2.59, logo: "https://cdn.myhubble.money/voucher-products/apollo/square-logo/active.webp" },
      { slug: "puma", where: "Jawaharlal Nehru Rd", km: 1.9, logo: "https://cdn.myhubble.money/voucher-products/puma/square-logo/active.webp" },
      { slug: "woodland", where: "11/1 Lindsay St", km: 1.59, logo: "https://cdn.myhubble.money/voucher-products/woodland/square-logo/active.webp" },
      { slug: "raymond", where: "7/1A Lindsay St", km: 1.64, logo: "https://cdn.myhubble.money/voucher-products/the-raymond-shop/square-logo/active.webp" },
      { slug: "wow-chicken", where: "61 Muzaffar Ahmed St", km: 0.71, logo: "https://cdn.myhubble.money/voucher-products/wow-chicken/square-logo/active.webp" },
      { slug: "fastrack", where: "12/1 Lindsay St", km: 1.56, logo: "https://cdn.myhubble.money/voucher-products/fastrack/square-logo/active.webp" },
      { slug: "firstcry", where: "20C Lindsay St", km: 1.74, logo: "https://cdn.myhubble.money/voucher-products/firstcry/square-logo/active.webp" },
      { slug: "barbeque-nation", where: "Lindsay St", km: 1.75, logo: "https://cdn.myhubble.money/voucher-products/barbeque-nation/square-logo/active.webp" },
      { slug: "wow-china", where: "Lindsay St", km: 1.75, logo: "https://cdn.myhubble.money/voucher-products/wow-china/square-logo/active.webp" },
      { slug: "wow-momo", where: "Lindsay St", km: 1.75, logo: "https://cdn.myhubble.money/voucher-products/wow-momo/square-logo/active.webp" },
      { slug: "kfc", where: "New Empire Cinema Building", km: 1.81, logo: "https://cdn.myhubble.money/voucher-products/kfc/square-logo/active.webp" },
      { slug: "v-mart", where: "Jawaharlal Nehru Rd", km: 2.1, logo: "https://cdn.myhubble.money/voucher-products/vmart/square-logo/active.webp" },
      { slug: "titan-eye-plus", where: "12/1 Lindsay St", km: 1.54, logo: "https://cdn.myhubble.money/voucher-products/titaneyeplus/square-logo/active.webp" },
      { slug: "wildcraft", where: "Lindsay St", km: 1.6, logo: "https://cdn.myhubble.money/voucher-products/wildcraft/square-logo/active.webp" },
      { slug: "tasva", where: "7A Lindsay St", km: 1.68, logo: "https://cdn.myhubble.money/voucher-products/tasva/square-logo/active.webp" },
      { slug: "bata", where: "Lindsay St", km: 1.74, logo: "https://cdn.myhubble.money/voucher-products/bata/square-logo/active.webp" },
      { slug: "soch", where: "20 Lindsay St", km: 1.75, logo: "https://cdn.myhubble.money/voucher-products/soch/square-logo/active.webp" },
      ],
    },
    {
      key: 'qm',
      name: "Quest Mall",

      board: ["at", "Quest Mall"], // headline when picked: "Pay less at Quest Mall."
      oneBuilding: true,
      shops: [
      { slug: "pvr", where: "4th floor", km: 0.97, logo: "https://cdn.myhubble.money/voucher-products/pvr/square-logo/active.webp" },
      { slug: "brooks-brothers", where: "1st floor", km: 0.91, logo: "https://cdn.myhubble.money/voucher-products/brooks-brothers/square-logo/active.webp" },
      { slug: "ferragamo", where: "Quest Mall", km: 0.92, logo: "https://cdn.myhubble.money/voucher-products/ferragamo/square-logo/active.webp" },
      { slug: "diesel", where: "1st floor", km: 0.94, logo: "https://cdn.myhubble.money/voucher-products/diesel/square-logo/active.webp" },
      { slug: "paul-and-shark", where: "Quest Mall", km: 0.95, logo: "https://cdn.myhubble.money/voucher-products/paul-and-shark/square-logo/active.webp" },
      { slug: "ritu-kumar", where: "Quest Mall", km: 0.96, logo: "https://cdn.myhubble.money/voucher-products/ritu_kumar/square-logo/active.webp" },
      { slug: "satya-paul", where: "2nd floor", km: 0.96, logo: "https://cdn.myhubble.money/voucher-products/satya-paul/square-logo/active.webp" },
      { slug: "armani-exchange", where: "1st floor", km: 0.97, logo: "https://cdn.myhubble.money/voucher-products/armani-exchange/square-logo/active.webp" },
      { slug: "canali", where: "Ground floor", km: 0.98, logo: "https://cdn.myhubble.money/voucher-products/canali/square-logo/active.webp" },
      { slug: "villeroy-and-boch", where: "3rd floor", km: 0.98, logo: "https://cdn.myhubble.money/voucher-products/villeroy-and-boch/square-logo/active.webp" },
      { slug: "hugo-boss", where: "Ground floor", km: 0.99, logo: "https://cdn.myhubble.money/voucher-products/hugo-boss/square-logo/active.webp" },
      { slug: "michael-kors", where: "Quest Mall", km: 0.99, logo: "https://cdn.myhubble.money/voucher-products/micheal-kors/square-logo/active.webp" },
      { slug: "tods", where: "Ground floor", km: 0.99, logo: "https://cdn.myhubble.money/voucher-products/tods/square-logo/active.webp" },
      { slug: "dune-london", where: "1st floor", km: 1.0, logo: "https://cdn.myhubble.money/voucher-products/dune-london/square-logo/active.webp" },
      { slug: "emporio-armani", where: "Quest Mall", km: 1.0, logo: "https://cdn.myhubble.money/voucher-products/emporio-armani/square-logo/active.webp" },
      { slug: "hamleys", where: "3rd floor", km: 1.0, logo: "https://cdn.myhubble.money/voucher-products/hamleys/square-logo/active.webp" },
      { slug: "jimmy-choo", where: "Quest Mall", km: 1.0, logo: "https://cdn.myhubble.money/voucher-products/jimmy-choo/square-logo/active.webp" },
      { slug: "mothercare", where: "3rd floor", km: 1.0, logo: "https://cdn.myhubble.money/voucher-products/mothercare/square-logo/active.webp" },
      { slug: "scotch-and-soda", where: "2nd floor", km: 1.0, logo: "https://cdn.myhubble.money/voucher-products/scotch-and-soda/square-logo/active.webp" },
      { slug: "skechers", where: "2nd floor", km: 1.0, logo: "https://cdn.myhubble.money/voucher-products/sketchers/square-logo/active.webp" },
      { slug: "steve-madden", where: "2nd floor", km: 1.0, logo: "https://cdn.myhubble.money/voucher-products/steve-madden/square-logo/active.webp" },
      { slug: "tumi", where: "1st floor", km: 1.0, logo: "https://cdn.myhubble.money/voucher-products/tumi/square-logo/active.webp" },
      { slug: "coach", where: "Ground floor", km: 1.01, logo: "https://cdn.myhubble.money/voucher-products/coach/square-logo/active.webp" },
      { slug: "sunglass-hut", where: "1st floor", km: 1.02, logo: "https://cdn.myhubble.money/voucher-products/sunglass_hut/square-logo/active.webp" },
      { slug: "superdry", where: "1st floor", km: 1.02, logo: "https://cdn.myhubble.money/voucher-products/super-dry/square-logo/active.webp" },
      { slug: "puma", where: "Quest Mall", km: 1.01, logo: "https://cdn.myhubble.money/voucher-products/puma/square-logo/active.webp" },
      { slug: "pure-home-living", where: "3rd floor", km: 1.0, logo: "https://cdn.myhubble.money/voucher-products/pure_home_living/square-logo/active.webp" },
      { slug: "rare-rabbit", where: "Quest Mall", km: 0.91, logo: "https://cdn.myhubble.money/voucher-products/rare_rabit/square-logo/active.webp" },
      { slug: "charles-and-keith", where: "2nd floor", km: 0.98, logo: "https://cdn.myhubble.money/voucher-products/charles-and-keith/square-logo/active.webp" },
      { slug: "aldo", where: "Quest Mall", km: 1.0, logo: "https://cdn.myhubble.money/voucher-products/aldo/square-logo/active.webp" },
      { slug: "timezone", where: "Basement", km: 1.03, logo: "https://cdn.myhubble.money/voucher-products/time-zone/square-logo/active.webp" },
      { slug: "pizza-hut", where: "Quest Mall", km: 0.99, logo: "https://cdn.myhubble.money/voucher-products/pizza-hut/square-logo/active.webp" },
      { slug: "forever-new", where: "2nd floor", km: 1.0, logo: "https://cdn.myhubble.money/voucher-products/forever-new/square-logo/active.webp" },
      { slug: "starbucks", where: "6th floor", km: 1.0, logo: "https://cdn.myhubble.money/voucher-products/starbucks/square-logo/active.webp" },
      { slug: "william-penn", where: "3rd floor", km: 1.0, logo: "https://cdn.myhubble.money/voucher-products/willian-pen/square-logo/active.webp" },
      { slug: "kfc", where: "4th floor", km: 0.99, logo: "https://cdn.myhubble.money/voucher-products/kfc/square-logo/active.webp" },
      { slug: "wow-chicken", where: "Quest Mall", km: 1.0, logo: "https://cdn.myhubble.money/voucher-products/wow-chicken/square-logo/active.webp" },
      { slug: "rareism", where: "Quest Mall", km: 0.62, logo: "https://cdn.myhubble.money/voucher-products/rareism/square-logo/active.webp" },
      ],
    },
    {
      key: 'pc',
      name: "Park Circus & Ballygunge",

      board: ["at", "Park Circus"], // headline when picked: "Pay less at Park Circus."
      oneBuilding: false,
      shops: [
      { slug: "archies", where: "18A Syed Amir Ali Ave", km: 0.73, logo: "https://cdn.myhubble.money/voucher-products/archies/square-logo/active.webp" },
      { slug: "apollo-pharmacy", where: "102 Karaya Rd", km: 0.83, logo: "https://cdn.myhubble.money/voucher-products/apollo/square-logo/active.webp" },
      { slug: "baskin-robbins", where: "Ballygunge Circular Rd", km: 0.91, logo: "https://cdn.myhubble.money/voucher-products/baskin-robbins/square-logo/active.webp" },
      { slug: "blue-tokai", where: "11 Palit St", km: 2.36, logo: "https://cdn.myhubble.money/voucher-products/blue-tokai/square-logo/active.webp" },
      { slug: "o2-spa", where: "17 Garcha 1st Ln", km: 2.64, logo: "https://cdn.myhubble.money/voucher-products/o2-spa-salon/square-logo/active.webp" },
      { slug: "lenskart", where: "8A Dover Ln", km: 2.89, logo: "https://cdn.myhubble.money/voucher-products/lenskart/square-logo/active.webp" },
      { slug: "mainland-china", where: "3A Gurusaday Dutta Rd", km: 1.14, logo: "https://cdn.myhubble.money/voucher-products/mainland-china/square-logo/active.webp" },
      { slug: "third-wave-coffee", where: "19 Ballygunge Park Rd", km: 1.58, logo: "https://cdn.myhubble.money/voucher-products/third-wave-coffee/square-logo/active.webp" },
      { slug: "linen-club", where: "Old Gariahat Rd", km: 2.33, logo: "https://cdn.myhubble.money/voucher-products/linen-club/square-logo/active.webp" },
      { slug: "starbucks", where: "95 Dr Amiya Bose Sarani Rd", km: 2.41, logo: "https://cdn.myhubble.money/voucher-products/starbucks/square-logo/active.webp" },
      { slug: "pantaloons", where: "49/1 Gariahat Rd", km: 2.68, logo: "https://cdn.myhubble.money/voucher-products/pantaloons/square-logo/active.webp" },
      { slug: "wow-momo", where: "Ashutosh Chowdary Avenue", km: 2.21, logo: "https://cdn.myhubble.money/voucher-products/wow-momo/square-logo/active.webp" },
      { slug: "bata", where: "54 Syed Amir Ali Ave", km: 1.09, logo: "https://cdn.myhubble.money/voucher-products/bata/square-logo/active.webp" },
      { slug: "titan-eye-plus", where: "6 Dover lane", km: 2.89, logo: "https://cdn.myhubble.money/voucher-products/titaneyeplus/square-logo/active.webp" },
      ],
    },
    ],
  },
  {
    // Lake Gardens flyover board, facing South City: "Pay less at South City."
    slug: 'south-city',
    name: 'South City',
    prep: 'at',
    city: 'Kolkata',
    areas: [
      {
        key: 'sc',
        name: "South City Mall",

        board: ["at", "South City"], // headline when picked: "Pay less at South City."
        oneBuilding: true,
        shops: [
          { slug: "pvr", where: "2nd floor", km: 1.04, logo: "https://cdn.myhubble.money/voucher-products/pvr/square-logo/active.webp" },
          { slug: "giva", where: "South City Mall", km: 0.99, logo: "https://cdn.myhubble.money/voucher-products/giva/square-logo/active.webp" },
          { slug: "chicco", where: "2nd floor", km: 1.02, logo: "https://cdn.myhubble.money/voucher-products/chicoo/square-logo/active.webp" },
          { slug: "apollo-pharmacy", where: "Opp. South City Mall", km: 0.86, logo: "https://cdn.myhubble.money/voucher-products/apollo/square-logo/active.webp" },
          { slug: "armani-exchange", where: "1st floor", km: 0.97, logo: "https://cdn.myhubble.money/voucher-products/armani-exchange/square-logo/active.webp" },
          { slug: "mothercare", where: "3rd floor", km: 0.97, logo: "https://cdn.myhubble.money/voucher-products/mothercare/square-logo/active.webp" },
          { slug: "sunglass-hut", where: "1st floor", km: 0.98, logo: "https://cdn.myhubble.money/voucher-products/sunglass_hut/square-logo/active.webp" },
          { slug: "skechers", where: "South City Mall", km: 1.01, logo: "https://cdn.myhubble.money/voucher-products/sketchers/square-logo/active.webp" },
          { slug: "steve-madden", where: "South City Mall", km: 1.01, logo: "https://cdn.myhubble.money/voucher-products/steve-madden/square-logo/active.webp" },
          { slug: "ritu-kumar", where: "3rd floor", km: 1.01, logo: "https://cdn.myhubble.money/voucher-products/ritu_kumar/square-logo/active.webp" },
          { slug: "dune-london", where: "South City Mall", km: 1.01, logo: "https://cdn.myhubble.money/voucher-products/dune-london/square-logo/active.webp" },
          { slug: "hamleys", where: "3rd floor", km: 1.03, logo: "https://cdn.myhubble.money/voucher-products/hamleys/square-logo/active.webp" },
          { slug: "scotch-and-soda", where: "South City Mall", km: 1.04, logo: "https://cdn.myhubble.money/voucher-products/scotch-and-soda/square-logo/active.webp" },
          { slug: "puma", where: "South City Mall", km: 1.0, logo: "https://cdn.myhubble.money/voucher-products/puma/square-logo/active.webp" },
          { slug: "woodland", where: "2nd floor", km: 0.99, logo: "https://cdn.myhubble.money/voucher-products/woodland/square-logo/active.webp" },
          { slug: "marks-and-spencer", where: "Ground floor", km: 1.01, logo: "https://cdn.myhubble.money/voucher-products/marks-and-spencer/square-logo/active.webp" },
          { slug: "rare-rabbit", where: "South City Mall", km: 0.95, logo: "https://cdn.myhubble.money/voucher-products/rare_rabit/square-logo/active.webp" },
          { slug: "raymond", where: "2nd floor", km: 0.98, logo: "https://cdn.myhubble.money/voucher-products/the-raymond-shop/square-logo/active.webp" },
          { slug: "health-and-glow", where: "Lower basement", km: 1.0, logo: "https://cdn.myhubble.money/voucher-products/health-and-glow/square-logo/active.webp" },
          { slug: "subway", where: "4th floor", km: 1.01, logo: "https://cdn.myhubble.money/voucher-products/subway/square-logo/active.webp" },
          { slug: "kama-ayurveda", where: "South City Mall", km: 1.01, logo: "https://cdn.myhubble.money/voucher-products/kama-ayurveda/square-logo/active.webp" },
          { slug: "aldo", where: "South City Mall", km: 1.01, logo: "https://cdn.myhubble.money/voucher-products/aldo/square-logo/active.webp" },
          { slug: "charles-and-keith", where: "2nd floor", km: 1.01, logo: "https://cdn.myhubble.money/voucher-products/charles-and-keith/square-logo/active.webp" },
          { slug: "mainland-china", where: "3rd floor", km: 1.01, logo: "https://cdn.myhubble.money/voucher-products/mainland-china/square-logo/active.webp" },
          { slug: "timezone", where: "South City Mall", km: 1.04, logo: "https://cdn.myhubble.money/voucher-products/time-zone/square-logo/active.webp" },
          { slug: "vaango", where: "2nd floor", km: 0.98, logo: "https://cdn.myhubble.money/voucher-products/vaango/square-logo/active.webp" },
          { slug: "pizza-hut", where: "4th floor", km: 0.99, logo: "https://cdn.myhubble.money/voucher-products/pizza-hut/square-logo/active.webp" },
          { slug: "starbucks", where: "Ground floor", km: 0.99, logo: "https://cdn.myhubble.money/voucher-products/starbucks/square-logo/active.webp" },
          { slug: "mokobara", where: "2nd floor", km: 0.99, logo: "https://cdn.myhubble.money/voucher-products/mokobara/square-logo/active.webp" },
          { slug: "pantaloons", where: "South City Mall", km: 0.99, logo: "https://cdn.myhubble.money/voucher-products/pantaloons/square-logo/active.webp" },
          { slug: "costa-coffee", where: "4th floor", km: 1.01, logo: "https://cdn.myhubble.money/voucher-products/costa-coffee/square-logo/active.webp" },
          { slug: "forever-new", where: "3rd floor", km: 1.01, logo: "https://cdn.myhubble.money/voucher-products/forever-new/square-logo/active.webp" },
          { slug: "taneira", where: "3rd floor", km: 0.93, logo: "https://cdn.myhubble.money/voucher-products/taneira/square-logo/active.webp" },
          { slug: "skinn", where: "1st floor", km: 1.01, logo: "https://cdn.myhubble.money/voucher-products/skinn/square-logo/active.webp" },
          { slug: "aurelia", where: "3rd floor", km: 1.02, logo: "https://cdn.myhubble.money/voucher-products/aurelia/square-logo/active.webp" },
          { slug: "kfc", where: "4th floor", km: 1.03, logo: "https://cdn.myhubble.money/voucher-products/kfc/square-logo/active.webp" },
          { slug: "rareism", where: "South City Mall", km: 0.96, logo: "https://cdn.myhubble.money/voucher-products/rareism/square-logo/active.webp" },
          { slug: "bata", where: "2nd floor", km: 0.95, logo: "https://cdn.myhubble.money/voucher-products/bata/square-logo/active.webp" },
          { slug: "titan-eye-plus", where: "Lower basement", km: 0.97, logo: "https://cdn.myhubble.money/voucher-products/titaneyeplus/square-logo/active.webp" },
          { slug: "soch", where: "3rd floor", km: 1.01, logo: "https://cdn.myhubble.money/voucher-products/soch/square-logo/active.webp" },
          { slug: "columbia", where: "2nd floor", km: 1.01, logo: "https://cdn.myhubble.money/voucher-products/columbia/square-logo/active.webp" },
          { slug: "hush-puppies", where: "2nd floor", km: 1.02, logo: "https://cdn.myhubble.money/voucher-products/hush-puppies/square-logo/active.webp" },
          { slug: "hidesign", where: "2nd floor", km: 1.03, logo: "https://cdn.myhubble.money/voucher-products/hidesign/square-logo/active.webp" },
          { slug: "the-body-shop", where: "South City Mall", km: 0.99, logo: "https://cdn.myhubble.money/voucher-products/the-body-shop/square-logo/active.webp" },
          { slug: "mia-by-tanishq", where: "Ground floor", km: 1.0, logo: "https://cdn.myhubble.money/voucher-products/mia/square-logo/active.webp" },
          { slug: "nautica", where: "1st floor", km: 1.01, logo: "https://cdn.myhubble.money/voucher-products/nautica/square-logo/active.webp" },
          { slug: "mango", where: "1st floor", km: 1.05, logo: "https://cdn.myhubble.money/voucher-products/mango/square-logo/active.webp" },
          { slug: "crossword", where: "South City Mall", km: 1.0, logo: "https://cdn.myhubble.money/voucher-products/crossword/square-logo/active.webp" },
          { slug: "chumbak", where: "3rd floor", km: 0.96, logo: "https://cdn.myhubble.money/voucher-products/chumbak/square-logo/active.webp" },
        ],
      },
      {
        key: 'lm',
        name: "Lake Mall & Rashbehari",

        board: ["at", "Lake Mall"], // headline when picked: "Pay less at Lake Mall."
        oneBuilding: false,
        shops: [
          { slug: "giva", where: "Lake Mall", km: 1.19, logo: "https://cdn.myhubble.money/voucher-products/giva/square-logo/active.webp" },
          { slug: "baskin-robbins", where: "Sarat Bose Rd", km: 0.97, logo: "https://cdn.myhubble.money/voucher-products/baskin-robbins/square-logo/active.webp" },
          { slug: "apollo-pharmacy", where: "Shyama Prasad Mukherjee Rd", km: 0.99, logo: "https://cdn.myhubble.money/voucher-products/apollo/square-logo/active.webp" },
          { slug: "blue-tokai", where: "35A Janak Rd", km: 1.06, logo: "https://cdn.myhubble.money/voucher-products/blue-tokai/square-logo/active.webp" },
          { slug: "cafe-coffee-day", where: "Lake Mall", km: 1.16, logo: "https://cdn.myhubble.money/voucher-products/cafe-coffee-day/square-logo/active.webp" },
          { slug: "lenskart", where: "Lake Mall", km: 1.18, logo: "https://cdn.myhubble.money/voucher-products/lenskart/square-logo/active.webp" },
          { slug: "indian-terrain", where: "139 Rash Behari Ave", km: 1.45, logo: "https://cdn.myhubble.money/voucher-products/indian-terrian/square-logo/active.webp" },
          { slug: "subway", where: "39A Janak Road", km: 1.02, logo: "https://cdn.myhubble.money/voucher-products/subway/square-logo/active.webp" },
          { slug: "raymond", where: "172 Rash Behari Ave", km: 1.19, logo: "https://cdn.myhubble.money/voucher-products/the-raymond-shop/square-logo/active.webp" },
          { slug: "helios", where: "Rash Behari Ave", km: 1.22, logo: "https://cdn.myhubble.money/voucher-products/helios/square-logo/active.webp" },
          { slug: "vaango", where: "Rash Behari Ave", km: 1.14, logo: "https://cdn.myhubble.money/voucher-products/vaango/square-logo/active.webp" },
          { slug: "pantaloons", where: "81A Rash Behari Ave", km: 1.17, logo: "https://cdn.myhubble.money/voucher-products/pantaloons/square-logo/active.webp" },
          { slug: "kfc", where: "Sarat Bose Rd", km: 0.99, logo: "https://cdn.myhubble.money/voucher-products/kfc/square-logo/active.webp" },
          { slug: "wow-momo", where: "Lake Mall", km: 1.14, logo: "https://cdn.myhubble.money/voucher-products/wow-momo/square-logo/active.webp" },
          { slug: "wow-chicken", where: "104 Rash Behari Ave", km: 1.14, logo: "https://cdn.myhubble.money/voucher-products/wow-chicken/square-logo/active.webp" },
          { slug: "fastrack", where: "Lake Mall", km: 1.15, logo: "https://cdn.myhubble.money/voucher-products/fastrack/square-logo/active.webp" },
          { slug: "barbeque-nation", where: "Rash Behari Ave", km: 1.17, logo: "https://cdn.myhubble.money/voucher-products/barbeque-nation/square-logo/active.webp" },
          { slug: "taneira", where: "1B Rash Behari Ave", km: 1.2, logo: "https://cdn.myhubble.money/voucher-products/taneira/square-logo/active.webp" },
          { slug: "himalaya", where: "Rash Behari Ave", km: 1.48, logo: "https://cdn.myhubble.money/voucher-products/himalaya/square-logo/active.webp" },
          { slug: "titan-eye-plus", where: "34A Manohar Pukur Road", km: 1.28, logo: "https://cdn.myhubble.money/voucher-products/titaneyeplus/square-logo/active.webp" },
          { slug: "bata", where: "204 Rash Behari Ave", km: 1.63, logo: "https://cdn.myhubble.money/voucher-products/bata/square-logo/active.webp" },
          { slug: "lakme-salon", where: "Lake Rd", km: 0.9, logo: "https://cdn.myhubble.money/voucher-products/lakme/square-logo/active.webp" },
          { slug: "mia-by-tanishq", where: "Rash Behari Ave", km: 1.52, logo: "https://cdn.myhubble.money/voucher-products/mia/square-logo/active.webp" },
          { slug: "reliance-smart-bazaar", where: "Lake Mall", km: 1.15, logo: "https://cdn.myhubble.money/voucher-products/reliance-smart-bazaar/square-logo/active.webp" },
        ],
      },
      {
        key: 'gh',
        name: "Gariahat & Golpark",

        board: ["at", "Gariahat"], // headline when picked: "Pay less at Gariahat."
        oneBuilding: false,
        shops: [
          { slug: "naturals-salon", where: "Purna Das Rd", km: 1.5, logo: "https://cdn.myhubble.money/voucher-products/naturals/square-logo/active.webp" },
          { slug: "archies", where: "7 Ramani Chatterjee Rd", km: 1.66, logo: "https://cdn.myhubble.money/voucher-products/archies/square-logo/active.webp" },
          { slug: "blue-tokai", where: "Jodhpur Park", km: 1.14, logo: "https://cdn.myhubble.money/voucher-products/blue-tokai/square-logo/active.webp" },
          { slug: "baskin-robbins", where: "34 Gariahat Rd S", km: 1.38, logo: "https://cdn.myhubble.money/voucher-products/baskin-robbins/square-logo/active.webp" },
          { slug: "lenskart", where: "Gariahat Rd S", km: 1.42, logo: "https://cdn.myhubble.money/voucher-products/lenskart/square-logo/active.webp" },
          { slug: "apollo-pharmacy", where: "Dhakuria Station Rd", km: 1.76, logo: "https://cdn.myhubble.money/voucher-products/apollo/square-logo/active.webp" },
          { slug: "o2-spa", where: "17 Garcha 1st Ln", km: 2.05, logo: "https://cdn.myhubble.money/voucher-products/o2-spa-salon/square-logo/active.webp" },
          { slug: "third-wave-coffee", where: "1 Jodhpur Park Rd", km: 1.01, logo: "https://cdn.myhubble.money/voucher-products/third-wave-coffee/square-logo/active.webp" },
          { slug: "subway", where: "Purna Das Rd", km: 1.39, logo: "https://cdn.myhubble.money/voucher-products/subway/square-logo/active.webp" },
          { slug: "raymond", where: "Hindustan Park Rd", km: 1.71, logo: "https://cdn.myhubble.money/voucher-products/the-raymond-shop/square-logo/active.webp" },
          { slug: "linen-club", where: "Old Gariahat Rd", km: 2.49, logo: "https://cdn.myhubble.money/voucher-products/linen-club/square-logo/active.webp" },
          { slug: "lawrence-and-mayo", where: "42/2 Gariahat Road", km: 1.54, logo: "https://cdn.myhubble.money/voucher-products/lawrence-and-mayo/square-logo/active.webp" },
          { slug: "pantaloons", where: "49/1 Gariahat Rd", km: 2.11, logo: "https://cdn.myhubble.money/voucher-products/pantaloons/square-logo/active.webp" },
          { slug: "wow-momo", where: "37 Gariahat Rd", km: 1.4, logo: "https://cdn.myhubble.money/voucher-products/wow-momo/square-logo/active.webp" },
          { slug: "organic-india", where: "Hindustan Park", km: 1.59, logo: "https://cdn.myhubble.money/voucher-products/organic-india/square-logo/active.webp" },
          { slug: "kfc", where: "Golpark", km: 1.74, logo: "https://cdn.myhubble.money/voucher-products/kfc/square-logo/active.webp" },
          { slug: "bata", where: "1/430 Gariahat Rd", km: 1.35, logo: "https://cdn.myhubble.money/voucher-products/bata/square-logo/active.webp" },
          { slug: "titan-eye-plus", where: "16 Gariahat Road (South)", km: 1.39, logo: "https://cdn.myhubble.money/voucher-products/titaneyeplus/square-logo/active.webp" },
          { slug: "lakme-salon", where: "18/1A Hindustan Rd", km: 1.64, logo: "https://cdn.myhubble.money/voucher-products/lakme/square-logo/active.webp" },
          { slug: "kalyan-jewellers", where: "Mandeville Gardens", km: 2.17, logo: "https://cdn.myhubble.money/voucher-products/kalyan-jewellers/square-logo/active.webp" },
        ],
      },
      {
        key: 'tg',
        name: "Prince Anwar Shah Rd & Tollygunge",

        board: ["at", "Tollygunge"], // headline when picked: "Pay less at Tollygunge."
        oneBuilding: false,
        shops: [
          { slug: "baskin-robbins", where: "369 Prince Anwar Shah Rd", km: 0.58, logo: "https://cdn.myhubble.money/voucher-products/baskin-robbins/square-logo/active.webp" },
          { slug: "lenskart", where: "40 Prince Anwar Shah Rd", km: 0.83, logo: "https://cdn.myhubble.money/voucher-products/lenskart/square-logo/active.webp" },
          { slug: "subway", where: "85 Prince Anwar Shah Rd", km: 0.87, logo: "https://cdn.myhubble.money/voucher-products/subway/square-logo/active.webp" },
          { slug: "health-and-glow", where: "NSC Bose Road", km: 1.94, logo: "https://cdn.myhubble.money/voucher-products/health-and-glow/square-logo/active.webp" },
          { slug: "pizza-hut", where: "Block N, New Alipore", km: 1.99, logo: "https://cdn.myhubble.money/voucher-products/pizza-hut/square-logo/active.webp" },
          { slug: "starbucks", where: "513B Station Rd, New Alipore", km: 2.04, logo: "https://cdn.myhubble.money/voucher-products/starbucks/square-logo/active.webp" },
          { slug: "wow-china", where: "Prince Anwar Shah Rd", km: 1.18, logo: "https://cdn.myhubble.money/voucher-products/wow-china/square-logo/active.webp" },
          { slug: "wow-chicken", where: "391/124 Prince Anwar Shah Rd", km: 1.18, logo: "https://cdn.myhubble.money/voucher-products/wow-chicken/square-logo/active.webp" },
          { slug: "kfc", where: "14A Netaji Subhas Chandra Bose Rd", km: 1.89, logo: "https://cdn.myhubble.money/voucher-products/kfc/square-logo/active.webp" },
          { slug: "wow-momo", where: "NSC Bose Road", km: 2.37, logo: "https://cdn.myhubble.money/voucher-products/wow-momo/square-logo/active.webp" },
          { slug: "firstcry", where: "Durgapur Colony, New Alipore", km: 2.44, logo: "https://cdn.myhubble.money/voucher-products/firstcry/square-logo/active.webp" },
          { slug: "bata", where: "64 New Alipore Rd", km: 2.47, logo: "https://cdn.myhubble.money/voucher-products/bata/square-logo/active.webp" },
          { slug: "lakme-salon", where: "182 Prince Anwar Shah Rd", km: 0.68, logo: "https://cdn.myhubble.money/voucher-products/lakme/square-logo/active.webp" },
        ],
      },
    ],
  },
  {
    // Theatre Road / Loudon Street board: "Pay less on Camac Street."
    slug: 'camac-street',
    name: 'Camac Street',
    prep: 'on',
    city: 'Kolkata',
    areas: [
      {
        key: 'cs',
        name: "Camac Street & Shakespeare Sarani",

        board: ["on", "Camac Street"], // headline when picked: "Pay less on Camac Street."
        oneBuilding: false,
        shops: [
          { slug: "truefitt-and-hill", where: "28B Shakespeare Sarani", km: 0.22, logo: "https://cdn.myhubble.money/voucher-products/truefitt-and-hill/square-logo/active.webp" },
          { slug: "giva", where: "24 Camac St", km: 0.52, logo: "https://cdn.myhubble.money/voucher-products/giva/square-logo/active.webp" },
          { slug: "chicco", where: "Shakespeare Sarani", km: 0.49, logo: "https://cdn.myhubble.money/voucher-products/chicoo/square-logo/active.webp" },
          { slug: "cafe-coffee-day", where: "Rowdan Street", km: 0.14, logo: "https://cdn.myhubble.money/voucher-products/cafe-coffee-day/square-logo/active.webp" },
          { slug: "lenskart", where: "AJC Bose Rd", km: 0.51, logo: "https://cdn.myhubble.money/voucher-products/lenskart/square-logo/active.webp" },
          { slug: "baskin-robbins", where: "62 Shakespeare Sarani", km: 0.54, logo: "https://cdn.myhubble.money/voucher-products/baskin-robbins/square-logo/active.webp" },
          { slug: "linen-club", where: "15 Sir UN Brahmachari Sarani", km: 0.06, logo: "https://cdn.myhubble.money/voucher-products/linen-club/square-logo/active.webp" },
          { slug: "subway", where: "27 Shakespeare Sarani", km: 0.17, logo: "https://cdn.myhubble.money/voucher-products/subway/square-logo/active.webp" },
          { slug: "raymond", where: "21 Camac St", km: 0.46, logo: "https://cdn.myhubble.money/voucher-products/the-raymond-shop/square-logo/active.webp" },
          { slug: "starbucks", where: "8/3 Loudon Street", km: 0.25, logo: "https://cdn.myhubble.money/voucher-products/starbucks/square-logo/active.webp" },
          { slug: "pizza-hut", where: "8/3 Sir UN Brahmachari Sarani", km: 0.26, logo: "https://cdn.myhubble.money/voucher-products/pizza-hut/square-logo/active.webp" },
          { slug: "pantaloons", where: "22 Camac St", km: 0.47, logo: "https://cdn.myhubble.money/voucher-products/pantaloons/square-logo/active.webp" },
          { slug: "westside", where: "22 Camac St", km: 0.47, logo: "https://cdn.myhubble.money/voucher-products/westside/square-logo/active.webp" },
          { slug: "organic-india", where: "Camac Street area", km: 0.13, logo: "https://cdn.myhubble.money/voucher-products/organic-india/square-logo/active.webp" },
          { slug: "himalaya", where: "8/1 Sir UN Brahmachari Sarani", km: 0.14, logo: "https://cdn.myhubble.money/voucher-products/himalaya/square-logo/active.webp" },
          { slug: "taneira", where: "Camac St", km: 0.46, logo: "https://cdn.myhubble.money/voucher-products/taneira/square-logo/active.webp" },
          { slug: "wildcraft", where: "24B Camac St", km: 0.46, logo: "https://cdn.myhubble.money/voucher-products/wildcraft/square-logo/active.webp" },
          { slug: "hush-puppies", where: "16A Shakespeare Sarani", km: 0.62, logo: "https://cdn.myhubble.money/voucher-products/hush-puppies/square-logo/active.webp" },
          { slug: "lakme-salon", where: "42A Shakespeare Sarani", km: 0.14, logo: "https://cdn.myhubble.money/voucher-products/lakme/square-logo/active.webp" },
          { slug: "decathlon", where: "Shakespeare Sarani", km: 0.44, logo: "https://cdn.myhubble.money/voucher-products/decathlon/square-logo/active.webp" },
          { slug: "kalyan-jewellers", where: "7 Ho Chi Minh Sarani", km: 0.53, logo: "https://cdn.myhubble.money/voucher-products/kalyan-jewellers/square-logo/active.webp" },
          { slug: "joyalukkas", where: "7 Camac St", km: 0.54, logo: "https://cdn.myhubble.money/voucher-products/joyalukkas/square-logo/active.webp" },
        ],
      },
      {
        key: 'fm',
        name: "Forum Mall & Elgin Road",

        board: ["at", "Forum Mall"], // headline when picked: "Pay less at Forum Mall."
        oneBuilding: false,
        shops: [
          { slug: "archies", where: "18 Sarat Bose Rd", km: 1.05, logo: "https://cdn.myhubble.money/voucher-products/archies/square-logo/active.webp" },
          { slug: "giva", where: "7 Elgin Rd", km: 0.88, logo: "https://cdn.myhubble.money/voucher-products/giva/square-logo/active.webp" },
          { slug: "ritu-kumar", where: "5A Wood Burn Rd", km: 0.76, logo: "https://cdn.myhubble.money/voucher-products/ritu_kumar/square-logo/active.webp" },
          { slug: "indian-terrain", where: "5 Wood Burn Rd", km: 0.77, logo: "https://cdn.myhubble.money/voucher-products/indian-terrian/square-logo/active.webp" },
          { slug: "lenskart", where: "Elgin Road 6A", km: 0.87, logo: "https://cdn.myhubble.money/voucher-products/lenskart/square-logo/active.webp" },
          { slug: "skechers", where: "Forum Mall", km: 0.9, logo: "https://cdn.myhubble.money/voucher-products/sketchers/square-logo/active.webp" },
          { slug: "marks-and-spencer", where: "Forum Mall", km: 0.91, logo: "https://cdn.myhubble.money/voucher-products/marks-and-spencer/square-logo/active.webp" },
          { slug: "kama-ayurveda", where: "Elgin Road", km: 0.9, logo: "https://cdn.myhubble.money/voucher-products/kama-ayurveda/square-logo/active.webp" },
          { slug: "tgi-fridays", where: "Elgin Road", km: 0.9, logo: "https://cdn.myhubble.money/voucher-products/tgi-fridays/square-logo/active.webp" },
          { slug: "inglot", where: "Elgin Road", km: 0.92, logo: "https://cdn.myhubble.money/voucher-products/inglot/square-logo/active.webp" },
          { slug: "oh-calcutta", where: "Forum Mall", km: 0.94, logo: "https://cdn.myhubble.money/voucher-products/oh-calcutta/square-logo/active.webp" },
          { slug: "rare-rabbit", where: "Forum Mall", km: 0.95, logo: "https://cdn.myhubble.money/voucher-products/rare_rabit/square-logo/active.webp" },
          { slug: "starbucks", where: "Forum Mall", km: 0.89, logo: "https://cdn.myhubble.money/voucher-products/starbucks/square-logo/active.webp" },
          { slug: "skinn", where: "Elgin Road", km: 0.9, logo: "https://cdn.myhubble.money/voucher-products/skinn/square-logo/active.webp" },
          { slug: "wow-china", where: "Forum Mall", km: 0.91, logo: "https://cdn.myhubble.money/voucher-products/wow-china/square-logo/active.webp" },
          { slug: "wow-chicken", where: "Forum Mall", km: 0.91, logo: "https://cdn.myhubble.money/voucher-products/wow-chicken/square-logo/active.webp" },
          { slug: "wow-momo", where: "AJC Bose Rd", km: 0.96, logo: "https://cdn.myhubble.money/voucher-products/wow-momo/square-logo/active.webp" },
          { slug: "rareism", where: "Forum Mall", km: 0.94, logo: "https://cdn.myhubble.money/voucher-products/rareism/square-logo/active.webp" },
          { slug: "tasva", where: "Elgin Rd", km: 0.78, logo: "https://cdn.myhubble.money/voucher-products/tasva/square-logo/active.webp" },
          { slug: "the-body-shop", where: "Elgin Road", km: 0.9, logo: "https://cdn.myhubble.money/voucher-products/the-body-shop/square-logo/active.webp" },
          { slug: "mango", where: "Forum Mall", km: 0.9, logo: "https://cdn.myhubble.money/voucher-products/mango/square-logo/active.webp" },
        ],
      },
      {
        key: 'ps',
        name: "Park Street",

        board: ["on", "Park Street"], // headline when picked: "Pay less on Park Street."
        oneBuilding: false,
        shops: [
          { slug: "giva", where: "12D Park St", km: 1.14, logo: "https://cdn.myhubble.money/voucher-products/giva/square-logo/active.webp" },
          { slug: "apollo-pharmacy", where: "1 Sarojini Naidu Sarani", km: 0.42, logo: "https://cdn.myhubble.money/voucher-products/apollo/square-logo/active.webp" },
          { slug: "o2-spa", where: "Little Russel St", km: 0.85, logo: "https://cdn.myhubble.money/voucher-products/o2-spa-salon/square-logo/active.webp" },
          { slug: "baskin-robbins", where: "Park Street area", km: 0.96, logo: "https://cdn.myhubble.money/voucher-products/baskin-robbins/square-logo/active.webp" },
          { slug: "lenskart", where: "29 Park St", km: 1.11, logo: "https://cdn.myhubble.money/voucher-products/lenskart/square-logo/active.webp" },
          { slug: "blue-tokai", where: "31 Chowringee Road", km: 1.33, logo: "https://cdn.myhubble.money/voucher-products/blue-tokai/square-logo/active.webp" },
          { slug: "raymond", where: "103 Park St", km: 0.52, logo: "https://cdn.myhubble.money/voucher-products/the-raymond-shop/square-logo/active.webp" },
          { slug: "helios", where: "20K Park St", km: 0.97, logo: "https://cdn.myhubble.money/voucher-products/helios/square-logo/active.webp" },
          { slug: "subway", where: "57A Park St", km: 1.01, logo: "https://cdn.myhubble.money/voucher-products/subway/square-logo/active.webp" },
          { slug: "starbucks", where: "57A Park St", km: 0.96, logo: "https://cdn.myhubble.money/voucher-products/starbucks/square-logo/active.webp" },
          { slug: "lawrence-and-mayo", where: "20E Park St", km: 0.96, logo: "https://cdn.myhubble.money/voucher-products/lawrence-and-mayo/square-logo/active.webp" },
          { slug: "snitch", where: "2 Russel St", km: 1.12, logo: "https://cdn.myhubble.money/voucher-products/snitch/square-logo/active.webp" },
          { slug: "wow-china", where: "Park Street area", km: 0.56, logo: "https://cdn.myhubble.money/voucher-products/wow-china/square-logo/active.webp" },
          { slug: "barbeque-nation", where: "24 Park St", km: 0.8, logo: "https://cdn.myhubble.money/voucher-products/barbeque-nation/square-logo/active.webp" },
          { slug: "beer-cafe", where: "24 Park St", km: 0.82, logo: "https://cdn.myhubble.money/voucher-products/beer-cafe/square-logo/active.webp" },
          { slug: "fastrack", where: "Park St", km: 0.94, logo: "https://cdn.myhubble.money/voucher-products/fastrack/square-logo/active.webp" },
          { slug: "kfc", where: "Sir William Jones Sarani", km: 0.97, logo: "https://cdn.myhubble.money/voucher-products/kfc/square-logo/active.webp" },
          { slug: "wow-momo", where: "57 Park St", km: 1.03, logo: "https://cdn.myhubble.money/voucher-products/wow-momo/square-logo/active.webp" },
          { slug: "himalaya", where: "Jawaharlal Nehru Rd", km: 1.06, logo: "https://cdn.myhubble.money/voucher-products/himalaya/square-logo/active.webp" },
          { slug: "absolute-barbecues", where: "near Park Street", km: 1.27, logo: "https://cdn.myhubble.money/voucher-products/absolute-barbecues/square-logo/active.webp" },
          { slug: "bata", where: "7B Middleton St", km: 0.59, logo: "https://cdn.myhubble.money/voucher-products/bata/square-logo/active.webp" },
          { slug: "tasva", where: "24/1 Park St", km: 0.87, logo: "https://cdn.myhubble.money/voucher-products/tasva/square-logo/active.webp" },
          { slug: "titan-eye-plus", where: "20G Park St", km: 0.97, logo: "https://cdn.myhubble.money/voucher-products/titaneyeplus/square-logo/active.webp" },
          { slug: "mia-by-tanishq", where: "Park St", km: 0.97, logo: "https://cdn.myhubble.money/voucher-products/mia/square-logo/active.webp" },
          { slug: "decathlon", where: "38P Park St", km: 1.0, logo: "https://cdn.myhubble.money/voucher-products/decathlon/square-logo/active.webp" },
          { slug: "croma", where: "31 Chowringee Rd", km: 1.24, logo: "https://cdn.myhubble.money/voucher-products/croma/square-logo/active.webp" },
        ],
      },
      {
        key: 'qm',
        name: "Quest Mall & Park Circus",

        board: ["at", "Quest Mall"], // headline when picked: "Pay less at Quest Mall."
        oneBuilding: false,
        shops: [
          { slug: "pvr", where: "Park Circus", km: 1.07, logo: "https://cdn.myhubble.money/voucher-products/pvr/square-logo/active.webp" },
          { slug: "archies", where: "18A Syed Amir Ali Ave", km: 0.92, logo: "https://cdn.myhubble.money/voucher-products/archies/square-logo/active.webp" },
          { slug: "brooks-brothers", where: "Park Circus", km: 0.97, logo: "https://cdn.myhubble.money/voucher-products/brooks-brothers/square-logo/active.webp" },
          { slug: "ferragamo", where: "Quest Mall", km: 1.04, logo: "https://cdn.myhubble.money/voucher-products/ferragamo/square-logo/active.webp" },
          { slug: "diesel", where: "Park Circus", km: 1.05, logo: "https://cdn.myhubble.money/voucher-products/diesel/square-logo/active.webp" },
          { slug: "ritu-kumar", where: "Quest Mall", km: 1.05, logo: "https://cdn.myhubble.money/voucher-products/ritu_kumar/square-logo/active.webp" },
          { slug: "michael-kors", where: "Syed Amir Ali Ave", km: 1.06, logo: "https://cdn.myhubble.money/voucher-products/micheal-kors/square-logo/active.webp" },
          { slug: "satya-paul", where: "Park Circus", km: 1.06, logo: "https://cdn.myhubble.money/voucher-products/satya-paul/square-logo/active.webp" },
          { slug: "mothercare", where: "Park Circus", km: 1.06, logo: "https://cdn.myhubble.money/voucher-products/mothercare/square-logo/active.webp" },
          { slug: "canali", where: "Park Circus", km: 1.06, logo: "https://cdn.myhubble.money/voucher-products/canali/square-logo/active.webp" },
          { slug: "paul-and-shark", where: "Quest Mall", km: 1.06, logo: "https://cdn.myhubble.money/voucher-products/paul-and-shark/square-logo/active.webp" },
          { slug: "villeroy-and-boch", where: "Park Circus", km: 1.06, logo: "https://cdn.myhubble.money/voucher-products/villeroy-and-boch/square-logo/active.webp" },
          { slug: "hamleys", where: "Park Circus", km: 1.07, logo: "https://cdn.myhubble.money/voucher-products/hamleys/square-logo/active.webp" },
          { slug: "armani-exchange", where: "Park Circus", km: 1.07, logo: "https://cdn.myhubble.money/voucher-products/armani-exchange/square-logo/active.webp" },
          { slug: "hugo-boss", where: "Park Circus", km: 1.07, logo: "https://cdn.myhubble.money/voucher-products/hugo-boss/square-logo/active.webp" },
          { slug: "emporio-armani", where: "33 Syed Amir Ali Ave", km: 1.07, logo: "https://cdn.myhubble.money/voucher-products/emporio-armani/square-logo/active.webp" },
          { slug: "tods", where: "Park Circus", km: 1.07, logo: "https://cdn.myhubble.money/voucher-products/tods/square-logo/active.webp" },
          { slug: "skechers", where: "Park Circus", km: 1.08, logo: "https://cdn.myhubble.money/voucher-products/sketchers/square-logo/active.webp" },
          { slug: "superdry", where: "Park Circus", km: 1.08, logo: "https://cdn.myhubble.money/voucher-products/super-dry/square-logo/active.webp" },
          { slug: "steve-madden", where: "Park Circus", km: 1.08, logo: "https://cdn.myhubble.money/voucher-products/steve-madden/square-logo/active.webp" },
          { slug: "coach", where: "Park Circus", km: 1.08, logo: "https://cdn.myhubble.money/voucher-products/coach/square-logo/active.webp" },
          { slug: "tumi", where: "Park Circus", km: 1.08, logo: "https://cdn.myhubble.money/voucher-products/tumi/square-logo/active.webp" },
          { slug: "dune-london", where: "Park Circus", km: 1.08, logo: "https://cdn.myhubble.money/voucher-products/dune-london/square-logo/active.webp" },
          { slug: "jimmy-choo", where: "Quest Mall", km: 1.08, logo: "https://cdn.myhubble.money/voucher-products/jimmy-choo/square-logo/active.webp" },
          { slug: "scotch-and-soda", where: "Park Circus", km: 1.08, logo: "https://cdn.myhubble.money/voucher-products/scotch-and-soda/square-logo/active.webp" },
          { slug: "sunglass-hut", where: "Park Circus", km: 1.1, logo: "https://cdn.myhubble.money/voucher-products/sunglass_hut/square-logo/active.webp" },
          { slug: "apollo-pharmacy", where: "Joyardar Sarani", km: 1.35, logo: "https://cdn.myhubble.money/voucher-products/apollo/square-logo/active.webp" },
          { slug: "puma", where: "33 Syed Amir Ali Ave", km: 1.08, logo: "https://cdn.myhubble.money/voucher-products/puma/square-logo/active.webp" },
          { slug: "pure-home-living", where: "Park Circus", km: 1.06, logo: "https://cdn.myhubble.money/voucher-products/pure_home_living/square-logo/active.webp" },
          { slug: "rare-rabbit", where: "Quest Mall", km: 0.87, logo: "https://cdn.myhubble.money/voucher-products/rare_rabit/square-logo/active.webp" },
          { slug: "charles-and-keith", where: "Park Circus", km: 1.07, logo: "https://cdn.myhubble.money/voucher-products/charles-and-keith/square-logo/active.webp" },
          { slug: "aldo", where: "Quest Mall", km: 1.08, logo: "https://cdn.myhubble.money/voucher-products/aldo/square-logo/active.webp" },
          { slug: "timezone", where: "Quest Mall", km: 1.09, logo: "https://cdn.myhubble.money/voucher-products/time-zone/square-logo/active.webp" },
          { slug: "pizza-hut", where: "Quest Mall", km: 1.07, logo: "https://cdn.myhubble.money/voucher-products/pizza-hut/square-logo/active.webp" },
          { slug: "starbucks", where: "Quest Mall", km: 1.08, logo: "https://cdn.myhubble.money/voucher-products/starbucks/square-logo/active.webp" },
          { slug: "forever-new", where: "Park Circus", km: 1.08, logo: "https://cdn.myhubble.money/voucher-products/forever-new/square-logo/active.webp" },
          { slug: "william-penn", where: "Park Circus", km: 1.08, logo: "https://cdn.myhubble.money/voucher-products/willian-pen/square-logo/active.webp" },
          { slug: "kfc", where: "Park Circus", km: 1.07, logo: "https://cdn.myhubble.money/voucher-products/kfc/square-logo/active.webp" },
          { slug: "wow-chicken", where: "Quest Mall", km: 1.08, logo: "https://cdn.myhubble.money/voucher-products/wow-chicken/square-logo/active.webp" },
          { slug: "rareism", where: "Quest Mall", km: 1.01, logo: "https://cdn.myhubble.money/voucher-products/rareism/square-logo/active.webp" },
          { slug: "bata", where: "54 Syed Amir Ali Ave", km: 1.09, logo: "https://cdn.myhubble.money/voucher-products/bata/square-logo/active.webp" },
          { slug: "nautica", where: "Park Circus", km: 1.04, logo: "https://cdn.myhubble.money/voucher-products/nautica/square-logo/active.webp" },
          { slug: "mango", where: "Quest Mall", km: 1.05, logo: "https://cdn.myhubble.money/voucher-products/mango/square-logo/active.webp" },
          { slug: "crossword", where: "76 Park St", km: 0.69, logo: "https://cdn.myhubble.money/voucher-products/crossword/square-logo/active.webp" },
        ],
      },
    ],
  },
];

export const placeBySlug = (slug) => PLACES.find((p) => p.slug === slug) || null;

/** Today's in-store rate for a shop page, or null when it no longer works in store. */
export function inStorePct(shop) {
  const h = shop?.hubble;
  if (!h || !(h.in_store || (h.works || []).includes('OFFLINE'))) return null;
  return typeof h.pct === 'number' ? h.pct : null;
}

/** The place's areas with each shop joined to its shop page, best rate first; empty areas dropped. */
export function placeAreas(place, shopPages) {
  const bySlug = new Map(shopPages.map((s) => [s.slug, s]));
  return place.areas
    .map((a) => ({
      ...a,
      shops: a.shops
        .map((s) => {
          const page = bySlug.get(s.slug);
          const pct = inStorePct(page);
          return page && pct != null && pct >= MIN_PCT ? { ...s, name: page.name, pct, buyName: page.hubble?.brand_name || page.name } : null;
        })
        .filter(Boolean)
        .sort((x, y) => y.pct - x.pct || x.km - y.km),
    }))
    .filter((a) => a.shops.length);
}

/** "5 min walk" near by, else "1.8 km". */
// Dealo's own voucher page for a shop: /buy/<slug>, slug as buySlug() in BrandPage.jsx
// and buy_slug() in src/services/hubble_service.py. src tells BuyPage the visit came from a board.
export const placeBuyPath = (shop) =>
  `/buy/${shop.buyName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')}?amount=2000&store=1&src=billboard`;

export const walkLabel = (km) => (km < 1.6 ? `${Math.max(1, Math.round(km * 13))} min walk` : `${km.toFixed(1)} km`);

export function placeMeta(place, areas) {
  const n = areas.reduce((t, a) => t + a.shops.length, 0);
  return {
    title: `Pay less ${place.prep} ${place.name}, ${place.city}: ${n} shops with gift card discounts`,
    description: `${n} shops around ${place.name}, ${place.city} where a Dealo gift card saves you money at the billing counter. Pick the shop, buy its gift card on Dealo, show it at billing.`,
    heading: `Pay less ${place.prep} ${place.name}.`,
    intro: `${n} shops around you where a Dealo gift card saves you money. Pick your shop.`,
  };
}
