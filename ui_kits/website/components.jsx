/* global React */
const { useState, useEffect, useRef } = React;

/* ---------- Lucide icon wrapper (+ inline brand-glyph fallback) ---------- */
const BRAND_SVG = {
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="2.5" width="19" height="19" rx="5.2"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 3c.3 2.1 1.6 3.6 3.7 3.9v2.4c-1.3.1-2.5-.3-3.7-1v5.6c0 3.4-2.4 5.6-5.4 5.6-2.8 0-4.9-2-4.9-4.7 0-2.9 2.4-4.8 5.4-4.5v2.5c-.4-.1-.9-.2-1.3-.1-1.1.1-1.9.8-1.8 2 .1 1.1 1 1.8 2.1 1.7 1.2-.1 1.9-1 1.9-2.3V3h2.5Z"/></svg>',
  pinterest: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.5 2 4 5.6 4 8.9c0 2 .75 3.8 2.4 4.4.27.1.5 0 .58-.3l.24-.9c.08-.3.05-.4-.17-.66-.5-.6-.8-1.3-.8-2.4 0-3 2.3-5.7 6-5.7 3.3 0 5.1 2 5.1 4.7 0 3.5-1.55 6.5-3.85 6.5-1.27 0-2.2-1.05-1.9-2.34.36-1.5 1.05-3.1 1.05-4.2 0-1-.53-1.8-1.6-1.8-1.27 0-2.3 1.3-2.3 3.1 0 1.1.37 1.9.37 1.9l-1.5 6.3c-.44 1.9-.07 4.2-.04 4.4.02.13.2.16.28.06.1-.14 1.5-1.85 2-3.55l.76-3c.37.7 1.45 1.3 2.6 1.3 3.45 0 5.8-3.14 5.8-7.35C20.5 5.1 17.6 2 12 2Z"/></svg>',
};
function Icon({ name, size = 20, stroke = 1.5, style, className }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    if (BRAND_SVG[name]) { ref.current.innerHTML = BRAND_SVG[name]; const s = ref.current.firstChild; if (s) { s.style.width = size + 'px'; s.style.height = size + 'px'; } return; }
    if (window.lucide) {
      ref.current.innerHTML = '';
      const el = document.createElement('i');
      el.setAttribute('data-lucide', name);
      ref.current.appendChild(el);
      window.lucide.createIcons({ attrs: { 'stroke-width': stroke, width: size, height: size }, nameAttr: 'data-lucide' });
    }
  }, [name, size, stroke]);
  return <span ref={ref} className={className} style={{ display: 'inline-flex', lineHeight: 0, ...style }} />;
}

/* ---------- Brand wordmark (real logo asset) ---------- */
function Wordmark({ size = 26, color = 'var(--espresso)', ko = true, dark = false }) {
  const img = window.CLOWIMG && (dark ? window.CLOWIMG.logoCream : window.CLOWIMG.logoBrown);
  if (img) return <img src={img} alt="Clow Skincare" style={{ height: size * 1.55, width: 'auto', display: 'block' }} />;
  return (
    <span style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', lineHeight: 0.9 }}>
      <span style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: size, color, letterSpacing: '-0.01em' }}>Clow</span>
      {ko && <span style={{ fontFamily: 'var(--font-ko)', fontWeight: 500, fontSize: size * 0.26, letterSpacing: '0.3em', color, opacity: 0.85, marginTop: size * 0.08 }}>스킨케어</span>}
    </span>
  );
}

/* ---------- Button ---------- */
function Button({ children, variant = 'primary', size = 'md', full, onClick, type, style }) {
  const base = {
    fontFamily: 'var(--font-sans)', fontWeight: 600, cursor: 'pointer', border: 'none',
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
    transition: 'all var(--dur) var(--ease-out)', width: full ? '100%' : 'auto', whiteSpace: 'nowrap',
  };
  const sizes = {
    sm: { fontSize: 13, padding: '9px 16px', borderRadius: 999 },
    md: { fontSize: 14, padding: '13px 26px', borderRadius: 999 },
    lg: { fontSize: 15, padding: '16px 34px', borderRadius: 999 },
  };
  const variants = {
    primary: { background: 'var(--espresso)', color: 'var(--fg-on-dark)', boxShadow: 'var(--shadow-sm)' },
    secondary: { background: 'transparent', color: 'var(--espresso)', border: '1.5px solid var(--espresso)' },
    light: { background: 'var(--surface-2)', color: 'var(--espresso)', boxShadow: 'var(--shadow-sm)' },
    onDark: { background: 'var(--cream)', color: 'var(--espresso)' },
    text: { background: 'none', color: 'var(--mocha)', padding: '8px 4px', textDecoration: 'underline', textUnderlineOffset: 3 },
  };
  const [hover, setHover] = useState(false);
  const hoverFx = {
    primary: { background: 'var(--espresso-deep)', boxShadow: 'var(--shadow-md)', transform: 'translateY(-1px)' },
    secondary: { background: 'var(--almond)' },
    light: { boxShadow: 'var(--shadow-md)', transform: 'translateY(-1px)' },
    onDark: { transform: 'translateY(-1px)', boxShadow: 'var(--shadow-md)' },
    text: { color: 'var(--espresso)' },
  };
  return (
    <button type={type} onClick={onClick}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{ ...base, ...sizes[size], ...variants[variant], ...(hover ? hoverFx[variant] : {}), ...style }}>
      {children}
    </button>
  );
}

/* ---------- Eyebrow ---------- */
function Eyebrow({ children, color = 'var(--latte)', style }) {
  return <div style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: 12, letterSpacing: '0.16em', textTransform: 'uppercase', color, ...style }}>{children}</div>;
}

/* ---------- Price ---------- */
function Price({ now, was, size = 16 }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'baseline', gap: 8, fontFamily: 'var(--font-sans)', fontVariantNumeric: 'tabular-nums' }}>
      <span style={{ fontWeight: 700, fontSize: size, color: was ? 'var(--sale)' : 'var(--fg-1)' }}>{now}</span>
      {was && <span style={{ textDecoration: 'line-through', color: 'var(--fg-3)', fontSize: size * 0.85, fontWeight: 400 }}>{was}</span>}
    </span>
  );
}

/* ---------- Placeholder image tile (warm) ---------- */
const TILE_GRADS = [
  'linear-gradient(150deg,#efe7da,#e2d4be)',
  'linear-gradient(150deg,#e9e1d3,#dccdb6)',
  'linear-gradient(150deg,#f0e9dd,#e6dcc8)',
  'linear-gradient(150deg,#ece3d3,#ddcdb3)',
];
function ProductTile({ label, brand, tint, ratio = 1, radius = 12, badge, img, pimg, cover }) {
  const photo = (img && window.CLOWIMG && window.CLOWIMG[img]) || (pimg && window.CLOWPROD && window.CLOWPROD[pimg]);
  const isPack = pimg != null && !cover;
  return (
    <div style={{ position: 'relative', width: '100%', aspectRatio: String(ratio), borderRadius: radius,
      background: photo ? (cover ? '#efe7da' : (isPack ? 'var(--white)' : '#e6dccb')) : (tint || TILE_GRADS[0]), overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {photo
        ? <img src={photo} alt={label || ''} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: cover ? 'cover' : (isPack ? 'contain' : 'cover'), padding: isPack ? '6%' : 0 }} />
        : <>
            <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(120% 80% at 50% 12%, rgba(255,255,255,.5), transparent 60%)' }} />
            <span style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 15, color: 'var(--latte)', textAlign: 'center', padding: '0 14px', position: 'relative' }}>{brand ? brand + ' · ' : ''}{label}</span>
          </>}
      {badge}
    </div>
  );
}

/* ---------- Product card ---------- */
function ProductCard({ p, onAdd, onOpen }) {
  const [hover, setHover] = useState(false);
  const [liked, setLiked] = useState(false);
  const open = () => onOpen && onOpen(p);
  return (
    <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{ background: 'var(--surface)', borderRadius: 14, overflow: 'hidden', border: '1px solid var(--border)',
        boxShadow: hover ? 'var(--shadow-md)' : 'var(--shadow-sm)', transform: hover ? 'translateY(-3px)' : 'none',
        transition: 'all var(--dur) var(--ease-out)', display: 'flex', flexDirection: 'column' }}>
      <div style={{ position: 'relative', cursor: onOpen ? 'pointer' : 'default' }} onClick={open}>
        <ProductTile label={p.name} brand={null} pimg={p.pimg} tint={p.tint} ratio={1} radius={0}
          badge={p.was ? <span style={{ position: 'absolute', top: 10, left: 10, background: 'var(--sale)', color: '#fff', fontSize: 10, fontWeight: 700, padding: '3px 9px', borderRadius: 999, letterSpacing: '.04em' }}>PROMO</span> : null} />
        <button onClick={(e) => { e.stopPropagation(); setLiked(!liked); }} aria-label="like"
          style={{ position: 'absolute', top: 9, right: 10, width: 30, height: 30, borderRadius: '50%', border: 'none',
            background: 'rgba(255,255,255,.85)', color: liked ? 'var(--sale)' : 'var(--mocha)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name={liked ? 'heart' : 'heart'} size={15} style={liked ? { fill: 'var(--sale)' } : {}} />
        </button>
      </div>
      <div style={{ padding: '13px 14px 16px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div style={{ fontSize: 11, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--latte)', marginBottom: 3 }}>{p.brand}</div>
        <div onClick={open} style={{ fontSize: 14.5, fontWeight: 600, color: 'var(--fg-1)', lineHeight: 1.3, cursor: onOpen ? 'pointer' : 'default' }}>{p.name}</div>
        <div style={{ marginTop: 9 }}><Price now={p.now} was={p.was} /></div>
        <div style={{ marginTop: 13 }}><Button full size="sm" onClick={() => onAdd && onAdd(p)}>Ajouter au panier</Button></div>
      </div>
    </div>
  );
}

/* ---------- Section wrapper ---------- */
function Section({ children, bg = 'var(--bg)', pad = '80px 0', id }) {
  return <section id={id} style={{ background: bg, padding: pad }}><div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px' }}>{children}</div></section>;
}

Object.assign(window, { Icon, Wordmark, Button, Eyebrow, Price, ProductTile, ProductCard, Section });
