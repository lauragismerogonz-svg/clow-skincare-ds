---
name: clow-design
description: Use this skill to generate well-branded interfaces and assets for Clow Skincare (clowskincare.com), a French-language K-beauty e-commerce boutique — either for production or throwaway prototypes/mocks/emails. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

# Clow Skincare — Design Skill

Read **`README.md`** first — it holds the full brand context (warm editorial K-beauty), content & visual foundations, iconography, and an index of every file. Then explore the other files:

- **`colors_and_type.css`** — import this for all design tokens (warm espresso/cream palette, dusty skin-concern accents, type scale, spacing, radii, warm shadows, motion). Everything keys off these CSS vars.
- **`preview/`** — small cards specimen-ing each part of the system (colour, type, spacing, components).
- **`ui_kits/website/`** — storefront recreation (homepage, skin quiz, loyalty/rewards, cart) as modular JSX + a self-contained `index.html`.
- **`ui_kits/email/`** — the 6-email lifecycle flow (welcome −15%, routine, abandoned cart, order, shipping, rewards).
- **`assets/`** — the Clow logo. **`fonts/`** — font notes (Google Fonts substitutions — flag this).

## How to work
- **Visual artifacts** (slides, mocks, landing pages, throwaway prototypes, email designs): copy the assets/components you need out into new **self-contained HTML files** for the user to view. ⚠️ This host blocks token-less same-origin subresource requests, so **inline the tokens from `colors_and_type.css` into a `<style>` block and inline component/JSX code directly** rather than linking/`src`-ing local files. (See how `ui_kits/*/index.html` are built.) Reference images as data-URIs.
- **Production code**: copy assets and read the rules here to design natively in the brand.

## Brand guardrails (the essentials)
- **Voice:** French, informal **"tu"**, warm, sensorial, expert-friend. Essentially no emoji (rare 🇰🇷 only). European prices (`€14,95`).
- **Colour:** espresso `#51361f` / deep `#2e1d0e` on cream `#f2f1ec`; one dusty pastel per skin concern; warm-shifted semantics. Avoid cool blues, purple gradients, pure black/white clinical looks.
- **Type:** Cormorant Garamond (display serif) for emotional headlines, Hanken Grotesk for everything functional, Noto Sans KR for Hangul.
- **Feel:** quiet-luxury apothecary — generous cream whitespace, soft warm shadows, hairline sand borders, restrained fade/rise motion. Lucide line icons. Real product photography (placeholders/image-slots in mocks).

If invoked without guidance, ask what the user wants to build, ask a few focused questions, then act as an expert Clow designer — output HTML artifacts **or** production code as the need dictates.
