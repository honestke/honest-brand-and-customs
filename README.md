# Honest Brand & Customs

Website for a Kenyan business with two divisions:

- **Honest Brand**: custom apparel, corporate branding, large-format printing, engraving, stationery and personalised gifts, with a shop, cart and ordering on WhatsApp.
- **Honest Customs**: import, export, motor vehicle and transit clearing, air and sea freight, and delivery, with a quote request that opens in WhatsApp.

It is a static site (HTML, CSS and JavaScript) with no build step and no backend.

## Run locally

```
npx serve .
```

Or open `index.html` through any static file server.

## Edit content

Everything you would normally change is in [`js/data.js`](js/data.js):

- `SITE.whatsapp` and `SITE.phoneDisplay`: the contact number.
- `BRAND_SERVICES` and `CUSTOMS_SERVICES`: the service cards.
- `PRODUCTS`: shop items, prices in KES, minimum quantities and sizes.
- `FAQS`: questions and answers.

The cart is kept in the visitor's browser. Orders and quote requests are sent as a pre-filled WhatsApp message, so no payment or personal data is stored by the site.

## Deploy

Deploy the folder as a static site on Vercel, Netlify or GitHub Pages. No settings are needed.
