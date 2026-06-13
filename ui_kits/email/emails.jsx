/* global React, Icon, EBtn, EH1, EP, EEyebrow, ETile, EProductRow, EmailShell */

const EP_PRODUCTS = {
  cleanser: { brand: 'Round Lab', name: '1025 Dokdo Cleansing Oil', now: '€23,95', was: '€26,95', pimg: 'rloil' },
  toner: { brand: 'Anua', name: 'Heartleaf Cleansing Oil', now: '€21,95', pimg: 'anuaoil' },
  serum: { brand: 'Torriden', name: 'Dive-In Hyaluronic Serum', now: '€17,95', pimg: 'torr' },
  cream: { brand: 'Dr. Althea', name: '345 Relief Cream', now: '€25,95', pimg: 'althea' },
};

/* ---------- 1 · Welcome (−15%) ---------- */
function WelcomeEmail() {
  return (
    <EmailShell pad="0">
      <div style={{ height: 220, background: '#e6dccb', overflow: 'hidden' }}>
        <img src={window.CLOWIMG && window.CLOWIMG.ritual} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 35%', display: 'block' }} />
      </div>
      <div style={{ background: 'var(--c-sens-tint)', padding: '44px 40px 40px', textAlign: 'center' }}>
        <EEyebrow color="#9a5d50">Bienvenue chez Clow</EEyebrow>
        <EH1 style={{ margin: '14px 0 0', fontSize: 46 }}>−15%<br />rien que pour toi.</EH1>
        <EP style={{ margin: '16px auto 0', maxWidth: 380, textAlign: 'center' }}>Ta peau va adorer. Profite de 15% sur ta première commande — et commence ta routine coréenne du bon pied.</EP>
        <div style={{ margin: '26px auto 0', display: 'inline-flex', alignItems: 'center', gap: 10, background: 'var(--surface-2)', border: '1px dashed var(--c-sensitive)', borderRadius: 12, padding: '14px 22px' }}>
          <Icon name="ticket" size={18} style={{ color: 'var(--espresso)' }} />
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: 18, letterSpacing: '0.1em', color: 'var(--espresso)' }}>BIENVENUE15</span>
        </div>
        <div style={{ marginTop: 26 }}><EBtn>J'en profite maintenant</EBtn></div>
      </div>
      <div style={{ padding: '34px 40px' }}>
        <EEyebrow>Tu ne sais pas par où commencer ?</EEyebrow>
        <EH1 style={{ fontSize: 28, marginTop: 10 }}>Passe le quiz, on s'occupe du reste.</EH1>
        <EP>En 1 minute, on identifie ton type de peau et on te recommande la routine faite pour toi.</EP>
        <div style={{ marginTop: 20 }}><EBtn variant="secondary">Découvre ton type de peau</EBtn></div>
      </div>
    </EmailShell>
  );
}

/* ---------- 2 · Routine recommendation (post-quiz) ---------- */
function RoutineEmail() {
  const items = [EP_PRODUCTS.cleanser, EP_PRODUCTS.toner, EP_PRODUCTS.serum, EP_PRODUCTS.cream];
  return (
    <EmailShell>
      <EEyebrow color="#5a5680">Ton résultat · Glass Skin</EEyebrow>
      <EH1 style={{ marginTop: 10 }}>Ta routine sur-mesure est prête.</EH1>
      <EP>D'après tes réponses, ta peau cherche de l'éclat et de l'hydratation. Voici les 4 étapes qu'on a sélectionnées pour révéler ton glow.</EP>
      <div style={{ margin: '24px 0 8px' }}>
        {items.map((p, i) => (
          <div key={p.name} style={{ display: 'flex', gap: 16, alignItems: 'center', padding: '14px 0', borderBottom: i < items.length - 1 ? '1px solid var(--border)' : 'none' }}>
            <span style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--c-glass-tint)', color: '#5a5680', flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 600 }}>{i + 1}</span>
            <ETile label={p.name} tint={p.tint} pimg={p.pimg} w={56} h={56} radius={10} />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: 10.5, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--latte)' }}>{p.brand}</div>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 600, color: 'var(--fg-1)' }}>{p.name}</div>
            </div>
            <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: 14, color: 'var(--fg-1)' }}>{p.now}</span>
          </div>
        ))}
      </div>
      <div style={{ background: 'var(--c-glass-tint)', borderRadius: 14, padding: '18px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, marginTop: 18 }}>
        <div><div style={{ fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: 15, color: 'var(--espresso-deep)' }}>Pack Glass Skin complet</div><div style={{ fontFamily: 'var(--font-sans)', fontSize: 12.5, color: 'var(--mocha)' }}>Les 4 soins · <b style={{ color: 'var(--sale)' }}>€79,95</b> au lieu de €89,95</div></div>
        <EBtn>Voir le pack</EBtn>
      </div>
    </EmailShell>
  );
}

/* ---------- 3 · Abandoned cart ---------- */
function CartEmail() {
  return (
    <EmailShell>
      <EEyebrow>Ton panier t'attend</EEyebrow>
      <EH1 style={{ marginTop: 10 }}>Ta peau n'a pas oublié…</EH1>
      <EP>Tu as laissé quelques pépites dans ton panier. On te les garde au chaud — mais les stocks bougent vite.</EP>
      <div style={{ margin: '22px 0' }}>
        <EProductRow p={EP_PRODUCTS.cleanser} qty={1} />
        <EProductRow p={EP_PRODUCTS.serum} qty={1} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-sans)', marginBottom: 20 }}>
        <span style={{ color: 'var(--mocha)', fontSize: 14 }}>Sous-total</span>
        <span style={{ fontWeight: 700, fontSize: 16, color: 'var(--fg-1)' }}>€30,90</span>
      </div>
      <EBtn full>Finaliser ma commande</EBtn>
      <div style={{ textAlign: 'center', marginTop: 16, fontFamily: 'var(--font-sans)', fontSize: 12.5, color: 'var(--latte)' }}>
        <Icon name="gift" size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />Échantillons offerts dès €39 d'achat
      </div>
    </EmailShell>
  );
}

/* ---------- 4 · Order confirmation ---------- */
function OrderEmail() {
  return (
    <EmailShell>
      <div style={{ textAlign: 'center' }}>
        <span style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--success-tint)', color: 'var(--success)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 6 }}><Icon name="check" size={26} /></span>
        <EEyebrow color="#3f5638">Commande confirmée</EEyebrow>
        <EH1 style={{ marginTop: 10 }}>Merci, Lina !</EH1>
        <EP style={{ textAlign: 'center', margin: '12px auto 0', maxWidth: 360 }}>On prépare ta commande <b style={{ color: 'var(--espresso)' }}>#CLW-2041</b> avec soin. Tu reçois un suivi dès l'expédition.</EP>
      </div>
      <div style={{ margin: '24px 0 6px' }}>
        <EProductRow p={EP_PRODUCTS.cream} qty={1} />
        <EProductRow p={EP_PRODUCTS.toner} qty={1} />
      </div>
      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, color: 'var(--mocha)', paddingTop: 4 }}>
        {[['Sous-total', '€45,90'], ['Livraison', 'Offerte'], ['Réduction (BIENVENUE15)', '−€6,89']].map(([l, v]) => (
          <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 0' }}><span>{l}</span><span>{v}</span></div>
        ))}
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0 0', marginTop: 8, borderTop: '1px solid var(--border)', fontWeight: 700, color: 'var(--fg-1)', fontSize: 16 }}><span>Total</span><span>€39,01</span></div>
      </div>
      <div style={{ background: 'var(--bg-alt)', borderRadius: 12, padding: '14px 18px', marginTop: 18, fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--mocha)' }}>
        <Icon name="sparkles" size={15} style={{ verticalAlign: '-2px', marginRight: 8, color: 'var(--espresso)' }} />Tu viens de gagner <b style={{ color: 'var(--espresso)' }}>39 points</b> Clow Rewards.
      </div>
    </EmailShell>
  );
}

/* ---------- 5 · Shipping confirmation ---------- */
function ShipEmail() {
  const steps = ['Confirmée', 'Préparée', 'Expédiée', 'Livrée'];
  const active = 2;
  return (
    <EmailShell>
      <EEyebrow color="#3f6068">En route vers toi</EEyebrow>
      <EH1 style={{ marginTop: 10 }}>Ta commande est partie ✈</EH1>
      <EP>Bonne nouvelle — <b style={{ color: 'var(--espresso)' }}>#CLW-2041</b> a quitté notre entrepôt. Livraison estimée sous 1–2 jours ouvrés.</EP>
      <div style={{ display: 'flex', alignItems: 'center', margin: '28px 0' }}>
        {steps.map((s, i) => (
          <React.Fragment key={s}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
              <span style={{ width: 26, height: 26, borderRadius: '50%', background: i <= active ? 'var(--espresso)' : 'var(--sand)', color: i <= active ? 'var(--fg-on-dark)' : 'var(--latte)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {i <= active ? <Icon name="check" size={14} /> : <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--latte)' }} />}
              </span>
              <span style={{ fontFamily: 'var(--font-sans)', fontSize: 11, fontWeight: 600, color: i <= active ? 'var(--espresso)' : 'var(--latte)' }}>{s}</span>
            </div>
            {i < steps.length - 1 && <div style={{ flex: 1, height: 2, background: i < active ? 'var(--espresso)' : 'var(--sand)', margin: '0 4px', marginBottom: 20 }} />}
          </React.Fragment>
        ))}
      </div>
      <div style={{ textAlign: 'center' }}><EBtn>Suivre mon colis</EBtn></div>
      <div style={{ background: 'var(--bg-alt)', borderRadius: 12, padding: '14px 18px', marginTop: 22, fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--mocha)', textAlign: 'center' }}>
        Transporteur : Mondial Relay · N° <b style={{ color: 'var(--fg-1)' }}>MR-883204417</b>
      </div>
    </EmailShell>
  );
}

/* ---------- 6 · Rewards / points update ---------- */
function RewardsEmail() {
  return (
    <EmailShell>
      <div style={{ textAlign: 'center' }}>
        <EEyebrow>Clow Rewards</EEyebrow>
        <EH1 style={{ marginTop: 10 }}>Tu as 340 points 🎉</EH1>
        <EP style={{ textAlign: 'center', margin: '12px auto 0', maxWidth: 380 }}>Plus que <b style={{ color: 'var(--espresso)' }}>160 points</b> pour débloquer un bon de €10. Ta peau te remercie déjà.</EP>
      </div>
      <div style={{ background: 'var(--espresso)', borderRadius: 16, padding: '22px 24px', margin: '24px 0', color: 'var(--fg-on-dark)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-sans)', fontSize: 12.5, color: 'var(--fg-on-dark-2)', marginBottom: 8 }}><span>340 pts</span><span>Bon de €10 · 500 pts</span></div>
        <div style={{ height: 9, background: 'rgba(244,236,225,.2)', borderRadius: 99, overflow: 'hidden' }}><div style={{ height: '100%', width: '68%', background: 'var(--c-glass)', borderRadius: 99 }} /></div>
      </div>
      <div style={{ fontFamily: 'var(--font-sans)' }}>
        <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--fg-1)', marginBottom: 10 }}>Gagne plus, plus vite :</div>
        {[['star', 'Laisse un avis', '+20 pts'], ['instagram', 'Suis @clowskincare_', '+15 pts'], ['cake', 'Ton anniversaire', '+100 pts']].map(([ic, t, p]) => (
          <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 0', borderBottom: '1px solid var(--border)' }}>
            <span style={{ width: 34, height: 34, borderRadius: '50%', background: 'var(--almond)', color: 'var(--espresso)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><Icon name={ic} size={16} /></span>
            <span style={{ flex: 1, fontSize: 14, color: 'var(--fg-1)', fontWeight: 500 }}>{t}</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--mocha)' }}>{p}</span>
          </div>
        ))}
      </div>
      <div style={{ textAlign: 'center', marginTop: 22 }}><EBtn>Voir mes récompenses</EBtn></div>
    </EmailShell>
  );
}

/* ---------- 7 · Birthday ---------- */
function BirthdayEmail() {
  return (
    <EmailShell pad="0">
      <div style={{ background: 'var(--c-age-tint)', padding: '46px 40px 40px', textAlign: 'center' }}>
        <div style={{ fontSize: 30 }}>🎂</div>
        <EEyebrow color="#7a4d5c">Joyeux anniversaire</EEyebrow>
        <EH1 style={{ margin: '12px 0 0', fontSize: 42 }}>Un cadeau<br />pour toi, Lina.</EH1>
        <EP style={{ margin: '16px auto 0', maxWidth: 380, textAlign: 'center' }}>On t'offre <b style={{ color: 'var(--espresso)' }}>100 points</b> et <b style={{ color: 'var(--espresso)' }}>−20%</b> à utiliser ce mois-ci. Fais-toi (vraiment) plaisir.</EP>
        <div style={{ margin: '24px auto 0', display: 'inline-flex', alignItems: 'center', gap: 10, background: 'var(--surface-2)', border: '1px dashed var(--c-age)', borderRadius: 12, padding: '14px 22px' }}>
          <Icon name="gift" size={18} style={{ color: 'var(--espresso)' }} />
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: 18, letterSpacing: '0.1em', color: 'var(--espresso)' }}>JOYEUX20</span>
        </div>
        <div style={{ marginTop: 24 }}><EBtn>Je me fais plaisir</EBtn></div>
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, color: 'var(--latte)', marginTop: 14 }}>Valable 30 jours · cumulable avec tes points</div>
      </div>
    </EmailShell>
  );
}

/* ---------- 8 · Win-back ---------- */
function WinbackEmail() {
  return (
    <EmailShell pad="0">
      <div style={{ height: 200, background: '#e6dccb', overflow: 'hidden' }}>
        <img src={window.CLOWIMG && window.CLOWIMG.sun} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 40%', display: 'block' }} />
      </div>
      <div style={{ padding: '36px 40px' }}>
        <EEyebrow>Ça fait un moment…</EEyebrow>
        <EH1 style={{ marginTop: 10 }}>Ta peau nous manque.</EH1>
        <EP>On a sorti de nouvelles routines depuis ta dernière visite — et on aimerait te revoir. Voici <b style={{ color: 'var(--espresso)' }}>−20%</b> pour reprendre là où tu t'étais arrêtée.</EP>
        <div style={{ background: 'var(--bg-alt)', borderRadius: 14, padding: '18px 20px', margin: '20px 0', textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--latte)' }}>Ton code retour</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, fontWeight: 500, color: 'var(--espresso)', letterSpacing: '0.04em', marginTop: 4 }}>TUNOUSMANQUES</div>
        </div>
        <div style={{ textAlign: 'center' }}><EBtn>Revenir chez Clow</EBtn></div>
      </div>
    </EmailShell>
  );
}

/* ---------- 9 · Replenishment ---------- */
function ReplenishEmail() {
  const p = EP_PRODUCTS.cream;
  return (
    <EmailShell>
      <EEyebrow color="#9a5d50">Petit rappel</EEyebrow>
      <EH1 style={{ marginTop: 10 }}>Bientôt à court ?</EH1>
      <EP>Ça fait ~6 semaines que tu as commandé ta <b style={{ color: 'var(--espresso)' }}>{p.name}</b>. Si le tube touche à sa fin, on te le renvoie en un clic — pour ne jamais casser ta routine.</EP>
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: 18, margin: '22px 0', display: 'flex', gap: 16, alignItems: 'center' }}>
        <ETile label={p.name} pimg={p.pimg} w={76} h={76} radius={12} />
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--latte)' }}>{p.brand}</div>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 15, fontWeight: 600, color: 'var(--fg-1)', margin: '2px 0 4px' }}>{p.name}</div>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 700, color: 'var(--fg-1)' }}>{p.now}</span>
        </div>
      </div>
      <EBtn full>Recommander en 1 clic</EBtn>
      <div style={{ textAlign: 'center', marginTop: 14, fontFamily: 'var(--font-sans)', fontSize: 12.5, color: 'var(--latte)' }}>
        <Icon name="sparkles" size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />+26 points sur cette commande
      </div>
    </EmailShell>
  );
}

/* ---------- 10 · Review request ---------- */
function ReviewEmail() {
  const p = EP_PRODUCTS.serum;
  return (
    <EmailShell>
      <div style={{ textAlign: 'center' }}>
        <EEyebrow>Alors, ta routine ?</EEyebrow>
        <EH1 style={{ marginTop: 10 }}>Donne-nous ton avis</EH1>
        <EP style={{ textAlign: 'center', margin: '12px auto 0', maxWidth: 380 }}>Tu utilises ton <b style={{ color: 'var(--espresso)' }}>{p.name}</b> depuis quelques semaines. Comment ta peau le vit ? Ton retour aide toute la communauté Clow — et te rapporte des points.</EP>
      </div>
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: '20px', margin: '22px 0', textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center' }}><ETile label={p.name} pimg={p.pimg} w={84} h={84} radius={12} /></div>
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14.5, fontWeight: 600, color: 'var(--fg-1)', margin: '12px 0 10px' }}>{p.brand} · {p.name}</div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 6 }}>
          {[0, 1, 2, 3, 4].map((i) => <Icon key={i} name="star" size={26} style={{ color: 'var(--warning)' }} />)}
        </div>
      </div>
      <div style={{ textAlign: 'center' }}><EBtn>Laisser mon avis · +20 pts</EBtn></div>
    </EmailShell>
  );
}

/* ---------- 11 · Back in stock ---------- */
function StockEmail() {
  const p = EP_PRODUCTS.cleanser;
  return (
    <EmailShell>
      <EEyebrow color="#3f5638">De retour en stock</EEyebrow>
      <EH1 style={{ marginTop: 10 }}>Il est revenu ✨</EH1>
      <EP>Le produit que tu attendais est de nouveau disponible. Les réassorts partent vite — fonce avant qu'il ne reparte.</EP>
      <div style={{ border: '1px solid var(--border)', borderRadius: 16, overflow: 'hidden', margin: '22px 0' }}>
        <div style={{ height: 180, background: 'var(--white)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid var(--border)' }}>
          <img src={window.CLOWPROD && window.CLOWPROD[p.pimg]} alt={p.name} style={{ height: '88%', objectFit: 'contain' }} />
        </div>
        <div style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--latte)' }}>{p.brand}</div>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 15.5, fontWeight: 600, color: 'var(--fg-1)' }}>{p.name}</div>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-sans)', fontSize: 12, fontWeight: 600, color: 'var(--success)', marginTop: 4 }}><span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--success)' }} />En stock</span>
          </div>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: 18, color: 'var(--sale)' }}>{p.now}</span>
        </div>
      </div>
      <EBtn full>Ajouter au panier</EBtn>
    </EmailShell>
  );
}


/* ---------- 12 · Article · Routine coréenne 10 étapes ---------- */
function Article10StepEmail() {
  const steps = [
    { n: '01', t: 'Démaquillant huile', p: EP_PRODUCTS.cleanser, why: 'Dissout SPF, sébum et maquillage sans dessécher la barrière.' },
    { n: '02', t: 'Nettoyant doux', p: EP_PRODUCTS.toner, why: 'La 2ᵉ couche, à base d\'eau : élimine sueur et pollution.' },
    { n: '03', t: 'Sérum hydratant', p: EP_PRODUCTS.serum, why: 'L\'acide hyaluronique en 5 poids moléculaires : hydrate en profondeur.' },
    { n: '04', t: 'Crème barrière', p: EP_PRODUCTS.cream, why: 'Scelle l\'hydratation et renforce la barrière cutanée.' },
  ];
  return (
    <EmailShell pad="0">
      <div style={{ height: 200, background: '#e6dccb', overflow: 'hidden' }}>
        <img src={window.CLOWIMG && window.CLOWIMG.ritual} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 40%', display: 'block' }} />
      </div>
      <div style={{ padding: '36px 40px 8px' }}>
        <EEyebrow>Le journal Clow · Lecture 3 min</EEyebrow>
        <EH1 style={{ marginTop: 10 }}>La routine coréenne, étape par étape.</EH1>
        <EP>Tout le monde parle des « 10 étapes » mais la vérité ? Une vraie routine K-beauty se construit autour de <b style={{ color: 'var(--espresso)' }}>4 gestes essentiels</b> — le reste, c'est du sur-mesure. On t'explique, et on te montre les produits qu'on aime pour chaque étape.</EP>
      </div>
      <div style={{ padding: '12px 40px 8px' }}>
        {steps.map((s, i) => (
          <div key={s.n} style={{ display: 'flex', gap: 18, alignItems: 'flex-start', padding: '20px 0', borderBottom: i < steps.length - 1 ? '1px solid var(--border)' : 'none' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 32, color: 'var(--c-glass)', flex: 'none', lineHeight: 1, paddingTop: 6, minWidth: 42 }}>{s.n}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 20, color: 'var(--espresso-deep)', lineHeight: 1.1 }}>{s.t}</div>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: 13.5, color: 'var(--mocha)', margin: '6px 0 12px', lineHeight: 1.55 }}>{s.why}</div>
              <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 12, display: 'flex', gap: 12, alignItems: 'center' }}>
                <ETile label={s.p.name} pimg={s.p.pimg} w={52} h={52} radius={8} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: 'var(--font-sans)', fontSize: 10.5, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--latte)' }}>{s.p.brand}</div>
                  <div style={{ fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 600, color: 'var(--fg-1)', lineHeight: 1.25 }}>{s.p.name}</div>
                </div>
                <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: 13.5, color: 'var(--fg-1)', flex: 'none' }}>{s.p.now}</span>
              </div>
              <div style={{ marginTop: 10 }}>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: 12.5, fontWeight: 600, color: 'var(--espresso)', textDecoration: 'underline', textUnderlineOffset: 3 }}>Découvrir le produit →</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ padding: '20px 40px 36px' }}>
        <div style={{ background: 'var(--c-glass-tint)', borderRadius: 14, padding: '18px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14 }}>
          <div>
            <div style={{ fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: 15, color: 'var(--espresso-deep)' }}>Tu veux les 4 d'un coup ?</div>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12.5, color: 'var(--mocha)' }}>Pack Glass Skin · <b style={{ color: 'var(--sale)' }}>€79,95</b> au lieu de €89,95</div>
          </div>
          <EBtn>Voir le pack</EBtn>
        </div>
      </div>
    </EmailShell>
  );
}

/* ---------- 13 · Article · Anti-imperfections (mythbusting) ---------- */
function ArticlePoreEmail() {
  const heroes = [EP_PRODUCTS.toner, { brand: 'Anua', name: 'Azelaic Acid 10 Serum', now: '€24,95', pimg: 'azelaic' }, { brand: 'Aestura', name: 'Atobarrier 365 Cream', now: '€28,95', pimg: 'atobarrier' }];
  return (
    <EmailShell pad="0">
      <div style={{ background: 'var(--c-pores-tint)', padding: '40px 40px 32px' }}>
        <EEyebrow color="#4f5e3a">Le journal Clow · Idées reçues</EEyebrow>
        <EH1 style={{ marginTop: 10, fontSize: 36 }}>Pores dilatés :<br />ce qui marche (et ce qui ne marche pas).</EH1>
        <EP style={{ margin: '14px 0 0' }}>Spoiler : « resserrer les pores » est un mythe. Mais on peut <b style={{ color: 'var(--espresso)' }}>les rendre invisibles</b> — en travaillant le sébum, la texture et l'hydratation. On t'explique.</EP>
      </div>
      <div style={{ padding: '28px 40px 8px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {[
            ['Mythe', 'L\'eau froide ferme les pores.', 'Faux. Les pores n\'ont pas de muscles. Concentre-toi sur le nettoyage et l\'hydratation.'],
            ['Mythe', 'Plus on exfolie, mieux c\'est.', 'Faux. Au-delà de 2x par semaine tu fragilises la barrière et la peau sur-produit du sébum.'],
            ['Vrai', 'Un sérum à la niacinamide change tout.', 'Régule le sébum, lisse la texture, atténue les rougeurs post-imperfection en quelques semaines.'],
          ].map(([badge, t, d]) => (
            <div key={t} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '14px 16px' }}>
              <span style={{ display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: 10.5, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: badge === 'Vrai' ? 'var(--success)' : 'var(--sale)', background: badge === 'Vrai' ? 'var(--success-tint)' : 'var(--error-tint)', padding: '3px 8px', borderRadius: 999, marginBottom: 6 }}>{badge}</span>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14.5, fontWeight: 600, color: 'var(--fg-1)' }}>{t}</div>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--mocha)', marginTop: 4, lineHeight: 1.55 }}>{d}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ padding: '28px 40px 36px' }}>
        <EEyebrow>Notre trio anti-pores</EEyebrow>
        <div style={{ marginTop: 14 }}>
          {heroes.map((p, i) => (
            <div key={p.name} style={{ display: 'flex', gap: 14, alignItems: 'center', padding: '14px 0', borderBottom: i < heroes.length - 1 ? '1px solid var(--border)' : 'none' }}>
              <ETile label={p.name} pimg={p.pimg} w={64} h={64} radius={10} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: 10.5, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--latte)' }}>{p.brand}</div>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 600, color: 'var(--fg-1)', lineHeight: 1.25 }}>{p.name}</div>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: 12.5, fontWeight: 700, color: 'var(--fg-1)' }}>{p.now}</span>
              </div>
              <span style={{ fontFamily: 'var(--font-sans)', fontSize: 12, fontWeight: 600, color: 'var(--espresso)', textDecoration: 'underline', textUnderlineOffset: 3, flex: 'none' }}>Voir →</span>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: 22 }}><EBtn>Lire l'article complet</EBtn></div>
      </div>
    </EmailShell>
  );
}

const EMAILS = [
  { id: 'welcome', label: 'Bienvenue −15%', subject: 'Bienvenue chez Clow — voici tes −15% 🤍', Comp: WelcomeEmail },
  { id: 'routine', label: 'Routine (quiz)', subject: 'Lina, ta routine Glass Skin est prête', Comp: RoutineEmail },
  { id: 'cart', label: 'Panier abandonné', subject: 'Ta peau n\'a pas oublié ton panier…', Comp: CartEmail },
  { id: 'order', label: 'Confirmation', subject: 'Merci ! Ta commande #CLW-2041 est confirmée', Comp: OrderEmail },
  { id: 'ship', label: 'Expédition', subject: 'C\'est parti — ta commande est en route ✈', Comp: ShipEmail },
  { id: 'rewards', label: 'Points fidélité', subject: 'Tu as 340 points Clow 🎉', Comp: RewardsEmail },
  { id: 'birthday', label: 'Anniversaire', subject: 'Joyeux anniversaire, Lina 🎂 (cadeau à l\'intérieur)', Comp: BirthdayEmail },
  { id: 'winback', label: 'Win-back', subject: 'Ta peau nous manque — voici −20%', Comp: WinbackEmail },
  { id: 'replenish', label: 'Réassort', subject: 'Bientôt à court de ta crème ?', Comp: ReplenishEmail },
  { id: 'review', label: 'Avis produit', subject: 'Alors, ta routine ? Donne ton avis (+20 pts)', Comp: ReviewEmail },
  { id: 'stock', label: 'Retour en stock', subject: 'De retour en stock ✨ ton produit t\'attend', Comp: StockEmail },
  { id: 'article10', label: 'Article · Routine 10 étapes', subject: 'La routine coréenne (et les 4 étapes essentielles)', Comp: Article10StepEmail },
  { id: 'articlePore', label: 'Article · Pores dilatés', subject: 'Pores dilatés : ce qui marche vraiment', Comp: ArticlePoreEmail },
];

window.EMAILS = EMAILS;
