// SH1a: Short SH1 cenas 01-03 (0,00-4,20 s), vertical 1080x1920. Quadro 0: o pátio cinza de cima, carros parados,
// a cruz sépia a tinta já desenhada por cima das vagas; em "cemitério" o contorno acende sob os carros; em "mapa"
// o pátio vira a planta de Bellin (a cruz dela cai sobre a nossa) e a câmera recua até a planta inteira.
(() => {
  const get = (u) => { const x = new XMLHttpRequest(); x.open('GET', u, false); x.send(); if (x.status !== 200) throw new Error('falta ' + u); return x.responseText; };
  (0, eval)(get('./lib/short.js'));
  window.__markA = 0.3; // cruz e Y da planta a ~30%: só acendem nas palavras (SH1b)
  (0, eval)(get('./base.js'));
  (0, eval)(get('./patio.js'));
  const words = JSON.parse(get('./words.json')).words;
  const DUR = 4.2;
  const sc = window.patio({
    id: 'SH1a', dur: DUR, tBase: 33.8,
    cam: [[0, [0.6, 24, 5.2], [0, 0, -4.4]], [2.5, [-0.3, 20.5, 3.4], [0, 0, -4.3]], [4.2, [0, 135, -2.4], [0, 0, -4.2]]],
    crossK: (t) => 1,
    outK: (t) => K.clamp((t - 1.78) / 0.8),
    mapK: (t) => K.smooth(2.55, 3.45, t),
    moverT: [0, 3.3, -10.5],
    sound(k) {
      const EV = []; window.__events = EV;
      const ev = (t, kind, note, o = {}) => EV.push(Object.assign({ t: +t.toFixed(2), kind, reason: `scene:SH1a@${t.toFixed(2)}`, note }, o));
      window.__leito = 'steady rain falling on wet city asphalt at night';
      k.play('wind', 0, { dur: DUR, gain: 0.14 });
      k.noise(0, { dur: DUR, color: 'pink', filter: 'highpass', f: 1700, a: 0.2, hold: DUR - 0.5, gain: 0.05, bus: 'amb' });
      k.play('car', 0.2, { dur: 2.8, gain: 0.5, pan: -0.2 });
      ev(0.9, 'rumble', 'carro passando ao fundo do pátio', { som: 'a car passing slowly on wet asphalt at night', som_dur: 2.6, som_ganho: 2.8 });
      k.play('impact', 1.80, { gain: 1.1, f: 70 }); k.play('thud', 1.80, { gain: 1.0, f: 58 });
      ev(1.80, 'impact', 'contorno do cemitério acende sob os carros', { reason: 'word:cemitério', som: 'a deep heavy cinematic bass boom with a low resonant tail', som_ganho: 3.2 });
      k.play('stroke', 2.05, { dur: 0.6, gain: 0.6 });
      ev(2.05, 'stroke', 'contorno sendo traçado a tinta', { som: 'a quill pen scratching quickly on parchment', som_dur: 0.6 });
      k.play('paper', 2.70, { dur: 0.9, gain: 0.7 });
      ev(2.70, 'paper', 'pátio vira papel antigo', { reason: 'word:mapa', som: 'heavy antique parchment map unrolling on a wooden desk', som_dur: 1.0 });
      k.play('whoosh', 3.55, { dur: 0.7, gain: 0.5 });
      ev(4.05, 'whoosh', 'câmera recua até a planta inteira', { som: 'a soft airy rising whoosh pulling back', som_dur: 0.8 });
    },
  });
  window.STYLE = window.shortCut(sc, { id: 'SH1a', from: 0, dur: DUR, fovK: 1, words, soft: { engine: 0.3, waves: 0.5, wind: 0.5 }, map: [[0, 0], [DUR, DUR]] });
})();
