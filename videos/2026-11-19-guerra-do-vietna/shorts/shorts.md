# Shorts do Vietnã (piloto da estratégia funil, `knowledge/shorts.md`)
Vertical 1080×1920, Low-Poly reaproveitando as cenas do longo, 30–50 s, voz pm_santa 0,88, legenda queimada. Vídeo relacionado no upload = o longo "Guerra do Vietnã: o que o Brasil respondeu aos EUA?".

| Short | Quando sai | Gancho (0–3 s) | Payoff | Puxa o longo | Cenas de origem | Fontes (`../sources.md`) |
|---|---|---|---|---|---|---|
| SH1 Pedido ao Brasil (`SH1-pedido.txt`) | 1–2 dias antes do longo (trailer) | "Em 1965, os Estados Unidos pediram soldados brasileiros para a Guerra do Vietnã." | Castelo Branco responde com a Constituição: só o Congresso decide, e ele só volta em março | Pergunta final: o que o Brasil mandou no fim (resposta no longo) | ANC, B04, B08 | FRUS225, FRUS32, MARSON, BR2 |
| SH2 Tonkin (`SH2-tonkin.txt`) | 1–2 dias depois | "Mais de meio milhão de soldados americanos foram ao Vietnã depois de um ataque que… nunca aconteceu." | Estudo da NSA de 2005: não houve ataque em 4/8 | Castelo Branco escreveu a Johnson apoiando o ataque | B03 (+ B04 carta) | NSA, CFR, NARA13, UCSB |
| SH3 Opinião (`SH3-opiniao.txt`) | 4–5 dias depois | "Em 1965, só 24% … foi um erro. Três anos depois, eram 53%." | Tet, Cronkite, Johnson desiste da reeleição | Os EUA tinham pedido soldados também ao Brasil | B06/B07 (Tet, TV) | GALLUP, HUE, NARA13 |

Rubrica `script-short` (≥ 20/25, ⛔ ≥ 4), nota do Claude:
- SH1: gancho 5 · uma ideia 5 · payoff 4 · loop 3 · ritmo 4 = 21
- SH2: gancho 5 · uma ideia 5 · payoff 5 · loop 3 · ritmo 5 = 23
- SH3: gancho 4 · uma ideia 4 · payoff 4 · loop 4 · ritmo 4 = 20

Teste de 15 s: SH2 (mais visual e mais independente).

## Versão final (2026-11-23, depois da nota ≥ 7 no teste de 15 s e da pesquisa de retenção)
- Fim de todos: pagamento → pergunta que o longo responde → chamada curta falada ("… está no vídeo completo") com a **thumb do longo** na tela (`fim` em `lib/short.js`). Regra em `knowledge/shorts.md` ("Retenção e inscrito certo").
- Durações: Pedido ao Brasil 48,4 s · Tonkin 59,4 s · Opinião 52,6 s (todos < 60 s).
- Tonkin ganhou a ponte "Mais de um ano depois, os Estados Unidos pediram soldados ao Brasil": carta de 11/08/1964 (UCSB) → pedido de dezembro de 1965 (FRUS225).
- Montagem: fatias por cena-base (`cenas/SH1a`, `SH1b`, `SH2a`, `SH2b`, `SH3a`–`SH3f`), fechadas por `cenas/_motor/short.sh <ID> <fatias>`. A pasta `cenas/SH2` é o teste de 18 s.
