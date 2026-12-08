// SH3f: Short SH3 cenas 20-22 (27,74-33,28 s), vertical 1080x1920, mundo do B03 (FN). Em "Estudos" uma multidão anônima,
// em silhueta sépia translúcida, aparece sobre a terra escura do terreno; em "pode guardar" ela desce e se dissolve na terra;
// em "revolta" a câmera assenta sobre a terra vazia. Sem nomes, sem os 4 condenados, sem marca de hoje.
(() => {
  const get = (u) => { const x = new XMLHttpRequest(); x.open('GET', u, false); x.send(); if (x.status !== 200) throw new Error('falta ' + u); return x.responseText; };
  (0, eval)(get('./lib/short.js'));
  (0, eval)(get('./base.js'));
  (0, eval)(get('./forca.js'));
  const words = JSON.parse(get('./words.json')).words;
  const FROM = 27.74, DUR = 5.54, NPX = 908.2, NPZ = -0.4;
  const sc = window.forca({
    id: 'SH3f', dur: DUR, from: FROM, tBase: 46.9, patch: true, gallows: false, dirt: false, wind: 0.6,
    cam: [[27.74, [NPX - 2.6, 3.6, NPZ + 9.6], [NPX, 0.9, NPZ], 44], [29.6, [NPX - 1.2, 4.6, NPZ + 8.4], [NPX, 0.6, NPZ], 44],
          [32.06, [NPX + 0.6, 5.4, NPZ + 10.4], [NPX + 0.2, 0.3, NPZ - 2.6], 46], [33.28, [NPX + 0.8, 5.0, NPZ + 9.6], [NPX + 0.2, 0.3, NPZ - 2.6], 45]],
    crowd: (s) => ({ a: K.smooth(27.74, 28.3, s), d: K.smooth(30.0, 31.9, s) }),
    sound(k) {
      const EV = []; window.__events = EV;
      const ev = (t, kind, note, o = {}) => EV.push(Object.assign({ t: +(t - FROM).toFixed(2), kind, reason: `scene:SH3f@${t.toFixed(2)}`, note }, o));
      const P = (n, t, p) => k.play(n, t - FROM, p);
      window.__leito = 'open field of dark earth at dusk, low wind over grass';
      k.play('wind', 0, { dur: DUR, gain: 0.12 });
      P('whoosh', 27.74, { dur: 0.9, gain: 0.5 });
      ev(27.74, 'whoosh', 'multidão anônima surge sobre a terra', { reason: 'word:Estudos', som: 'a soft breathy swell of many faint voices fading in', som_dur: 1.0, som_ganho: 2.2 });
      k.noise(30.0 - FROM, { dur: 1.9, color: 'brown', filter: 'lowpass', f: 160, a: 0.4, hold: 1.0, gain: 0.5 });
      ev(30.0, 'rumble', 'multidão desce e some na terra', { reason: 'word:pode', som: 'a low deep rumble of earth settling, slow and heavy', som_dur: 1.9, som_ganho: 2.6 });
      P('thud', 32.06, { gain: 0.8, f: 58 });
      ev(32.06, 'thud', 'câmera assenta sobre a terra vazia', { reason: 'word:revolta', som: 'a single muffled thump of soil', som_dur: 0.5, som_ganho: 2.6 });
    },
  });
  window.STYLE = window.shortCut(sc, { id: 'SH3f', from: FROM, dur: DUR, fovK: 1, words, soft: { engine: 0.3, waves: 0.5, wind: 0.5 }, map: [[FROM, 0], [FROM + DUR, DUR]] });
})();
