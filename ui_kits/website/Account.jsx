/* global React, Icon, Button, Eyebrow, Price, ProductTile */

function Account() {
  const points = 340;
  const earn = [
    ['shopping-bag', 'Passer une commande', '1 pt / €1 dépensé'],
    ['user-plus', 'Créer ton compte', '+50 pts offerts'],
    ['star', 'Laisser un avis', '+20 pts'],
    ['cake', 'Ton anniversaire', '+100 pts'],
    ['instagram', 'Suivre @clowskincare_', '+15 pts'],
  ];
  const rewards = [
    ['€5 de réduction', '100 pts', 100],
    ['€10 de réduction', '200 pts', 200],
    ['Mini-masque offert', '300 pts', 300],
    ['€25 de réduction', '500 pts', 500],
  ];
  const orders = [
    ['#CLW-2041', '24 mai 2026', 'Livré', '€64,90', 'var(--success)', 'var(--success-tint)'],
    ['#CLW-1987', '02 mai 2026', 'Livré', '€40,95', 'var(--success)', 'var(--success-tint)'],
    ['#CLW-1903', '14 avr. 2026', 'Livré', '€89,90', 'var(--success)', 'var(--success-tint)'],
  ];
  return (
    <div style={{ background: 'var(--bg)', minHeight: 'calc(100vh - 113px)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '48px 32px 80px' }}>
        <Eyebrow>Mon espace</Eyebrow>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 48, color: 'var(--espresso-deep)', letterSpacing: '-0.02em', margin: '8px 0 32px' }}>Bonjour, Lina</h1>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: 22, marginBottom: 22 }}>
          {/* points card */}
          <div style={{ background: 'var(--espresso)', color: 'var(--fg-on-dark)', borderRadius: 22, padding: '28px 30px', boxShadow: 'var(--shadow-md)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Eyebrow color="var(--fg-on-dark-2)">Clow Rewards</Eyebrow>
              <span style={{ background: 'rgba(244,236,225,.16)', borderRadius: 999, padding: '4px 12px', fontSize: 12, fontWeight: 600 }}>Membre Gold</span>
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 64, lineHeight: 1, margin: '14px 0 4px' }}>{points} <span style={{ fontSize: 26 }}>pts</span></div>
            <div style={{ fontSize: 13.5, color: 'var(--fg-on-dark-2)' }}>Encore 160 pts pour un bon de €10</div>
            <div style={{ height: 8, background: 'rgba(244,236,225,.2)', borderRadius: 99, margin: '16px 0 0', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: '68%', background: 'var(--c-glass)', borderRadius: 99 }} />
            </div>
          </div>
          {/* welcome offer */}
          <div style={{ background: 'var(--c-sens-tint)', borderRadius: 22, padding: '28px 30px', display: 'flex', flexDirection: 'column', justifyContent: 'center', border: '1px solid var(--border)' }}>
            <Eyebrow color="#9a5d50">Offre de bienvenue</Eyebrow>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 38, color: 'var(--espresso-deep)', letterSpacing: '-0.01em', margin: '8px 0 6px' }}>−15% sur ta 1ʳᵉ commande</div>
            <p style={{ color: 'var(--mocha)', fontSize: 14, margin: '0 0 16px' }}>Cumulable avec tes points fidélité.</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--surface-2)', border: '1px dashed var(--c-sensitive)', borderRadius: 10, padding: '11px 16px', fontWeight: 700, color: 'var(--espresso)', letterSpacing: '0.08em' }}>
                <Icon name="ticket" size={17} /> BIENVENUE15
              </span>
              <Button variant="secondary" size="sm">Copier</Button>
            </div>
          </div>
        </div>

        {/* earn + rewards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22, marginBottom: 22 }}>
          <Panel title="Gagner des points">
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {earn.map(([ic, t, p], i) => (
                <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '13px 0', borderBottom: i < earn.length - 1 ? '1px solid var(--border)' : 'none' }}>
                  <span style={{ width: 38, height: 38, borderRadius: '50%', background: 'var(--almond)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--espresso)', flex: 'none' }}><Icon name={ic} size={18} /></span>
                  <span style={{ flex: 1, fontSize: 14, fontWeight: 500, color: 'var(--fg-1)' }}>{t}</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--mocha)' }}>{p}</span>
                </div>
              ))}
            </div>
          </Panel>
          <Panel title="Échanger tes points">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {rewards.map(([t, cost, need]) => {
                const ok = points >= need;
                return (
                  <div key={t} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, background: 'var(--cream)', border: '1px solid var(--border)', borderRadius: 12, padding: '12px 14px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <span style={{ width: 34, height: 34, borderRadius: '50%', background: ok ? 'var(--c-glass-tint)' : 'var(--sand)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: ok ? '#5a5680' : 'var(--latte)' }}><Icon name="gift" size={16} /></span>
                      <div><div style={{ fontSize: 14, fontWeight: 600, color: 'var(--fg-1)' }}>{t}</div><div style={{ fontSize: 12, color: 'var(--latte)' }}>{cost}</div></div>
                    </div>
                    <Button size="sm" variant={ok ? 'primary' : 'secondary'} style={ok ? {} : { opacity: 0.5 }}>{ok ? 'Échanger' : 'Bientôt'}</Button>
                  </div>
                );
              })}
            </div>
          </Panel>
        </div>

        {/* orders */}
        <Panel title="Mes commandes">
          <div>
            {orders.map(([id, date, status, total, sc, st], i) => (
              <div key={id} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '15px 0', borderBottom: i < orders.length - 1 ? '1px solid var(--border)' : 'none' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 600, color: 'var(--fg-1)', width: 110 }}>{id}</span>
                <span style={{ fontSize: 13.5, color: 'var(--mocha)', flex: 1 }}>{date}</span>
                <span style={{ fontSize: 12, fontWeight: 600, color: sc, background: st, padding: '4px 11px', borderRadius: 999 }}>{status}</span>
                <span style={{ fontWeight: 700, color: 'var(--fg-1)', fontSize: 14.5, width: 80, textAlign: 'right' }}>{total}</span>
                <Button size="sm" variant="text">Détails</Button>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}

function Panel({ title, children }) {
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 18, padding: '22px 24px', boxShadow: 'var(--shadow-sm)' }}>
      <div style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: 16, color: 'var(--fg-1)', marginBottom: 8 }}>{title}</div>
      {children}
    </div>
  );
}

Object.assign(window, { Account });
