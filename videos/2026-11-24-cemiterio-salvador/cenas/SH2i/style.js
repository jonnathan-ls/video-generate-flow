// SH2i: Short SH2 cenas 26-28 (39,70-44,50 s), vertical 1080x1920. A câmera desce do alto do pátio até a boca do
// poço e para no mesmo enquadramento do quadro 0 (chuva caindo dentro, contador "DIA 1" no canto); em "Assista" a
// thumb do vídeo longo entra por cima (cartão final).
(() => {
  const get = (u) => { const x = new XMLHttpRequest(); x.open('GET', u, false); x.send(); if (x.status !== 200) throw new Error('falta ' + u); return x.responseText; };
  (0, eval)(get('./lib/short.js'));
  (0, eval)(get('./base.js'));
  (0, eval)(get('./dia.js'));
  const words = JSON.parse(get('./words.json')).words;
  const FROM = 39.7, DUR = 4.8;
  const sc = window.poco({
    id: 'SH2i', dur: DUR,
    cam: [[0, [17.0, 26.0, 15.0], [0.0, -1.0, -1.5], 46], [1.3, [9.0, 21.5, 6.0], [1.2, -1.4, -0.5], 48], [2.3, [4.4, 18.6, 0.5], [2.0, -1.5, 0.1], 50], [DUR, [4.1, 17.6, 0.2], [2.0, -1.5, 0.0], 50]],
    roll: (t) => 0.1 * K.ease.inOut(K.clamp((t - 0.6) / 1.7)),
    counter: (t) => (t < 2.15 ? null : { txt: 'DIA 1', since: 2.15 }),
    sound(k) {
      const EV = []; window.__events = EV;
      const ev = (t, kind, note, o = {}) => EV.push(Object.assign({ t: +t.toFixed(2), kind, reason: `scene:SH2i@${t.toFixed(2)}`, note }, o));
      window.__leito = 'steady rain falling into a muddy excavation pit at night';
      k.play('wind', 0, { dur: DUR, gain: 0.12 });
      k.noise(0, { dur: DUR, color: 'pink', filter: 'highpass', f: 1800, a: 0.2, hold: DUR - 0.5, gain: 0.06, bus: 'amb' });
      k.play('whoosh', 0.05, { dur: 2.0, gain: 0.45 });
      ev(0.1, 'whoosh', 'câmera desce do alto até a boca do poço', { som: 'a slow airy descending whoosh', som_dur: 2.0 });
      k.play('tick', 2.15, { gain: 1.0, f: 3800 });
      ev(2.15, 'tick', 'contador volta para o dia 1', { som: 'a mechanical flip counter clicking once', som_dur: 0.15, som_ganho: 2.4 });
    },
  });
  window.STYLE = window.shortCut(sc, { id: 'SH2i', from: FROM, dur: DUR, fovK: 1, words, soft: { engine: 0.3, waves: 0.5, wind: 0.5 }, map: [[FROM, 0], [FROM + DUR, DUR]], semTexto: false, fim: { t: 42.68, img: './thumb.jpg' } });
})();
