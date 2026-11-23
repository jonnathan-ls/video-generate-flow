---
name: estilo-lowpoly
description: Faz cenas no estilo Low-Poly (maquete 3D facetada, câmera viajando) com three.js, a partir do código aprovado em studio/estilos/lowpoly. Use para 15 s, amostra de 60 s ou blocos de vídeo neste estilo.
---
# Estilo Low-Poly

1. **Leia `studio/estilos/lowpoly/prompt.md` inteiro.** É a direção visual e de som do estilo. Não resuma e não leia o prompt ou a skill de outro estilo (contamina a cena).
2. **Copie `studio/estilos/lowpoly/base/`** para a pasta do trabalho (`lab/<teste>/` ou a pasta de render do vídeo) e escreva a cena nova sobre ela. Não parta de outro motor nem de cena antiga.
3. **Assista à régua** `media/catalogo/15s/ps_lowpoly.mp4` com som. O trabalho novo tem pelo menos o mesmo entorno (cenário até o horizonte), movimento e som.
4. **Som é parte da cena** (`lib/sound.js` da base): cada coisa visível que se mexe tem som no tempo da imagem (motor, rotor, passos, mar, vento, bandeira subindo, impacto, explosão, multidão, sino). Ver skill `audio`.
5. **Vídeo inteiro: motor de blocos** em `channels/<canal>/videos/<vídeo>/cenas/`. Cada bloco é `cenas/<ID>/style.js` sobre o kit comum `cenas/_motor/lib/lowpoly.js` (`L.style({base, RESP, TS, lights, sea, build, keys, sound})`; modelos: `B08`, `PNT`). Respiros em `RESP` `{s0: at−0,6, s1: at+3,0, d, at}`: a cena desacelera, nunca para; ponha a troca de lugar (`TS`) ~1,9 s depois de `at`, para o respiro mostrar o acontecimento. Depois de respiros, tempo real = tempo da cena + soma dos `d` anteriores.
   - **Vinheta do canal:** `cenas/VIN/style.js` (7,5 s; anos voando → envelope → selo real `selo.png` bate e racha → LACRE + slogan → mergulho de luz no céu de dia da âncora). Fica entre a ponte e a âncora (`render_v2/filme.txt`). Para outro vídeo: copiar `VIN/` e mudar só `YEARS` e o céu final. Imagens extras: `window.PRELOAD`; fontes Playfair/Inter (OFL, Google Fonts) em `_motor/vendor/`.
   - Fechar um bloco: `bash cenas/_motor/bloco.sh <ID>` (som → mix automático → vídeo por trechos de 5 s com cache → gates → `render_v2/`; ~5 min por minuto de vídeo, medido). Ajuste parcial: `--redo 30-36` refaz só os trechos daquele intervalo; `--so-som` só troca o áudio (~1,5 min). Voz do bloco: `cenas/_motor/voz_bloco.py <ID> a b --at "palavra#n:dur:nota"`.
   - Armadilhas do kit: variáveis usadas em `sound()` ficam no topo do módulo (não dentro de `build`); `personGeo` tem 0,37 de altura (falante em close: escala 4–4,6); `carGeo()` é um Object3D (posicione direto, não use `walkers`); `hueyParts` → `{body, rotor}` num Group com `rotor.position.y = 0.73`; placas `flag()` leem de +z (câmera de −z: `rotation.y = Math.PI`); `paperSheet` é dupla face (tampa de pasta: `FrontSide` + folha de trás).
6. **Brief curto** (≤ 30 linhas): narração com tempo por palavra e uma tabela tempo → câmera → o que se move → som → palavra. Quem decide a arte é o Opus.
7. **Quadros de teste**, depois vídeo e som: comandos no topo de `base/render.mjs`. Mix: `bash pipeline/audio/mix.sh` (skill `audio`).
8. **Gates:** `python3 pipeline/validate/render_check.py <mp4> --dur <s>` e `fx_check`. Ponha o vídeo na página (catálogo ou produção) **ao lado da régua** e peça a nota (≥ 7).
