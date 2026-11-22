# Medição: Low-Poly 15 s pelo protocolo completo (2026-11-22)

Saída: `media/catalogo/15s/ps_lowpoly_protocolo.mp4` (1920×1080, 30 fps, 15,00 s, com narração). Cena: `studio/lowpoly/scenes/PSP.js`. Plano de tomadas: `plano.md`.
Arquivos não abertos, para o teste ser justo: `ps-lowpoly/`, `promptstyle/`, os vídeos de `out/` e de `media/catalogo/`, e `scenes/ANC.js`.

## MDs lidos (R4 e regras da etapa)
| Arquivo | Linhas |
|---|---|
| CLAUDE.md | 103 |
| protocols/scene-production.md | 148 |
| protocols/film-production.md | 25 |
| protocols/shot-planning.md | 26 |
| protocols/scene-templates.md | 13 |
| protocols/production-pipeline.md | 48 |
| channels/pt-br-historia/learnings.md | 8 |
| channels/pt-br-historia/mistakes.md | 40 |
| channels/pt-br-historia/style-guide.md | 45 |
| rubrics/render-qa.md | 39 |
| rubrics/sound-fx.md | 28 |
| rubrics/visual.md | 25 |
| knowledge/referencias/README.md | 40 |
| knowledge/referencias/estilos.md | 29 |
| **Total (14 MDs)** | **617** |

Também foi lido `lab/bakeoff-saigon/BRIEF.md`, só como conteúdo. Do código do motor foram lidos `render.mjs`, `mix.sh`, `boot.js`, `index.html`, `common.js`, partes de `style.js`, `actors.js`, `lib/stage.js` e `lib/sound.js`, e `scenes/S03.js` como modelo.

## Tempo por etapa (relógio)
| Etapa | Início | Fim | Duração |
|---|---|---|---|
| Ler MDs | 20:08:47 | ~20:10 | ~1 min |
| Estudar o motor | ~20:10 | ~20:10 | <1 min (leitura em paralelo) |
| Plano de tomadas (`plano.md`) | ~20:10 | ~20:11 | ~1 min |
| Escrever a cena `PSP.js` | ~20:11 | 20:14:08 | ~3 min |
| Quadros de teste, rodada 1 (9 quadros) | 20:14:08 | 20:14:11 | 2,7 s |
| Correção 1 e quadros da rodada 2 | ~20:14:20 | ~20:14:50 | ~0,5 min |
| Render completo na GPU (Vulkan + NVENC) | 20:14:57 | 20:15:33 | **37 s** (estimado ~50 s, com base medida) |
| Gates, catálogo e medição | 20:15:33 | 20:16:12 | ~1 min |
| **Total** | 20:08:47 | 20:16:12 | **~7,5 min de relógio** |

Os horários com "~" vêm da sequência das mensagens, não de um `date`. A janela da conversa foi compactada uma vez no meio (depois do plano), o que explica a lacuna entre ~20:11 e 20:14.

## Limites e contexto
| | Início | Fim |
|---|---|---|
| Limite de 5 h | 58% (renova em 51 min) | 65% (renova em 43 min) |
| Semanal (todos os modelos) | 21% | 22% |
| Contexto | 78.652 tokens (39%) | 115.261 tokens (58%), depois de 1 compactação |

Custo do teste: cerca de **7 pontos do limite de 5 h** e **1 ponto do semanal**.

## Gates
- `render_check --dur 15`: PASS. Volume −15,8 LUFS, pico −1,2 dBTP; sem tela preta, sem quadro congelado, sem silêncio.
- `fx_check` com voz e mix: PASS, 0 erros e 0 avisos. 10 eventos, 1 pesado, 1 whoosh. Mediana voz/resto de 19,4 dB.
- Rodadas de correção: **1 de 2**. Problemas corrigidos nela:
  - árvore em primeiro plano tapando o tanque;
  - câmera atravessando a grade;
  - Minh pequeno, escondido por um parapeito maciço;
  - poeira cobrindo a câmera em 10 s.

## Regras que mudaram uma decisão
- **R18 e mistakes 1:** um mundo só, com a câmera andando o tempo todo. Não há troca de cenário parado.
- **mistakes 7b:** uma única troca de dia (29 → 30 de abril), feita com corte seco e a câmera seguindo no mesmo sentido (+x), em vez de um deslize borrado.
- **mistakes 7a:** pelo menos 2 elementos vivos por tomada:
  - rotores, fila de civis, fuzileiro acenando e um 2º helicóptero;
  - fumaça, poeira e bandeira;
  - soldados.
- **mistakes 4 e V10 (física):**
  - helicóptero sai de nariz para a frente, inclinado;
  - tanque a ~14 m/s, que freia depois do portão;
  - nada sem chão.
- **Época (V10 e R1):**
  - CH-46 com rotor em tandem, verde-oliva;
  - T-54 verde e sem bandeira, porque não havia fonte;
  - bandeira amarela com 3 listras no palácio;
  - palácio modernista com aletas;
  - fuzil M16 preto.
- **shot-planning, regra 5 / V7:** rótulo quando muda o lugar ou o dia (SAIGON · 29 DE ABRIL, 30 DE ABRIL) e rótulo com o nome.
- **mistakes 7d:** texto grande só para o número ("2 DIAS").
- **style-guide:** sem legenda queimada.
- **sound-fx:**
  - F2: 1 impacto pesado, no portão;
  - F3: 1 whoosh, só no salto de tempo;
  - F4: espaçamento ≥ 1 s;
  - F10: queda para silêncio no fim;
  - F11/L02: som de movimento (rotor, passos, motor);
  - todo evento com `reason`.
- **render_check (tela preta):** o escurecimento final para em 82% de opacidade, para não virar tela preta.
- **R20:** estimativa antes do render. Foi ~50 s com base medida; o real foi 37 s.

## Só lidas (não mudaram nada aqui)
- **Partes de Flow, recorte, chroma e colagem**, que vêm de `scene-production`, `film-production` e `scene-templates`.
- **Gates de visão:** `fisica.sh` e `periodo.sh`. A física e a época foram conferidas por mim na folha de contato.
- **Etapas fora do escopo:** status-machine, embalagem, upload e publicação (`production-pipeline`).
- **Referências:** `knowledge/referencias/README.md` e `estilos.md` (R23, amostra-âncora). Serviram de contexto, mas o teste já vinha com o estilo definido.
- **`rubrics/visual.md` e `render-qa.md`:** usadas só como lista de conferência nos quadros de teste. Nenhuma nota formal foi dada.

## O que tropeçou
- `fx_check` exige `{"scenes":[...]}`, `{"words":[...]}` e o `_events.json` original (`{"events":[...]}`), e não listas soltas.
- `fx_check` precisa do `.venv` (soundfile).

Duas tentativas perdidas, sem impacto no resultado.
