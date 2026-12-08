// SH1g: fatia do Short SH1 (shorts/SH1-mapa.md), vertical 1080×1920, de 19.9 a 24.9 s do Short, a partir da cena B06.
// Mapa: [tempo do Short, tempo da cena B06]. Fechar com: bash _motor/short.sh SH1 SH1a SH1b SH1c SH1d SH1e SH1f SH1g SH1h SH1i SH1j SH1k SH1l
(() => {
  const get = (u) => { const x = new XMLHttpRequest(); x.open('GET', u, false); x.send(); if (x.status !== 200) throw new Error('falta ' + u); return x.responseText; };
  (0, eval)(get('./lib/short.js'));
  (0, eval)(get('./base.js'));
  const words = JSON.parse(get('./words.json')).words;
  window.STYLE = window.shortCut(window.STYLE, {
    id: 'SH1g', from: 19.9, dur: 5.0, fovK: 1.1, words, soft: { engine: 0.3, waves: 0.5, wind: 0.5 },
    map: [[19.9,19.6],[22.1,23.6],[22.1,26.4],[24.9,31.0]],
  });
})();
