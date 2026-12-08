// SH1i: Short SH1 cena 18 (26,80-28,30 s), vertical 1080x1920. Raio-X vertical sem régua: o pátio do B01 (zona P)
// com o corte aberto; a câmera desce da vaga pela coluna de terra até o fundo quente (o pincel limpa a terra no SH1j).
(() => {
  const get = (u) => { const x = new XMLHttpRequest(); x.open('GET', u, false); x.send(); if (x.status !== 200) throw new Error('falta ' + u); return x.responseText; };
  window.__noRuler = true;
  (0, eval)(get('./lib/short.js'));
  (0, eval)(get('./base.js'));
  const words = JSON.parse(get('./words.json')).words;
  const base = window.STYLE, DUR = 1.5;
  const cam = [[0, [0.3, 2.4, 7.4], [0, 0.2, 0]], [DUR, [0, -1.9, 5.2], [0, -2.5, -1]]];
  const sc = Object.assign({}, base, {
    id: 'SH1i', name: 'SH1i raio-X vertical', duration: DUR,
    build(S) {
      const { camera } = S, api = base.build(S), X = window.__B01;
      const pos = K.mpath(cam.map(([t, p]) => [t, p])), aim = K.mpath(cam.map(([t, , a]) => [t, a]));
      return {
        update(t) {
          window.__rainT = 26.8 + t;
          api.update(K.lerp(17.8, 21.0, t / DUR));
          K.look(camera, pos(t), aim(t), 52); K.focus(camera, aim(t), 0.004);
          X.sky.position.copy(camera.position);
        },
      };
    },
    overlay: base.overlay,
    sound(k) {
      const EV = []; window.__events = EV;
      const ev = (t, kind, note, o = {}) => EV.push(Object.assign({ t: +t.toFixed(2), kind, reason: `scene:SH1i@${t.toFixed(2)}`, note }, o));
      window.__leito = 'deep underground earth rumble, muffled rain far above';
      k.play('wind', 0, { dur: DUR, gain: 0.1 });
      k.noise(0, { dur: DUR, color: 'brown', filter: 'lowpass', f: 180, a: 0.2, hold: DUR - 0.3, gain: 0.12, bus: 'amb' });
      k.play('riser', 0.05, { dur: 1.2, gain: 0.35 });
      ev(0.05, 'rumble', 'câmera desce pela coluna de terra', { reason: 'word:Sob', som: 'a low deep rumble of soil and earth shifting underground', som_dur: 1.2, som_ganho: 1.8 });
      k.play('erase', 1.12, { dur: 0.35, gain: 0.5 });
      ev(1.12, 'swish', 'terra escorrendo no fundo do corte', { som: 'a soft brush sweeping dry dirt', som_dur: 0.35, som_ganho: 3.6 });
    },
  });
  window.STYLE = window.shortCut(sc, { id: 'SH1i', from: 26.8, dur: DUR, fovK: 1, words, soft: { engine: 0.3, waves: 0.5, wind: 0.5 }, map: [[26.8, 0], [26.8 + DUR, DUR]] });
})();
