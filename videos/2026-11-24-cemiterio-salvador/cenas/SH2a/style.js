// SH2a: Short SH2 cenas 01-04 (0,00-7,08 s), vertical 1080x1920. Quadro 0: o poço aberto no pátio visto de cima,
// chuva caindo dentro, contador "DIA 1" no canto; em "cemitério" esqueletos pontilhados em âmbar acendem sob o poço;
// em "Nenhum osso" eles somem e o contador corre até "DIA 4"; em "estacionamento" a câmera sobe e mostra as vagas,
// os carros e os prédios em volta.
(() => {
  const get = (u) => { const x = new XMLHttpRequest(); x.open('GET', u, false); x.send(); if (x.status !== 200) throw new Error('falta ' + u); return x.responseText; };
  (0, eval)(get('./lib/short.js'));
  (0, eval)(get('./base.js'));
  (0, eval)(get('./dia.js'));
  const words = JSON.parse(get('./words.json')).words;
  const DUR = 7.08;
  const DIAS = [[0, 'DIA 1'], [2.4, 'DIA 2'], [2.66, 'DIA 3'], [2.92, 'DIA 4']]; // corre enquanto os esqueletos somem, antes de "Nenhum" (2,98)
  const sc = window.poco({
    id: 'SH2a', dur: DUR,
    cam: [[0, [4.4, 18.6, 0.5], [2.0, -1.5, 0.1], 50], [2.4, [4.1, 17.7, 0.1], [2.0, -1.5, 0.0], 50], [4.7, [3.8, 16.9, -0.3], [1.9, -1.5, -0.1], 50],
          [5.9, [9.0, 15.0, 6.0], [0.6, -1.2, -0.4], 48], [DUR, [15.5, 12.5, 13.5], [-0.2, -0.8, -2.0], 46]],
    roll: (t) => 0.1 * K.ease.inOut(K.clamp(t / 4.7)),
    skel: { in: (t) => K.smooth(1.32, 1.95, t), out: (t) => K.smooth(2.2, 2.78, t) },
    counter: (t) => { const d = DIAS.filter(([s]) => s <= t).pop(); return { txt: d[1], since: d[0] === 0 ? -1 : d[0], a: 1 - K.smooth(4.9, 5.5, t) }; },
    sound(k) {
      const EV = []; window.__events = EV;
      const ev = (t, kind, note, o = {}) => EV.push(Object.assign({ t: +t.toFixed(2), kind, reason: `scene:SH2a@${t.toFixed(2)}`, note }, o));
      window.__leito = 'steady rain falling into a muddy excavation pit at night';
      k.play('wind', 0, { dur: DUR, gain: 0.12 });
      k.noise(0, { dur: DUR, color: 'pink', filter: 'highpass', f: 1800, a: 0.2, hold: DUR - 0.5, gain: 0.06, bus: 'amb' });
      k.play('shimmer', 1.5, { dur: 1.1, gain: 0.8 });
      ev(1.56, 'shimmer', 'esqueletos pontilhados acendem sob o poço', { reason: 'word:cemitério', som: 'a soft eerie glassy shimmer with a low hum', som_dur: 1.0, som_ganho: 2.2 });
      k.play('erase', 2.2, { dur: 0.7, gain: 0.55 });
      ev(2.22, 'swish', 'esqueletos se desfazem em pontos', { som: 'fine sand grains scattering and dissolving softly', som_dur: 0.7, som_ganho: 2.6 });
      for (const [t] of DIAS.slice(1)) {
        k.play('tick', t, { gain: 1.0, f: 3800 });
        ev(t, 'tick', 'contador vira o dia', { som: 'a mechanical flip counter clicking once', som_dur: 0.15, som_ganho: 2.4 });
      }
      k.play('whoosh', 4.76, { dur: 1.2, gain: 0.5 });
      ev(4.85, 'whoosh', 'câmera sobe e mostra o estacionamento', { reason: 'word:estacionamento', som: 'a soft airy rising whoosh pulling back', som_dur: 1.2 });
    },
  });
  window.STYLE = window.shortCut(sc, { id: 'SH2a', from: 0, dur: DUR, fovK: 1, words, soft: { engine: 0.3, waves: 0.5, wind: 0.5 }, map: [[0, 0], [DUR, DUR]], semTexto: false });
})();
