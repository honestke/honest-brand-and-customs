/* Honest Brand & Customs: site content.
   Edit this file to change contact details, services, products and FAQs. */

window.SITE = {
  // WhatsApp number in international format, digits only.
  whatsapp: "254718880567",
  phoneDisplay: "+254 718 880 567",
};

// Simple line icons (24x24 paths).
window.ICONS = {
  shirt: '<path d="M8 3 3 6l2 4 3-1.5V21h8V8.5l3 1.5 2-4-5-3c-1 2-2.5 3-4 3S9 5 8 3z"/>',
  building: '<path d="M4 21V5l8-2v18M12 8h8v13M8 8h1M8 12h1M8 16h1M15 12h2M15 16h2M3 21h18"/>',
  banner: '<path d="M4 4h16v11H4zM8 15v6M16 15v6M7 8h10M7 11h6"/>',
  gift: '<path d="M4 10h16v11H4zM3 7h18v3H3zM12 7v14M12 7S10 3 7.5 4 9 7 12 7zM12 7s2-4 4.5-3S15 7 12 7z"/>',
  pen: '<path d="M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3"/>',
  card: '<path d="M3 6h18v12H3zM7 10h6M7 14h4"/>',
  ship: '<path d="M3 17l2 4h14l2-4zM5 17V11h14v6M8 11V7h8v4M12 3v4"/>',
  plane: '<path d="M21 15 13 11V5a1.5 1.5 0 0 0-3 0v6l-8 4v2l8-2v4l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-4l8 2z"/>',
  car: '<path d="M5 16h14M3 16v-4l2-5h14l2 5v4zM7 16v2M17 16v2"/><circle cx="7.5" cy="13" r=".8"/><circle cx="16.5" cy="13" r=".8"/>',
  out: '<path d="M14 4h6v6M20 4 11 13M18 14v6H4V6h6"/>',
  warehouse: '<path d="M3 21V9l9-5 9 5v12M7 21v-8h10v8M7 17h10"/>',
  truck: '<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/>',
};

window.BRAND_SERVICES = [
  { icon: "shirt", title: "Custom apparel", text: "T-shirts, polos, hoodies, caps, uniforms and team jerseys, screen printed, heat pressed or embroidered." },
  { icon: "building", title: "Corporate branding", text: "Logos, brand guides and branded staff kits for offices, shops, schools and events." },
  { icon: "banner", title: "Large-format printing", text: "Roll-up banners, PVC banners, posters, vehicle branding, window graphics and signage." },
  { icon: "gift", title: "Personalised gifts", text: "Mugs, water bottles, notebooks, keyholders and gift hampers with names, photos or logos." },
  { icon: "pen", title: "Engraving", text: "Laser engraving on wood, metal, acrylic and glass: awards, plaques, pens and name tags." },
  { icon: "card", title: "Business stationery", text: "Business cards, letterheads, flyers, brochures, stickers, receipt books and branded packaging." },
];

window.CUSTOMS_SERVICES = [
  { icon: "ship", title: "Import clearance", text: "Containers and loose cargo cleared through Mombasa and the inland container depots." },
  { icon: "out", title: "Export clearance", text: "Export entries, certificates of origin and the paperwork your buyer's country asks for." },
  { icon: "car", title: "Motor vehicle clearance", text: "Clearing for imported cars and motorbikes, including duty estimates and registration support." },
  { icon: "plane", title: "Air freight", text: "Courier and air cargo cleared at JKIA, from small parcels to full air shipments." },
  { icon: "warehouse", title: "Transit cargo", text: "Goods passing through Kenya to Uganda, Rwanda, South Sudan and the wider region." },
  { icon: "truck", title: "Transport and delivery", text: "Container haulage and last-mile delivery from the port or airport to your door." },
];

window.CATEGORIES = [
  { id: "all", label: "All" },
  { id: "apparel", label: "Apparel" },
  { id: "gifts", label: "Gifts" },
  { id: "print", label: "Print" },
  { id: "engraving", label: "Engraving" },
];

// Prices in KES per piece. `min` is the minimum order quantity.
window.PRODUCTS = [
  { id: "tee", cat: "apparel", name: "Branded cotton T-shirt", price: 650, min: 10, art: "tee", color: "#ff6b1a", options: ["S", "M", "L", "XL", "XXL"] },
  { id: "polo", cat: "apparel", name: "Embroidered polo shirt", price: 1200, min: 10, art: "tee", color: "#123a6b", options: ["S", "M", "L", "XL", "XXL"] },
  { id: "hoodie", cat: "apparel", name: "Printed hoodie", price: 2200, min: 5, art: "hoodie", color: "#2b2f36", options: ["S", "M", "L", "XL"] },
  { id: "cap", cat: "apparel", name: "Embroidered cap", price: 550, min: 10, art: "cap", color: "#1faa59" },
  { id: "jersey", cat: "apparel", name: "Team jersey with name and number", price: 1500, min: 11, art: "tee", color: "#d62839", options: ["S", "M", "L", "XL"] },
  { id: "mug", cat: "gifts", name: "Printed ceramic mug", price: 450, min: 1, art: "mug", color: "#ff6b1a" },
  { id: "bottle", cat: "gifts", name: "Steel water bottle with logo", price: 1100, min: 5, art: "bottle", color: "#123a6b" },
  { id: "notebook", cat: "gifts", name: "A5 branded notebook", price: 600, min: 10, art: "notebook", color: "#2b2f36" },
  { id: "tote", cat: "gifts", name: "Printed canvas tote bag", price: 500, min: 10, art: "tote", color: "#e9dcc3" },
  { id: "cards", cat: "print", name: "Business cards (box of 100)", price: 1500, min: 1, art: "cards", color: "#0b1d36" },
  { id: "rollup", cat: "print", name: "Roll-up banner with stand", price: 7500, min: 1, art: "rollup", color: "#ff6b1a" },
  { id: "stickers", cat: "print", name: "Logo stickers (sheet of 50)", price: 800, min: 1, art: "stickers", color: "#1faa59" },
  { id: "plaque", cat: "engraving", name: "Engraved award plaque", price: 2800, min: 1, art: "plaque", color: "#8a5a2b" },
  { id: "pen", cat: "engraving", name: "Engraved metal pen", price: 350, min: 10, art: "pen", color: "#2b2f36" },
  { id: "keyholder", cat: "engraving", name: "Engraved keyholder", price: 300, min: 10, art: "key", color: "#9aa5b1" },
];

window.FAQS = [
  { q: "Can I order a single branded item?", a: "Yes for mugs, plaques, banners and business cards. T-shirts, caps and most gifts have a small minimum, shown on each item." },
  { q: "How long does a branding order take?", a: "Most orders are ready in 3 to 5 working days after you approve the artwork. Large or embroidered orders can take longer; we give you a date when we confirm." },
  { q: "Do you design the artwork?", a: "Yes. Send us your logo or an idea. Simple layouts are free with your order, and full logo design is quoted separately." },
  { q: "How do I pay?", a: "We confirm the order and the final price on WhatsApp first. You then pay by M-Pesa or bank transfer. Customs duties and taxes are paid directly to the government." },
  { q: "How much will my customs duty be?", a: "It depends on the goods, their value and where they come from. Send your invoice and we give you an estimate before anything is lodged." },
  { q: "Can you clear a car I bought abroad?", a: "Yes. Share the bill of lading, the logbook or export certificate and the invoice, and we estimate the duty and handle the clearing and delivery." },
];
