# Honest Brand & Customs

Website for a Kenyan business with three divisions:

- **Honest Brand**: corporate branding, branded apparel, printing and signage, promotional products, engraving and stationery.
- **Honest Sports**: football jerseys, team kits, official licensed club and national team shirts, tracksuits, training wear, gym wear and sports accessories, with football jerseys by competition and bulk team orders.
- **Honest Customs**: import, export, motor vehicle and transit clearing, air and sea freight, warehousing and delivery.

It is a static site (HTML, CSS and JavaScript) with no build step and no backend. Orders and quote requests are sent as pre-filled WhatsApp messages.

## Pages

| Page | What it has |
| --- | --- |
| `index.html` | Home: hero, three divisions, featured sportswear and branding products, custom branding showcase, customs summary, how it works, projects and reviews (hidden until you add some), quote chooser |
| `sports.html` | Honest Sports: categories, football jerseys by competition and team, sports shop with filters, bulk team orders, FAQ |
| `brand.html` | Honest Brand: services, branded products shop, branding quote form, FAQ |
| `customs.html` | Honest Customs: services, clearing process, document checklist, customs quote form, FAQ |
| `shop.html` | Shop all: search with suggestions, filters by division, category, team, size, colour, price and availability |
| `about.html` | About the company and how it works |

Every page shares the header with division menus, the footer, the cart, the product view and the floating WhatsApp button (`js/layout.js`).

## Shopping features

- Product view with front and back pictures, colours, sizes, quantity, name and number on jerseys, and a WhatsApp enquiry button.
- **Ready to buy**, **Made to order** and **Ordered for you** labels on every product.
- **Official licensed** label for genuine club and national team shirts. Those are ordered through authorised suppliers; never list copies under them.
- Team and bulk prices applied automatically in the cart (set in `BULK_TIERS`).
- **Football jerseys by competition**: pick a competition, a team and a kit, then a size, name and number, and add it to the cart. Club and national team shirts are genuine licensed products ordered for the customer.
- Product photos live in `img/products/`; set `image` on a product in `data.js` to use one.
- Background and section photos (stadiums, players, balls, gym) are free Unsplash photos listed in `PHOTOS` in `data.js`. Replace any of them with your own pictures.
- The cart is kept in the visitor's browser and checks minimum quantities before ordering.

## Run locally

```
npx serve .
```

Or open the folder through any static file server.

## Edit content

Everything you would normally change is in [`js/data.js`](js/data.js):

- `SITE`: the WhatsApp number, phone and location.
- `DIVISIONS`, `BRAND_SERVICES`, `CUSTOMS_SERVICES`: division and service text.
- `CATEGORIES`, `COLLECTIONS`: shop categories and shop-by-team collections.
- `PRODUCTS`: name, price in KES, minimum quantity, status, colours, sizes and description.
- `BULK_TIERS`: team and bulk discounts.
- `FAQS`: questions and answers per division.
- `PROJECTS` and `REVIEWS`: photos of finished work and genuine customer reviews. The section on the home page appears once you add some.

### Product photos

Product pictures are drawn in `js/art.js` so they take the colour a customer picks. To use a real photo, add `image: "img/products/name.jpg"` (and optionally `imageBack`) to the product in `data.js`.

## Not built yet

These are planned next steps and are not part of this site yet: M-Pesa and card checkout, customer accounts and order tracking, a business and wholesale portal, a shopping assistant, and automated shipment tracking.

## Deploy

Deploy the folder as a static site on Vercel, Netlify or GitHub Pages. No settings are needed.
