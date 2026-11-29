# Foody Store — Static Demo for GitHub Pages

Static, front-end-only demo of **Foody Store (متجر فودي)** — an Arabic (RTL) grocery and canned-food store. This demo is for preview only: no server, no PHP, no database, no real orders.

## Live preview (GitHub Pages)

1. Create a public repository, e.g. `foody-store-demo`.
2. Upload all files in this folder to the repository root (make sure `index.html` is at the root).
3. Go to **Settings → Pages → Build and deployment → Source: Deploy from a branch**, select `main` and `/ (root)`, then save.
4. Open the published URL, e.g. `https://<username>.github.io/foody-store-demo/`.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Home page: hero, live search, category filters, 28 products |
| `cart.html` | Full cart page (localStorage) |
| `checkout.html` | Demo checkout form — shows a fake order number, saves nothing |
| `style.css` | Store theme: Arabic RTL, food green + white, mobile responsive |
| `script.js` | All logic in the browser: products, search, filters, cart (localStorage) |
| `.nojekyll` | Tells GitHub Pages to serve files as-is |

## How the demo works

- Products, prices (EGP) and categories are hard-coded in `script.js` — the same 28 products as the full version.
- The cart lives only in the browser (`localStorage` key `foody_cart`).
- Delivery fee is 30 EGP, free for orders over 500 EGP.
- Checkout shows a fake order number (e.g. `FD-123456`) and clears the cart. Nothing is sent anywhere.

## Full version

The real store is a custom PHP + MySQL build (Hostinger shared hosting) with an admin panel, real orders and a database. This demo is only a visual/functional preview of that store.
