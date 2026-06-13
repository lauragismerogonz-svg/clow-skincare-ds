# Shopify — Import & Connexion

Ce dossier contient les fichiers prêts à importer dans ton admin Shopify pour synchroniser le catalogue Clow.

## Fichiers

| Fichier | Usage |
|---|---|
| `products-clow.csv` | **48 produits + 5 coffrets** au format Shopify Products CSV. À importer via *Shopify Admin → Produits → Importer*. |
| `products-clow.json` | Catalogue brut (produits, packs, prix). Pour scripts custom ou Storefront API. |

## Importer dans Shopify (méthode CSV — recommandée)

1. Ouvre **Shopify Admin → Produits → Importer**.
2. Glisse `products-clow.csv` dans la zone d'upload.
3. Coche **« Remplacer les produits existants avec le même handle »** si tu veux mettre à jour des produits déjà créés (le `Handle` est généré à partir de `brand + name`).
4. Lance l'import. Shopify te renvoie un récap.
5. Avant publication, **vérifie les prix** (voir section ci-dessous) et **remplace les images** : le CSV pointe sur des URLs `/cdn/shop/files/<key>.jpg` que tu dois soit (a) uploader manuellement dans *Settings → Files*, soit (b) corriger pour pointer vers tes URLs CDN existantes.

## Connecter le mock à ton Shopify live (Storefront API)

Si tu préfères que la maquette tire les vraies données de ton Shopify (prix, stock, images), il me faut :

1. **Le domaine Shopify** : ex. `clowskincare.myshopify.com`
2. **Un token Storefront API public** :
   - Admin → Apps → *Develop apps* → Create app *"Clow Mock Sync"*
   - *Configuration → Storefront API access scopes* : coche `unauthenticated_read_product_listings`, `unauthenticated_read_product_inventory`
   - *API credentials* → copie le **Storefront access token**

Colle-moi ces deux infos et je remplace `window.CLOW` dans le mock par un fetch Storefront API → la maquette devient miroir live du store.

## Prix — à vérifier

Les prix dans le CSV sont basés sur les prix actuels de la maquette. **Envoie-moi un tableau corrigé** (CSV, Notes, ou texte) au format :

```
brand, name, prix, prix barré (optionnel)
SKIN1004, Madagascar Centella Asiatica Ampoule 55ml, 28.95, 32.95
Torriden, Dive-In Low Molecular HA Serum, 19.95, 22.95
…
```

…et je propage en une passe sur tout le catalogue (maquette + CSV).

## Aller plus loin

- **Thème Liquid** : je peux générer un thème Shopify miroir de la maquette (Home + PDP + Quiz custom block) — dis-le-moi.
- **Webhook stock** : on peut câbler un webhook `inventory_levels/update` vers une fonction qui maintient le mock à jour côté Storefront API.
