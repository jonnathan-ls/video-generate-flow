// SH3c: fatia do Short SH3 (shorts/SH3-*.txt), vertical 1080×1920, de 11.2 a 29.0 s do Short, a partir da cena B05.
// Mapa: [tempo do Short, tempo da cena B05]; âncora = a mesma palavra nas duas vozes. Fechar com: _motor/short.sh SH3 SH3a SH3b SH3c SH3d SH3e SH3f
(() => {
  const get = (u) => { const x = new XMLHttpRequest(); x.open('GET', u, false); x.send(); if (x.status !== 200) throw new Error('falta ' + u); return x.responseText; };
  (0, eval)(get('./lib/short.js'));
  (0, eval)(get('./base.js'));
  const words = JSON.parse(get('./words.json')).words;
  window.STYLE = window.shortCut(window.STYLE, {
    id: 'SH3c', from: 11.2, dur: 17.8, fovK: 1.1, words, soft: { engine: 0.3, waves: 0.5, wind: 0.5 },
    map: [
      [11.2, 51.2],
      [12.38, 52.7],
      [14.62, 55.1],
      [16.0, 56.5],
      [18.36, 58.7],
      [21.1, 61.2],
      [22.3, 62.4],
      [22.3, 65.6],
      [23.9, 66.9],
      [24.98, 69.0],
      [28.36, 72.3],
      [29.0, 72.9],
    ],
  });
})();
