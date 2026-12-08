// SH3a: Short SH3 (shorts/SH3-males.md) cenas 01-05, 0,00-7,20 s, vertical 1080x1920, mundo do B03 (Campo da Pólvora de dia).
// Quadro 0: forca de madeira vazia num largo de terra, luz neutra, uma corda balançando ao vento. Guardas de anil procuram
// em volta, ninguém sobe; "14 DE MAIO DE 1835" entra em "catorze"; a câmera contorna a forca e sobe mostrando os telhados.
(() => {
  const get = (u) => { const x = new XMLHttpRequest(); x.open('GET', u, false); x.send(); if (x.status !== 200) throw new Error('falta ' + u); return x.responseText; };
  (0, eval)(get('./lib/short.js'));
  (0, eval)(get('./base.js'));
  (0, eval)(get('./forca.js'));
  const words = JSON.parse(get('./words.json')).words;
  const FROM = 0, DUR = 7.20, GX = 891.5;
  const sc = window.forca({
    id: 'SH3a', dur: DUR, from: FROM, tBase: 37.0,
    cam: [[0, [GX + 1.6, 2.0, 5.4], [GX, 1.05, -6.5], 50], [2.9, [GX + 0.4, 1.9, 4.0], [GX, 1.2, -6.5], 50],
          [4.9, [GX + 6.8, 2.3, 0.4], [GX - 0.3, 2.1, -6.5], 48], [6.0, [GX + 6.0, 5.6, 3.0], [GX - 2.0, 3.2, -40], 47],
          [DUR, [GX + 3.6, 9.2, 5.6], [GX - 4.0, 2.0, -80], 34]],
    guards: true,
    tags: (s) => [{ txt: '14 DE MAIO DE 1835', since: 3.22, a: 1 - K.smooth(6.95, 7.2, s) }],
    sound(k) {
      const EV = []; window.__events = EV;
      const ev = (t, kind, note, o = {}) => EV.push(Object.assign({ t: +(t - FROM).toFixed(2), kind, reason: `scene:SH3a@${t.toFixed(2)}`, note }, o));
      const P = (n, t, p) => k.play(n, t - FROM, p);
      window.__leito = 'open dirt square in a colonial town by day, steady dry wind, distant birds';
      k.play('wind', 0, { dur: DUR, gain: 0.14 });
      k.noise(0, { dur: DUR, color: 'pink', filter: 'highpass', f: 1800, a: 0.2, hold: DUR - 0.5, gain: 0.06, bus: 'amb' });
      P('tock', 0.25, { gain: 0.7 });
      ev(0.25, 'creak', 'corda vazia balança na trave', { som: 'a single deep heavy bass knock of a wooden beam', som_dur: 0.9, som_ganho: 6.5 });
      P('tock', 1.62, { gain: 0.6 });
      ev(1.66, 'creak', 'ninguém sobe: só a corda range', { reason: 'word:carrasco', som: 'a single deep heavy bass knock of a wooden beam', som_dur: 0.8, som_ganho: 12 });
      P('thud', 2.3, { gain: 0.5 });
      ev(2.3, 'steps', 'guardas andam em volta procurando', { som: 'heavy boots walking slowly on packed dry dirt, three steps', som_dur: 1.0, som_ganho: 2.2 });
      P('stamp', 3.2, { gain: 0.8 });
      ev(3.22, 'stamp', 'etiqueta 14 DE MAIO DE 1835', { reason: 'word:catorze', som: 'a paper label slapped firmly onto a wooden board', som_dur: 0.3, som_ganho: 2.4 });
      P('whoosh', 5.4, { dur: 1.4, gain: 0.5 });
      ev(5.55, 'whoosh', 'câmera sobe e mostra os telhados de Salvador', { reason: 'word:trinta', som: 'a soft airy rising whoosh lifting over rooftops', som_dur: 1.3, som_ganho: 2.0 });
    },
  });
  window.STYLE = window.shortCut(sc, { id: 'SH3a', from: FROM, dur: DUR, fovK: 1, words, soft: { engine: 0.3, waves: 0.5, wind: 0.5 }, map: [[FROM, 0], [FROM + DUR, DUR]], semTexto: false });
})();
