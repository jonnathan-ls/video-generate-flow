// SH1l: Short SH1 cenas 22-23 (34,30-38,30 s), vertical 1080x1920. O pátio de cima como no quadro 0: a cruz sépia
// reaparece por cima das vagas em "cemitério"; em "Assista" (36,46) a thumb do longo ocupa a tela.
(() => {
  const get = (u) => { const x = new XMLHttpRequest(); x.open('GET', u, false); x.send(); if (x.status !== 200) throw new Error('falta ' + u); return x.responseText; };
  (0, eval)(get('./lib/short.js'));
  (0, eval)(get('./base.js'));
  (0, eval)(get('./patio.js'));
  const words = JSON.parse(get('./words.json')).words;
  const DUR = 4.0;
  const sc = window.patio({
    id: 'SH1l', dur: DUR, tBase: 33.8,
    cam: [[0, [-0.6, 27, 6.4], [0, 0, -4.5]], [DUR, [0.5, 22.5, 4.4], [0, 0, -4.2]]],
    crossK: (t) => K.ease.out(K.clamp((t - 0.2) / 0.45)),
    veilK: (t) => 1,
    moverT: [0.4, 3.6, -10.5],
    sound(k) {
      const EV = []; window.__events = EV;
      const ev = (t, kind, note, o = {}) => EV.push(Object.assign({ t: +t.toFixed(2), kind, reason: `scene:SH1l@${t.toFixed(2)}`, note }, o));
      window.__leito = 'steady rain falling on wet city asphalt at night';
      k.play('wind', 0, { dur: DUR, gain: 0.14 });
      k.noise(0, { dur: DUR, color: 'pink', filter: 'highpass', f: 1700, a: 0.2, hold: DUR - 0.5, gain: 0.05, bus: 'amb' });
      k.play('stroke', 0.26, { dur: 0.5, gain: 0.7 });
      ev(0.26, 'stroke', 'a cruz sépia reaparece sobre as vagas', { reason: 'word:cemitério', som: 'a quill pen drawing a quick firm stroke on parchment', som_dur: 0.5, som_ganho: 1.6 });
      k.play('car', 0.6, { dur: 2.6, gain: 0.45, pan: 0.2 });
      ev(1.6, 'rumble', 'carro passando ao fundo do pátio', { som: 'a car passing slowly on wet asphalt at night', som_dur: 2.4, som_ganho: 4.6 });
      k.play('whoosh', 1.86, { dur: 0.45, gain: 0.55 });
      ev(2.16, 'whoosh', 'thumb do longo entra na tela', { reason: 'word:Assista', som: 'a short soft swoosh of a card sliding in', som_dur: 0.5 });
    },
  });
  window.STYLE = window.shortCut(sc, { id: 'SH1l', from: 34.3, dur: DUR, fovK: 1, words, soft: { engine: 0.3, waves: 0.5, wind: 0.5 }, map: [[34.3, 0], [34.3 + DUR, DUR]], fim: { t: 36.46, img: './thumb.jpg' } });
})();
