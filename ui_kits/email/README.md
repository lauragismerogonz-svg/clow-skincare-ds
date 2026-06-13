# Email Flows UI Kit — Clow

Branded, on-system email templates for the full customer lifecycle — the "bon flux d'emails" the brief asks for. Rendered inside a faux email-client so you can preview the whole flow.

## Run it
Open `index.html`. **Self-contained** (tokens + components inlined). Click any message in the left **Flux d'e-mails** rail to preview it.

## The flow (11 emails)
**Transactional & onboarding**
1. **Bienvenue −15%** — welcome + `BIENVENUE15` code, nudges the quiz. *(on sign-up)*
2. **Routine (quiz)** — post-quiz personalised routine, 4 numbered steps + matching pack upsell.
3. **Panier abandonné** — abandoned-cart reminder with line items, subtotal, free-sample nudge.
4. **Confirmation** — order confirmation with totals, applied discount, points earned.
5. **Expédition** — shipping confirmation with a 4-step delivery tracker.

**Lifecycle & retention**
6. **Points fidélité** — rewards/points update with progress + ways to earn.
7. **Anniversaire** — birthday gift: `JOYEUX20` + 100 pts.
8. **Win-back** — lapsed-customer comeback offer (−20%, `TUNOUSMANQUES`) over a lifestyle banner.
9. **Réassort / replenishment** — "bientôt à court ?" one-click reorder of a previously-bought product.
10. **Avis produit** — post-delivery review request with a star widget (+20 pts).
11. **Retour en stock** — back-in-stock alert with the product packshot + price.

## Source files
| File | Exports |
|---|---|
| `components.jsx` | `Icon, EHeader, ENav, EBtn, EH1, EP, EEyebrow, ETile, EProductRow, EFooter, EmailShell` — the 600px branded shell + primitives |
| `emails.jsx` | The 6 templates + `window.EMAILS` (id, label, subject, Comp) |

> **Important — these are *design mockups*, not send-ready HTML.** Production marketing emails must use table-based layout with fully inline styles and web-safe fallbacks for Outlook/Gmail. Use these as the visual spec; hand them to your ESP (Klaviyo / Shopify Email / Omnisend) to rebuild as MJML or table HTML. Webfonts degrade to system serif/sans in many clients — keep that in mind.
>
> Build note: `index.html` is assembled from the sources with tokens inlined; edit the `.jsx` then re-inline. Icons are Lucide (CDN) — brand glyphs (Instagram/TikTok) use neutral stand-ins since Lucide dropped logo icons.
