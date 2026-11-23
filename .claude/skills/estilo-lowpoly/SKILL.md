---
name: estilo-lowpoly
description: Faz cenas no estilo Low-Poly (maquete 3D facetada, câmera viajando) com three.js, a partir do código aprovado em studio/estilos/lowpoly. Use para 15 s, amostra de 60 s ou blocos de vídeo neste estilo.
---
# Estilo Low-Poly

1. **Leia `studio/estilos/lowpoly/prompt.md` inteiro.** É a direção visual e de som do estilo. Não resuma e não leia o prompt ou a skill de outro estilo (contamina a cena).
2. **Copie `studio/estilos/lowpoly/base/`** para a pasta do trabalho (`lab/<teste>/` ou a pasta de render do vídeo) e escreva a cena nova sobre ela. Não parta de outro motor nem de cena antiga.
3. **Assista à régua** `media/catalogo/15s/ps_lowpoly.mp4` com som. O trabalho novo tem pelo menos o mesmo entorno (cenário até o horizonte), movimento e som.
4. **Som é parte da cena** (`lib/sound.js` da base): cada coisa visível que se mexe tem som no tempo da imagem (motor, rotor, passos, mar, vento, bandeira subindo, impacto, explosão, multidão, sino). Ver skill `audio`.
5. **Respiros** (skill `audio`): escreva a cena com os tempos da voz **sem** respiro e declare os respiros num relógio único `CLK` (modelo: `RESP`/`CLK` no topo de `lab/vietna-blocos/B01/style.js`). `update`/`overlay` recebem o tempo real e usam `CLK.E(t)`; o som usa `CLK.W()`. Numa janela em volta do respiro a cena anda mais devagar, nunca para; a janela termina antes da próxima imagem presa a uma palavra. No respiro: um acontecimento com som no começo e a câmera olhando para ele (não para o céu ou a transição).
6. **Brief curto** (≤ 30 linhas): narração com tempo por palavra e uma tabela tempo → câmera → o que se move → som → palavra. Quem decide a arte é o Opus.
7. **Quadros de teste**, depois vídeo e som: comandos no topo de `base/render.mjs`. Mix: `bash pipeline/audio/mix.sh` (skill `audio`).
8. **Gates:** `python3 pipeline/validate/render_check.py <mp4> --dur <s>` e `fx_check`. Ponha o vídeo na página (catálogo ou produção) **ao lado da régua** e peça a nota (≥ 7).
