/* global React */
/* Clow email components — 600px, table-free mock (visual recreation, not send-ready HTML).
   Exports email primitives + a branded shell. */
const { useEffect: useEffectE, useRef: useRefE } = React;

const E_BRAND_SVG = {
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="2.5" width="19" height="19" rx="5.2"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 3c.3 2.1 1.6 3.6 3.7 3.9v2.4c-1.3.1-2.5-.3-3.7-1v5.6c0 3.4-2.4 5.6-5.4 5.6-2.8 0-4.9-2-4.9-4.7 0-2.9 2.4-4.8 5.4-4.5v2.5c-.4-.1-.9-.2-1.3-.1-1.1.1-1.9.8-1.8 2 .1 1.1 1 1.8 2.1 1.7 1.2-.1 1.9-1 1.9-2.3V3h2.5Z"/></svg>',
  pinterest: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.5 2 4 5.6 4 8.9c0 2 .75 3.8 2.4 4.4.27.1.5 0 .58-.3l.24-.9c.08-.3.05-.4-.17-.66-.5-.6-.8-1.3-.8-2.4 0-3 2.3-5.7 6-5.7 3.3 0 5.1 2 5.1 4.7 0 3.5-1.55 6.5-3.85 6.5-1.27 0-2.2-1.05-1.9-2.34.36-1.5 1.05-3.1 1.05-4.2 0-1-.53-1.8-1.6-1.8-1.27 0-2.3 1.3-2.3 3.1 0 1.1.37 1.9.37 1.9l-1.5 6.3c-.44 1.9-.07 4.2-.04 4.4.02.13.2.16.28.06.1-.14 1.5-1.85 2-3.55l.76-3c.37.7 1.45 1.3 2.6 1.3 3.45 0 5.8-3.14 5.8-7.35C20.5 5.1 17.6 2 12 2Z"/></svg>',
};
function Icon({ name, size = 20, stroke = 1.5, style }) {
  const ref = useRefE(null);
  useEffectE(() => {
    if (!ref.current) return;
    if (E_BRAND_SVG[name]) { ref.current.innerHTML = E_BRAND_SVG[name]; const s = ref.current.firstChild; if (s) { s.style.width = size + 'px'; s.style.height = size + 'px'; } return; }
    if (window.lucide) {
      ref.current.innerHTML = '';
      const el = document.createElement('i');
      el.setAttribute('data-lucide', name);
      ref.current.appendChild(el);
      window.lucide.createIcons({ attrs: { 'stroke-width': stroke, width: size, height: size } });
    }
  }, [name, size]);
  return <span ref={ref} style={{ display: 'inline-flex', lineHeight: 0, ...style }} />;
}

function EHeader({ tagline = 'La skincare coréenne' }) {
  const logo = window.CLOWIMG && window.CLOWIMG.logoCream;
  return (
    <div style={{ background: 'var(--espresso)', padding: '24px 0 22px', textAlign: 'center' }}>
      {logo
        ? <img src={logo} alt="Clow Skincare" style={{ height: 46, width: 'auto', display: 'inline-block' }} />
        : <>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 30, color: 'var(--fg-on-dark)', letterSpacing: '-0.01em', lineHeight: 0.9 }}>Clow</div>
            <div style={{ fontFamily: 'var(--font-ko)', fontWeight: 500, fontSize: 9, letterSpacing: '0.35em', color: 'var(--fg-on-dark-2)', marginTop: 5 }}>스킨케어</div>
          </>}
    </div>
  );
}

function ENav() {
  return (
    <div style={{ background: 'var(--espresso-deep)', padding: '11px 0', textAlign: 'center', display: 'flex', justifyContent: 'center', gap: 24 }}>
      {['Best Sellers', 'Routines', 'Quiz', 'Packs'].map((l) => (
        <span key={l} style={{ color: 'var(--fg-on-dark-2)', fontFamily: 'var(--font-sans)', fontSize: 11.5, fontWeight: 600, letterSpacing: '0.04em' }}>{l}</span>
      ))}
    </div>
  );
}

function EBtn({ children, variant = 'primary', full }) {
  const st = variant === 'primary'
    ? { background: 'var(--espresso)', color: 'var(--fg-on-dark)' }
    : { background: 'transparent', color: 'var(--espresso)', border: '1.5px solid var(--espresso)' };
  return (
    <span style={{ display: full ? 'block' : 'inline-block', textAlign: 'center', fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: 14,
      padding: '15px 34px', borderRadius: 999, cursor: 'pointer', ...st }}>{children}</span>
  );
}

function EH1({ children, style }) {
  return <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 38, lineHeight: 1.05, letterSpacing: '-0.02em', color: 'var(--espresso-deep)', margin: 0, ...style }}>{children}</h1>;
}
function EP({ children, style }) {
  return <p style={{ fontFamily: 'var(--font-sans)', fontSize: 15, lineHeight: 1.65, color: 'var(--mocha)', margin: '14px 0 0', ...style }}>{children}</p>;
}
function EEyebrow({ children, color = 'var(--latte)' }) {
  return <div style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: 11.5, letterSpacing: '0.16em', textTransform: 'uppercase', color }}>{children}</div>;
}

function ETile({ label, tint, w = 96, h = 96, radius = 12, pimg }) {
  const photo = pimg && window.CLOWPROD && window.CLOWPROD[pimg];
  return (
    <div style={{ width: w, height: h, flex: 'none', borderRadius: radius, background: photo ? 'var(--white)' : (tint || 'linear-gradient(150deg,#efe7da,#e2d4be)'), position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', border: photo ? '1px solid var(--border)' : 'none' }}>
      {photo
        ? <img src={photo} alt={label || ''} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', padding: '8%' }} />
        : <>
            <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(120% 80% at 50% 14%, rgba(255,255,255,.5), transparent 60%)' }} />
            <span style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 11, color: 'var(--latte)', textAlign: 'center', padding: '0 8px', position: 'relative' }}>{label}</span>
          </>}
    </div>
  );
}

function EProductRow({ p, qty }) {
  return (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center', padding: '16px 0', borderBottom: '1px solid var(--border)' }}>
      <ETile label={p.name} tint={p.tint} pimg={p.pimg} w={72} h={72} radius={10} />
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 10.5, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--latte)' }}>{p.brand}</div>
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14.5, fontWeight: 600, color: 'var(--fg-1)', margin: '2px 0' }}>{p.name}</div>
        {qty && <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12.5, color: 'var(--mocha)' }}>Quantité : {qty}</div>}
      </div>
      <div style={{ fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: 14.5, color: p.was ? 'var(--sale)' : 'var(--fg-1)', whiteSpace: 'nowrap' }}>{p.now}</div>
    </div>
  );
}

function EFooter() {
  return (
    <div style={{ background: 'var(--espresso-deep)', color: 'var(--fg-on-dark-2)', padding: '30px 40px', textAlign: 'center' }}>
      {window.CLOWIMG && window.CLOWIMG.logoCream
        ? <img src={window.CLOWIMG.logoCream} alt="Clow" style={{ height: 30, width: 'auto', marginBottom: 14, opacity: 0.92 }} />
        : <div style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 22, color: 'var(--fg-on-dark)', marginBottom: 14 }}>Clow</div>}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginBottom: 14 }}>
        {[['instagram', 'https://www.instagram.com/clowskincare_/'], ['tiktok', 'https://www.tiktok.com/@clowskincare'], ['pinterest', 'https://www.pinterest.com/clowskincare/'], ['mail', 'mailto:hello@clowskincare.com']].map(([ic, href]) => (
          <a key={ic} href={href} target="_blank" rel="noopener noreferrer" style={{ width: 32, height: 32, borderRadius: '50%', border: '1px solid rgba(244,236,225,.25)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: 'var(--fg-on-dark-2)', textDecoration: 'none' }}>
            <Icon name={ic} size={15} />
          </a>
        ))}
      </div>
      <a href="https://www.instagram.com/clowskincare_/" target="_blank" rel="noopener noreferrer" style={{ display: 'block', fontFamily: 'var(--font-sans)', fontSize: 12.5, fontWeight: 600, color: 'var(--fg-on-dark)', textDecoration: 'none', marginBottom: 14 }}>@clowskincare_</a>
      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11.5, lineHeight: 1.7, maxWidth: 380, margin: '0 auto' }}>
        Tu reçois cet e-mail car tu es membre du club Clow.<br />
        <span style={{ textDecoration: 'underline' }}>Gérer mes préférences</span> · <span style={{ textDecoration: 'underline' }}>Se désinscrire</span><br />
        © 2026 Clow Skincare · Expédié depuis l'UE 🇰🇷
      </div>
    </div>
  );
}

/* Email shell: the 600px branded canvas */
function EmailShell({ children, nav = true, pad = '36px 40px' }) {
  return (
    <div style={{ width: 600, maxWidth: '100%', margin: '0 auto', background: 'var(--surface-2)', overflow: 'hidden', boxShadow: 'var(--shadow-md)', borderRadius: 14 }}>
      <EHeader />
      {nav && <ENav />}
      <div style={{ padding: pad, background: 'var(--bg)' }}>{children}</div>
      <EFooter />
    </div>
  );
}

Object.assign(window, { Icon, EHeader, ENav, EBtn, EH1, EP, EEyebrow, ETile, EProductRow, EFooter, EmailShell });
