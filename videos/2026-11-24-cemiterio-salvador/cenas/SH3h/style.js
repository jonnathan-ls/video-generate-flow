// SH3h: Short SH3 cenas 27-28 (38,70-42,00 s), vertical 1080x1920. Corte seco de volta ao quadro 0: a forca vazia no largo
// de terra, a corda balançando (fecha o laço com o começo); em "Assista" entra o cartão final com a capa do vídeo completo.
(() => {
  const get = (u) => { const x = new XMLHttpRequest(); x.open('GET', u, false); x.send(); if (x.status !== 200) throw new Error('falta ' + u); return x.responseText; };
  (0, eval)(get('./lib/short.js'));
  (0, eval)(get('./base.js'));
  (0, eval)(get('./forca.js'));
  const words = JSON.parse(get('./words.json')).words;
  const FROM = 38.70, DUR = 3.30, GX = 891.5;
  const sc = window.forca({
    id: 'SH3h', dur: DUR, from: FROM, tBase: 37.0,
    cam: [[38.70, [GX + 1.6, 2.0, 5.4], [GX, 1.05, -6.5], 50], [42.0, [GX + 0.6, 1.9, 4.2], [GX, 1.2, -6.5], 50]],
    sound(k) {
      const EV = []; window.__events = EV;
      const ev = (t, kind, note, o = {}) => EV.push(Object.assign({ t: +(t - FROM).toFixed(2), kind, reason: `scene:SH3h@${t.toFixed(2)}`, note }, o));
      const P = (n, t, p) => k.play(n, t - FROM, p);
      window.__leito = 'open dirt square in a colonial town by day, steady dry wind, distant birds';
      k.play('wind', 0, { dur: DUR, gain: 0.14 });
      P('tock', 39.30, { gain: 1.0 });
      ev(39.30, 'creak', 'forca vazia, corda range no vão da fala', { reason: 'gap:39.22', som: 'a short sharp creak of a hemp rope tightening on a wooden beam', som_dur: 0.5, som_ganho: 12 });
      P('whoosh', 40.05, { dur: 0.5, gain: 0.5 });
      ev(40.12, 'whoosh', 'cartão final com a capa do vídeo', { reason: 'word:Assista', som: 'a short soft paper swoosh', som_dur: 0.4, som_ganho: 2.0 });
    },
  });
  window.STYLE = window.shortCut(sc, { id: 'SH3h', from: FROM, dur: DUR, fovK: 1, words, soft: { engine: 0.3, waves: 0.5, wind: 0.5 }, map: [[FROM, 0], [FROM + DUR, DUR]], fim: { t: 40.12, img: './thumb.jpg' } });
})();
