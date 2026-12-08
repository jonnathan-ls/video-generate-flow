# Critérios de avaliação de ideia (backlog)

> Nota: vale a decisão do usuário (2026-12-03, `knowledge/regras.md`): o tema parte da lista de gosto dele; dados informam e moldam o ângulo, nunca eliminam o tema.

## Verificações de ideia
- **6 verificações eliminatórias** (ref: BSx1r5kj_OE 18:24, 20:07; SXN9SMLWLzw 25:24):
  1. Viabilidade prática com nossas ferramentas;
  2. Interesse de um público novo;
  3. Interesse de ≥ 80% do público atual (regra dos 80% — ref: 659t-D3e0Z0 3:09; EBMhiweVN2E 22:39);
  4. Potencial de visualizações;
  5. Alinhamento com a marca do canal;
  6. Capacidade de criar título e thumbnail fortes antes de produzir (ref: BSx1r5kj_OE 20:07).
- **Lista curta (1 a 10):** avaliar animação pessoal (mín. 7/10 — ref: SXN9SMLWLzw 25:24), esforço de execução e confiança baseada em provas anteriores (ref: BSx1r5kj_OE 20:46).
- **Breakout / outlier de canal pequeno:** sem breakout de canal pequeno, a ideia perde prioridade — sucesso só de canal grande não prova que o tema está aberto a canal novo (usuário, 2026-11-19; ref: BSx1r5kj_OE 2:48, 3:44). Critério de referência: `≥ 3×` a mediana do canal, `≥ 100 mil` views e canal pequeno (`< 100 mil` sem selo na busca manual ou `< 500 mil` inscritos) (ref: BSx1r5kj_OE 5:16, 6:35, 6:43; 659t-D3e0Z0 15:43; kpCOGP-U6jA).
- **Ângulo original verificado no YouTube:** tema conhecido vale, mas não pode copiar a narrativa; verificar contra os vídeos existentes antes de aprovar (usuário, 2026-11-19, 2026-12-02; ref: BSx1r5kj_OE 10:32).

## Recência (usuário, 2026-11-19)
Um vídeo antigo acumula views com o tempo e não diz nada sobre o que funciona **agora**. Toda evidência tem idade, e a idade decide se ela vale *(nota: Aprilynne usa idade mínima de `> 14 dias` para outliers em `ref: BSx1r5kj_OE 5:06`)*:

| Idade do vídeo | Classe | Como conta |
|---|---|---|
| < 7 dias | NOVO | Ainda não estabilizou: só acompanhar (usuário, 2026-11-19) |
| **7 a 120 dias** | **JANELA** | Conta plenamente como breakout e como demanda |
| 121 a 365 dias | ESTENDIDA | Só conta se houver **crescimento medido** (views/dia nas últimas coletas) ou prova de perenidade |
| > 365 dias | ANTIGO | **Nunca** conta como demanda ou breakout. Serve para **modelar a estrutura** e para saber quem é o concorrente estabelecido, sempre com a ressalva de idade (usuário, 2026-11-19) |

- **Como medir o crescimento:** `pipeline/research/snapshot.py` guarda uma "foto" das métricas a cada coleta e, da 2ª foto em diante, calcula as views/dia reais entre elas.
- **Métrica de velocidade:** views por dia desde a publicação, ao lado do múltiplo sobre a mediana do canal.
- Toda tabela de evidência traz a **data de publicação** e a **idade em dias**. Sem data, a evidência vale zero (ref: SXN9SMLWLzw 49:32; -G34rwQFWcI 8:37).

## Gate de espaço (usuário, 2026-11-19)
Demanda comprovada não basta: o tema pode ter dono (como ocorreu no I01 em 2026-11-19, quando 3 breakouts vieram de um único canal e os demais tiveram poucas views). Antes de selecionar, verificar no tema exato, na janela de 7 a 120 dias, se a demanda está distribuída entre canais pequenos distintos ou capturada por um canal só:
- **Demanda distribuída:** breakouts (`≥ 3×` e `≥ 100 mil` views — ref: BSx1r5kj_OE 6:35, 6:43) em canais pequenos distintos e boa mediana fora do líder.
- **Demanda capturada:** só 1 canal performa e os demais não ganham distribuição.

**Como medir (obrigatório):** só vale a medida do `pipeline/research/supply.py` em NÍVEL DECISÃO. Medidas de triagem ou de subagente não habilitam seleção (usuário, 2026-11-19).
