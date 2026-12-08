// SH3e: fatia do Short SH3 (shorts/SH3-*.txt), vertical 1080×1920, de 40.7 a 44.4 s do Short, a partir da cena B05.
// Mapa: [tempo do Short, tempo da cena B05]; âncora = a mesma palavra nas duas vozes. Fechar com: _motor/short.sh SH3 SH3a SH3b SH3c SH3d SH3e SH3f
(() => {
  const get = (u) => { const x = new XMLHttpRequest(); x.open('GET', u, false); x.send(); if (x.status !== 200) throw new Error('falta ' + u); return x.responseText; };
  (0, eval)(get('./lib/short.js'));
  (0, eval)(get('./base.js'));
  const words = JSON.parse(get('./words.json')).words;
  window.STYLE = window.shortCut(window.STYLE, {
    id: 'SH3e', from: 40.7, dur: 3.7, fovK: 1.1, words, soft: { engine: 0.3, waves: 0.5, wind: 0.5 },
    map: [
      [40.7, 22.9],
      [43.76, 27.5],
      [44.4, 28.1],
    ],
  });
})();
