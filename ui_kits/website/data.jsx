/* Catalogue data — sampled from clowskincare.com (prices in EUR, comma decimals) */
const PACKS = [
  { id: 'p-hydra', name: 'Pack Routine Hydratation', concern: 'Hydratation', color: 'var(--c-hydra)', tintv: 'var(--c-hydra-tint)', now: '€40,95', was: '€50,95', pimg: 'packHydra',
    contents: ['Torriden Dive-In Low Molecular HA Serum', 'Torriden Dive-In Low Molecular HA Cream', 'Torriden Dive-In Low Molecular HA Mask'] },
  { id: 'p-age', name: 'Pack Anti-Aging', concern: 'Anti-Âge', color: 'var(--c-age)', tintv: 'var(--c-age-tint)', now: '€49,95', was: '€59,95', pimg: 'packAge',
    contents: ['AXIS-Y Vegan Collagen Eye Serum', 'Celimax The Vita-A Retinal Shot Booster', 'Centellian 24 Madeca Cream Time Reverse'] },
  { id: 'p-sens', name: 'Pack Peau Sensible', concern: 'Peau Sensible', color: 'var(--c-sensitive)', tintv: 'var(--c-sens-tint)', now: '€69,95', was: '€79,95', pimg: 'packSens',
    contents: ['Skinfood Carrot Carotene Calming Water Pad', 'Aestura Atobarrier 365 Cream', 'SKIN1004 Madagascar Centella Ampoule'] },
  { id: 'p-imp', name: 'Pack Anti-Imperfections', concern: 'Anti-imperfections', color: 'var(--c-pores)', tintv: 'var(--c-pores-tint)', now: '€75,95', was: '€85,95', pimg: 'packImp',
    contents: ['Anua Heartleaf Pore Control Cleansing Oil', 'Dr. Althea 345 Relief Cream', 'Mary&May Niacinamide + Chaenomeles Serum', 'Innisfree Super Volcanic Pore Clay Mask'] },
  { id: 'p-glass', name: 'Pack Glass Skin', concern: 'Glass Skin', color: 'var(--c-glass)', tintv: 'var(--c-glass-tint)', now: '€79,95', was: '€89,95', pimg: 'packGlass',
    contents: ['AXIS-Y Glass Skin Duo Set', 'Anua Rice 70 Glow Milky Toner', 'Medicube Deep Vita C Capsule Cream'] },
];

/* Each product is filed into ONE product page (`cat`, one of the 6 boutique pages)
   and tagged with the skin-concern routines it belongs to (`rt`, routine ids).
   `rt` drives the quiz recommendations + the Routine collection pages. */
const PRODUCTS = [
  { id: 'pr1', brand: 'Round Lab', name: '1025 Dokdo Cleansing Oil', now: '€23,95', was: '€26,95', pimg: 'rloil', cat: 'Démaquillants & Nettoyants', rt: ['r-hydra', 'r-sens', 'r-glass'] },
  { id: 'pr2', brand: 'Anua', name: 'Heartleaf Cleansing Oil', now: '€19,95', was: null, pimg: 'anuaoil', cat: 'Démaquillants & Nettoyants', rt: ['r-imp', 'r-glass'] },
  { id: 'pr3', brand: 'Torriden', name: 'Dive-In Low Molecular HA Serum', now: '€23,95', was: null, pimg: 'torr', cat: 'Ampoules & Sérums', rt: ['r-hydra', 'r-glass', 'r-sens'] },
  { id: 'pr4', brand: 'Dr. Althea', name: '345 Relief Cream', now: '€25,95', was: null, pimg: 'althea', cat: 'Crèmes', rt: ['r-sens', 'r-imp', 'r-hydra'] },
  { id: 'pr5', brand: 'Anua', name: 'Azelaic Acid 10 Serum', now: '€26,95', was: '€27,95', pimg: 'azelaic', cat: 'Ampoules & Sérums', rt: ['r-imp', 'r-sens'] },
  { id: 'pr6', brand: 'Innisfree', name: 'Super Volcanic Pore Clay Mask', now: '€21,95', was: null, pimg: 'innis', cat: 'Gommages & Masques', rt: ['r-imp'] },
  { id: 'pr7', brand: 'Medicube', name: 'PDRN Pink Peptide Glow Serum', now: '€21,95', was: '€33,95', pimg: 'medicube', cat: 'Ampoules & Sérums', rt: ['r-age', 'r-glass'] },
  { id: 'pr8', brand: 'SKIN1004', name: 'Madagascar Centella Hyalu-Cica Cream', now: '€21,95', was: null, pimg: 'skin1004', cat: 'Crèmes', rt: ['r-sens', 'r-hydra'] },
  { id: 'pr9', brand: 'Purito', name: 'Centella Recovery Eye Cream', now: '€16,95', was: null, pimg: 'purito', cat: 'Crèmes', rt: ['r-age', 'r-sens'] },
  { id: 'pr10', brand: 'Arencia', name: 'Fresh Green Clay Mask', now: '€21,95', was: null, pimg: 'arenciamask', cat: 'Gommages & Masques', rt: ['r-imp'] },
  { id: 'pr11', brand: 'LANEIGE', name: 'Lip Sleeping Mask Berry', now: '€24,95', was: null, pimg: 'liplaneige', cat: 'Lèvres', rt: [] },
  { id: 'pr12', brand: 'Round Lab', name: 'Birch Juice Moisturizing Pad', now: '€23,95', was: '€26,95', pimg: 'birchpad', cat: 'Lotions', rt: ['r-hydra', 'r-glass'] },
  { id: 'pr13', brand: 'Torriden', name: 'Dive-In Low Molecular HA Soothing Cream', now: '€22,95', was: null, pimg: 'torrcream', cat: 'Crèmes', rt: ['r-hydra', 'r-sens', 'r-glass'] },
  { id: 'pr14', brand: 'VT Cosmetics', name: 'Reedle Shot 100', now: '€31,95', was: null, pimg: 'vtreedle', cat: 'Ampoules & Sérums', rt: ['r-glass', 'r-age', 'r-imp'] },
  { id: 'pr15', brand: 'SKIN1004', name: 'Hyalu-Cica Brightening Toner', now: '€20,95', was: null, pimg: 's1004toner', cat: 'Lotions', rt: ['r-glass', 'r-hydra', 'r-sens'] },
  { id: 'pr16', brand: 'AXIS-Y', name: 'PHA Resurfacing Glow Peel', now: '€19,95', was: null, pimg: 'axispeel', cat: 'Gommages & Masques', rt: ['r-imp', 'r-glass'] },
  { id: 'pr17', brand: 'Aestura', name: 'Atobarrier 365 Cream', now: '€37,95', was: null, pimg: 'atobarrier', cat: 'Crèmes', rt: ['r-hydra', 'r-sens'] },
  { id: 'pr18', brand: 'Celimax', name: 'The Vita-A Retinal Shot Booster', now: '€19,95', was: '€34,95', pimg: 'celimax', cat: 'Ampoules & Sérums', rt: ['r-age'] },
  { id: 'pr19', brand: 'Centellian 24', name: 'Madeca Cream Time Reverse', now: '€20,95', was: null, pimg: 'madeca', cat: 'Crèmes', rt: ['r-age', 'r-sens'] },
  { id: 'pr20', brand: 'LANEIGE', name: 'Water Sleeping Mask', now: '€26,95', was: null, pimg: 'watermask', cat: 'Gommages & Masques', rt: ['r-hydra', 'r-glass'] },
  { id: 'pr21', brand: 'Numbuzin', name: 'No.5+ Vitamin-Niacinamide Pads', now: '€22,95', was: null, pimg: 'numbu5', cat: 'Lotions', rt: ['r-glass', 'r-imp'] },
  { id: 'pr22', brand: 'LANEIGE', name: 'Lip Glowy Balm · Milky Way', now: '€19,95', was: null, pimg: 'lipmilky', cat: 'Lèvres', rt: [] },
  { id: 'pr23', brand: 'LANEIGE', name: 'Lip Glowy Balm · Pink Supernova', now: '€19,95', was: null, pimg: 'lippink', cat: 'Lèvres', rt: [] },
  { id: 'pr24', brand: 'AXIS-Y', name: 'Glass Skin Duo Set', now: '€30,95', was: '€42,95', pimg: 'axisduo', cat: 'Ampoules & Sérums', rt: ['r-glass', 'r-hydra'] },
  { id: 'pr25', brand: 'Yunjac', name: 'Skin Perfecting Protective Base Prep', now: '€29,95', was: null, pimg: 'yunjac', cat: 'Teint', rt: [] },
  { id: 'pr26', brand: 'Skinfood', name: 'Carrot Carotene Calming Water Pad', now: '€25,95', was: null, pimg: 'carrotpad', cat: 'Lotions', rt: ['r-sens', 'r-hydra'] },
  { id: 'pr27', brand: 'Shiseido Fino', name: 'Premium Touch Shampoo', now: '€25,95', was: null, pimg: 'finoShampoo', cat: 'Cheveux', rt: [] },
  { id: 'pr28', brand: 'Shiseido Fino', name: 'Premium Touch Hair Mask', now: '€21,95', was: null, pimg: 'finoMask', cat: 'Cheveux', rt: [] },
  { id: 'pr29', brand: 'AXIS-Y', name: 'Vegan Collagen Eye Serum', now: '€18,95', was: null, pimg: 'axisYeye', cat: 'Ampoules & Sérums', rt: ['r-age'] },
  { id: 'pr30', brand: 'SKIN1004', name: 'Madagascar Centella Water-Fit Sun Serum SPF50', now: '€19,95', was: null, pimg: 's1004sun', cat: 'Solaires', rt: ['r-glass', 'r-sens', 'r-hydra', 'r-age', 'r-imp'] },
  { id: 'pr31', brand: 'Some By Mi', name: 'Micro Pin Spot Patch', now: '€9,95', was: null, pimg: 'somebymi', cat: 'Gommages & Masques', rt: ['r-imp'] },
  { id: 'pr32', brand: 'Goodal', name: 'Green Tangerine Vita-C Eye Gel Patch', now: '€21,95', was: null, pimg: 'goodaleye', cat: 'Gommages & Masques', rt: ['r-glass', 'r-age'] },
  { id: 'pr33', brand: 'Torriden', name: 'Dive-In Low Molecular HA Mask (à la pièce)', now: '€3,95', was: null, pimg: 'torrmask', cat: 'Gommages & Masques', rt: ['r-hydra', 'r-glass'] },
  { id: 'pr34', brand: 'Beplain', name: 'Red Bean Collagen Pack To Foam Cleanser', now: '€25,95', was: null, pimg: 'beplain', cat: 'Démaquillants & Nettoyants', rt: ['r-hydra', 'r-sens'] },
  { id: 'pr35', brand: 'Pyunkang Yul', name: 'ACNE Spot Patch Super Thin', now: '€3,95', was: null, pimg: 'pyunkang', cat: 'Gommages & Masques', rt: ['r-imp'] },
  { id: 'pr36', brand: 'Mixsoon', name: 'Cica-Hyal Hydrogel Eye Patch', now: '€25,95', was: null, pimg: 'mixsooneye', cat: 'Gommages & Masques', rt: ['r-hydra', 'r-sens', 'r-age'] },
  { id: 'pr37', brand: 'Torriden', name: 'Dive-In Low Molecular HA Soothing Cream (Jar)', now: '€22,95', was: null, pimg: 'torrsoothe', cat: 'Crèmes', rt: ['r-hydra', 'r-sens'] },
  { id: 'pr38', brand: 'PoreXsome', name: 'ReDRN Exosome Ampoule', now: '€54,95', was: null, pimg: 'porexsome', cat: 'Ampoules & Sérums', rt: ['r-age', 'r-glass'] },
  { id: 'pr39', brand: 'SKIN1004', name: 'Madagascar Centella Asiatica Ampoule 55ml', now: '€15,95', was: '€31,95', pimg: 's1004amp55', cat: 'Ampoules & Sérums', rt: ['r-sens', 'r-hydra', 'r-glass'] },
  { id: 'pr40', brand: 'SKIN1004', name: 'Madagascar Centella Asiatica Ampoule 100ml', now: '€24,95', was: '€48,95', pimg: 's1004amp100', cat: 'Ampoules & Sérums', rt: ['r-sens', 'r-hydra', 'r-glass'] },
  { id: 'pr41', brand: 'VT Cosmetics', name: 'Reedle Shot 300 Mask', now: '€5,95', was: null, pimg: 'vtreedle300', cat: 'Gommages & Masques', rt: ['r-age', 'r-glass', 'r-imp'] },
  { id: 'pr42', brand: 'Medicube', name: 'PDRN Pink Peptide Eye Cream', now: '€20,95', was: '€41,95', pimg: 'medicubeEye', cat: 'Crèmes', rt: ['r-age', 'r-glass'] },
  { id: 'pr43', brand: 'Round Lab', name: 'Birch Juice Hand Cream', now: '€11,95', was: null, pimg: 'rlhand', cat: 'Crèmes', rt: ['r-hydra'] },
  { id: 'pr44', brand: 'Round Lab', name: 'Birch Juice Moisturizing Sun Cream SPF50+ PA++++', now: '€24,95', was: null, pimg: 'rlsun', cat: 'Solaires', rt: ['r-hydra', 'r-sens', 'r-glass'] },
  { id: 'pr45', brand: 'Mixsoon', name: 'Glacier Water Hyaluronic Acid Serum', now: '€19,95', was: null, pimg: 'mixsoonHA', cat: 'Ampoules & Sérums', rt: ['r-hydra', 'r-glass', 'r-sens'] },
  { id: 'pr46', brand: 'Numbuzin', name: 'No.3 Super Glowing Essence Toner', now: '€19,95', was: '€28,95', pimg: 'numbu3', cat: 'Lotions', rt: ['r-glass', 'r-hydra'] },
  { id: 'pr47', brand: 'Mary&May', name: 'Niacinamide + Chaenomeles Sinensis Serum', now: '€16,95', was: null, pimg: 'marymay', cat: 'Ampoules & Sérums', rt: ['r-imp', 'r-glass'] },
  { id: 'pr48', brand: 'ilso', name: 'Natural Mild Clear Nose Pack', now: '€14,95', was: null, pimg: 'ilsoNose', cat: 'Gommages & Masques', rt: ['r-imp'] },
];

/* The 6 boutique product pages (in nav order). 'Tous' is the catch-all grid. */
const CATS = ['Tous', 'Démaquillants & Nettoyants', 'Lotions', 'Ampoules & Sérums', 'Crèmes', 'Solaires', 'Gommages & Masques', 'Lèvres', 'Cheveux', 'Teint'];

const ROUTINES = [
  { id: 'r-hydra', name: 'Hydratation', sub: 'Peaux sèches & déshydratées', color: 'var(--c-hydra)', tintv: 'var(--c-hydra-tint)', fg: '#3f6068' },
  { id: 'r-imp', name: 'Anti-imperfections & Pores', sub: 'Imperfections, pores dilatés', color: 'var(--c-pores)', tintv: 'var(--c-pores-tint)', fg: '#4f5e3a' },
  { id: 'r-age', name: 'Anti-Âge', sub: 'Fermeté & ridules', color: 'var(--c-age)', tintv: 'var(--c-age-tint)', fg: '#7a4d5c' },
  { id: 'r-glass', name: 'Glass Skin', sub: 'Éclat dewy, peau de verre', color: 'var(--c-glass)', tintv: 'var(--c-glass-tint)', fg: '#5a5680' },
  { id: 'r-sens', name: 'Peau Sensible', sub: 'Apaise & renforce la barrière', color: 'var(--c-sensitive)', tintv: 'var(--c-sens-tint)', fg: '#9a5d50' },
];

const NAV = [
  { label: 'Best Sellers' },
  { label: 'Routine', sub: ['Hydratation', 'Anti-imperfections & Pores', 'Anti-Âge', 'Glass Skin', 'Peau Sensible'] },
  { label: 'Produits', sub: ['Démaquillants & Nettoyants', 'Lotions', 'Ampoules & Sérums', 'Crèmes', 'Solaires', 'Gommages & Masques', 'Lèvres', 'Cheveux', 'Teint'] },
  { label: 'Découvre ton type de peau', cta: true },
  { label: 'Carte cadeau' },
];

/* Carte cadeau — its own catalogue entry, lives on the Carte cadeau page only. */
const GIFT = { id: 'giftcard', brand: 'Clow Skincare', name: 'Carte cadeau Clow', pimg: 'giftcard', amounts: ['\u20ac25', '\u20ac50', '\u20ac75', '\u20ac100'] };

/* Builds a mini-routine (cleanser \u2192 lotion/s\u00e9rum \u2192 cr\u00e8me) for a given routine id. */
function recoFor(rid, n = 3) {
  const inR = PRODUCTS.filter((p) => (p.rt || []).includes(rid));
  const order = ['D\u00e9maquillants & Nettoyants', 'Lotions', 'Ampoules & S\u00e9rums', 'Cr\u00e8mes', 'Gommages & Masques', 'Solaires'];
  const pick = [];
  order.forEach((c) => { const m = inR.find((p) => p.cat === c && !pick.includes(p)); if (m) pick.push(m); });
  inR.forEach((p) => { if (pick.length < n && !pick.includes(p)) pick.push(p); });
  return pick.slice(0, n);
}

/* Map a routine display name (from NAV) to its routine id. */
function routineIdByName(name) { const r = ROUTINES.find((x) => x.name === name); return r ? r.id : null; }

window.CLOW = { PACKS, PRODUCTS, ROUTINES, NAV, CATS, GIFT, recoFor, routineIdByName };
