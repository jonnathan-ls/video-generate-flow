// SH3g: Short SH3 cenas 23-26 (33,28-38,70 s), vertical 1080x1920. O pátio cinza de hoje visto do alto, de dia, com a
// marca de giz numa vaga; em "primeiro" a etiqueta "14 DE MAIO DE 2025"; em "catorze" a "14 DE MAIO DE 1835" logo
// acima, mesma letra; em "maio" as duas pulsam juntas; em "esse cemitério" a câmera desce sobre a marca, que se apaga
// devagar no chão cinza até "Salvador". Mundo do B01 (zona P) com o dia nublado do dia-cinza.js.
(() => {
  const get = (u) => { const x = new XMLHttpRequest(); x.open('GET', u, false); x.send(); if (x.status !== 200) throw new Error('falta ' + u); return x.responseText; };
  (0, eval)(get('./lib/short.js'));
  (0, eval)(get('./base.js'));
  (0, eval)(get('./patio.js'));
  (0, eval)(get('./dia-cinza.js'));
  const words = JSON.parse(get('./words.json')).words;
  const FROM = 33.28, DUR = 5.42;
  const L = (s) => s - FROM;
  const T25 = L(33.42), T35 = L(34.72), TPULSO = L(35.50), TESSE = L(36.52), TFADE0 = L(36.88), TFADE1 = L(38.60);
  const GX = -1.25, GZ = -5.0;
  const pt = window.patio({
    id: 'SH3g', dur: DUR, tBase: 33.8,
    cam: [[0, [2.2, 26, -0.6], [-0.4, 0, -4.8]], [TESSE, [0.6, 21, -2.2], [-0.9, 0, -4.9]], [DUR, [-1.1, 9.5, -3.6], [GX, 0, GZ]]],
    crossK: () => 0,
  });
  const sc = Object.assign({}, pt, {
    build(S) {
      const { THREE, scene } = S;
      const api = pt.build(S), X = window.__B01;
      const day = window.diaCinza(S, X);
      const giz = window.gizMark(THREE, scene, GX, GZ);
      return {
        update(t) {
          api.update(t);
          day(t);
          giz(1, 0, 1 - K.ease.inOut(K.clamp((t - TFADE0) / (TFADE1 - TFADE0))));
        },
        overlay(ctx, t, W, H) {
          const pul = t >= TPULSO ? 1 : 0, out = 1 - K.smooth(TESSE, TESSE + 0.5, t);
          window.tagBox(ctx, W, H, '14 DE MAIO DE 1835', T35, t, out, 0.10, pul);
          window.tagBox(ctx, W, H, '14 DE MAIO DE 2025', T25, t, out, 0.175, pul);
        },
      };
    },
    sound(k) {
      const EV = []; window.__events = EV;
      const ev = (t, kind, note, o = {}) => EV.push(Object.assign({ t: +t.toFixed(2), kind, reason: `scene:SH3g@${t.toFixed(2)}`, note }, o));
      window.__leito = 'distant daytime city traffic ambience with light breeze';
      k.play('wind', 0, { dur: DUR, gain: 0.12 });
      k.play('whoosh', 0, { dur: 0.6, gain: 0.45 });
      k.play('tick', T25, { gain: 1.2, f: 3200 });
      ev(T25, 'tick', 'etiqueta 14 de maio de 2025 entra', { reason: 'word:primeiro', som: 'a crisp paper label snapping onto a board', som_dur: 0.25, som_ganho: 2.4 });
      k.play('tick', T35, { gain: 1.3, f: 2600 });
      ev(T35, 'tick', 'etiqueta 14 de maio de 1835 entra acima', { reason: 'word:catorze', som: 'a crisp paper label snapping onto a board', som_dur: 0.25, som_ganho: 2.4 });
      k.play('thud', TPULSO, { gain: 0.9, f: 70 }); k.play('shimmer', TPULSO, { dur: 0.9, gain: 0.5 });
      ev(TPULSO, 'impact', 'as duas datas pulsam juntas', { reason: 'word:maio', som: 'a soft low heartbeat-like double thump', som_dur: 0.7, som_ganho: 2.6 });
      k.play('erase', TFADE0, { dur: 1.6, gain: 0.45 });
      ev(TFADE0, 'swish', 'marca de giz se desfaz no chão', { reason: 'word:cemitério', som: 'a low deep whoosh of wind sweeping dust away, bass heavy', som_dur: 1.6, som_ganho: 4.0 });
    },
  });
  window.STYLE = window.shortCut(sc, { id: 'SH3g', from: FROM, dur: DUR, fovK: 1, words, soft: { engine: 0.3, waves: 0.5, wind: 0.5 }, map: [[FROM, 0], [FROM + DUR, DUR]], semTexto: false });
})();
