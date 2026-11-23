# Medição — teste A: Painted só com o prompt do kit (`kit-style-video-prompts/painted.md`)

Saída: `media/catalogo/15s/ps_painted_prompt.mp4` — 1920×1080, 30 fps, 15,0 s, h264_nvenc + AAC; narração + som do kit; −15,2 LUFS, pico −1,4 dBFS (medido com ffmpeg ebur128).
Código: `lab/bakeoff-saigon/ps-painted-prompt/` (`style.js` = cena Saigon; `lib/stage.js` e `lib/sound.js` copiados sem mudança dos blocos js do painted.md; `render.mjs` adaptado do `ps-lowpoly/render.mjs`).

## Tempo por etapa (relógio local, 22/11/2026)
| Etapa | Início | Fim | Duração |
|---|---|---|---|
| Leitura (painted.md inteiro, BRIEF, palavras.json, render.mjs de exemplo) | 20:58:03 | ~21:00:00 | ~2 min |
| Montagem: extrair kit, vendor, index.html | 21:00:22 | ~21:02 | ~2 min |
| Cena (`style.js`, ~470 linhas) | ~21:02 | ~21:06 | ~4 min |
| `render.mjs` + rodada 1 de quadros (6 quadros, 960×540) | ~21:06 | 21:07:18 | ~1 min |
| Rodada 2 (câmera, luz, legenda; 6 quadros 1920×1080) e ajustes | 21:07:18 | 21:08:29 | ~1 min |
| Render final 450 quadros, 24 amostras + som | 21:08:34 | 21:09:28 | 0,9 min (medido) |
| Mixagem, mux, conferência de 6 quadros do mp4, medição | 21:09:28 | 21:10:11 | ~1 min |
| **Total** | 20:58:03 | 21:10:11 | **~12 min** |

Os horários com "~" foram estimados pelo resumo de contexto (houve uma compactação da conversa no meio); os demais vêm de `date`.
Render: estimativa anunciada 10–15 min (chute) → real 0,9 min. Quadros de teste: ~0,1 s cada.

## Linhas de instrução lidas
- `painted.md`: 1663 linhas (inteiro; inclui os blocos de código do kit).
- `BRIEF.md`: 26 linhas.
- `CLAUDE.md`: carregado automaticamente (só segurança e GPU seguidos).
- `ps-lowpoly/render.mjs`: ~100 linhas, só como exemplo de código.
- Nada de `.claude/skills/`, `knowledge/`, `_arquivo/` ou outros estilos.

## Limite de 5 horas (plano Pro)
- Início: 82 % (janela que zerou às 00:00Z = 21:00 local).
- Fim: 12 % na janela nova (zera às 05:00Z). A janela virou no meio do teste, então o custo do teste não sai da diferença direta; a janela nova inteira (21:00–21:10) gastou 12 %.

## Correções (2 rodadas)
1. Rodada 1 (t = 1; 3,6; 7,97; 10,8; 12,2; 14,4): câmera colada demais (helicóptero cortado, palácio só parede, soldados cortados, tanque escondido); tudo roxo (sol atrás do palácio); presidente aceso de frente; legenda longa demais. → câmera afastada, sol de lado, luz da porta atrás da silhueta, legenda "Duong Van Minh, presidente".
2. Rodada 2: fachada ainda roxa, tanque escuro demais, chão vazio atrás do telhado. → sol mais de frente, verde do tanque mais claro, cidade ao longe.

## O que saiu fraco
- **Tanque no impacto (7,97):** fica escuro e pequeno atrás das grades; o portão caindo lê pouco. O momento-chave "tanque derruba o portão" é o mais fraco do clipe.
- **Pessoas e soldados** são cápsulas com cabeça; leem como bonecos. A ação de "deporem as armas" é pequena na tela (fuzis finos).
- **Helicóptero**: o pincel faz manchas que parecem camuflagem; o CH-46 real era verde-oliva liso.
- **Palácio**: as aletas e o pódio leem bem, mas a parte de baixo fica num roxo frio meio sujo; o presidente é só uma silhueta-boneco na porta (como pede o brief, sem rosto).
- **Prédio alto à esquerda** no plano do telhado (bloco da cidade ao longe) entra grande demais no quadro.
- Não houve rodada de som dedicada: o som do kit foi feito no escuro (sem ouvir), só medido em volume.
- `vendor/` (three r187, Caveat) e `stills/` ficam fora do git pelo .gitignore; o vendor vem do próprio kit.
