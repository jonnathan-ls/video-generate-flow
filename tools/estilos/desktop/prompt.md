# Estilo — Área de Trabalho (`desktop`)

Escolhido pelo usuário em 2026-12-08 para "Seu Cachorro Mudou o Próprio Rosto Para Te Olhar" ("Vamos do estilo desktop… Eu só quero o estilo desktop"), depois do teste de 5 s aprovado na leva de variações de estilo. Direção de arte livre dada por ele ("seja livre… você acha melhor a decisão").

## Conceito
A análise acontece numa tela de computador genérica (sem marca de sistema real). O narrador "investiga" o tema abrindo janelas: player com o vídeo real, artigo científico em PDF, bloco de notas que digita a frase-chave, notificações com o título do momento, caixas de aviso, gráficos e lupas. Um cursor aponta e clica. A câmera passeia pela mesa: aproxima a janela que fala agora e recua para a mesa inteira nas pausas.

## Visual
- Fundo de papel de parede claro e calmo; janelas brancas com cantos de 14 px, barra de título com três bolinhas e sombra macia.
- Paleta: texto `#1d2230`; acentos ciano `#12b8d8`, magenta `#e0337e`, azul `#2f6bff`; apoio verde, vermelho, amarelo, laranja.
- Tipografia Inter 800; títulos grandes de notificação (54 px), etiquetas (chips) curtas com 2–4 palavras.
- Cartões de capítulo = "spotlight" (busca que escurece a mesa e mostra o título do capítulo).

## Ritmo
- Cada janela nasce numa palavra da fala (âncora por palavra em `cenas.js`) e some quando a ideia acaba; nada parado mais de ~3 s sem cursor, câmera ou digitação.
- Câmera: enquadra o retângulo do que está ativo (+50 px), zoom 1–1,9; recua para a mesa inteira nas pausas da voz.
- Vídeo real sempre dentro de player, sem repetir clipe.

## Som
- Cada aparição na tela tem som de interface: janela = swoosh curto, etiqueta = pop, notificação = sino, aviso = tom de alerta, clique = mouse, bloco de notas = teclado, recuo de câmera = swoosh grave, cartão = subida + batida.
- Leito: sala silenciosa com ventoinha de computador. Música sintetizada por capítulo, corta seco nos cartões (fica tom grave de sala, nunca mudo).
- Gerador: `base/som_desktop.py` (eventos lidos da linha do tempo da tela).

## Técnica
- Canvas 2D desenhado como textura num quadro three.js; Chrome com `--use-angle=vulkan`, `h264_nvenc`; `--samples 4` basta (estilo plano).
- Tempo medido: ver `knowledge/tempos.md` (estilo desktop).
- Arquivos: `base/motor.js` (desenho de cada tipo de janela), `base/cenas_exemplo.js` (as cenas do primeiro vídeo, modelo de como ancorar nas palavras), `base/render.mjs`, `base/index.html`.
