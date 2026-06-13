# Website UI Kit — Clow Storefront

A high-fidelity, interactive recreation of the Clow Skincare storefront, elevated from the live Shopify theme into the design system's warm editorial language.

## Run it
Open `index.html`. It's **self-contained** (tokens + components inlined) because this host blocks token-less same-origin subresource requests. Use the floating **Accueil / Quiz / Rewards** switcher (bottom) to move between the three core screens; the header logo, account icon and "Découvre ton type de peau" link also navigate.

## Screens
1. **Accueil (Home)** — sticky translucent header w/ mega-menus, hero, trust strip, routines grid (skin-concern colour-coded), Best Sellers, editorial ritual band, **38-product filterable catalogue** (12 categories), **5 packs** (real compositions + hero photos), quiz CTA band, **Carte cadeau** (amount selector), `@clowskincare_` Instagram strip, newsletter (−15%), espresso footer.
2. **Quiz** — 4-step skin-type quiz with progress, back-navigation, and a colour-shifting result screen that recommends products + the matching pack.
3. **PDP (product detail)** — click any product card (image or name) to open: sticky gallery (packshot + lifestyle thumbnails), brand, star rating, price/promo, qty stepper, points-earned line, trust badges, accordions (usage / ingredients / shipping), and a "Complète ta routine" related grid. Per-category editorial copy.
4. **Rewards (Account)** — loyalty dashboard: points balance, tier progress, welcome-offer code, ways to earn, redeemable rewards, order history.

Plus an interactive **cart drawer** (add-to-cart from any product card or PDP, qty steppers, free-sample progress bar, points-earned line). The bottom switcher jumps between Accueil / Quiz / Rewards; PDP opens from any product.

## Source files (modular — edit these, then re-inline into index.html)
| File | Exports |
|---|---|
| `data.jsx` | `window.CLOW` — PACKS, PRODUCTS (38, each tagged `cat`=1 of 6 boutique pages + `rt`=skin-concern routines), ROUTINES, NAV, CATS, GIFT, `recoFor()` (mini-routine per skin type), `routineIdByName()` |
| `components.jsx` | `Icon, Wordmark, Button, Eyebrow, Price, ProductTile, ProductCard, Section` |
| `Header.jsx` | `Header` (nav + mega-menus + cart icon), `CartDrawer` |
| `Home.jsx` | `Home, Footer, TrustStrip, Collection, GiftPage` (+ Hero, Routines, BestSellers, RitualBand, Catalogue, Packs, QuizBand, GiftCard, InstaStrip, Newsletter) |
| `Quiz.jsx` | `Quiz` (multi-step + result) |
| `PDP.jsx` | `PDP` (product detail page, per-category copy) |
| `Account.jsx` | `Account` (loyalty dashboard) |

> **Build note:** `index.html` is assembled from the files above with the design tokens + image registries (`assets/photo-data.js`, `assets/product-data.js`) inlined. If you change a `.jsx` source, re-inline it into `index.html` (each sits in its own `<script type="text/babel" data-src="…">` block). Icons are Lucide (CDN) with inline-SVG fallbacks for Instagram/TikTok/Pinterest/star. Product imagery uses real packshots + brand photography.
