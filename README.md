# Atelier Maison — Static HTML Storefront

Pure HTML / CSS / JavaScript. No build step. Just open `index.html` in a browser, or upload to any web host (or use as a base for a Shopify theme).

## Files
- `index.html` — homepage (5 sections)
- `shop.html` — product listing with category filter
- `product.html` — product detail (uses `?id=handle`) with image zoom + custom image upload
- `account.html` — login / register / forgot password
- `about.html`, `contact.html`
- `css/styles.css` — all styles
- `js/main.js` — products data, cart logic (localStorage)
- `partials.js` — shared header / footer / cart & checkout drawers

## Features
- Sticky responsive header with mobile menu
- Persistent cart (localStorage) with slide-out drawer
- Slide-out checkout drawer (form stub — wire to Shopify Checkout later)
- Product image hover-zoom + click-to-enlarge lightbox
- "Upload your image" with preview (stored as base64; pass to Shopify as line-item property)
- 6 demo products across Living / Kitchen / Decor

## Shopify integration
- Replace `PRODUCTS` array in `js/main.js` with Storefront API data
- Wire checkout submit (`submitCheckout` in `js/main.js`) to Shopify Cart/Checkout API
- Pass `customImage` as a line-item property when adding to cart
