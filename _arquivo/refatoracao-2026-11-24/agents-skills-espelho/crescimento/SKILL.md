---
name: crescimento
description: Saúde e crescimento do canal ao longo do tempo - risco de perder a monetização (conteúdo inautêntico, reutilizado), por que um vídeo perdeu público e em que frase, ferramentas de análise (Studio, vidIQ, ViewStats), métodos com fonte e a caixa de insumos (o usuário manda um link de vídeo com dica). Use para "o canal corre risco?", "onde o vídeo perdeu gente?", "vi essa dica, vale?", "que ferramenta usar?".
---
# Crescimento e saúde do canal

Esta skill só aponta o caminho. Leia **apenas** o arquivo da linha que bate com o pedido.

| Pedido | Ler / rodar |
|---|---|
| Risco de monetização, revisão do YPP, "isso pode ser inautêntico?" | `knowledge/crescimento/ypp-risco.md` + `python3 pipeline/validate/repeticao_check.py <pasta-do-video>` |
| Onde o vídeo perdeu público | `python3 pipeline/research/analytics.py coleta <id>` → `python3 pipeline/research/retencao_quedas.py <pasta-do-video> --salvar` → classificar cada queda pela árvore da skill `postmortem` |
| Tema tem procura? (antes de escolher) | `python3 pipeline/research/valida_tema.py "tema"` → se ALTA/MÉDIA, confirmar com `supply.py` e skill `radar` |
| Que ferramenta usar, custo, vidIQ / ViewStats | `knowledge/crescimento/ferramentas.md` |
| Como crescer (método, com fonte) | `knowledge/crescimento/metodos.md` (índice dos outros arquivos de `knowledge/`) |
| O usuário mandou link de vídeo ou post com dica | `knowledge/crescimento/insumos/README.md` (passo a passo) |
| Regra do YouTube mudou? | `python3 pipeline/research/policy_watch.py` (também roda sozinho todo dia 1º, tarefa "Lacre: vigia mensal das regras do YouTube") |

## Regras
- Métrica do canal só do Analytics ou do Studio. Número de ferramenta externa é estimativa e é dito como tal.
- Dica nova sem dado não vira regra: vira experimento em `channels/<canal>/experiments.md`.
- Resposta ao usuário: até 3 pontos, o número que justifica cada um, a fonte. A decisão é dele.
