---
name: estilo-inktoon
description: Faz cenas no estilo Ink and Toon (3D com contorno de tinta e cor chapada de impressão) com three.js, a partir do código aprovado em studio/estilos/inktoon. Use para 15 s, amostra de 60 s ou blocos de vídeo neste estilo.
---
# Estilo Ink and Toon

1. **Leia `studio/estilos/inktoon/prompt.md` inteiro.** É a direção visual e de som do estilo. Não resuma e não leia o prompt ou a skill de outro estilo (contamina a cena).
2. **Copie `studio/estilos/inktoon/base/`** para a pasta do trabalho (`lab/<teste>/` ou a pasta de render do vídeo) e escreva a cena nova sobre ela. Não parta de outro motor nem de cena antiga.
3. **Assista à régua** `media/catalogo/15s/ps_inktoon.mp4` com som. O trabalho novo tem pelo menos o mesmo entorno (cenário até o horizonte), movimento e som.
4. **Som é parte da cena** (`lib/sound.js` da base): cada coisa visível que se mexe tem som no tempo da imagem (motor, rotor, passos, mar, vento, bandeira subindo, impacto, explosão, multidão, sino). Ver skill `audio`.
5. **Brief curto** (≤ 30 linhas): narração com tempo por palavra e uma tabela tempo → câmera → o que se move → som → palavra. Quem decide a arte é o Opus.
6. **Quadros de teste**, depois vídeo e som: comandos no topo de `base/render.mjs`. Mix: `bash pipeline/audio/mix.sh` (skill `audio`).
7. **Gates:** `python3 pipeline/validate/render_check.py <mp4> --dur <s>` e `fx_check`. Ponha o vídeo na página (catálogo ou produção) **ao lado da régua** e peça a nota (≥ 7).
