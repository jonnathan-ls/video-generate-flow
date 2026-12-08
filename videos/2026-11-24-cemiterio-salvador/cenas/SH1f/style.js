// SH1f: fatia do Short SH1 (shorts/SH1-mapa.md), vertical 1080×1920, de 17.9 a 19.9 s do Short, a partir da cena B05.
// Mapa: [tempo do Short, tempo da cena B05]. Fechar com: bash _motor/short.sh SH1 SH1a SH1b SH1c SH1d SH1e SH1f SH1g SH1h SH1i SH1j SH1k SH1l
(() => {
  const get = (u) => { const x = new XMLHttpRequest(); x.open('GET', u, false); x.send(); if (x.status !== 200) throw new Error('falta ' + u); return x.responseText; };
  (0, eval)(get('./lib/short.js'));
  (0, eval)(get('./base.js'));
  const words = JSON.parse(get('./words.json')).words;
  window.STYLE = window.shortCut(window.STYLE, {
    id: 'SH1f', from: 17.9, dur: 2.0, fovK: 1.1, words, soft: { engine: 0.3, waves: 0.5, wind: 0.5 },
    map: [[17.9,16.6],[19.9,20.6]],
  });
})();
