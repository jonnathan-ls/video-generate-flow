// SH3b: Short SH3, 7,20-15,00 s, mundo do B03 de dia. "Quatro": quatro silhuetas escuras sobem em fila diante da forca;
// "Revolta dos Malês": papel com escrita árabe estilizada passa de mão em mão; "forca": a câmera desce e olha a forca de baixo;
// os nomes surgem sobre as silhuetas, cada um na palavra que o diz.
(() => {
  const get = (u) => { const x = new XMLHttpRequest(); x.open('GET', u, false); x.send(); if (x.status !== 200) throw new Error('falta ' + u); return x.responseText; };
  (0, eval)(get('./lib/short.js'));
  (0, eval)(get('./base.js'));
  (0, eval)(get('./forca.js'));
  const words = JSON.parse(get('./words.json')).words;
  const FROM = 7.20, DUR = 7.80, GX = 891.5, SZ = -3.4;
  const sc = window.forca({
    id: 'SH3b', dur: DUR, from: FROM, tBase: 37.0,
    corr: [6, 16],
    cam: [[7.20, [GX + 0.3, 1.7, 6.6], [GX, 1.2, SZ], 60], [9.7, [GX + 0.9, 1.5, 5.8], [GX, 1.2, SZ], 60],
          [10.75, [GX + 0.25, 0.45, 4.3], [GX, 2.3, -6.5], 62], [12.9, [GX - 0.35, 0.62, 4.2], [GX + 0.12, 2.25, -6.5], 62],
          [DUR + FROM, [GX - 0.95, 0.85, 4.1], [GX + 0.28, 2.2, -6.5], 62]],   // órbita lenta e contínua com os 4 inteiros no quadro enquanto os nomes entram
    guards: (s) => [[GX - 3.4, SZ + 0.2, 0.5 + 0.5 * Math.sin(s * 0.7), s < 10.3 ? 1 : 0, 0], [GX + 3.4, SZ - 0.4, -0.4 - 0.5 * Math.sin(s * 0.6 + 1), s < 10.3 ? 1 : 0, 0], [0, 0, 0, 0]],
    sil: (s, i) => K.clamp((s - 7.30 - i * 0.1) / 0.45),
    paper: (s) => (s < 8.3 || s > 10.25 ? -1 : 2.999 * K.clamp((s - 8.35) / 1.7)),
    names: [[10.86, 0, 'JORGE DA|CRUZ|BARBOSA'], [12.56, 1, 'PEDRO'], [12.94, 2, 'GONÇALO'], [13.68, 3, 'JOAQUIM']],
    sound(k) {
      const EV = []; window.__events = EV;
      const ev = (t, kind, note, o = {}) => EV.push(Object.assign({ t: +(t - FROM).toFixed(2), kind, reason: `scene:SH3b@${t.toFixed(2)}`, note }, o));
      const P = (n, t, p) => k.play(n, t - FROM, p);
      window.__leito = 'open dirt square in a colonial town by day, steady dry wind, distant birds';
      k.play('wind', 0, { dur: DUR, gain: 0.14 });
      k.noise(0, { dur: DUR, color: 'pink', filter: 'highpass', f: 1800, a: 0.2, hold: DUR - 0.5, gain: 0.06, bus: 'amb' });
      P('thud', 7.32, { gain: 0.8 });
      ev(7.34, 'thud', 'quatro silhuetas sobem em fila', { reason: 'word:Quatro', som: 'four deep heavy bass thumps of feet on wooden steps', som_dur: 0.6, som_ganho: 8.5 });
      P('paper', 8.42, { gain: 0.9, dur: 0.9 });
      ev(8.42, 'paper', 'papel com escrita árabe passa de mão em mão', { reason: 'word:Revolta', som: 'a folded paper sheet rustling as it passes between hands', som_dur: 0.9, som_ganho: 2.6 });
      P('whoosh', 10.05, { dur: 0.8, gain: 0.5 });
      P('tock', 10.2, { gain: 0.7 });
      ev(10.16, 'creak', 'câmera desce e olha a forca de baixo', { reason: 'word:forca', som: 'a heavy hemp rope creaking on a wooden gallows beam', som_dur: 0.9, som_ganho: 2.4 });
      for (const [t, w] of [[10.86, 'Jorge'], [12.56, 'Pedro'], [12.94, 'Gonçalo'], [13.68, 'Joaquim']]) {
        P('stroke', t, { gain: 0.8 });
        ev(t, 'stroke', `nome ${w} surge sobre a silhueta`, { reason: `word:${w}`, som: 'a short soft quill pen scratch on paper', som_dur: 0.35, som_ganho: 2.6 });
      }
    },
  });
  window.STYLE = window.shortCut(sc, { id: 'SH3b', from: FROM, dur: DUR, fovK: 1, words, soft: { engine: 0.3, waves: 0.5, wind: 0.5 }, map: [[FROM, 0], [FROM + DUR, DUR]], semTexto: false });
})();
