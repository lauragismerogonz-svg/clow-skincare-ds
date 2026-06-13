/* global React, Icon, Button, Price, Eyebrow, ProductTile, ProductCard, Section, TrustStrip */

/* Lightweight per-category editorial copy (brand voice: "tu", sensorial) */
const PDP_COPY = {
  'Démaquillants & Nettoyants': { tag: 'Nettoyage', desc: "Une première étape qui démaquille en douceur sans dessécher. La peau reste souple, jamais tiraillée — la base d'une routine qui fonctionne.", uses: ['Matin & soir, sur peau sèche', 'Émulsionner puis rincer à l\'eau tiède', 'Première étape du double nettoyage'] },
  Lotions: { tag: 'Hydratation', desc: "Une lotion qui prépare la peau à recevoir tes soins. Elle réhydrate, lisse le grain et booste l'éclat dès la première couche.", uses: ['Après le nettoyage', 'Tapoter du bout des doigts', 'Superposer 2–3 couches pour plus d\'effet'] },
  'Ampoules & Sérums': { tag: 'Concentré actif', desc: "Un concentré d'actifs ciblés qui travaille en profondeur. Quelques gouttes suffisent pour transformer la texture et l'éclat de ta peau.", uses: ['Après la lotion, avant la crème', '3–4 gouttes sur le visage', 'Matin et/ou soir selon l\'actif'] },
  'Crèmes': { tag: 'Soin & barrière', desc: "Une crème qui scelle l'hydratation et renforce la barrière cutanée. Le geste final qui garde ta peau confortable toute la journée.", uses: ['Dernière étape de soin', 'Réchauffer entre les mains', 'Insister sur les zones sèches'] },
  Solaires: { tag: 'Protection SPF', desc: "Une protection solaire qui ne laisse aucune trace blanche ni effet collant. Le soin anti-âge le plus important de ta routine — tous les jours.", uses: ['Dernière étape du matin', 'Appliquer généreusement', 'Renouveler toutes les 2h au soleil'] },
  'Gommages & Masques': { tag: 'Soin intensif', desc: "Un boost intensif pour une peau repulpée et lumineuse. Le rendez-vous cocooning qui fait toute la différence.", uses: ['1–3 fois par semaine', 'Sur peau propre', 'Profiter du temps de pose'] },
  Yeux: { tag: 'Contour des yeux', desc: "Un soin dédié à la zone la plus fragile du visage. Défatigue, lisse et illumine le regard dès le matin.", uses: ['Matin et soir', 'Tapoter avec l\'annulaire', 'Du coin interne vers l\'extérieur'] },
  'Lèvres': { tag: 'Soin des lèvres', desc: "Des lèvres nourries, repulpées et délicatement teintées. Le petit geste réconfortant qu'on garde toujours à portée.", uses: ['À tout moment de la journée', 'En masque de nuit généreux', 'Réappliquer selon l\'envie'] },
  'Soins ciblés': { tag: 'SOS imperfections', desc: "Une action ciblée sur les imperfections, là où il faut, quand il faut. Discret, efficace, et ta peau te remercie.", uses: ['Sur imperfection propre et sèche', 'Laisser poser plusieurs heures', 'Idéal la nuit'] },
  Teint: { tag: 'Base & teint', desc: "Une base qui lisse, unifie et fait tenir le maquillage. La transition parfaite entre soin et make-up.", uses: ['Après la protection solaire', 'Avant le fond de teint', 'Une noisette suffit'] },
  Cheveux: { tag: 'Soin capillaire', desc: "Le soin culte venu du Japon pour des cheveux profondément nourris, doux et brillants dès la première utilisation.", uses: ['Sur cheveux essorés', 'Laisser poser 3–5 minutes', '1–2 fois par semaine'] },
};

function Stars({ n = 5, size = 16 }) {
  const star = 'M12 2.6l2.6 5.5 6 .8-4.4 4.2 1.1 6L12 16.9 6.7 19.1l1.1-6L3.4 8.9l6-.8z';
  return <span style={{ display: 'inline-flex', gap: 2 }}>{[0, 1, 2, 3, 4].map((i) => (
    <svg key={i} viewBox="0 0 24 24" width={size} height={size} style={{ display: 'block' }}>
      <path d={star} fill={i < n ? 'var(--warning)' : 'var(--sand)'} />
    </svg>
  ))}</span>;
}

function Accordion({ title, children, open: openInit }) {
  const [open, setOpen] = React.useState(!!openInit);
  return (
    <div style={{ borderBottom: '1px solid var(--border)' }}>
      <button onClick={() => setOpen(!open)} style={{ width: '100%', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 2px', fontFamily: 'var(--font-sans)', fontSize: 14.5, fontWeight: 600, color: 'var(--fg-1)' }}>
        {title}<Icon name={open ? 'minus' : 'plus'} size={17} style={{ color: 'var(--mocha)' }} />
      </button>
      {open && <div style={{ padding: '0 2px 20px', fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: 1.65, color: 'var(--mocha)' }}>{children}</div>}
    </div>
  );
}

function PDP({ product, onNav, onAdd, onOpen }) {
  const p = product;
  const c = PDP_COPY[p.cat] || PDP_COPY['Ampoules & Sérums'];
  const [qty, setQty] = React.useState(1);
  const [shot, setShot] = React.useState(0);
  const pts = Math.round(parseFloat(p.now.replace('€', '').replace(',', '.')));
  const related = window.CLOW.PRODUCTS.filter((x) => x.cat === p.cat && x.id !== p.id).slice(0, 4);
  const fill = related.length < 4 ? window.CLOW.PRODUCTS.filter((x) => x.id !== p.id && !related.includes(x)).slice(0, 4 - related.length) : [];
  const recos = [...related, ...fill];
  // gallery: main packshot + 2 brand lifestyle photos as "in use"
  const lifestyle = ['ritual', 'mask'];

  return (
    <div style={{ background: 'var(--bg)' }}>
      {/* breadcrumb */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '20px 32px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--latte)' }}>
          <button onClick={() => onNav('home')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--mocha)', fontFamily: 'inherit', fontSize: 'inherit' }}>Accueil</button>
          <Icon name="chevron-right" size={13} />
          <button onClick={() => onNav('collection', { kind: 'cat', value: p.cat })} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--mocha)', fontFamily: 'inherit', fontSize: 'inherit' }}>{p.cat}</button>
          <Icon name="chevron-right" size={13} />
          <span style={{ color: 'var(--fg-2)' }}>{p.name}</span>
        </div>
      </div>

      {/* main */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '28px 32px 64px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56 }}>
        {/* gallery */}
        <div>
          <div style={{ position: 'sticky', top: 96 }}>
            <div style={{ borderRadius: 'var(--r-xl)', overflow: 'hidden', border: '1px solid var(--border)', background: shot === 0 ? 'var(--white)' : '#e6dccb', aspectRatio: '1', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {shot === 0
                ? <img src={window.CLOWPROD && window.CLOWPROD[p.pimg]} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '12%' }} />
                : <img src={window.CLOWIMG && window.CLOWIMG[lifestyle[shot - 1]]} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 14 }}>
              {[0, 1, 2].map((i) => (
                <button key={i} onClick={() => setShot(i)} style={{ width: 76, height: 76, borderRadius: 'var(--r-md)', overflow: 'hidden', cursor: 'pointer', padding: 0, background: i === 0 ? 'var(--white)' : '#e6dccb', border: '1.5px solid ' + (shot === i ? 'var(--espresso)' : 'var(--border)') }}>
                  {i === 0
                    ? <img src={window.CLOWPROD && window.CLOWPROD[p.pimg]} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '14%' }} />
                    : <img src={window.CLOWIMG && window.CLOWIMG[lifestyle[i - 1]]} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* info */}
        <div>
          <Eyebrow>{p.brand}</Eyebrow>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 'clamp(32px,3.4vw,46px)', lineHeight: 1.05, letterSpacing: '-0.02em', color: 'var(--espresso-deep)', margin: '10px 0 14px' }}>{p.name}</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
            <Stars n={5} /><span style={{ fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--latte)' }}>4,8 · 126 avis</span>
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: 12, fontWeight: 600, color: 'var(--c-glass)', background: 'var(--c-glass-tint)', padding: '4px 11px', borderRadius: 999 }}>{c.tag}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 22 }}>
            <Price now={p.now} was={p.was} size={26} />
            {p.was && <span style={{ fontFamily: 'var(--font-sans)', fontSize: 12, fontWeight: 700, color: '#fff', background: 'var(--sale)', padding: '4px 10px', borderRadius: 999 }}>PROMO</span>}
          </div>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 16, lineHeight: 1.65, color: 'var(--mocha)', margin: '0 0 26px', maxWidth: 440 }}>{c.desc}</p>

          {/* qty + add */}
          <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, border: '1.5px solid var(--border-strong)', borderRadius: 999, padding: '4px 14px' }}>
              <button onClick={() => setQty(Math.max(1, qty - 1))} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--mocha)', display: 'flex', padding: 4 }}><Icon name="minus" size={15} /></button>
              <span style={{ fontFamily: 'var(--font-sans)', fontSize: 15, fontWeight: 600, minWidth: 16, textAlign: 'center' }}>{qty}</span>
              <button onClick={() => setQty(qty + 1)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--mocha)', display: 'flex', padding: 4 }}><Icon name="plus" size={15} /></button>
            </div>
            <Button size="lg" onClick={() => onAdd && onAdd(p, qty)} style={{ flex: 1 }}>Ajouter au panier · {p.now}</Button>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--mocha)', marginBottom: 26 }}>
            <Icon name="sparkles" size={15} style={{ color: 'var(--espresso)' }} /> Gagne <b style={{ color: 'var(--espresso)' }}>&nbsp;{pts * qty} points</b>&nbsp;Clow Rewards avec cet achat.
          </div>

          {/* mini trust */}
          <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', padding: '16px 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', marginBottom: 8 }}>
            {[['truck', 'Expédié 1–2 jours'], ['badge-check', 'Authentique 🇰🇷'], ['gift', 'Échantillons offerts']].map(([ic, t]) => (
              <span key={t} style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-sans)', fontSize: 12.5, color: 'var(--mocha)' }}><Icon name={ic} size={16} style={{ color: 'var(--latte)' }} />{t}</span>
            ))}
          </div>

          {/* accordions */}
          <Accordion title="Comment l'utiliser" open={true}>
            <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6 }}>
              {c.uses.map((u) => <li key={u}>{u}</li>)}
            </ul>
          </Accordion>
          <Accordion title="Ingrédients clés">
            Formulé en Corée avec des actifs nettoyants et apaisants. Sans parfum agressif, testé dermatologiquement. La liste INCI complète figure sur l'emballage.
          </Accordion>
          <Accordion title="Livraison & retours">
            Expédition sous 1–2 jours ouvrés depuis l'UE. Échantillons offerts dès €39 d'achat. Retours sous 14 jours sur les produits non ouverts.
          </Accordion>
        </div>
      </div>

      {/* related */}
      <Section bg="var(--bg-alt)">
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <Eyebrow style={{ justifyContent: 'center' }}>Tu aimeras aussi</Eyebrow>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 38, color: 'var(--fg-1)', margin: '8px 0 0', letterSpacing: '-0.02em' }}>Complète ta routine</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 22 }}>
          {recos.map((r) => <ProductCard key={r.id} p={r} onAdd={onAdd} onOpen={onOpen} />)}
        </div>
      </Section>
    </div>
  );
}

Object.assign(window, { PDP });
