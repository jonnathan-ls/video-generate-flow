---
name: script
description: Escreve o roteiro (longo + shorts derivados) de um vídeo com embalagem aprovada e o envia para revisão.
argument-hint: "<canal>/<id-do-video>"
---

## Como fazer
1. Gate: `python3 pipeline/validate/status_gate.py channels/$ARGUMENTS --to scripted --check-only`.
2. Agente `scriptwriter` seguindo as seções abaixo e a skill `roteiro`.
3. `python3 pipeline/validate/script_check.py channels/$ARGUMENTS`.
4. Encadeie a skill `review`.

## Referência: script-long
**Agente:** scriptwriter · **Status:** `structured` → `scripted` · **Depois:** skill `review`

## Leitura obrigatória
**`structure.md` (o beat sheet e o plano de retenção são o esqueleto; não reinvente a estrutura)**, `research.md`, `knowledge/hooks.md`, `knowledge/retention.md`, rubrica `script-long` (nesta skill ou na `script`), `learnings.md` (gancho/ritmo/tema), `style-guide.md`, `packaging.md` (o título e a thumb escolhidos são o contrato).

## Parâmetros
- Duração alvo: definida no `brief.md` (padrão 8–12 min).
- Palavras alvo = duração (min) × WPM da voz (medir na voz escolhida; padrão inicial 150 WPM PT-BR / 155 EN, ajustar após o 1º vídeo).

## Passos
1. **Pesquisa:** reunir fatos com fonte em `sources.md` ANTES de escrever . Mínimo 5 fontes independentes para vídeos explicativos.
2. **Esqueleto:** siga o beat sheet de `structure.md` (atos, viradas, loops, minutos-alvo). Estrutura-padrão, se o beat sheet pedir detalhe:
   - `GANCHO` (0–30 s): confirma a promessa do título/thumb nos primeiros 5–10 s, mostra o que está em jogo, abre um loop ("e o motivo disso vai mudar como você vê X").
   - `CONTEXTO` (≤ 60 s): só o mínimo para entender.
   - `ATOS` (3–5 blocos): cada um com mini-gancho de entrada, conteúdo, virada/revelação e ponte que abre o próximo loop.
   - `CLÍMAX/PAYOFF`: entrega a promessa máxima, o mais tarde possível sem parecer enrolação.
   - `FECHAMENTO` (≤ 20 s): conclusão + chamada para um vídeo específico do canal (não "se inscreva" genérico no início).
3. **Escrever** em blocos com marcação de cena:
   ```
   [CENA 03 | 00:45 | visual: code-chart "crescimento 2015-2025" | sfx: whoosh]
   Texto narrado…
   ```
4. **Ritmo:** mudança de padrão (visual, tom, pergunta, número, exemplo) a cada ≤ 45 s, indicada pelas marcações.
5. **Linguagem falada:** frases ≤ 20 palavras em média, voz ativa, 2ª pessoa, zero frase de enchimento (`pipeline/validate/banned_phrases_<idioma>.txt`).
6. **Autoavaliação** pela rubrica; corrigir até atingir a nota mínima (máx. 2 ciclos).
7. Rodar `python3 pipeline/validate/script_check.py <pasta>`.
8. Escrever os **shorts derivados** (protocolo `script-short.md`) a partir dos melhores momentos.

## Definition of Done
- [ ] `script.md` com todas as cenas marcadas e a duração estimada dentro de ±10% do alvo.
- [ ] Gancho confirma título e thumb (citar a frase exata).
- [ ] Toda afirmação factual mapeada em `sources.md`.
- [ ] `script_check.py` sem erros.
- [ ] Nota na rubrica ≥ mínima.

## Referência: script-short
**Agente:** scriptwriter · **Formato:** vertical 1080x1920, 20–50 s (máx. 60 s, salvo se um learning indicar outra faixa)

## Leitura obrigatória
`knowledge/shorts.md`, rubrica `script-short` (nesta skill ou na `script`), `learnings.md` (tipo shorts).

## Estrutura obrigatória
1. **Frame 0 / 0–1,5 s:** o gancho visual e verbal já é o assunto. Sem introdução, sem logo, sem "neste vídeo".
2. **0–3 s:** afirmação ou pergunta que cria tensão.
3. **Desenvolvimento:** 1 ideia só, ritmo de corte ≤ 2 s por plano, legendas grandes palavra a palavra.
4. **Payoff** nos últimos 20%.
5. **Loop:** a última frase deve conectar com a primeira, para estimular o replay.
6. Sem CTA verbal longo. Opcional: vincular o vídeo longo relacionado (recurso "related video" no upload).

## Fontes de shorts (por prioridade)
1. Recorte do longo da semana (reescrito para funcionar sozinho, nunca um corte cru que dependa de contexto).
2. Fato isolado de alto impacto do backlog.
3. Outlier de shorts de concorrentes, com ângulo próprio.

## Definition of Done
- [ ] Texto ≤ 130 palavras (aprox. 50 s).
- [ ] A primeira frase funciona sem nenhum contexto.
- [ ] Loop final verificado (a última frase lida antes da primeira faz sentido).
- [ ] Fontes em `sources.md` do vídeo-mãe ou do próprio short.
- [ ] Nota na rubrica ≥ mínima.

## Rubrica: script-long
0–5 por critério, com o peso indicado. **Nota = Σ(nota × peso) / 70 × 100 (os pesos somam 14, máximo 70). Mínimo: 80.** (Corrigido em 2026-11-19: a fórmula antiga dividia por 60.) Qualquer critério marcado ⛔ com nota < 3 reprova direto.

| # | Critério | Peso | 5 = |
|---|---|---|---|
| 1 ⛔ | Gancho confirma a promessa do título/thumb em ≤ 10 s | 2 | A 1ª ou 2ª frase é o "sim, é isso que você clicou" |
| 2 ⛔ | Loop aberto em ≤ 30 s que só fecha no payoff | 1 | Pergunta concreta que gera vontade de ficar |
| 3 | Contexto enxuto (≤ 60 s) | 1 | Nada que o espectador não precise |
| 4 ⛔ | Ritmo: mudança de padrão a cada ≤ 45 s | 2 | Marcações de cena comprovam |
| 5 | Pontes entre atos (mini-ganchos) | 1 | Todo fim de ato abre o próximo |
| 6 ⛔ | Payoff entrega 100% da promessa | 2 | Satisfação clara |
| 7 | Densidade: zero enchimento/repetição | 1 | Cortar qualquer frase piora o texto |
| 8 | Linguagem falada, frases curtas | 1 | Soa natural lido em voz alta |
| 9 | Especificidade (exemplos, números com fonte, histórias) | 1 | Concreto, não genérico |
| 10 | Fechamento + direcionamento a outro vídeo | 0.5 | Sem despedida longa |
| 11 | Originalidade vs outliers | 1 | Ângulo próprio evidente |
| 12 | Learnings obrigatórios aplicados | 0.5 | Todos |

## Rubrica: script-short
0–5 por critério. **Mínimo: 20/25**, e os critérios ⛔ precisam ter nota ≥ 4.

| Critério | 5 = |
|---|---|
| ⛔ Primeira frase (0–1,5 s) prende sem contexto | Gera um "espera, o quê?" imediato |
| Uma ideia só | Não dispersa |
| ⛔ Payoff no final | Recompensa quem ficou |
| Loop de replay | Última frase emenda na primeira |
| Ritmo visual (≤ 2 s por plano, legendas) | Marcações de cena comprovam |
