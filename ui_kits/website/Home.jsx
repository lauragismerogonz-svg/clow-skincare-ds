/* global React, Icon, Wordmark, Button, Eyebrow, Price, ProductTile, ProductCard, Section */

/* ---------- Hero ---------- */
function Hero({ onNav }) {
  return (
    <section style={{ background: 'var(--bg)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center', minHeight: 560 }}>
        <div style={{ padding: '64px 0' }}>
          <Eyebrow>스킨케어 · K-beauty authentique</Eyebrow>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 'clamp(48px,6vw,82px)', lineHeight: 1.0, letterSpacing: '-0.02em', color: 'var(--espresso-deep)', margin: '18px 0 0' }}>
            Donne à ta peau<br />ce dont elle<br /><span style={{ fontStyle: 'italic' }}>a besoin.</span>
          </h1>
          <p style={{ fontSize: 18, lineHeight: 1.6, color: 'var(--mocha)', maxWidth: 440, margin: '24px 0 32px' }}>
            La skincare coréenne sélectionnée pour une peau saine et lumineuse. Des routines simples, pensées pour ton type de peau.
          </p>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <Button size="lg" onClick={() => onNav('quiz')}>Découvre ton type de peau</Button>
            <Button size="lg" variant="secondary" onClick={() => onNav('collection', { kind: 'routines-all' })}>Voir les routines</Button>
          </div>
        </div>
        <div style={{ position: 'relative', height: 480 }}>
          <div style={{ position: 'absolute', inset: 0, borderRadius: 'var(--r-xl)', overflow: 'hidden', boxShadow: 'var(--shadow-lg)', background: '#e6dccb' }}>
            <video
              src="../../assets/hero-clow.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster=""
              aria-label="Routine de skincare coréenne — Clow"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>
          <div style={{ position: 'absolute', bottom: -22, left: -26, background: 'var(--surface-2)', borderRadius: 16, boxShadow: 'var(--shadow-md)', padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ width: 42, height: 42, borderRadius: '50%', background: 'var(--c-glass-tint)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#5a5680' }}><Icon name="sparkles" size={20} /></span>
            <div><div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--fg-1)', lineHeight: 1.25 }}>Glass Skin · 5 étapes</div><div style={{ fontSize: 12, color: 'var(--latte)', lineHeight: 1.3 }}>Routine la plus aimée</div></div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Trust strip ---------- */
function TrustStrip() {
  const items = [
    ['truck', 'Expédition 1–2 jours'], ['badge-check', 'Authentique de Corée'],
    ['shield-check', 'Paiement sécurisé'], ['gift', 'Échantillons offerts'],
  ];
  return (
    <div style={{ background: 'var(--espresso)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '20px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 18, flexWrap: 'wrap', color: 'var(--fg-on-dark)' }}>
        {items.map(([ic, t]) => (
          <span key={t} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13.5, fontWeight: 500 }}>
            <Icon name={ic} size={20} style={{ color: 'var(--fg-on-dark-2)' }} />{t}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- Routines grid ---------- */
function Routines({ onNav }) {
  const R = window.CLOW.ROUTINES;
  return (
    <Section bg="var(--bg-alt)">
      <div style={{ textAlign: 'center', marginBottom: 40 }}>
        <Eyebrow style={{ justifyContent: 'center' }}>Par type de peau</Eyebrow>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 44, color: 'var(--fg-1)', margin: '10px 0 0', letterSpacing: '-0.02em' }}>Trouve ta routine</h2>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 16 }}>
        {R.map((r) => <RoutineCard key={r.id} r={r} onClick={() => onNav('collection', { kind: 'routine', value: r.id })} />)}
      </div>
    </Section>
  );
}
function RoutineCard({ r, onClick }) {
  const [h, setH] = React.useState(false);
  return (
    <button onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ textAlign: 'left', border: '1px solid var(--border)', cursor: 'pointer', background: r.tintv, borderRadius: 18, padding: 18, minHeight: 200,
        display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', position: 'relative', transform: h ? 'translateY(-4px)' : 'none',
        boxShadow: h ? 'var(--shadow-md)' : 'none', transition: 'all var(--dur) var(--ease-out)' }}>
      <span style={{ position: 'absolute', top: 16, left: 16, width: 30, height: 30, borderRadius: '50%', background: r.color }} />
      <Eyebrow color={r.fg} style={{ fontSize: 10.5 }}>Routine</Eyebrow>
      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 23, color: 'var(--espresso-deep)', lineHeight: 1.05, margin: '5px 0 4px' }}>{r.name}</div>
      <div style={{ fontSize: 12, color: 'var(--mocha)' }}>{r.sub}</div>
      <span style={{ position: 'absolute', bottom: 16, right: 16, color: r.fg, opacity: h ? 1 : 0.55, transition: 'all var(--dur)' }}><Icon name="arrow-right" size={18} /></span>
    </button>
  );
}

/* ---------- Best sellers ---------- */
function BestSellers({ onAdd, onOpen }) {
  const P = window.CLOW.PRODUCTS.slice(0, 4);
  return (
    <Section>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 32 }}>
        <div><Eyebrow>Les plus aimés</Eyebrow><h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 40, color: 'var(--fg-1)', margin: '8px 0 0', letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}>Best Sellers</h2></div>
        <Button variant="text">Tout voir <Icon name="arrow-right" size={16} /></Button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 22 }}>
        {P.map((p) => <ProductCard key={p.id} p={p} onAdd={onAdd} onOpen={onOpen} />)}
      </div>
    </Section>
  );
}

/* ---------- Packs (editorial split) ---------- */
function Packs({ onNav }) {
  const PK = window.CLOW.PACKS;
  return (
    <Section bg="var(--bg-alt)">
      <div style={{ textAlign: 'center', marginBottom: 40 }}>
        <Eyebrow style={{ justifyContent: 'center' }}>Coffrets routine</Eyebrow>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 44, color: 'var(--fg-1)', margin: '10px 0 8px', letterSpacing: '-0.02em' }}>Packs prêts à l'emploi</h2>
        <p style={{ color: 'var(--mocha)', maxWidth: 540, margin: '0 auto', fontSize: 16 }}>Des soins complémentaires qui travaillent en synergie pour hydrater, illuminer et sublimer ta peau.</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 22 }}>
        {PK.map((p, i) => <PackCard key={p.id} p={p} big={i === 0} onNav={onNav} />)}
      </div>
    </Section>
  );
}
function PackCard({ p, onNav }) {
  const [h, setH] = React.useState(false);
  const go = () => onNav && onNav('collection', { kind: 'pack', value: p.id });
  return (
    <div onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} onClick={go}
      style={{ cursor: 'pointer', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 18, overflow: 'hidden', boxShadow: h ? 'var(--shadow-md)' : 'var(--shadow-sm)', transition: 'all var(--dur) var(--ease-out)', transform: h ? 'translateY(-3px)' : 'none', display: 'flex', flexDirection: 'column' }}>
      <div style={{ position: 'relative' }}>
        <ProductTile label={p.name} ratio={1.35} radius={0} pimg={p.pimg} cover={true} tint={p.tintv}
          badge={<span style={{ position: 'absolute', top: 12, left: 12, background: 'var(--sale)', color: '#fff', fontSize: 10, fontWeight: 700, padding: '4px 10px', borderRadius: 999, letterSpacing: '.04em' }}>PROMOTION</span>} />
        <span style={{ position: 'absolute', top: 12, right: 12, background: p.color, color: '#fff', fontSize: 11, fontWeight: 600, padding: '4px 11px', borderRadius: 999, whiteSpace: 'nowrap' }}>{p.concern}</span>
      </div>
      <div style={{ padding: '16px 18px 20px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div style={{ fontSize: 12, color: 'var(--latte)', marginBottom: 4 }}>{p.contents.length} produits · routine complète</div>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 22, color: 'var(--fg-1)', lineHeight: 1.1, marginBottom: 10 }}>{p.name}</div>
        <ul style={{ listStyle: 'none', margin: '0 0 14px', padding: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
          {p.contents.map((it) => (
            <li key={it} style={{ display: 'flex', gap: 8, alignItems: 'flex-start', fontSize: 12.5, color: 'var(--mocha)', lineHeight: 1.35 }}>
              <span style={{ width: 5, height: 5, borderRadius: '50%', background: p.color, flex: 'none', marginTop: 6 }} />{it}
            </li>
          ))}
        </ul>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto' }}>
          <Price now={p.now} was={p.was} size={18} />
          <Button size="sm" variant="secondary" onClick={(e) => { e.stopPropagation(); go(); }}>Choisir</Button>
        </div>
      </div>
    </div>
  );
}

/* ---------- Editorial ritual band ---------- */
function RitualBand() {
  return (
    <section style={{ background: 'var(--bg)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0, alignItems: 'stretch', borderRadius: 'var(--r-xl)', overflow: 'hidden', boxShadow: 'var(--shadow-md)', margin: '24px 0' }}>
          <div style={{ minHeight: 440, background: '#e6dccb' }}>
            <img src={window.CLOWIMG && window.CLOWIMG.ritual} alt="Rituel Clow" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          </div>
          <div style={{ background: 'var(--bg-alt)', padding: '56px 52px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <Eyebrow>Le rituel Clow</Eyebrow>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 46, color: 'var(--espresso-deep)', letterSpacing: '-0.02em', lineHeight: 1.04, margin: '12px 0 0' }}>La K-beauty,<br /><span style={{ fontStyle: 'italic' }}>simplifiée.</span></h2>
            <p style={{ color: 'var(--mocha)', fontSize: 16.5, lineHeight: 1.65, margin: '18px 0 28px', maxWidth: 380 }}>Des gestes simples, des textures qu'on adore, des résultats qu'on voit. On sélectionne pour toi le meilleur de la Corée — tu n'as plus qu'à en profiter.</p>
            <div style={{ display: 'flex', gap: 24 }}>
              {[['1—2', 'jours d\'expédition'], ['100%', 'authentique 🇰🇷'], ['+15%', 'dès l\'inscription']].map(([n, l]) => (
                <div key={l}><div style={{ fontFamily: 'var(--font-display)', fontSize: 30, color: 'var(--espresso)', lineHeight: 1 }}>{n}</div><div style={{ fontSize: 12.5, color: 'var(--latte)', marginTop: 4 }}>{l}</div></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Quiz CTA band (with photo) ---------- */
function QuizBand({ onNav }) {
  return (
    <section style={{ background: 'var(--espresso)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px', display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 48, alignItems: 'center' }}>
        <div style={{ padding: '76px 0' }}>
          <Eyebrow color="var(--fg-on-dark-2)">Quiz · 1 minute</Eyebrow>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 46, color: 'var(--fg-on-dark)', margin: '12px 0 14px', letterSpacing: '-0.02em', lineHeight: 1.05 }}>Tu ne sais pas par où commencer ?</h2>
          <p style={{ color: 'var(--fg-on-dark-2)', fontSize: 17, lineHeight: 1.6, margin: '0 0 28px', maxWidth: 460 }}>Passe notre test et découvre les produits faits pour ta peau — avec une routine sur-mesure.</p>
          <Button size="lg" variant="onDark" onClick={() => onNav('quiz')}>Passe le test <Icon name="arrow-right" size={18} /></Button>
        </div>
        <div style={{ alignSelf: 'stretch', position: 'relative', minHeight: 360, margin: '40px 0' }}>
          <div style={{ position: 'absolute', inset: 0, borderRadius: 'var(--r-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
            <img src={window.CLOWIMG && window.CLOWIMG.sun} alt="Routine" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Catalogue (filterable grid) ---------- */
function Catalogue({ onAdd, onOpen }) {
  const [cat, setCat] = React.useState('Tous');
  const CATS = window.CLOW.CATS;
  const all = window.CLOW.PRODUCTS;
  const shown = cat === 'Tous' ? all : all.filter((p) => p.cat === cat);
  return (
    <Section>
      <div style={{ textAlign: 'center', marginBottom: 26 }}>
        <Eyebrow style={{ justifyContent: 'center' }}>La boutique</Eyebrow>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 44, color: 'var(--fg-1)', margin: '10px 0 0', letterSpacing: '-0.02em' }}>Tous les produits</h2>
      </div>
      <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 34 }}>
        {CATS.map((c) => (
          <button key={c} onClick={() => setCat(c)}
            style={{ cursor: 'pointer', fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 600, padding: '9px 17px', borderRadius: 999,
              border: '1px solid ' + (cat === c ? 'var(--espresso)' : 'var(--border)'), background: cat === c ? 'var(--espresso)' : 'var(--cream)',
              color: cat === c ? 'var(--fg-on-dark)' : 'var(--mocha)', transition: 'all var(--dur-fast) var(--ease-out)' }}>{c}</button>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 22 }}>
        {shown.map((p) => <ProductCard key={p.id} p={p} onAdd={onAdd} onOpen={onOpen} />)}
      </div>
    </Section>
  );
}
function InstaStrip() {
  const shots = ['mask', 'sun', 'featDrip', 'maskB'];
  const IG = 'https://www.instagram.com/clowskincare_/';
  return (
    <Section pad="72px 0">
      <div style={{ textAlign: 'center', marginBottom: 28 }}>
        <Eyebrow style={{ justifyContent: 'center' }}>Communauté</Eyebrow>
        <a href={IG} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, textDecoration: 'none', marginTop: 8 }}>
          <Icon name="instagram" size={26} style={{ color: 'var(--espresso)' }} />
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 38, color: 'var(--fg-1)', margin: 0, letterSpacing: '-0.02em' }}>@clowskincare_</h2>
        </a>
        <div style={{ fontSize: 14, color: 'var(--latte)', marginTop: 6 }}>Suis-nous pour des routines, des avant/après et des offres.</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }}>
        {shots.map((s) => (
          <a key={s} href={IG} target="_blank" rel="noopener noreferrer" className="igtile" style={{ aspectRatio: '1', borderRadius: 'var(--r-md)', overflow: 'hidden', background: '#e6dccb', position: 'relative', display: 'block' }}>
            <img src={window.CLOWIMG && window.CLOWIMG[s]} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            <span className="igtile-ov" style={{ position: 'absolute', inset: 0, background: 'rgba(46,29,14,.32)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', opacity: 0, transition: 'opacity var(--dur)' }}>
              <Icon name="instagram" size={26} style={{ color: '#fff' }} />
            </span>
          </a>
        ))}
      </div>
    </Section>
  );
}

/* ---------- Carte cadeau ---------- */
function GiftCard({ onAdd }) {
  const amounts = ['€25', '€50', '€75', '€100'];
  const [amt, setAmt] = React.useState('€50');
  return (
    <Section pad="20px 0 72px">
      <div style={{ display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: 0, borderRadius: 'var(--r-xl)', overflow: 'hidden', boxShadow: 'var(--shadow-md)', border: '1px solid var(--border)' }}>
        <div style={{ minHeight: 380, background: '#efe7da' }}>
          <img src={window.CLOWPROD && window.CLOWPROD.giftcard} alt="Carte cadeau Clow" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        </div>
        <div style={{ background: 'var(--surface)', padding: '48px 50px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <Eyebrow>Offrir Clow</Eyebrow>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 42, color: 'var(--espresso-deep)', letterSpacing: '-0.02em', lineHeight: 1.05, margin: '12px 0 0' }}>La carte cadeau</h2>
          <p style={{ color: 'var(--mocha)', fontSize: 16, lineHeight: 1.6, margin: '14px 0 24px', maxWidth: 380 }}>Le cadeau idéal pour les amoureux·ses de K-beauty. Envoyée par e-mail, à utiliser sur tout le site — sans date d'expiration.</p>
          <div style={{ fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--latte)', marginBottom: 10 }}>Montant</div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 26 }}>
            {amounts.map((a) => (
              <button key={a} onClick={() => setAmt(a)}
                style={{ cursor: 'pointer', fontFamily: 'var(--font-sans)', fontSize: 15, fontWeight: 600, padding: '12px 20px', borderRadius: 12,
                  border: '1.5px solid ' + (amt === a ? 'var(--espresso)' : 'var(--border-strong)'), background: amt === a ? 'var(--espresso)' : 'transparent',
                  color: amt === a ? 'var(--fg-on-dark)' : 'var(--mocha)', transition: 'all var(--dur-fast) var(--ease-out)' }}>{a}</button>
            ))}
          </div>
          <Button size="lg" onClick={() => onAdd && onAdd({ id: 'gift-' + amt, brand: 'Clow Skincare', name: 'Carte cadeau ' + amt, now: amt + ',00', was: null, pimg: 'giftcard' })}>
            Ajouter au panier <Icon name="gift" size={17} />
          </Button>
        </div>
      </div>
    </Section>
  );
}
function Newsletter() {
  const [sent, setSent] = React.useState(false);
  return (
    <Section bg="var(--bg-alt)" pad="64px 0">
      <div style={{ maxWidth: 560, margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 36, color: 'var(--fg-1)', margin: '0 0 8px', letterSpacing: '-0.02em' }}>Rejoins le club Clow</h2>
        <p style={{ color: 'var(--mocha)', fontSize: 15.5, margin: '0 0 22px' }}>Nouveautés, offres exclusives et récompenses — et <b style={{ color: 'var(--espresso)' }}>−15%</b> sur ta 1ʳᵉ commande.</p>
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} style={{ display: 'flex', gap: 10, maxWidth: 440, margin: '0 auto' }}>
          <input placeholder="ton@email.com" required style={{ flex: 1, padding: '14px 16px', borderRadius: 999, border: '1px solid var(--border-strong)', fontFamily: 'var(--font-sans)', fontSize: 14, background: 'var(--surface-2)', color: 'var(--fg-1)' }} />
          <Button size="lg" type="submit">{sent ? 'Inscrit·e ✓' : 'Profite de −15%'}</Button>
        </form>
        <div style={{ fontSize: 12, color: 'var(--fg-3)', marginTop: 12 }}>En t'inscrivant, tu acceptes de recevoir nos e-mails. Désinscription à tout moment.</div>
      </div>
    </Section>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  const cols = [
    ['Boutique', ['Best Sellers', 'Routine', 'Produits', 'Découvre ton type de peau', 'Carte cadeau']],
    ['Aide', ['Routine coréenne : les étapes', 'Comment obtenir la glass skin', 'Choisir selon son type de peau', 'Contact']],
    ['À propos', ['Notre sélection', "Conditions d'utilisation", 'Livraison & retours', 'Mentions légales']],
  ];
  return (
    <footer style={{ background: 'var(--espresso-deep)', color: 'var(--fg-on-dark)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '64px 32px 30px', display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr', gap: 36 }}>
        <div>
          <Wordmark size={30} color="var(--fg-on-dark)" dark={true} />
          <p style={{ color: 'var(--fg-on-dark-2)', fontSize: 13.5, lineHeight: 1.6, maxWidth: 260, marginTop: 18 }}>La skincare coréenne sélectionnée pour une peau saine et lumineuse. 🇰🇷</p>
          <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
            {[['instagram', 'https://www.instagram.com/clowskincare_/'], ['tiktok', 'https://www.tiktok.com/@clowskincare'], ['pinterest', 'https://www.pinterest.com/clowskincare/'], ['mail', 'mailto:hello@clowskincare.com']].map(([ic, href]) => (
              <a key={ic} href={href} target="_blank" rel="noopener noreferrer" aria-label={ic}
                style={{ width: 38, height: 38, borderRadius: '50%', border: '1px solid rgba(244,236,225,.28)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: 'var(--fg-on-dark)', textDecoration: 'none' }}>
                <Icon name={ic} size={17} />
              </a>
            ))}
          </div>
        </div>
        {cols.map(([t, links]) => (
          <div key={t}>
            <div style={{ fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--fg-on-dark-2)', marginBottom: 16 }}>{t}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
              {links.map((l) => <a key={l} href="#" style={{ color: 'var(--fg-on-dark)', textDecoration: 'none', fontSize: 13.5, opacity: 0.82 }}>{l}</a>)}
            </div>
          </div>
        ))}
      </div>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '20px 32px', borderTop: '1px solid rgba(244,236,225,.14)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, color: 'var(--fg-on-dark-2)', fontSize: 12.5 }}>
        <span>© 2026 Clow Skincare · EUR / FR</span>
        <span style={{ display: 'flex', gap: 18 }}>Visa · Mastercard · PayPal · Bancontact</span>
      </div>
    </footer>
  );
}

/* ---------- Collection pages (Routine / Produits) ---------- */
const CAT_DESC = {
  'Tous': 'Toute la sélection Clow, choisie une à une en Corée.',
  'Démaquillants & Nettoyants': "La première étape : démaquille et nettoie en douceur, sans jamais dessécher.",
  'Lotions': 'Lotions et toner pads qui réhydratent et préparent la peau à recevoir tes soins.',
  'Ampoules & Sérums': "Des concentrés d'actifs ciblés. Le cœur de ta routine, là où tout se joue.",
  'Crèmes': 'Hydratation et barrière scellées — le geste qui garde ta peau confortable.',
  'Solaires': "La protection quotidienne, sans trace blanche. Le meilleur anti-âge qui soit.",
  'Gommages & Masques': "Le rendez-vous cocooning : gommages, masques et patchs pour un boost d'éclat.",
};

function CatChips({ value, onPick }) {
  const CATS = window.CLOW.CATS;
  return (
    <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 34 }}>
      {CATS.map((c) => (
        <button key={c} onClick={() => onPick(c)}
          style={{ cursor: 'pointer', fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 600, padding: '9px 17px', borderRadius: 999,
            border: '1px solid ' + (value === c ? 'var(--espresso)' : 'var(--border)'), background: value === c ? 'var(--espresso)' : 'var(--cream)',
            color: value === c ? 'var(--fg-on-dark)' : 'var(--mocha)', transition: 'all var(--dur-fast) var(--ease-out)' }}>{c}</button>
      ))}
    </div>
  );
}

function Collection({ data, onAdd, onOpen, onNav }) {
  const all = window.CLOW.PRODUCTS;
  const R = window.CLOW.ROUTINES;
  const PK = window.CLOW.PACKS;

  /* ---- Overview of the 5 routines ---- */
  if (data.kind === 'routines-all') {
    return (
      <Section>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <Eyebrow style={{ justifyContent: 'center' }}>Par type de peau</Eyebrow>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 44, color: 'var(--fg-1)', margin: '10px 0 8px', letterSpacing: '-0.02em' }}>Nos routines</h2>
          <p style={{ color: 'var(--mocha)', maxWidth: 540, margin: '0 auto', fontSize: 16 }}>Cinq routines pensées par préoccupation. Choisis la tienne — ou passe le test pour qu'on la trouve pour toi.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 16 }}>
          {R.map((r) => <RoutineCard key={r.id} r={r} onClick={() => onNav('collection', { kind: 'routine', value: r.id })} />)}
        </div>
        <div style={{ textAlign: 'center', marginTop: 36 }}>
          <Button size="lg" onClick={() => onNav('quiz')}>Découvre ton type de peau <Icon name="arrow-right" size={17} /></Button>
        </div>
      </Section>
    );
  }

  /* ---- Single routine collection ---- */
  if (data.kind === 'routine') {
    const r = R.find((x) => x.id === data.value) || R[0];
    const prods = all.filter((p) => (p.rt || []).includes(r.id));
    const pack = PK.find((p) => p.id === 'p-' + r.id.slice(2));
    return (
      <>
        <section style={{ background: r.tintv }}>
          <div style={{ maxWidth: 1200, margin: '0 auto', padding: '64px 32px 56px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <span style={{ width: 38, height: 38, borderRadius: '50%', background: r.color, flex: 'none' }} />
              <Eyebrow color={r.fg}>Routine</Eyebrow>
            </div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 'clamp(40px,5vw,64px)', color: 'var(--espresso-deep)', letterSpacing: '-0.02em', lineHeight: 1.02, margin: 0 }}>{r.name}</h1>
            <p style={{ color: 'var(--mocha)', fontSize: 17, margin: '12px 0 24px', maxWidth: 520 }}>{r.sub}. {prods.length} produits sélectionnés pour cette routine.</p>
            <div style={{ display: 'flex', gap: 9, flexWrap: 'wrap' }}>
              {R.map((x) => (
                <button key={x.id} onClick={() => onNav('collection', { kind: 'routine', value: x.id })}
                  style={{ cursor: 'pointer', fontFamily: 'var(--font-sans)', fontSize: 12.5, fontWeight: 600, padding: '8px 15px', borderRadius: 999,
                    border: '1px solid ' + (x.id === r.id ? 'var(--espresso)' : 'var(--border-strong)'), background: x.id === r.id ? 'var(--espresso)' : 'transparent',
                    color: x.id === r.id ? 'var(--fg-on-dark)' : 'var(--mocha)', transition: 'all var(--dur-fast)' }}>{x.name}</button>
              ))}
            </div>
          </div>
        </section>
        <Section>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 22 }}>
            {prods.map((p) => <ProductCard key={p.id} p={p} onAdd={onAdd} onOpen={onOpen} />)}
          </div>
          {pack && (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20, marginTop: 40, padding: '26px 30px', borderRadius: 'var(--r-lg)', background: r.tintv, border: '1px solid var(--border)', flexWrap: 'wrap' }}>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 26, color: 'var(--espresso-deep)', lineHeight: 1.1 }}>{pack.name}</div>
                <div style={{ fontSize: 14, color: 'var(--mocha)', marginTop: 4 }}>La routine complète en un coffret · {pack.contents.length} produits — <b style={{ color: 'var(--sale)' }}>{pack.now}</b> au lieu de {pack.was}</div>
              </div>
              <Button size="lg" onClick={() => onNav('collection', { kind: 'pack', value: pack.id })}>Voir le coffret <Icon name="arrow-right" size={17} /></Button>
            </div>
          )}
        </Section>
      </>
    );
  }


  /* ---- Pack detail page ---- */
  if (data.kind === 'pack') {
    const pack = PK.find((x) => x.id === data.value) || PK[0];
    const routine = R.find((r) => 'p-' + r.id.slice(2) === pack.id);
    const tokens = (s) => s.toLowerCase().split(/[\s·,()&]+/).filter((w) => w.length > 3);
    const items = pack.contents.map((nm) => {
      const ts = tokens(nm);
      return all.find((p) => { const full = (p.brand + ' ' + p.name).toLowerCase(); return ts.every((w) => full.includes(w)); });
    });
    const eur = (s) => parseFloat(String(s).replace('€', '').replace(',', '.'));
    const save = (eur(pack.was) - eur(pack.now)).toFixed(2).replace('.', ',');
    const packLine = { id: pack.id, brand: 'Clow · Coffret', name: pack.name, now: pack.now, was: pack.was, pimg: pack.pimg, tint: pack.tintv };
    return (
      <>
        <section style={{ background: pack.tintv }}>
          <div style={{ maxWidth: 1200, margin: '0 auto', padding: '56px 32px 60px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                <span style={{ width: 36, height: 36, borderRadius: '50%', background: pack.color, flex: 'none' }} />
                <Eyebrow color={routine ? routine.fg : 'var(--mocha)'}>Coffret routine · {pack.concern}</Eyebrow>
              </div>
              <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 'clamp(40px,5vw,60px)', color: 'var(--espresso-deep)', letterSpacing: '-0.02em', lineHeight: 1.02, margin: 0 }}>{pack.name}</h1>
              <p style={{ color: 'var(--mocha)', fontSize: 17, margin: '14px 0 22px', maxWidth: 460 }}>La routine {pack.concern.toLowerCase()} en un coffret — {pack.contents.length} produits qui travaillent ensemble pour des résultats visibles dès les premières semaines.</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 22 }}>
                <Price now={pack.now} was={pack.was} size={26} />
                <span style={{ background: 'var(--sale)', color: '#fff', fontSize: 11, fontWeight: 700, padding: '5px 12px', borderRadius: 999, letterSpacing: '.04em' }}>PROMOTION</span>
              </div>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Button size="lg" onClick={() => onAdd && onAdd(packLine)}>Ajouter le coffret <Icon name="shopping-bag" size={16} /></Button>
                {routine && <Button size="lg" variant="secondary" onClick={() => onNav('collection', { kind: 'routine', value: routine.id })}>Voir la routine</Button>}
              </div>
              <div style={{ display: 'flex', gap: 24, marginTop: 24, fontSize: 13, color: 'var(--mocha)' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Icon name="truck" size={15} /> Expédié sous 1–2 jours</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Icon name="gift" size={15} /> Échantillons offerts</span>
              </div>
            </div>
            <div style={{ borderRadius: 'var(--r-xl)', overflow: 'hidden', boxShadow: 'var(--shadow-lg)', aspectRatio: '1/1', background: '#fff' }}>
              <ProductTile label={pack.name} ratio={1} radius={0} pimg={pack.pimg} cover={true} tint={pack.tintv} />
            </div>
          </div>
        </section>
        <Section>
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <Eyebrow style={{ justifyContent: 'center' }}>Le contenu du coffret</Eyebrow>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 38, color: 'var(--fg-1)', margin: '8px 0 0', letterSpacing: '-0.02em' }}>{pack.contents.length} produits, une routine complète</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(' + Math.min(pack.contents.length, 4) + ',1fr)', gap: 22 }}>
            {items.map((p, i) => p
              ? <ProductCard key={p.id} p={p} onAdd={onAdd} onOpen={onOpen} />
              : <div key={i} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: 22, fontSize: 13.5, color: 'var(--mocha)', display: 'flex', alignItems: 'center' }}>{pack.contents[i]}</div>)}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20, marginTop: 36, padding: '24px 30px', borderRadius: 'var(--r-lg)', background: pack.tintv, border: '1px solid var(--border)', flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 24, color: 'var(--espresso-deep)', lineHeight: 1.1 }}>Tu économises €{save}</div>
              <div style={{ fontSize: 14, color: 'var(--mocha)', marginTop: 4 }}>par rapport à l'achat séparé · −15% supplémentaires avec <b>BIENVENUE15</b></div>
            </div>
            <Button size="lg" onClick={() => onAdd && onAdd(packLine)}>Ajouter le coffret <Icon name="arrow-right" size={17} /></Button>
          </div>
        </Section>
      </>
    );
  }

  /* ---- Product category page ---- */
  const [cat, setCat] = React.useState(data.value || 'Tous');
  React.useEffect(() => { setCat(data.value || 'Tous'); }, [data.value]);
  const shown = cat === 'Tous' ? all : all.filter((p) => p.cat === cat);
  return (
    <Section>
      <div style={{ textAlign: 'center', marginBottom: 26 }}>
        <Eyebrow style={{ justifyContent: 'center' }}>La boutique</Eyebrow>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 44, color: 'var(--fg-1)', margin: '10px 0 8px', letterSpacing: '-0.02em' }}>{cat === 'Tous' ? 'Tous les produits' : cat}</h1>
        <p style={{ color: 'var(--mocha)', maxWidth: 540, margin: '0 auto', fontSize: 15.5 }}>{CAT_DESC[cat] || CAT_DESC['Tous']}</p>
      </div>
      <CatChips value={cat} onPick={setCat} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 22 }}>
        {shown.map((p) => <ProductCard key={p.id} p={p} onAdd={onAdd} onOpen={onOpen} />)}
      </div>
      <div style={{ textAlign: 'center', fontSize: 13, color: 'var(--latte)', marginTop: 28 }}>{shown.length} produits</div>
    </Section>
  );
}

/* ---------- Carte cadeau (dedicated page) ---------- */
function GiftPage({ onAdd }) {
  return (
    <>
      <section style={{ background: 'var(--espresso)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '60px 32px 54px', textAlign: 'center' }}>
          <Eyebrow color="var(--fg-on-dark-2)" style={{ justifyContent: 'center' }}>Offrir Clow</Eyebrow>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 'clamp(40px,5vw,60px)', color: 'var(--fg-on-dark)', letterSpacing: '-0.02em', lineHeight: 1.04, margin: '10px 0 0' }}>La carte cadeau</h1>
          <p style={{ color: 'var(--fg-on-dark-2)', fontSize: 17, margin: '14px auto 0', maxWidth: 480 }}>Le cadeau idéal pour les amoureux·ses de K-beauty — sans risque de se tromper.</p>
        </div>
      </section>
      <GiftCard onAdd={onAdd} />
      <Section bg="var(--bg-alt)" pad="8px 0 72px">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 22 }}>
          {[['mail', 'Envoyée par e-mail', "Livraison instantanée, avec un petit mot personnalisé si tu veux."], ['calendar', "Sans date d'expiration", 'Pas de pression — elle se garde aussi longtemps que tu veux.'], ['sparkles', 'Valable sur tout le site', 'Produits, coffrets routine, nouveautés… le choix reste à elle / lui.']].map(([ic, t, d]) => (
            <div key={t} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--r-lg)', padding: '26px 24px', boxShadow: 'var(--shadow-sm)' }}>
              <span style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--almond)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: 'var(--espresso)', marginBottom: 14 }}><Icon name={ic} size={21} /></span>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 21, color: 'var(--fg-1)', marginBottom: 6 }}>{t}</div>
              <div style={{ fontSize: 14, color: 'var(--mocha)', lineHeight: 1.55 }}>{d}</div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}

function Home({ onNav, onAdd, onOpen }) {
  return (
    <>
      <Hero onNav={onNav} />
      <TrustStrip />
      <Routines onNav={onNav} />
      <BestSellers onAdd={onAdd} onOpen={onOpen} />
      <RitualBand />
      <Catalogue onAdd={onAdd} onOpen={onOpen} />
      <Packs onNav={onNav} />
      <QuizBand onNav={onNav} />
      <GiftCard onAdd={onAdd} />
      <InstaStrip />
      <Newsletter />
    </>
  );
}

Object.assign(window, { Home, Footer, TrustStrip, Collection, GiftPage });
