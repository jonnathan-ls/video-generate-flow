---
name: estilo-softclay
description: Faz cenas no estilo Soft Clay (massinha com marcas de dedo, stop-motion macio) com three.js. Use para 15 s, amostra de 60 s ou blocos de vídeo neste estilo.
---
# Estilo Soft Clay

## Visão
Tudo é massinha: superfície com marcas de dedo, arrastos de espátula, poros e emendas alisadas (um mapa de relevo que se repete). Cores de bastões de massa misturados nas bordas. Formas gordas e arredondadas, luz macia de estúdio, objetos que se deformam um pouco quando param ou batem.

**Referência (assista antes):** `media/catalogo/15s/ps_softclay.mp4` (aprovado no teste de 15 s). Ainda não tem amostra de 60 s: o próximo passo deste estilo é a âncora de 60 s (ver `CLAUDE.md`, fluxo). O fluxo é "referência + esta skill": compare seus quadros com os da referência.

## Os 5 princípios visuais que se provaram
**Câmera sempre andando** (viagem contínua; nada parado por mais de ~3 s). **Duas coisas vivas por tomada** (algo que gira, bate, sobe ou anda além do assunto). **Nariz na direção do movimento** (veículo, avião e barco olham para onde vão). **Nada sem chão** (tudo pousa em algo; nada flutua sem motivo). **Época certa** (veículo, uniforme, bandeira e prédio do ano narrado; sem fonte, deixe neutro).

## Motor: `lab/bakeoff-saigon/ps-softclay/` (three.js no Chrome headless, GPU)
- `ref_style.js`: o **kit do estilo** (prompt style): material, paleta, luz e mecânica, escrito para qualquer assunto. O bloco "content" no topo é o único que muda por história.
- `style.js`: o kit aplicado à queda de Saigon (15 s). É o exemplo de como encaixar uma narração: tabela `T` com o tempo de cada ação na palavra, depois o mundo e o `update(t)`.
- `boot.js`, `index.html`, `lib/stage.js` (palco: `K.look`, `K.ease`, `K.rng`...), `lib/sound.js` (som sintetizado), `render.mjs`.
- `kit_part.js`, `content_part.js` e `build.sh`: o `style.js` desta pasta é montado juntando kit + conteúdo (`bash build.sh`). Edite as partes, não o arquivo montado. `sheet.py` monta a folha de quadros.

## Passo a passo
1. Copie a pasta inteira para o lugar do trabalho (ex.: `lab/<teste>/` ou `studio/softclay/` quando virar produção). Não edite a pasta do catálogo.
2. **Tabela de ações** (≤ 15 linhas): tempo → o que a câmera faz → o que se move → palavra em que cai (±0,3 s). Direção de arte é do Opus.
3. Reescreva o bloco de conteúdo de `style.js` (partindo do kit) para a nova narração. Tudo função pura de `t`; sem `Math.random` nem timers.
4. Quadros de teste: `node render.mjs --w 960 --h 540 --samples 6 --stills 1,4,8,12`. Confira numa folha reduzida. No máximo 2 rodadas.
5. Vídeo: `node render.mjs --w 1920 --h 1080 --samples 26 --out <raw.mp4>` e som: `node render.mjs --sfx <sfx.wav>`.
6. Mix e montagem (skill `audio`): `bash studio/lowpoly/mix.sh <voz.wav> <sfx.wav> <mix.wav> 0.15` e
   `ffmpeg -i <raw.mp4> -i <mix.wav> -c:v copy -c:a aac -b:a 192k -shortest <final.mp4>`.
7. Gates: `render_check.py <final.mp4> --dur <s>` e `fx_check` (skill `audio`). Peça a nota ao usuário (≥ 7).

Vertical 9:16: recomponha (`--w 1080 --h 1920` e câmera ajustada), não corte o 16:9.
