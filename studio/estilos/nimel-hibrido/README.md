# Base Oficial — Nimel Híbrido (`studio/estilos/nimel-hibrido/`)

Toda produção de vídeo do canal Nimel parte desta pasta oficial, copiando `base/` (`nimel_kit.js` e `render_nimel.mjs`) para `cenas/_motor/` do vídeo novo (usuário, 2026-11-22, 2026-12-07).

## O que a base entrega pronta
- **Textura e movimento sereno:** papel algodão `#F2ECE0`, grade milimetrada calma e partículas suaves em meia velocidade, com margens fixas de 84 px e zero cabeçalho no topo (usuário, 2026-12-07).
- **Desenho e escrita ao vivo + zero congelado:** `inkPoly`, `inkSmooth`, `writeText`, `aliveDrift` (deriva sutil contínua para nada ficar 100% parado esperando a fala) e `morphRect` (transição em que um quadro lateral se transforma na próxima composição em vez de corte seco) (usuário, 2026-12-07; ref: 81Wyc063P3w 6:40, 7:26).
- **Camadas reais com GPU:** `drawSubjectCutout` (passa texto/traço atrás de figura recortada por `recorte.py` ou `objeto.py`) e `drawDepthParallax` (relevo 2.5D com mapa de `profundidade.py`), preparados por `pipeline/tools/prepara_hibrido.py` (ref: 5w1MaQHh-xc 5:13, 6:43; 81Wyc063P3w 9:47, 10:12).
- **Integração direta com a Mesa de Prévia ao Vivo (`mesa-edicao.html`):** ajustes de posição, tamanho e moldura feitos pelo usuário no navegador salvam `overrides.json` na pasta da cena e entram automaticamente no render GPU Vulkan + `h264_nvenc` (usuário, 2026-12-07; ref: 81Wyc063P3w 11:59).
