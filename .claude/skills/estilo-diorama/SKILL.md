---
name: estilo-diorama
description: Faz cenas no estilo Diorama (maquete em miniatura num único bloco, câmera rodando em volta) com three.js. Use para 15 s, amostra de 60 s ou blocos de vídeo neste estilo.
---
# Estilo Diorama

## Visão
Uma maquete em miniatura num único bloco de terreno com borda visível ("tiny diorama"): telhado, avenida, palácio e portão no mesmo pedaço de chão, vistos de cima como brinquedo. A câmera gira e se aproxima da parte da maquete que a narração cita. Foco raso (cara de miniatura), luz quente. Aprovado, mas dá para melhorar: falta movimento contínuo de câmera e mais coisas vivas.

**Referência (assista antes):** `media/catalogo/15s/diorama.mp4` (aprovado no teste de 15 s). Ainda não tem amostra de 60 s: o próximo passo deste estilo é a âncora de 60 s (ver `CLAUDE.md`, fluxo). O fluxo é "referência + esta skill": compare seus quadros com os da referência.

## Os 5 princípios visuais que se provaram
**Câmera sempre andando** (viagem contínua; nada parado por mais de ~3 s). **Duas coisas vivas por tomada** (algo que gira, bate, sobe ou anda além do assunto). **Nariz na direção do movimento** (veículo, avião e barco olham para onde vão). **Nada sem chão** (tudo pousa em algo; nada flutua sem motivo). **Época certa** (veículo, uniforme, bandeira e prédio do ano narrado; sem fonte, deixe neutro).

## Motor: `lab/bakeoff-saigon/diorama/` (three.js no Chrome headless, GPU)
- `style.js`: kit e conteúdo juntos (não há kit separado). Mostra como encaixar uma narração: tabela `T` com o tempo de cada ação na palavra, o bloco de terreno e o `update(t)`.
- `boot.js`, `index.html`, `lib/stage.js` (palco: `K.look`, `K.ease`, `K.rng`...), `lib/sound.js` (som sintetizado), `render.mjs`.

## Passo a passo
1. Copie a pasta inteira para o lugar do trabalho (ex.: `lab/<teste>/` ou `studio/diorama/` quando virar produção). Não edite a pasta do catálogo.
2. **Tabela de ações** (≤ 15 linhas): tempo → o que a câmera faz → o que se move → palavra em que cai (±0,3 s). Direção de arte é do Opus.
3. Reescreva o bloco de conteúdo de `style.js` para a nova narração. Tudo função pura de `t`; sem `Math.random` nem timers.
4. Quadros de teste: `node render.mjs --w 960 --h 540 --samples 6 --stills 1,4,8,12`. Confira numa folha reduzida. No máximo 2 rodadas.
5. Vídeo: `node render.mjs --w 1920 --h 1080 --samples 26 --out <raw.mp4>` e som: `node render.mjs --sfx <sfx.wav>`.
6. Mix e montagem (skill `audio`): `bash studio/lowpoly/mix.sh <voz.wav> <sfx.wav> <mix.wav> 0.15` e
   `ffmpeg -i <raw.mp4> -i <mix.wav> -c:v copy -c:a aac -b:a 192k -shortest <final.mp4>`.
7. Gates: `render_check.py <final.mp4> --dur <s>` e `fx_check` (skill `audio`). Peça a nota ao usuário (≥ 7).

Vertical 9:16: recomponha (`--w 1080 --h 1920` e câmera ajustada), não corte o 16:9.
