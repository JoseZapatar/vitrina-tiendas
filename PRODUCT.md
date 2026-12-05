# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, both confirmed in the owner's brief:

- **Shoppers (the page's visitors):** customers of small shops in Nicaragua and Central America (eyewear, jewellery, accessories, but also bakeries, gifts, clothing, phones, corner stores), mostly on phones, arriving from the shop's Instagram, Facebook, TikTok or WhatsApp links. Their job: see what the shop sells and what it costs, then ask for a piece on WhatsApp.
- **The freelancer (the template's operator):** a web developer starting out, who sells the "Vitrina" package to those shops (any small shop, not only opticians or jewellers) for US$60–100 and must set up each new client in under an hour by editing one config file, one products file and the photos.

## Product Purpose

"Vitrina" is a reusable one-page storefront template that serves any small shop, not only opticians or jewellers (bakeries, gift and craft shops, clothing, phones, corner stores…). Each site is the facade of one neighbourhood shop: a painted sign with the name and WhatsApp button, a metal shutter in the brand colour that rises with scroll, a glass shop window with up to 12–15 products (photo, name, price lettered in vinyl, optional tag Nuevo / Agotado / Oferta with struck price), a door sign "Abierto ahora / Cerrado" computed from the opening hours, "Sobre nosotros" and contact (address with Google Maps link, hours, social links), and the pavement as footer. Every product has a «Lo quiero» button that opens WhatsApp (wa.me) with a prefilled message naming the product and its price. Success: shoppers order through WhatsApp; the freelancer ships a professional, client-branded site per shop quickly.

## Positioning

Ordering is a WhatsApp conversation, not a checkout: the page is a shop window whose every item is one tap from talking to the owner. It must look professional and made for each shop, never like a generic or AI-made template.

## Operating Context

- One file per client (`cliente/config.ts`) sets business name, logo, brand colours, one of 3 font pairings (elegante, calida, moderna), WhatsApp number, currency, social links, address, hours and texts; `cliente/productos.ts` and `cliente/fotos/` hold the products.
- The design must adapt by itself to each brand's colours while keeping WCAG AA contrast.
- Shoppers often use mid-range Android phones on prepaid mobile data.

## Capabilities and Constraints

- Static Astro site, images optimised with astro:assets, published on Netlify with security headers; strict CSP (`script-src 'self'; style-src 'self'`) with no inline scripts and no inline styles.
- JavaScript only as progressive enhancement, served from the site itself, never inline; the page reads and works completely without JS. JS adds smooth scrolling (Lenis, also on touch, off with reduced motion), the open/closed door sign and the section rail.
- Closed scope for this package: no cart, admin panel, filters, search, online payments or per-product pages (those belong to pricier packages).
- Mobile-first, fast, basic SEO (title, description, og:image) and favicon.
- Copy is in Spanish.

## Brand Commitments

- The package name "Vitrina" (shop window).
- Each client's own name, logo and brand colours are binding for that client's site; the template itself has no fixed palette.

## Evidence on Hand

- The repository ships a FICTIONAL example client, «Casa Lucero» (eyewear and jewellery, Granada, Nicaragua, prices in US$), with code-generated illustrations standing in for product photos, clearly labelled as an example.
- No real client photographs, testimonials, customers or reviews exist yet; none may be invented.

## Product Principles

1. Every product is one tap from a WhatsApp conversation with the owner.
2. Each site must read as that shop's own, never as a template.
3. Reuse beats customisation: a new client is configuration, not code.
4. Fast and legible on a cheap phone on mobile data.
5. Accessible contrast for any brand colour.

## Accessibility & Inclusion

WCAG 2.x AA contrast for every brand colour, enforced at build time.
