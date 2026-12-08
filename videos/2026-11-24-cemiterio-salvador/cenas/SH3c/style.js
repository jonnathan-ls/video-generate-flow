// SH3c: Short SH3, 15,00-17,90 s. "Sem carrasco": a corda vazia balança de perto, os guardas se entreolham e giram;
// "foram fuzilados": corte seco para trás de uma fila de fuzis em silhueta, de costas, clarão abafado em "fuzilados"
// (sem alvo à vista, sem corpo, sem sangue); corte para a fumaça sobre a praça vazia.
(() => {
  const get = (u) => { const x = new XMLHttpRequest(); x.open('GET', u, false); x.send(); if (x.status !== 200) throw new Error('falta ' + u); return x.responseText; };
  (0, eval)(get('./lib/short.js'));
  (0, eval)(get('./base.js'));
  (0, eval)(get('./forca.js'));
  const words = JSON.parse(get('./words.json')).words;
  const FROM = 15.00, DUR = 2.90, GX = 891.5, GZ = -6.5, END = FROM + DUR;
  const sc = window.forca({
    id: 'SH3c', dur: DUR, from: FROM, tBase: 37.0, corr: [6, 18], flashT: 16.24,
    shots: [
      { t0: -1e9, cam: [[15.0, [GX + 2.2, 2.9, GZ + 4.6], [GX, 2.15, GZ], 46], [16.0, [GX + 1.4, 3.1, GZ + 3.8], [GX, 2.2, GZ], 44]] },
      { t0: 16.0, cam: [[16.0, [GX + 6.8, 1.0, GZ + 13.0], [GX - 1.2, 1.3, GZ + 6.4], 56], [16.62, [GX + 6.4, 1.05, GZ + 12.6], [GX - 1.2, 1.35, GZ + 6.2], 55]] },
      { t0: 16.62, cam: [[16.62, [GX + 6.2, 2.4, GZ + 11.8], [GX - 0.4, 1.7, GZ + 4.5], 50], [END, [GX + 5.0, 3.0, GZ + 10.2], [GX - 0.8, 2.0, GZ + 2.0], 48]] },
    ],
    guards: (s) => {
      const turn = K.ease.inOut(K.clamp((s - 15.25) / 0.5));
      return [[GX - 1.6, GZ + 1.7, Math.PI / 2 + turn * 1.9, 1, 0], [GX + 1.6, GZ + 1.7, -Math.PI / 2 - turn * 1.7, 1, 0], [GX + 3.6, GZ + 4.2, -0.4 + Math.sin(s * 1.3), s < 16 ? 1 : 0, 0]];
    },
    firing: (s) => (s >= 16.0 && s < 16.62 ? 1 : 0),
    sound(k) {
      const EV = []; window.__events = EV;
      const ev = (t, kind, note, o = {}) => EV.push(Object.assign({ t: +(t - FROM).toFixed(2), kind, reason: `scene:SH3c@${t.toFixed(2)}`, note }, o));
      const P = (n, t, p) => k.play(n, t - FROM, p);
      window.__leito = 'open dirt square in a colonial town by day, steady dry wind, distant birds';
      k.play('wind', 0, { dur: DUR, gain: 0.16 });
      P('tock', 15.22, { gain: 0.6 });
      ev(15.20, 'creak', 'corda vazia balança, sem ninguém na forca', { reason: 'word:carrasco', som: 'a single deep heavy bass knock of a wooden beam', som_dur: 0.9, som_ganho: 4.2 });
      P('whoosh', 15.92, { dur: 0.25, gain: 0.5 });
      ev(16.00, 'whoosh', 'corte seco para a fila de fuzis', { reason: 'scene:SH3c@16.00', som: 'a quick dry cloth swish', som_dur: 0.3, som_ganho: 2.2 });
      P('impact', 16.24, { gain: 1.0 });
      ev(16.24, 'impact', 'clarão abafado dos fuzis', { reason: 'word:fuzilados', som: 'a distant muffled musket volley in open air, soft and dull', som_dur: 1.2, som_ganho: 2.4 });
      P('wind', 16.62, { dur: 1.2, gain: 0.25 });
      ev(16.66, 'wind', 'fumaça sobre a praça vazia', { reason: 'scene:SH3c@16.66', som: 'a soft gust of wind carrying gunsmoke away', som_dur: 1.2, som_ganho: 2.0 });
    },
  });
  window.STYLE = window.shortCut(sc, { id: 'SH3c', from: FROM, dur: DUR, fovK: 1, words, soft: { engine: 0.3, waves: 0.5, wind: 0.5 }, map: [[FROM, 0], [FROM + DUR, DUR]], semTexto: false });
})();
