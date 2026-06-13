# Fonts

Clow's type is loaded from **Google Fonts** (see the `@import` at the top of `../colors_and_type.css`). No binaries are bundled here yet.

| Role | Family | Why |
|---|---|---|
| Display / headlines | **Cormorant Garamond** | Closest free match to the "Clow" wordmark — a refined high-contrast Garalde serif. |
| UI / body | **Hanken Grotesk** | Warm humanist grotesque; clean for commerce UI without feeling techy. |
| Korean (Hangul) | **Noto Sans KR** | Covers 스킨케어 and any Korean accents. |
| Mono (rare) | system `ui-monospace` | Order numbers / codes. |

## ⚠️ Substitution flag — please confirm
These are **stand-ins**. The actual wordmark may use a specific licensed serif. **If you have the real brand fonts, send the files** (`.woff2`/`.ttf`) and we'll:
1. drop them in this folder,
2. swap the `@import` for a local `@font-face`,
3. pin the wordmark so "Clow" matches the logo exactly.

For production you'll also want the fonts self-hosted (or via a licensed CDN) rather than relying on Google Fonts.
