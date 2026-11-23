---
name: video-structure
description: Define a estrutura da narrativa (beat sheet), o plano de retenção e as previsões de métricas de um vídeo com embalagem aprovada, e gera structure.md.
argument-hint: "<canal>/<id-do-video>"
---

## Como fazer
1. Gate: `python3 pipeline/validate/status_gate.py channels/$ARGUMENTS --to structured --check-only`.
2. Siga a referência abaixo e pontue com a rubrica abaixo (mínimo 80%).
3. Escreva `channels/$ARGUMENTS/structure.md` com as 7 seções obrigatórias.
4. `python3 pipeline/validate/status_gate.py channels/$ARGUMENTS --to structured`.

## Referência: video-structure
**Agente:** strategist + scriptwriter · **Status:** `packaged` → `structured` · **Saída:** `structure.md` · **Depois:** roteiro (skill `script`)

Objetivo: decidir **a forma da narrativa antes de escrever uma linha do roteiro**, com um plano explícito de retenção e **previsões que o post-mortem vai conferir**. A embalagem (título + thumbnail escolhidos) é o contrato.

## Leitura obrigatória
`research.md` do vídeo, `packaging.md`, `knowledge/retention.md`, `knowledge/hooks.md`, a rubrica abaixo, `learnings.md` (gancho, ritmo, shorts), `style-guide.md`, `research/visual-reference-ampulheta.md`.

## Passos
1. **Contrato.** Em 1 frase: o que o título e a thumbnail prometem; e "ao final o espectador precisa saber/sentir X". O gancho tem de confirmar essa promessa em ≤ 10 s.
2. **Modelo identificado e desvios.** Registre o **padrão comum** das referências do `research.md` (nº de atos, duração por bloco, padrão de abertura, onde estão as viradas) e **siga esse modelo**: ele é o que o público e o algoritmo já recompensaram. Todo desvio da estrutura macro é listado e justificado com evidência (máx. 2 sem evidência). **O conteúdo, o ângulo, o roteiro e a narração são originais**; só a forma acompanha o modelo.
3. **Três escalas de estrutura** (padrão observado no Ampulheta e confirmado nas referências, a ser **modelado, não copiado**):
   - **Macro:** o arco do vídeo em 5 a 8 atos, com minutos-alvo por ato.
   - **Meso:** cada ato tem uma pergunta, um desenvolvimento e uma **virada** (revelação, inversão ou consequência).
   - **Micro:** a cada 30 a 45 s, uma mudança de padrão (novo tipo de cena, número, pergunta, exemplo, respiro de 4–6 s sem voz depois de um acontecimento).
4. **Beat sheet** (tabela): ato · minuto-alvo · objetivo · loop que abre · loop que fecha · virada · visual-chave · tipo de cena.
5. **Abertura (0 a 45 s)** especificada em detalhe: o que aparece e é dito aos 0–5 s, 5–10 s, 10–30 s e 30–45 s; que loop é aberto. Formato de referência (skill `roteiro`): fato → perguntas com legenda → vinheta do canal (5–8 s, assinatura sonora) → abertura em cena → cartão de capítulo.
6. **Plano de retenção.** Pontos de risco previstos (aprox. 30 s, a passagem do ato 1 para o 2, o meio do vídeo, a véspera do clímax) com a mitigação de cada um (re-hook, loop novo, virada, mudança de ritmo). Onde ficam o **melhor momento (último quarto)** e o **segundo melhor (entre 10% e 25%)**.
7. **Mapa de cenas e estilo.** Estilo visual do vídeo (um estilo aprovado do catálogo, com 15 s e 60 s aprovados), tipos de cena por ato, mapas e rótulos necessários (lugares e datas), "provas" documentais, **orçamento de som/FX** (skills `audio` e de estilo) e onde entram impactos e **respiros** (lista com tempo, acontecimento que abre e o que se vê nele; ≥ 1 a cada 45 s).
8. **Hipóteses e métricas-alvo** (relativas à mediana do canal; nos primeiros vídeos, `knowledge/benchmarks.md`): CTR, retenção aos 30 s, % média assistida. Declare **antes** de publicar o que se espera e por quê. O post-mortem compara previsão e resultado.
9. **Shorts derivados:** 4 a 5 momentos candidatos, cada um com gancho próprio que funcione sem contexto.

## Saída `structure.md` (seções obrigatórias, lidas pelo `status_gate`)
`## Promessa e contrato` · `## Modelo identificado e desvios` · `## Beat sheet` (tabela com ≥ 5 atos) · `## Abertura` · `## Plano de retenção` · `## Mapa de cenas e estilo` · `## Hipóteses e métricas-alvo` · `## Shorts derivados`

## Definition of Done
- [ ] Nota na rubrica `structure-retention.md` ≥ 80%.
- [ ] Soma dos minutos-alvo dos atos dentro de ±10% da duração-alvo do `brief.md`.
- [ ] Todo ato tem uma virada; há sempre ≥ 1 loop aberto em qualquer minuto do vídeo.
- [ ] As previsões estão quantificadas (não "vai ir bem").

## Erros comuns → ação
| Erro | Ação |
|---|---|
| Cronologia pura (um fato depois do outro) | Reorganizar em perguntas e viradas; a ordem do vídeo não precisa ser a ordem da história |
| Clímax logo no começo e queda depois | Mover o melhor momento para o último quarto; deixar o 2º melhor no início |
| Estrutura copiada de uma referência | Voltar ao `research.md` e combinar padrões de várias referências |
| Previsão vaga | Reescrever com números e o motivo; sem previsão não há aprendizado |

## Quando escalar
- A narrativa não sustenta a duração-alvo sem enrolação: propor encurtar ou dividir em série.
- Conflito entre o que a embalagem promete e o que a pesquisa permite afirmar: voltar à embalagem.

## Rubrica: structure-retention
0–5 por critério. **Nota = soma / 55 × 100. Mínimo: 80.** Critérios ⛔ com nota < 3 reprovam direto.

| # | Critério | 5 = |
|---|---|---|
| S1 ⛔ | **Contrato**: a promessa do título e da thumbnail é confirmada no gancho em ≤ 10 s | Cena e frase exatas dos 0–10 s descritas |
| S2 | **Abertura especificada** nos blocos 0–5, 5–10, 10–30 e 30–45 s | Os quatro blocos com o que se vê e se diz |
| S3 ⛔ | **Loops**: sempre ≥ 1 loop aberto em qualquer minuto | Tabela mostra abertura e fechamento de cada loop, sem buracos |
| S4 | **Viradas**: todo ato tem uma virada | Todos os atos, cada uma com o que muda |
| S5 ⛔ | **Distribuição de picos**: melhor momento no último quarto; segundo melhor entre 10% e 25% | Ambos localizados no beat sheet |
| S6 | **Re-hook** entre 40% e 60% do vídeo | Presente e descrito |
| S7 | **Plano de retenção** com ≥ 4 pontos de risco e a mitigação de cada um | 4 ou mais, baseados nas referências e no heatmap |
| S8 | **Micro-ritmo**: mudança de padrão planejada a cada ≤ 45 s | Mapa de cenas por ato mostra a variação |
| S9 ⛔ | **Previsões quantificadas** (CTR, retenção 30 s, APV) com justificativa | Números e o porquê; serão conferidos no post-mortem |
| S10 | **Originalidade**: ≥ 2 diferenciais frente às referências | Dois ou mais, citando qual referência e o que muda |
| S11 | **Fidelidade ao modelo**: a estrutura macro acompanha o padrão identificado nas referências; desvios listados e justificados | Modelo descrito com dados das referências e 0 a 2 desvios, cada um com evidência |
