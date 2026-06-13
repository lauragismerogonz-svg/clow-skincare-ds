# Contributing — Clow Skincare Design System

Bienvenue ! Ce design system est la source de vérité pour toutes les interfaces Clow (site, emails, supports marketing).

## Structure

```
.
├── README.md                  # Documentation du système (fondations, voix, etc.)
├── colors_and_type.css        # Tokens (couleurs, type, spacing, radii, ombres)
├── SKILL.md                   # Manifeste pour utilisation comme skill Claude
├── assets/                    # Logo, photos brand, packshots produits
├── fonts/                     # Notes sur les webfonts utilisés
├── preview/                   # Cartes HTML qui peuplent l'onglet Design System
├── ui_kits/
│   ├── website/               # Kit storefront (home, PDP, quiz, panier, compte)
│   └── email/                 # Kit emails (welcome, commande, abandon, récompenses)
├── seo/                       # Playbook SEO + pages catégories
└── shopify/                   # Exports / audits catalogue Shopify
```

## Conventions

- **Tokens d'abord.** Toute couleur, taille de texte ou espacement doit venir de `colors_and_type.css`. Pas de valeurs en dur.
- **Style éditorial chaleureux.** Espresso `#51361f` sur crème `#f2f1ec`. Cormorant Garamond pour les titres, Hanken Grotesk pour l'UI.
- **Copy en français, tutoiement.** Jamais "vous" en marketing.
- **Pas de bleu froid, pas d'emoji** (sauf 🇰🇷 rare).

## Workflow

1. Modifiez les `.jsx` sources dans `ui_kits/*/`
2. Re-inlinez dans `index.html` (l'environnement bloque les sous-requêtes sans token)
3. Mettez à jour les cartes dans `preview/` si vous touchez aux fondations
4. Ouvrez une PR avec captures avant/après

## Caveats actuels

Voir la section **Caveats** du `README.md` — notamment la substitution de fonts (Cormorant Garamond ≈ wordmark réel) et l'utilisation de Lucide comme stand-in pour les icônes inline du thème Shopify.
