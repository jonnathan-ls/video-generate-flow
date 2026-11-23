# Medição: Saigon 15 s, Painted, pelo fluxo do repositório (B = CLAUDE.md + skills)

Saída: `media/catalogo/15s/ps_painted_skill.mp4` (1920×1080, 30 fps, 15,00 s, h264 + AAC com a narração).
Código: `lab/bakeoff-saigon/ps-painted-skill/` (`PPS.js` cena, `paint.js` look, `render.mjs`/`boot.js`/`index.html` adaptados do motor `studio/lowpoly`, `direcao.md`).

## Horários (relógio da máquina, 2026-11-22)
| Etapa | Início | Fim |
|---|---|---|
| Leitura (CLAUDE.md, skills audio/roteiro/lowpoly, BRIEF) | 20:58:17 | 20:58:40 |
| Skill `estilo-painted` (subagente, 54 s) + montar a pasta e o render | 20:58:40 | 20:59:27 |
| Direção + cena + look (`direcao.md`, `PPS.js`, `paint.js`) | 20:59:27 | 21:01:32 |
| Quadros de teste + 2 rodadas de correção | 21:01:32 | 21:02:19 |
| Render final na GPU (Vulkan + h264_nvenc) + mix | 21:02:19 | 21:02:57 (38 s medidos) |
| Gates, quadros do mp4 final, medição | 21:02:57 | ~21:05 |

Total: ~7 min de relógio. Chute antes do render: 1–2 min; real: 38 s (igual ao Low-Poly: o Kuwahara roda uma vez por quadro, depois das amostras).

## Linhas de instrução lidas
- `CLAUDE.md` 41 · `estilo-lowpoly` 51 · `audio` 50 · `roteiro` 35 · `BRIEF.md` 26 · `estilo-painted` (nova) 42 → **245 linhas**.
- Código de motor lido (indicado pela skill lowpoly): `render.mjs` 97, `boot.js` ~40, `index.html` 18, `mix.sh` 13, trecho de `lib/stage.js` ~90 (filtros `S.addFilter`), trecho de `style.js` ~65 (paleta, luz), `scenes/PSK.js` 179 (Saigon Low-Poly, usado como base do mundo).
- Não abri `painted.md`, `ps-painted-prompt/`, `_arquivo/` nem vídeos do catálogo.

## Limite de 5 h (conta compartilhada com a sessão A, que rodava em paralelo)
- Início (20:58): 82% usados, janela zerando em 1 min.
- Fim (21:03): **4%** na janela nova (aberta às 21:00). A janela trocou no meio; o consumo das duas sessões juntas nos primeiros 3 min da janela nova foi 4 pontos.

## Gates
- `render_check`: PASS (−15,8 LUFS, pico −1,1 dBTP, sem tela preta, sem congelado, 15,00 s).
- `fx_check`: PASS (11 eventos, 1 pesado, 1 whoosh; voz/resto mediana 19,4 dB, 2,4% das janelas abaixo de 10 dB).
- Quadros conferidos no mp4 final: 3,7 (helicóptero sobe), 7,97 (portão cai, poeira), 8,6, 12,2 ("2 dias no cargo"), 14,0 (fuzis no chão).

## O que ficou fraco
1. **A skill nova depende do arquivo proibido.** `estilo-painted` manda copiar o código do kit (`painted.md`, bloco "content") e `ps-inktoon/`; sem abrir o kit, a receita do look (Kuwahara, toques presos ao objeto, linho) teve de ser reescrita do zero em `paint.js`. A skill precisa apontar para um motor próprio (ex.: `studio/painted/` ou `paint.js` promovido), como a Low-Poly aponta para `studio/lowpoly`.
2. **Ainda parece Low-Poly pintado**, não óleo: o mundo é o da cena PSK (facetas, telhados laranja, gente pequena); o pincel de 9 px suaviza mas não cria pincelada grossa visível. Faltam formas maiores e o campo de toques por "estações" que a skill descreve.
3. **Fonte do rótulo**: a skill pede Caveat (manuscrita); não estava no repo e baixar exigiria aprovação. Usei Anton/Inter em tinta violeta: fica gráfico demais para "escrito em tinta".
4. Silhueta de Duong Van Minh e soldados pequenos demais para o pincel (a própria skill avisa); render saiu com 32 amostras (padrão do `render.mjs`), não as 24 da receita.
5. Só 16:9; o 9:16 do BRIEF não foi pedido nesta tarefa.
