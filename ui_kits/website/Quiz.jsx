/* global React, Icon, Button, Eyebrow, Price, ProductCard, ProductTile */
const { useState: useQ } = React;

const QUESTIONS = [
  {
    q: 'Comment ta peau se sent-elle en milieu de journée ?',
    opts: [
      { t: 'Elle tiraille, elle est inconfortable', map: 'r-hydra' },
      { t: 'Elle brille au niveau de la zone T', map: 'r-imp' },
      { t: 'Plutôt équilibrée et confortable', map: 'r-glass' },
      { t: 'Elle rougit ou réagit facilement', map: 'r-sens' },
    ],
  },
  {
    q: 'Quelle est ta préoccupation n°1 en ce moment ?',
    opts: [
      { t: 'Manque d\'hydratation, peau terne', map: 'r-hydra' },
      { t: 'Imperfections, pores visibles', map: 'r-imp' },
      { t: 'Premières rides, perte de fermeté', map: 'r-age' },
      { t: 'Éclat, effet « peau de verre »', map: 'r-glass' },
    ],
  },
  {
    q: 'Comment réagis-tu aux nouveaux produits ?',
    opts: [
      { t: 'Aucun souci, ma peau tolère tout', map: 'r-glass' },
      { t: 'Parfois quelques boutons', map: 'r-imp' },
      { t: 'Souvent rougeurs / picotements', map: 'r-sens' },
      { t: 'Ma peau boit tout, elle en redemande', map: 'r-hydra' },
    ],
  },
  {
    q: 'Ton objectif rêvé pour ta peau ?',
    opts: [
      { t: 'Une peau repulpée et hydratée', map: 'r-hydra' },
      { t: 'Un teint net, sans imperfections', map: 'r-imp' },
      { t: 'Une peau ferme et lissée', map: 'r-age' },
      { t: 'Un glow lumineux et dewy', map: 'r-glass' },
    ],
  },
];

function Quiz({ onNav, onAdd }) {
  const R = window.CLOW.ROUTINES;
  const P = window.CLOW.PRODUCTS;
  const [step, setStep] = useQ(0); // 0..3 questions, then result
  const [scores, setScores] = useQ({});
  const total = QUESTIONS.length;
  const done = step >= total;

  function pick(map) {
    const ns = { ...scores, [map]: (scores[map] || 0) + 1 };
    setScores(ns);
    setStep(step + 1);
  }
  function reset() { setScores({}); setStep(0); }

  // winner
  let winId = 'r-glass', best = -1;
  Object.entries(scores).forEach(([k, v]) => { if (v > best) { best = v; winId = k; } });
  const win = R.find((r) => r.id === winId) || R[3];
  const recos = window.CLOW.recoFor(winId, 3);

  return (
    <div style={{ background: win && done ? win.tintv : 'var(--bg)', transition: 'background var(--dur-slow)', minHeight: 'calc(100vh - 113px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '56px 24px' }}>
      <div style={{ width: '100%', maxWidth: done ? 980 : 620 }}>
        {!done && (
          <div style={{ background: 'var(--surface-2)', borderRadius: 24, boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border)', padding: '38px 40px 34px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22 }}>
              <Eyebrow>Quiz · ta peau te parle</Eyebrow>
              <span style={{ fontSize: 13, color: 'var(--latte)', fontWeight: 600 }}>{step + 1} / {total}</span>
            </div>
            <div style={{ height: 6, background: 'var(--sand)', borderRadius: 99, marginBottom: 28 }}>
              <div style={{ height: '100%', width: ((step) / total) * 100 + '%', background: 'var(--espresso)', borderRadius: 99, transition: 'width var(--dur)' }} />
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 34, lineHeight: 1.12, color: 'var(--espresso-deep)', letterSpacing: '-0.02em', margin: '0 0 26px' }}>{QUESTIONS[step].q}</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {QUESTIONS[step].opts.map((o) => <QuizOption key={o.t} t={o.t} onClick={() => pick(o.map)} />)}
            </div>
            {step > 0 && <button onClick={() => setStep(step - 1)} style={{ marginTop: 22, background: 'none', border: 'none', color: 'var(--mocha)', cursor: 'pointer', fontFamily: 'var(--font-sans)', fontSize: 13.5, display: 'flex', alignItems: 'center', gap: 6 }}><Icon name="arrow-left" size={15} /> Précédent</button>}
          </div>
        )}

        {done && (
          <div>
            <div style={{ textAlign: 'center', marginBottom: 28 }}>
              <Eyebrow style={{ justifyContent: 'center' }}>Ton résultat</Eyebrow>
              <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 'clamp(40px,5vw,60px)', color: 'var(--espresso-deep)', letterSpacing: '-0.02em', margin: '10px 0 6px', lineHeight: 1.02 }}>Routine {win.name}</h2>
              <p style={{ color: 'var(--mocha)', fontSize: 17, maxWidth: 520, margin: '0 auto' }}>{win.sub}. Voici les soins qu'on a sélectionnés pour toi.</p>
            </div>
            <div style={{ background: 'var(--surface-2)', borderRadius: 24, boxShadow: 'var(--shadow-md)', border: '1px solid var(--border)', padding: 26 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
                {recos.map((p) => <ProductCard key={p.id} p={p} onAdd={onAdd} />)}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, marginTop: 24, paddingTop: 22, borderTop: '1px solid var(--border)', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ width: 44, height: 44, borderRadius: '50%', background: win.color, flex: 'none' }} />
                  <div><div style={{ fontWeight: 600, color: 'var(--fg-1)', fontSize: 14.5 }}>Pack {win.name} complet</div><div style={{ fontSize: 13, color: 'var(--latte)' }}>La routine entière, −15% pour ta 1ʳᵉ commande</div></div>
                </div>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <Button variant="secondary" onClick={reset}>Refaire le test</Button>
                  <Button variant="secondary" onClick={() => onNav('collection', { kind: 'routine', value: winId })}>Voir la routine</Button>
                  <Button onClick={() => onNav('collection', { kind: 'pack', value: 'p-' + winId.slice(2) })}>Voir le pack {win.name} <Icon name="arrow-right" size={16} /></Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function QuizOption({ t, onClick }) {
  const [h, setH] = useQ(false);
  return (
    <button onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ textAlign: 'left', cursor: 'pointer', fontFamily: 'var(--font-sans)', fontSize: 15.5, fontWeight: 500, color: 'var(--fg-1)',
        background: h ? 'var(--almond)' : 'var(--cream)', border: '1.5px solid ' + (h ? 'var(--espresso)' : 'var(--border)'), borderRadius: 14, padding: '17px 20px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', transition: 'all var(--dur-fast) var(--ease-out)' }}>
      {t}<span style={{ color: 'var(--espresso)', opacity: h ? 1 : 0.4, transition: 'opacity var(--dur)' }}><Icon name="arrow-right" size={18} /></span>
    </button>
  );
}

Object.assign(window, { Quiz });
