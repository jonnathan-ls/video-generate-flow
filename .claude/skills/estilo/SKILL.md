---
name: estilo
description: Faz cenas 3D por código (three.js, ou Blender no Fotorreal) num estilo aprovado do catálogo - Low-Poly, Paper Pop-Up, Ink and Toon, Soft Clay, Diorama, Shadow Box, Pencil Sketch, Voxel, Spotlight Stage, Fotorreal (e Painted, em teste) - a partir do prompt inteiro e da base aprovada em studio/estilos/<estilo>. Use para 15 s, amostra de 60 s, quadros do mapa de cenas e blocos de vídeo.
---
# Estilo (produção visual)

O **prompt inteiro do estilo** é o centro da produção visual. Esta skill só diz como usá-lo.

| Estilo | Pasta (prompt + base) | Régua com som |
|---|---|---|
| Low-Poly | `studio/estilos/lowpoly/` | `media/catalogo/15s/ps_lowpoly.mp4` |
| Paper Pop-Up | `studio/estilos/popup/` | `media/catalogo/15s/ps_popup.mp4` |
| Ink and Toon | `studio/estilos/inktoon/` | `media/catalogo/15s/ps_inktoon.mp4` |
| Soft Clay | `studio/estilos/softclay/` | `media/catalogo/15s/ps_softclay.mp4` |
| Diorama | `studio/estilos/diorama/` | `media/catalogo/15s/diorama.mp4` |
| Shadow Box | `studio/estilos/shadowbox/` | `media/catalogo/15s/titanic_shadowbox.mp4` |
| Pencil Sketch | `studio/estilos/pencil/` | `media/catalogo/15s/titanic_pencil.mp4` |
| Voxel (encher o quadro: sobrou fundo vazio na régua) | `studio/estilos/voxel/` | `media/catalogo/15s/titanic_voxel.mp4` |
| Spotlight Stage | `studio/estilos/spotlight/` | `media/catalogo/15s/titanic_spot.mp4` |
| Fotorreal (Blender + Cycles na GPU; render lento, minutos por tomada) | `studio/estilos/fotorreal/` | `media/catalogo/15s/blender_fotorreal.mp4` |
| Painted (em teste, sem nota) | prompt `lab/bakeoff-saigon/kits/kit-style-video-prompts/painted.md`, base `lab/bakeoff-saigon/ps-painted-prompt/` | `media/catalogo/15s/ps_painted_prompt.mp4` |

## Passos
0. **Estilo ainda não escolhido?** Primeiro a página de escolha (`studio/escolha-estilo/README.md`). Estilo do Opuscar escolhido: escrever o nosso `prompt.md` a partir do filme deles (o texto deles é não comercial), fazer o 15 s e, aprovado, criar `studio/estilos/<id>/`.
1. **Leia `prompt.md` do estilo inteiro.** Não resuma. Não leia o prompt nem a base de outro estilo (contamina a cena).
2. **Copie `base/`** para a pasta do trabalho (`lab/<teste>/` ou a pasta de cenas do vídeo) e escreva a cena sobre ela. Nunca parta de motor antigo nem de cena de outro estilo.
3. **Assista à régua com som.** O trabalho novo tem pelo menos o mesmo entorno (cenário até o horizonte), movimento e som.
4. **Brief curto** (≤ 30 linhas) a partir do mapa de cenas aprovado: narração com tempo por palavra e uma tabela tempo → câmera → o que se move → som → palavra. Quem decide a arte é o Opus.
5. **Som é parte da cena** (`lib/sound.js` da base): cada coisa visível que se mexe soa no tempo da imagem. Regras na skill `audio`.
6. **Quadros de teste**, depois vídeo e som (comandos no topo de `base/render.mjs`; GPU: Chrome com Vulkan + `h264_nvenc`).
7. **Gates:** `python3 pipeline/validate/render_check.py <mp4> --dur <s>` e `fx_check` (skill `audio`). Ponha o vídeo na página **ao lado da régua** e peça a nota (≥ 7).

## Ofício de movimento (vale para todo estilo; o prompt do estilo manda no visual)
Base: medições do fluxo de Lucas Leite (`oficio-motion`, MIT), conferidas com o kit `K` da base.
- **Hierarquia de velocidade:** elemento entra em ~0,5 s e sai mais rápido (~0,25 s, um movimento só); a câmera anda devagar por baixo (1,5–3,5 s por movimento). O contraste é o que dá fluidez.
- **Câmera sem engasgo:** para um plano contínuo use `K.path` (passa pelas chaves sem parar); `K.track` freia em cada chave e, encadeado, faz a câmera parar e recomeçar. Aproximação (com freio) e deriva lenta (linear) são **camadas separadas somadas** (dois grupos aninhados ou duas trilhas), nunca uma depois da outra.
- **Um protagonista por vez:** só um elemento chama a atenção em cada momento; o resto deriva na periferia.
- **Entrada na palavra:** o que representa uma palavra entra no tempo dela (`words.json`), não em intervalo fixo. Placa fica 1–1,5 s depois da última palavra.
- **Troca de lugar:** o que sai acelera, o que entra chega na mesma direção e freia; a chegada nunca para seco. Varie o tipo de troca.
- **Feedback geral** ("sem vida", "básico") pede refazer a cena, não retocar.

### Física real (desabar, explodir, espalhar, pilha que cai)
Aprovada em 2026-11-25 (prédio desabando). Ler `studio/fisica/README.md` quando a cena tiver coisa caindo, quebrando ou sendo atirada: grava a física uma vez (`fisica.mjs`, modelo `exemplos/predio.mjs`), o estilo desenha as peças do seu jeito e toca a gravação (`FISICA.posar`), e as pancadas viram som (`FISICA.sons`, já com descrição para o Earshot). Nunca animar queda de muitos pedaços à mão.

### Zoom em foto de arquivo
- `rostos.py` dá onde está cada rosto (olhe a prévia e escolha pelo número; o foco automático é só o maior rosto).
- **Plano fechado:** olhos a ~35% da altura do quadro, com ar em cima (centralizar no meio do rosto deixa a cabeça encostada no topo).
- **Nunca mostrar a borda da foto:** o deslocamento é limitado pela margem da escala.
- Um movimento emenda no outro sem a velocidade chegar a zero; dois zooms ao mesmo tempo na mesma camada brigam.

## Vídeo inteiro: motor de blocos (Low-Poly; os outros estilos seguem o mesmo desenho)
O motor de blocos do Vietnã está em `channels/pt-br-historia/videos/2026-11-19-guerra-do-vietna/cenas/_motor/` (kit `lib/lowpoly.js`). Vídeo novo: copie `_motor/` para `cenas/` do vídeo novo; cada bloco é `cenas/<ID>/style.js` (`L.style({base, RESP, TS, lights, sea, build, keys, sound})`).
- **Respiros** em `RESP` `{s0: at−0,6, s1: at+d, d, at}`: meio-termo de `1,5–2,5 s` após frases fortes (`3–4 s` só em viradas grandes; evitar 4–6 s, aprovado 2026-11-28). A cena desacelera, nunca para; a troca de lugar (`TS`) acompanha o final do respiro. Depois de respiros, tempo real = tempo da cena + soma dos `d` anteriores.
- Fechar um bloco: `bash cenas/_motor/bloco.sh <ID>` (som → timbre Earshot → mix → vídeo em trechos de 5 s com cache → gates). Ajuste: `--redo 30-36` refaz só aquele intervalo; `--so-som` troca só o áudio. Voz do bloco: `cenas/_motor/voz_bloco.py`. Tempos em `knowledge/tempos.md`.
- Vinheta do canal: `cenas/VIN/style.js` (copiar e mudar só os anos e o céu final). Cartão de capítulo (`L.chapterCard`, aprovado 2026-11-28): só o nome do capítulo (sem "Parte 1/2/3"), curto (`1,5–2,5 s`), **sem narração do título** — apenas batida/transição sonora curta entrando direto na próxima frase.
- Armadilhas do kit: variáveis usadas em `sound()` ficam no topo do módulo; `personGeo` mede 0,37 (falante em close: escala 4–4,6); `carGeo()` é Object3D (posicione direto); placas `flag()` leem de +z (câmera de −z: `rotation.y = Math.PI`); `paperSheet` é dupla face.
