/* global React, Icon, Wordmark, Button, Price, ProductTile */
const { useState: useStateH } = React;

/* ---------- Top announcement + Header ---------- */
function Header({ cart, onOpenCart, onNav, view }) {
  const [openMenu, setOpenMenu] = useStateH(null);
  const count = cart.reduce((n, i) => n + i.qty, 0);
  const NAV = window.CLOW.NAV;
  /* Route a top-level nav item */
  function navTop(n) {
    if (n.cta) return onNav('quiz');
    if (n.label === 'Carte cadeau') return onNav('gift');
    if (n.label === 'Best Sellers') return onNav('collection', { kind: 'cat', value: 'Tous' });
    if (n.label === 'Routine') return onNav('collection', { kind: 'routines-all' });
    if (n.label === 'Produits') return onNav('collection', { kind: 'cat', value: 'Tous' });
    return onNav('home');
  }
  /* Route a sub-menu item */
  function navSub(n, s) {
    if (n.label === 'Routine') return onNav('collection', { kind: 'routine', value: window.CLOW.routineIdByName(s) });
    if (n.label === 'Produits') return onNav('collection', { kind: 'cat', value: s });
    return onNav('home');
  }
  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 40 }}>
      {/* announcement */}
      <div style={{ background: 'var(--espresso-deep)', color: 'var(--fg-on-dark)', textAlign: 'center', fontSize: 12.5, fontWeight: 500, padding: '9px 16px', letterSpacing: '.02em' }}>
        −15% sur ta 1ʳᵉ commande à l'inscription · Échantillons offerts dès €39
      </div>
      {/* main bar */}
      <div style={{ background: 'rgba(246,241,233,.86)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', borderBottom: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px', height: 76, display: 'flex', alignItems: 'center', gap: 24 }}>
          <button onClick={() => onNav('home')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}><Wordmark size={28} /></button>
          <nav style={{ display: 'flex', alignItems: 'center', gap: 22, marginLeft: 14, flex: 1 }}>
            {NAV.map((n) => (
              <div key={n.label} style={{ position: 'relative' }} onMouseEnter={() => setOpenMenu(n.label)} onMouseLeave={() => setOpenMenu(null)}>
                <button onClick={() => navTop(n)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-sans)', fontSize: 13.5,
                    fontWeight: n.cta ? 600 : 500, color: n.cta ? 'var(--espresso)' : 'var(--fg-2)', display: 'flex', alignItems: 'center', gap: 4, whiteSpace: 'nowrap',
                    textDecoration: n.cta ? 'underline' : 'none', textUnderlineOffset: 4 }}>
                  {n.label}{n.sub && <Icon name="chevron-down" size={14} />}
                </button>
                {n.sub && openMenu === n.label && (
                  <div style={{ position: 'absolute', top: '100%', left: -14, paddingTop: 14 }}>
                    <div style={{ background: 'var(--surface-2)', borderRadius: 14, boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border)', padding: 10, minWidth: 240 }}>
                      {n.sub.map((s) => (
                        <button key={s} onClick={() => navSub(n, s)} style={{ display: 'block', width: '100%', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer',
                          fontFamily: 'var(--font-sans)', fontSize: 13.5, color: 'var(--fg-2)', padding: '10px 12px', borderRadius: 8 }}
                          onMouseEnter={(e) => e.currentTarget.style.background = 'var(--almond)'}
                          onMouseLeave={(e) => e.currentTarget.style.background = 'none'}>{s}</button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, color: 'var(--espresso)' }}>
            <button className="hicon" aria-label="search"><Icon name="search" size={20} /></button>
            <button className="hicon" aria-label="account" onClick={() => onNav('account')} style={view === 'account' ? { color: 'var(--sale)' } : {}}><Icon name="user" size={20} /></button>
            <button className="hicon" aria-label="cart" onClick={onOpenCart} style={{ position: 'relative' }}>
              <Icon name="shopping-bag" size={20} />
              {count > 0 && <span style={{ position: 'absolute', top: -7, right: -9, background: 'var(--sale)', color: '#fff', fontSize: 10, fontWeight: 700, minWidth: 17, height: 17, borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 4px' }}>{count}</span>}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

/* ---------- Cart drawer ---------- */
function CartDrawer({ open, cart, onClose, onQty }) {
  const subtotalNum = cart.reduce((s, i) => s + parseFloat(i.now.replace('€', '').replace(',', '.')) * i.qty, 0);
  const subtotal = '€' + subtotalNum.toFixed(2).replace('.', ',');
  const freeAt = 39, remain = Math.max(0, freeAt - subtotalNum);
  return (
    <>
      <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(46,29,14,.34)', backdropFilter: 'blur(2px)', opacity: open ? 1 : 0, pointerEvents: open ? 'auto' : 'none', transition: 'opacity var(--dur)', zIndex: 60 }} />
      <aside style={{ position: 'fixed', top: 0, right: 0, height: '100%', width: 400, maxWidth: '92vw', background: 'var(--bg)', boxShadow: 'var(--shadow-lg)', zIndex: 61,
        transform: open ? 'translateX(0)' : 'translateX(100%)', transition: 'transform var(--dur-slow) var(--ease-out)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '22px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border)' }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 24, color: 'var(--fg-1)' }}>Ton panier</span>
          <button className="hicon" onClick={onClose} aria-label="close" style={{ color: 'var(--mocha)' }}><Icon name="x" size={22} /></button>
        </div>
        {/* free shipping bar */}
        <div style={{ padding: '14px 24px', background: 'var(--bg-alt)', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontSize: 12.5, color: 'var(--mocha)', marginBottom: 8 }}>{remain > 0 ? <>Plus que <b style={{ color: 'var(--espresso)' }}>€{remain.toFixed(2).replace('.', ',')}</b> pour des échantillons offerts</> : <b style={{ color: 'var(--success)' }}>Échantillons offerts débloqués ✓</b>}</div>
          <div style={{ height: 6, background: 'var(--sand)', borderRadius: 99 }}><div style={{ height: '100%', width: Math.min(100, (subtotalNum / freeAt) * 100) + '%', background: 'var(--c-glass)', borderRadius: 99, transition: 'width var(--dur)' }} /></div>
        </div>
        <div style={{ flex: 1, overflowY: 'auto', padding: '8px 24px' }}>
          {cart.length === 0 && <div style={{ textAlign: 'center', color: 'var(--fg-3)', padding: '60px 0', fontSize: 14 }}>Ton panier est vide.</div>}
          {cart.map((i) => (
            <div key={i.id} style={{ display: 'flex', gap: 14, padding: '16px 0', borderBottom: '1px solid var(--border)' }}>
              <div style={{ width: 64, flex: 'none' }}><ProductTile label={i.name} pimg={i.pimg} tint={i.tint} ratio={1} radius={10} /></div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '.08em', color: 'var(--latte)' }}>{i.brand}</div>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--fg-1)', lineHeight: 1.3, marginBottom: 6 }}>{i.name}</div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, border: '1px solid var(--border-strong)', borderRadius: 999, padding: '3px 8px' }}>
                    <button onClick={() => onQty(i.id, -1)} style={qtyBtn}><Icon name="minus" size={13} /></button>
                    <span style={{ fontSize: 13, fontWeight: 600, minWidth: 14, textAlign: 'center' }}>{i.qty}</span>
                    <button onClick={() => onQty(i.id, 1)} style={qtyBtn}><Icon name="plus" size={13} /></button>
                  </div>
                  <Price now={i.now} was={i.was} size={14} />
                </div>
              </div>
            </div>
          ))}
        </div>
        {cart.length > 0 && (
          <div style={{ padding: '20px 24px', borderTop: '1px solid var(--border)', background: 'var(--surface)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}><span style={{ color: 'var(--mocha)', fontSize: 14 }}>Sous-total</span><span style={{ fontWeight: 700, fontSize: 17, color: 'var(--fg-1)' }}>{subtotal}</span></div>
            <div style={{ fontSize: 12, color: 'var(--fg-3)', marginBottom: 14 }}>Tu gagnes <b style={{ color: 'var(--espresso)' }}>{Math.round(subtotalNum)} points</b> Clow Rewards.</div>
            <Button full size="lg">Passer la commande</Button>
          </div>
        )}
      </aside>
    </>
  );
}
const qtyBtn = { background: 'none', border: 'none', cursor: 'pointer', color: 'var(--mocha)', display: 'flex', padding: 2 };

Object.assign(window, { Header, CartDrawer });
