/* Honest Brand & Customs: site content.
   Edit this file to change contact details, services, products, prices and FAQs.
   Prices are in KES per piece. */

window.SITE = {
  // WhatsApp number in international format, digits only.
  whatsapp: "254718880567",
  phoneDisplay: "+254 718 880 567",
  location: "Nairobi, Kenya",
};

/* ---------- divisions ---------- */
window.DIVISIONS = {
  brand: {
    name: "Honest Brand",
    short: "Brand",
    page: "brand.html",
    tagline: "Business identity and branding solutions.",
    text: "Corporate branding, printing, promotional products, business stationery, signage and personalised merchandise.",
  },
  sports: {
    name: "Honest Sports",
    short: "Sports",
    page: "sports.html",
    tagline: "For teams, schools, academies and athletes.",
    text: "Football jerseys, team kits, tracksuits, training wear, gym wear, sports accessories and personalised team merchandise.",
  },
  customs: {
    name: "Honest Customs",
    short: "Customs",
    page: "customs.html",
    tagline: "Moving goods across borders and into businesses.",
    text: "Import and export clearance, vehicle clearing, freight forwarding, warehousing and delivery.",
  },
};

/* ---------- icons (24x24 line paths) ---------- */
window.ICONS = {
  shirt: '<path d="M8 3 3 6l2 4 3-1.5V21h8V8.5l3 1.5 2-4-5-3c-1 2-2.5 3-4 3S9 5 8 3z"/>',
  building: '<path d="M4 21V5l8-2v18M12 8h8v13M8 8h1M8 12h1M8 16h1M15 12h2M15 16h2M3 21h18"/>',
  banner: '<path d="M4 4h16v11H4zM8 15v6M16 15v6M7 8h10M7 11h6"/>',
  gift: '<path d="M4 10h16v11H4zM3 7h18v3H3zM12 7v14M12 7S10 3 7.5 4 9 7 12 7zM12 7s2-4 4.5-3S15 7 12 7z"/>',
  pen: '<path d="M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3"/>',
  card: '<path d="M3 6h18v12H3zM7 10h6M7 14h4"/>',
  ship: '<path d="M3 17l2 4h14l2-4zM5 17V11h14v6M8 11V7h8v4M12 3v4"/>',
  plane: '<path d="M21 15 13 11V5a1.5 1.5 0 0 0-3 0v6l-8 4v2l8-2v4l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-4l8 2z"/>',
  car: '<path d="M5 16h14M3 16v-4l2-5h14l2 5v4zM7 16v2M17 16v2"/>',
  out: '<path d="M14 4h6v6M20 4 11 13M18 14v6H4V6h6"/>',
  warehouse: '<path d="M3 21V9l9-5 9 5v12M7 21v-8h10v8M7 17h10"/>',
  truck: '<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/>',
  ball: '<circle cx="12" cy="12" r="9"/><path d="m12 7 4 3-1.5 4.5h-5L8 10zM12 7V3M16 10l4-1M14.5 14.5 17 18M9.5 14.5 7 18M8 10 4 9"/>',
  whistle: '<path d="M3 12a5 5 0 1 0 10 0V9h8v3h-5M8 12h.01"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4a3 3 0 0 0 4 4M16 6h4a3 3 0 0 1-4 4M12 13v4M8 21h8M9 17h6"/>',
  school: '<path d="m2 9 10-5 10 5-10 5zM6 11v5c3 2.5 9 2.5 12 0v-5M22 9v6"/>',
  check: '<path d="m5 12 5 5 9-10"/>',
  palette: '<path d="M12 3a9 9 0 0 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5S14 15 15 15h2a4 4 0 0 0 4-4c0-4.4-4-8-9-8z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>',
  clipboard: '<path d="M9 4h6v3H9zM9 5H5v16h14V5h-4M8 12h8M8 16h5"/>',
  factory: '<path d="M3 21V10l6 3V10l6 3V6h6v15zM7 17h2M12 17h2M17 17h2"/>',
};

/* ---------- services ---------- */
window.BRAND_SERVICES = [
  { icon: "building", title: "Corporate branding", text: "Logos, brand guides, staff uniforms and branded kits for offices, shops, schools and events." },
  { icon: "shirt", title: "Branded apparel", text: "T-shirts, polos, hoodies, caps and work uniforms, screen printed, heat pressed or embroidered." },
  { icon: "banner", title: "Signage and large format", text: "Roll-up banners, PVC banners, posters, vehicle branding, window graphics and shop signs." },
  { icon: "gift", title: "Promotional products", text: "Mugs, water bottles, notebooks, tote bags and gift hampers with your logo or a personal message." },
  { icon: "pen", title: "Engraving", text: "Laser engraving on wood, metal, acrylic and glass: awards, plaques, pens and name tags." },
  { icon: "card", title: "Business stationery", text: "Business cards, letterheads, flyers, brochures, stickers, receipt books and branded packaging." },
];

window.CUSTOMS_SERVICES = [
  { icon: "ship", title: "Import clearance", text: "Containers and loose cargo cleared through Mombasa and the inland container depots." },
  { icon: "out", title: "Export clearance", text: "Export entries, certificates of origin and the paperwork your buyer's country asks for." },
  { icon: "car", title: "Motor vehicle clearance", text: "Clearing for imported cars and motorbikes, including duty estimates and registration support." },
  { icon: "plane", title: "Air freight", text: "Courier and air cargo cleared at JKIA, from small parcels to full air shipments." },
  { icon: "warehouse", title: "Transit and warehousing", text: "Goods passing through Kenya to Uganda, Rwanda and South Sudan, and short-term storage." },
  { icon: "truck", title: "Transport and delivery", text: "Container haulage and last-mile delivery from the port or airport to your door." },
];

/* ---------- colours ---------- */
const C = {
  navy: { name: "Navy", hex: "#0b1c35" },
  orange: { name: "Orange", hex: "#ff6b35" },
  white: { name: "White", hex: "#f7f7f7" },
  black: { name: "Black", hex: "#1d2026" },
  red: { name: "Red", hex: "#d62839" },
  royal: { name: "Royal blue", hex: "#1f56c9" },
  sky: { name: "Sky blue", hex: "#6cb4ee" },
  green: { name: "Green", hex: "#1a9c55" },
  yellow: { name: "Yellow", hex: "#f7c600" },
  maroon: { name: "Maroon", hex: "#7a1f2b" },
  purple: { name: "Purple", hex: "#5b2a86" },
  grey: { name: "Grey", hex: "#8a94a3" },
  sand: { name: "Sand", hex: "#e9dcc3" },
  pink: { name: "Pink", hex: "#e96c9a" },
};
window.COLOURS = C;
const KIT_COLOURS = [C.red, C.royal, C.sky, C.navy, C.green, C.yellow, C.orange, C.black, C.white, C.maroon, C.purple];

const ADULT = ["S", "M", "L", "XL", "XXL"];
const ALL_SIZES = ["Kids 6-8", "Kids 10-12", "S", "M", "L", "XL", "XXL"];

/* Quantity discounts applied automatically in the cart for items with `bulk: true`.
   `min` is the quantity of one item in the cart at which the discount starts. */
window.BULK_TIERS = [
  { min: 20, off: 0.05 },
  { min: 50, off: 0.1 },
  { min: 100, off: 0.15 },
];

/* ---------- categories ---------- */
/* Sports photos from Unsplash (free to use under the Unsplash licence). Swap for your own photos any time. */
window.PHOTOS = {
  nightPitch: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=1600&q=70",
  stadium: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1600&q=70",
  ballBoot: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=900&q=70",
  ballGrass: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=900&q=70",
  player: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=900&q=70",
  balls: "https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&w=900&q=70",
  pitchAbove: "https://images.unsplash.com/photo-1556056504-5c7696c4c28d?auto=format&fit=crop&w=900&q=70",
  gym: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=70",
  workout: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=70",
  duel: "https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?auto=format&fit=crop&w=900&q=70",
  strike: "https://images.unsplash.com/photo-1606925797300-0b35e9d1794e?auto=format&fit=crop&w=900&q=70",
  kick: "https://images.unsplash.com/photo-1560272564-c83b66b1ad12?auto=format&fit=crop&w=900&q=70",
  ball: "https://images.unsplash.com/photo-1589487391730-58f20eb2c308?auto=format&fit=crop&w=900&q=70",
  boots: "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=900&q=70",
  matchBall: "https://images.unsplash.com/photo-1486286701208-1d58e9338013?auto=format&fit=crop&w=900&q=70",
  line: "https://images.unsplash.com/photo-1459865264687-595d652de67e?auto=format&fit=crop&w=900&q=70",
};
const PH = window.PHOTOS;

window.CATEGORIES = {
  brand: [
    { id: "apparel", label: "Branded apparel" },
    { id: "promo", label: "Promotional gifts" },
    { id: "print", label: "Print and signage" },
    { id: "engraving", label: "Engraving" },
  ],
  sports: [
    { id: "jerseys", label: "Football jerseys", icon: "shirt", photo: PH.player },
    { id: "tshirts", label: "T-shirts", icon: "shirt", photo: PH.kick },
    { id: "kits", label: "Team kits", icon: "users", photo: PH.duel },
    { id: "training", label: "Training wear", icon: "whistle", photo: PH.balls },
    { id: "tracksuits", label: "Tracksuits", icon: "shirt", photo: PH.line },
    { id: "activewear", label: "Gym and activewear", icon: "trophy", photo: PH.gym },
    { id: "accessories", label: "Accessories", icon: "ball", photo: PH.boots },
    { id: "team", label: "Custom team orders", icon: "school", photo: PH.strike },
  ],
};

/* Shop-by-team collections. `licensed: true` means official licensed merchandise,
   sourced through authorised suppliers; never list replicas under these. */
window.COLLECTIONS = [
  { id: "epl", photo: PH.stadium, label: "English Premier League", licensed: true, colour: "#3d195b", teams: ["Arsenal", "Chelsea", "Liverpool", "Manchester United", "Manchester City", "Tottenham", "Newcastle United", "Aston Villa"] },
  { id: "laliga", photo: PH.duel, label: "La Liga", licensed: true, colour: "#ee2523", teams: ["Real Madrid", "Barcelona", "Atletico Madrid", "Sevilla"] },
  { id: "seriea", photo: PH.ball, label: "Serie A", licensed: true, colour: "#0a2f6b", teams: ["Juventus", "AC Milan", "Inter Milan", "Napoli", "AS Roma"] },
  { id: "bundesliga", photo: PH.pitchAbove, label: "Bundesliga", licensed: true, colour: "#d20515", teams: ["Bayern Munich", "Borussia Dortmund", "Bayer Leverkusen", "RB Leipzig"] },
  { id: "ligue1", photo: PH.nightPitch, label: "Ligue 1", licensed: true, colour: "#091c3e", teams: ["Paris Saint-Germain", "Marseille", "Monaco", "Lyon"] },
  { id: "ucl", photo: PH.matchBall, label: "Champions League clubs", licensed: true, colour: "#0b1c35", teams: ["Benfica", "Porto", "Ajax", "Celtic", "Galatasaray"] },
  { id: "international", photo: PH.player, label: "National teams", licensed: true, colour: "#1a9c55", teams: ["Argentina", "Brazil", "France", "England", "Portugal", "Spain", "Germany", "Morocco", "Senegal", "Nigeria"] },
  { id: "kenyan", label: "Kenya supporter jerseys", licensed: false, image: "img/products/kenya-simbas-jersey.jpg" },
  { id: "custom", photo: PH.kick, label: "Custom team jerseys", licensed: false, colour: "#ff6b35" },
];

/* ---------- products ----------
   status: "ready" = in stock, ships now; "made" = made to order; "sourced" = official item ordered for you.
   art: drawing used for the product picture; it takes the selected colour.
   licence: "official" for licensed club or national team merchandise, "honest" for original Honest designs. */
window.PRODUCTS = [
  // ---- Honest Brand ----
  { id: "tee", div: "brand", cat: "apparel", name: "Branded cotton T-shirt", price: 650, min: 10, status: "made", bulk: true, art: "tee", colours: [C.white, C.black, C.navy, C.red, C.orange, C.grey], sizes: ADULT, desc: "180 gsm cotton T-shirt with your logo printed on the chest. One colour print included." },
  { id: "polo", div: "brand", cat: "apparel", name: "Embroidered polo shirt", price: 1200, min: 10, status: "made", bulk: true, art: "polo", colours: [C.navy, C.white, C.black, C.maroon, C.royal], sizes: ADULT, desc: "Pique polo with your logo embroidered on the chest. A favourite for staff uniforms." },
  { id: "hoodie", div: "brand", cat: "apparel", name: "Printed hoodie", price: 2200, min: 5, status: "made", bulk: true, art: "hoodie", colours: [C.black, C.navy, C.grey, C.maroon], sizes: ADULT, desc: "Brushed fleece hoodie with a front print. Add a back print on request." },
  { id: "cap", div: "brand", cat: "apparel", name: "Embroidered cap", price: 550, min: 10, status: "made", bulk: true, art: "cap", colours: [C.navy, C.black, C.white, C.red, C.green], desc: "Six-panel cap with a 3D embroidered logo and adjustable strap." },
  { id: "mug", div: "brand", cat: "promo", name: "Printed ceramic mug", price: 450, min: 1, status: "made", bulk: true, art: "mug", colours: [C.white, C.black], desc: "330 ml ceramic mug printed with a logo, photo or message. Dishwasher safe." },
  { id: "bottle", div: "brand", cat: "promo", name: "Steel water bottle with logo", price: 1100, min: 5, status: "made", bulk: true, art: "bottle", colours: [C.navy, C.black, C.white, C.orange], desc: "750 ml stainless steel bottle, laser engraved or printed." },
  { id: "notebook", div: "brand", cat: "promo", name: "A5 branded notebook", price: 600, min: 10, status: "made", bulk: true, art: "notebook", colours: [C.black, C.navy, C.maroon], desc: "Hard-cover A5 notebook with your logo debossed or printed on the cover." },
  { id: "tote", div: "brand", cat: "promo", name: "Printed canvas tote bag", price: 500, min: 10, status: "made", bulk: true, art: "tote", colours: [C.sand, C.black, C.navy], desc: "Heavy canvas tote, printed on one side. Great for events and shops." },
  { id: "cards", div: "brand", cat: "print", name: "Business cards (box of 100)", price: 1500, min: 1, status: "made", art: "cards", colours: [C.navy, C.white, C.black], desc: "350 gsm matt cards, printed both sides. Design help included." },
  { id: "rollup", div: "brand", cat: "print", name: "Roll-up banner with stand", price: 7500, min: 1, status: "made", art: "rollup", colours: [C.orange, C.navy], desc: "85 x 200 cm banner with an aluminium stand and carry bag." },
  { id: "stickers", div: "brand", cat: "print", name: "Logo stickers (sheet of 50)", price: 800, min: 1, status: "made", art: "stickers", colours: [C.green, C.orange, C.navy], desc: "Waterproof vinyl stickers, cut to the shape of your logo." },
  { id: "plaque", div: "brand", cat: "engraving", name: "Engraved award plaque", price: 2800, min: 1, status: "made", art: "plaque", colours: [{ name: "Walnut", hex: "#8a5a2b" }, C.black], desc: "Wooden plaque with an engraved metal plate. Text and logo included." },
  { id: "pen", div: "brand", cat: "engraving", name: "Engraved metal pen", price: 350, min: 10, status: "made", bulk: true, art: "pen", colours: [C.black, C.navy, C.grey], desc: "Metal ballpoint pen engraved with a name or logo." },
  { id: "keyholder", div: "brand", cat: "engraving", name: "Engraved keyholder", price: 300, min: 10, status: "made", bulk: true, art: "key", colours: [C.grey, C.black], desc: "Metal keyholder engraved on both sides." },

  // ---- Honest Sports ----
  { id: "custom-jersey", div: "sports", cat: "jerseys", collection: "custom", name: "Custom football jersey", price: 1200, min: 1, status: "made", bulk: true, licence: "honest", art: "jersey", colours: KIT_COLOURS, sizes: ALL_SIZES, custom: true, badge: "Name and number included", desc: "Breathable sublimated jersey in your team colours, with your crest, player name and number. For a whole team, send us your roster with the bulk order form." },
  { id: "official-epl", div: "sports", cat: "jerseys", collection: "epl", name: "Official Premier League club jersey", price: 7500, priceFrom: true, min: 1, status: "sourced", licence: "official", art: "jersey", colours: [{ name: "Your club's colours", hex: "#3d4b63" }], sizes: ADULT, askTeam: true, desc: "Genuine licensed home, away or third shirt for the club you choose, ordered through authorised suppliers. Tell us the club and season and we confirm price and delivery time." },
  { id: "official-laliga", div: "sports", cat: "jerseys", collection: "laliga", name: "Official La Liga club jersey", price: 7500, priceFrom: true, min: 1, status: "sourced", licence: "official", art: "jersey", colours: [{ name: "Your club's colours", hex: "#3d4b63" }], sizes: ADULT, askTeam: true, desc: "Genuine licensed shirt for the La Liga club you choose, ordered through authorised suppliers." },
  { id: "official-ucl", div: "sports", cat: "jerseys", collection: "ucl", name: "Official European club jersey", price: 7500, priceFrom: true, min: 1, status: "sourced", licence: "official", art: "jersey", colours: [{ name: "Your club's colours", hex: "#3d4b63" }], sizes: ADULT, askTeam: true, desc: "Genuine licensed shirt for a club playing in European competition, ordered through authorised suppliers." },
  { id: "official-seriea", div: "sports", cat: "jerseys", collection: "seriea", name: "Official Serie A club jersey", price: 7500, priceFrom: true, min: 1, status: "sourced", licence: "official", art: "jersey", colours: [{ name: "Your club's colours", hex: "#3d4b63" }], sizes: ADULT, askTeam: true, desc: "Genuine licensed shirt for the Serie A club you choose, ordered through authorised suppliers." },
  { id: "official-bundesliga", div: "sports", cat: "jerseys", collection: "bundesliga", name: "Official Bundesliga club jersey", price: 7500, priceFrom: true, min: 1, status: "sourced", licence: "official", art: "jersey", colours: [{ name: "Your club's colours", hex: "#3d4b63" }], sizes: ADULT, askTeam: true, desc: "Genuine licensed shirt for the Bundesliga club you choose, ordered through authorised suppliers." },
  { id: "official-ligue1", div: "sports", cat: "jerseys", collection: "ligue1", name: "Official Ligue 1 club jersey", price: 7500, priceFrom: true, min: 1, status: "sourced", licence: "official", art: "jersey", colours: [{ name: "Your club's colours", hex: "#3d4b63" }], sizes: ADULT, askTeam: true, desc: "Genuine licensed shirt for the Ligue 1 club you choose, ordered through authorised suppliers." },
  { id: "official-national", div: "sports", cat: "jerseys", collection: "international", name: "Official national team jersey", price: 7000, priceFrom: true, min: 1, status: "sourced", licence: "official", art: "jersey", colours: [{ name: "Your team's colours", hex: "#3d4b63" }], sizes: ALL_SIZES, askTeam: true, desc: "Genuine licensed national team shirt for the country you choose, ordered through authorised suppliers." },
  { id: "kenya-simbas-jersey", div: "sports", cat: "jerseys", collection: "kenyan", name: "Kenya Simbas rugby jersey", price: 3000, min: 1, status: "ready", bulk: true, art: "jersey", image: "img/products/kenya-simbas-jersey.jpg", colours: [{ name: "Black and green", hex: "#1a9c55" }], sizes: ALL_SIZES, personalise: 200, badge: "New", tags: "rugby simbas lion sevens supporter", desc: "Black and green rugby-style supporter jersey with lion prints, Kenyan flags and \"Go Champions Simbas!\" across the chest. Add a name and number on the back for KES 200." },
  { id: "kenya-shield-jersey", div: "sports", cat: "jerseys", collection: "kenyan", name: "Kenya Maasai shield rugby jersey", price: 3000, min: 1, status: "ready", bulk: true, art: "jersey", image: "img/products/kenya-shield-jersey.jpg", colours: [{ name: "Red", hex: "#d62839" }], sizes: ALL_SIZES, personalise: 200, badge: "New", tags: "rugby maasai shield sevens supporter", desc: "Red supporter jersey with Maasai shield and spear prints, Kenyan flags on the sleeves and KENYA across the chest. Add a name and number on the back for KES 200." },
  { id: "kenya-tee", div: "sports", cat: "jerseys", collection: "kenyan", name: "Kenya colours supporter jersey", price: 1500, min: 1, personalise: 200, status: "ready", bulk: true, licence: "honest", art: "jersey", pattern: "sash", colours: [C.black, C.red, C.green, C.white], sizes: ALL_SIZES, desc: "Original Honest design in black, red, green and white for match days. Add a name and number for KES 200." },
  { id: "local-club", div: "sports", cat: "jerseys", collection: "kenyan", name: "Kenyan club and county team jersey", price: 1300, min: 11, status: "made", bulk: true, licence: "honest", art: "jersey", pattern: "hoops", colours: KIT_COLOURS, sizes: ALL_SIZES, custom: true, desc: "Made for local clubs, county teams and community leagues in your own colours and crest." },
  { id: "sports-tee", div: "sports", cat: "tshirts", name: "Plain sports T-shirt", price: 700, min: 1, status: "ready", bulk: true, licence: "honest", art: "tee", print: "plain", personalise: 200, tags: "tshirt tee", colours: [C.black, C.white, C.navy, C.red, C.royal, C.green, C.orange, C.grey], sizes: ALL_SIZES, desc: "Soft, breathable T-shirt for training and everyday wear. Add a name and number on the back for KES 200." },
  { id: "play-tee", div: "sports", cat: "tshirts", name: "Honest \"Play\" graphic T-shirt", price: 1200, min: 1, status: "ready", licence: "honest", art: "tee", print: "text", tags: "tshirt tee graphic", colours: [C.black, C.navy, C.white, C.orange], sizes: ADULT, desc: "Quick-dry tee with the Honest Sports \"Play\" print on the chest." },
  { id: "lion-tee", div: "sports", cat: "tshirts", collection: "kenyan", name: "Kenya lion supporter T-shirt", price: 1000, min: 1, status: "ready", bulk: true, licence: "honest", art: "tee", print: "lion", personalise: 200, tags: "tshirt tee simba simbas lion", colours: [C.black, C.green, C.red, C.white], sizes: ALL_SIZES, desc: "Original Honest design with a lion and KENYA print, for match days and rugby sevens weekends." },
  { id: "shield-tee", div: "sports", cat: "tshirts", collection: "kenyan", name: "Maasai shield Kenya T-shirt", price: 1000, min: 1, status: "ready", bulk: true, licence: "honest", art: "tee", print: "shield", personalise: 200, tags: "tshirt tee maasai shield", colours: [C.red, C.black, C.white, C.green], sizes: ALL_SIZES, desc: "Original Honest design with a Maasai shield print in the Kenyan colours." },
  { id: "team-tee", div: "sports", cat: "tshirts", collection: "custom", name: "Custom team T-shirt", price: 750, min: 10, status: "made", bulk: true, licence: "honest", art: "tee", print: "team", custom: true, tags: "tshirt tee fan club sports day", colours: KIT_COLOURS, sizes: ALL_SIZES, desc: "For fan clubs, sports days, tournaments and supporters' groups: your crest or slogan on the front, names and numbers on the back." },
  { id: "oversized-tee", div: "sports", cat: "tshirts", name: "Oversized streetwear T-shirt", price: 1500, min: 1, status: "ready", licence: "honest", art: "tee", print: "number", tags: "tshirt tee streetwear", colours: [C.black, C.sand, C.white, C.navy], sizes: ["S", "M", "L", "XL"], desc: "Heavy cotton, relaxed fit tee with a large number 10 print. Pick your own number in the notes." },
  { id: "team-kit", div: "sports", cat: "kits", collection: "custom", name: "Full team kit: jersey, shorts and socks", price: 2200, min: 11, status: "made", bulk: true, licence: "honest", art: "kit", colours: KIT_COLOURS, sizes: ALL_SIZES, custom: true, badge: "Best for teams", desc: "Sublimated jersey with crest, name and number, matching shorts with number, and socks. Priced per player." },
  { id: "gk-kit", div: "sports", cat: "kits", collection: "custom", name: "Goalkeeper kit with padded shorts", price: 2600, min: 1, status: "made", bulk: true, licence: "honest", art: "jersey", pattern: "halves", long: true, colours: [C.yellow, C.green, C.black, C.orange, C.pink], sizes: ALL_SIZES, custom: true, desc: "Long-sleeve keeper jersey and padded shorts in a colour that stands apart from your outfield kit." },
  { id: "training-top", div: "sports", cat: "training", name: "Training top", price: 1100, min: 1, status: "ready", bulk: true, licence: "honest", art: "jersey", pattern: "panel", colours: [C.navy, C.black, C.orange, C.royal, C.grey], sizes: ALL_SIZES, desc: "Lightweight quick-dry training top. Add your club crest from 10 pieces." },
  { id: "training-shorts", div: "sports", cat: "training", name: "Training shorts", price: 700, min: 1, status: "ready", bulk: true, licence: "honest", art: "shorts", colours: [C.black, C.navy, C.white, C.royal], sizes: ALL_SIZES, desc: "Light shorts with an elastic waist and drawcord." },
  { id: "bibs", div: "sports", cat: "training", name: "Training bibs (set of 10)", price: 2500, min: 1, status: "ready", licence: "honest", art: "bib", colours: [C.orange, C.yellow, C.green, C.royal], desc: "Mesh bibs in one colour, numbered 1 to 10." },
  { id: "team-tracksuit", div: "sports", cat: "tracksuits", collection: "custom", name: "Team tracksuit with crest", price: 4200, min: 10, status: "made", bulk: true, licence: "honest", art: "tracksuit", colours: [C.navy, C.black, C.royal, C.maroon, C.green], sizes: ALL_SIZES, custom: true, desc: "Quarter-zip top and tapered pants with your crest embroidered and initials on the leg." },
  { id: "tracksuit", div: "sports", cat: "tracksuits", name: "Everyday tracksuit", price: 4800, min: 1, status: "ready", licence: "honest", art: "tracksuit", colours: [C.black, C.grey, C.navy], sizes: ADULT, desc: "Full-zip jacket and joggers in soft stretch fabric." },
  { id: "compression-tee", div: "sports", cat: "activewear", name: "Gym compression tee", price: 1300, min: 1, status: "ready", licence: "honest", art: "tee", colours: [C.black, C.navy, C.grey, C.orange], sizes: ADULT, desc: "Close-fitting quick-dry top for the gym and running." },
  { id: "running-shorts", div: "sports", cat: "activewear", name: "Running shorts", price: 900, min: 1, status: "ready", licence: "honest", art: "shorts", colours: [C.black, C.navy, C.orange], sizes: ADULT, desc: "Split-hem running shorts with a zip key pocket." },
  { id: "active-set", div: "sports", cat: "activewear", name: "Women's activewear set", price: 3200, min: 1, status: "ready", licence: "honest", art: "activeset", colours: [C.black, C.purple, C.pink, C.navy], sizes: ["XS", "S", "M", "L", "XL"], desc: "Sports bra and high-waist leggings in matching colours." },
  { id: "socks", div: "sports", cat: "accessories", name: "Football socks", price: 350, min: 1, status: "ready", bulk: true, licence: "honest", art: "sock", colours: [C.white, C.black, C.red, C.royal, C.navy, C.yellow, C.green], sizes: ["Kids", "Adult"], desc: "Cushioned football socks with a ribbed calf." },
  { id: "sports-bag", div: "sports", cat: "accessories", name: "Team sports bag", price: 2200, min: 1, status: "ready", bulk: true, licence: "honest", art: "bag", colours: [C.black, C.navy, C.red], desc: "Holdall with a boot compartment. Add your crest from 10 bags." },
  { id: "shin-guards", div: "sports", cat: "accessories", name: "Shin guards", price: 800, min: 1, status: "ready", licence: "honest", art: "shin", colours: [C.black, C.white, C.orange], sizes: ["Kids", "S", "M", "L"], desc: "Light shin guards with ankle sleeves." },
  { id: "match-ball", div: "sports", cat: "accessories", name: "Match football, size 5", price: 2500, min: 1, status: "ready", licence: "honest", art: "ball", colours: [C.white, C.orange], desc: "Stitched training and match ball for grass and turf." },
  { id: "cones", div: "sports", cat: "accessories", name: "Training cones (set of 20)", price: 1500, min: 1, status: "ready", licence: "honest", art: "cones", colours: [C.orange, C.yellow], desc: "Flat marker cones with a carry stand." },
  { id: "sports-cap", div: "sports", cat: "accessories", name: "Sports cap", price: 650, min: 1, status: "ready", licence: "honest", art: "cap", colours: [C.black, C.navy, C.white, C.orange], desc: "Light, breathable cap for training and running." },
  { id: "school-kit", div: "sports", cat: "team", collection: "custom", name: "School and academy kit package", price: 2000, min: 20, status: "made", bulk: true, licence: "honest", art: "kit", pattern: "stripes", colours: KIT_COLOURS, sizes: ALL_SIZES, custom: true, badge: "For schools", desc: "Games kit for every student or player: jersey with school crest, shorts and socks. Priced per student, with a free design proof." },
  { id: "tournament-pack", div: "sports", cat: "team", collection: "custom", name: "Tournament team pack", price: 2400, min: 11, status: "made", bulk: true, licence: "honest", art: "kit", pattern: "halves", colours: KIT_COLOURS, sizes: ALL_SIZES, custom: true, desc: "Kit for tournaments and corporate games: jerseys with sponsor logo, shorts, socks and a captain's armband." },
];

/* ---------- FAQs ---------- */
window.FAQS = {
  brand: [
    { q: "Can I order a single branded item?", a: "Yes for mugs, plaques, banners and business cards. T-shirts, caps and most gifts have a small minimum, shown on each item." },
    { q: "How long does a branding order take?", a: "Most orders are ready in 3 to 5 working days after you approve the artwork. Large or embroidered orders can take longer; we give you a date when we confirm." },
    { q: "Do you design the artwork?", a: "Yes. Send us your logo or an idea. Simple layouts are free with your order, and full logo design is quoted separately." },
  ],
  sports: [
    { q: "Are your club jerseys genuine?", a: "Items marked Official licensed are genuine products ordered through authorised suppliers. Everything else in Honest Sports is a supporter design or made in your own team's colours and crest. We do not sell copies of club or national team kits." },
    { q: "How long do custom jerseys take?", a: "Usually 7 to 10 working days after you approve the design proof. Tell us your match or tournament date and we will plan around it." },
    { q: "Can every player have a different size, name and number?", a: "Yes. Send us a list of names, numbers and sizes with your bulk order, and every jersey is made to that roster." },
    { q: "Do you give team discounts?", a: "Yes. Discounts apply automatically from 20 pieces of the same item, and rise at 50 and 100 pieces." },
  ],
  customs: [
    { q: "How much will my customs duty be?", a: "It depends on the goods, their value and where they come from. Send your invoice and we give you an estimate before anything is lodged." },
    { q: "Can you clear a car I bought abroad?", a: "Yes. Share the bill of lading, the logbook or export certificate and the invoice, and we estimate the duty and handle the clearing and delivery." },
    { q: "Who pays the duties?", a: "Duties and taxes are paid directly to the government. Our fees are shown separately on your quote." },
  ],
  general: [
    { q: "How do I pay?", a: "We confirm your order and the final price on WhatsApp first. You then pay by M-Pesa or bank transfer." },
    { q: "Do you deliver outside Nairobi?", a: "Yes, across Kenya by courier or parcel service. Delivery cost depends on the town and is confirmed with your order." },
  ],
};

/* ---------- your work and reviews ----------
   Add real photos of finished work and genuine customer reviews here.
   Sections that use these stay hidden while the lists are empty.
   Example project: { title: "Academy home kits", division: "sports", image: "img/work/academy.jpg", text: "40 kits for ..." }
   Example review:  { name: "Coach, Example FC", text: "...", division: "sports" } */
window.PROJECTS = [];
window.REVIEWS = [];
