// SH3e: Short SH3 cenas 16-19 (22,10-27,74 s), vertical 1080x1920. Corte para outro tempo: o pátio cinza de hoje, de dia,
// visto do alto com as vagas pintadas; etiqueta "2025" em "2025"; em "começaram" uma única marca de giz aparece numa vaga
// vazia (sem tenda nem pá); em "cemitério" a marca vira um retângulo aberto, escuro; em "sumido" corte para o portão do
// pátio visto da rua, carros entrando, nenhuma lápide. Mundo do B01 (zona P) com céu, névoa e luz trocados por dia nublado.
(() => {
  const get = (u) => { const x = new XMLHttpRequest(); x.open('GET', u, false); x.send(); if (x.status !== 200) throw new Error('falta ' + u); return x.responseText; };
  (0, eval)(get('./lib/short.js'));
  (0, eval)(get('./base.js'));
  (0, eval)(get('./patio.js'));
  (0, eval)(get('./dia-cinza.js'));
  const words = JSON.parse(get('./words.json')).words;
  const FROM = 22.10, DUR = 5.64;
  const L = (s) => s - FROM;                       // tempo do Short -> tempo local
  const T_GIZ = L(24.36), T_COVA = L(25.64), T_CUT = L(26.22);
  const GX = -1.25, GZ = -5.0;                     // vaga vazia ao lado do carro claro
  const pt = window.patio({
    id: 'SH3e', dur: DUR, tBase: 33.8,
    cam: [[0, [0.2, 30, 2.0], [-0.4, 0, -4.6]], [T_GIZ, [-0.4, 19.5, -1.8], [-0.9, 0, -4.8]], [T_CUT, [-1.0, 11.0, -3.2], [GX, 0, GZ]], [DUR, [-1.0, 10.0, -3.4], [GX, 0, GZ]]],
    crossK: () => 0,
  });
  const sc = Object.assign({}, pt, {
    build(S) {
      const { THREE, scene, camera } = S;
      const api = pt.build(S), X = window.__B01;
      const day = window.diaCinza(S, X);
      const giz = window.gizMark(THREE, scene, GX, GZ);
      const gate = window.portao(THREE, scene, X);
      return {
        update(t) {
          api.update(Math.min(t, T_CUT - 0.001));
          day(t);
          giz(K.ease.out(K.clamp((t - T_GIZ) / 0.45)), K.ease.out(K.clamp((t - T_COVA) / 0.5)), 1);
          if (t >= T_CUT) {
            const u = (t - T_CUT) / (DUR - T_CUT);
            gate.update(t - T_CUT);
            K.look(camera, [2.4 + 0.8 * u, 1.5 + 0.1 * u, 29.0 - 1.4 * u], [6.6, 1.2, 15.0], 50); K.focus(camera, [6, 1, 17.5], 0.006);
            X.sky.position.copy(camera.position);
          } else gate.update(-1);
        },
        overlay(ctx, t, W, H) {
          window.tagBox(ctx, W, H, '2025', L(22.44), t, 1 - K.smooth(T_CUT - 0.2, T_CUT, t), 0.15);
        },
      };
    },
    sound(k) {
      const EV = []; window.__events = EV;
      const ev = (t, kind, note, o = {}) => EV.push(Object.assign({ t: +t.toFixed(2), kind, reason: `scene:SH3e@${t.toFixed(2)}`, note }, o));
      window.__leito = 'distant daytime city traffic ambience with light breeze';
      k.play('wind', 0, { dur: DUR, gain: 0.1 });
      k.play('whoosh', 0, { dur: 0.6, gain: 0.5 });
      k.play('tick', L(22.44), { gain: 1.2, f: 3200 });
      ev(L(22.44), 'tick', 'etiqueta 2025 entra', { reason: 'word:2025', som: 'a deep soft bass thump of a card slapped onto a board', som_dur: 0.25, som_ganho: 3.8 });
      k.play('stroke', T_GIZ, { dur: 0.5, gain: 0.6 });
      ev(T_GIZ, 'stroke', 'marca de giz riscada na vaga', { reason: 'word:começaram', som: 'chalk scratching quickly on rough concrete', som_dur: 0.5, som_ganho: 2.6 });
      k.play('thud', T_COVA, { gain: 1.0, f: 62 });
      ev(T_COVA, 'thud', 'marca vira retângulo escuro aberto', { reason: 'word:cemitério', som: 'a deep soft thump of earth dropping into a hole', som_dur: 0.6, som_ganho: 2.8 });
      k.play('car', T_CUT, { dur: DUR - T_CUT, gain: 0.55, pan: 0.2 });
      ev(T_CUT, 'rumble', 'carros entram pelo portão', { reason: 'word:sumido', som: 'a car slowly driving into a parking lot in daytime', som_dur: 1.5, som_ganho: 2.6 });
    },
  });
  window.STYLE = window.shortCut(sc, { id: 'SH3e', from: FROM, dur: DUR, fovK: 1, words, soft: { engine: 0.3, waves: 0.5, wind: 0.5 }, map: [[FROM, 0], [FROM + DUR, DUR]], semTexto: false });
})();
