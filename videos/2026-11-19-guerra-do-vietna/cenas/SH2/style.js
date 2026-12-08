// SH2: Short "Tonkin" (shorts/SH2-tonkin.txt), vertical 1080×1920, a partir da cena B03 (base.js -> ../B03/style.js).
// Mapa por palavra: a mesma palavra nas duas vozes (placas e ações da B03 caem nela). Gancho (0–8,9 s) = a noite do
// "segundo ataque" + a sala de rádio da NSA (o fim da história como promessa); corte seco para o dia 2 de agosto.
(() => {
  const get = (u) => { const x = new XMLHttpRequest(); x.open('GET', u, false); x.send(); if (x.status !== 200) throw new Error('falta ' + u); return x.responseText; };
  (0, eval)(get('./lib/short.js'));
  (0, eval)(get('./base.js'));
  const words = JSON.parse(get('./words.json')).words;
  const q = new URLSearchParams(location.search);
  window.STYLE = window.shortCut(window.STYLE, {
    id: 'SH2', dur: +(q.get('dur') || 18.4), fovK: +(q.get('fovk') || 1.1), words, soft: { engine: 0.3, waves: 0.5, wind: 0.5 },
    map: [
      [0, 13.4], [4.5, 16.6],                      // gancho 1: noite de 4/8, Maddox atirando no escuro, "SEGUNDO ATAQUE?"
      [4.5, 51.0], [8.9, 55.3],                    // gancho 2: "segundo a inteligência americana, nunca aconteceu" = radar da NSA varrendo o mar vazio
      [8.9, 0.30], [9.40, 0.74], [12.26, 3.80],    // Agosto / Golfo
      [13.60, 7.06], [16.24, 9.80], [17.70, 11.34], // Em 2 de agosto / atacam / Maddox
      [18.68, 12.34], [19.44, 13.18], [22.10, 15.96], [23.50, 17.88],
    ],
  });
})();
