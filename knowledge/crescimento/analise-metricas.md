# Guia de Análise de Métricas do YouTube Analytics

Consolidado em 2026-11-29 a partir de documentação oficial do YouTube Help / Creator Insider, frameworks de mercado (Paddy Galloway, Film Booth) e insumos revisados (`IHDJkJpYC90`, `2g6hbhclpKo`).
Cada regra indica seu nível de evidência: **oficial** (YouTube), **dado** (teste/amostra medida) ou **opinião** (prática de mercado/criador sem teste controlado).

---

## 1. Princípio-mãe: nunca ler métrica isolada
1. **Ordem de leitura obrigatória** (**oficial** — YouTube Help / Creator Insider):
   `Origem de tráfego` → `Impressões + CTR (por origem)` → `Curva de retenção (forma + Momentos-chave)` → `Satisfação / retorno (likes, inscritos, novos vs. recorrentes)`.
2. **Canal novo = amostra instável** (**oficial** — Creator Insider): com poucas centenas de views ou < 1.000 impressões, porcentagens oscilam muito. Um vídeo isolado gera **hipótese**, nunca regra fixa (regra do canal: confirmar em ≥ 2 vídeos antes de virar obrigatória).
3. **Sem pânico em 24h** (**opinião** — `2g6hbhclpKo` + **oficial** — Test & Compare): evitar trocar título/thumb por ansiedade nas primeiras 24–48h ou enquanto houver teste A/B rodando; o teste A/B escolhe o vencedor por **participação no tempo de exibição**, não por CTR ([answer/16391400](https://support.google.com/youtube/answer/16391400)).

---

## 2. Retenção de Público (onde o vídeo perde ou segura gente)
### Métricas principais
- **Duração média da visualização (AVD):** tempo real gasto pelo espectador. Atenção: quem assiste em 2× reduz a AVD pela metade, mesmo vendo tudo (**opinião/mecânica** — `IHDJkJpYC90`).
- **Porcentagem média assistida (AVP):** fração do vídeo consumida; independe da velocidade de reprodução e mede melhor o quanto o vídeo foi concluído. O algoritmo olha **tempo absoluto assistido + % assistida** juntos (**oficial** — Creator Insider).
- **Momentos-chave da retenção** (**oficial** — [answer/9314415](https://support.google.com/youtube/answer/9314415); aparece em vídeos > 60 s com ≥ 100 views; abaixo disso, ler a curva por hover/Modo Avançado ou API):
  - **Introdução (0:30):** % ainda assistindo aos 30 s. Mede se o gancho confirmou a promessa da thumb/título sem enrolação.
  - **Segmentos contínuos / Momentos de destaque (platôs):** trechos onde a curva fica quase horizontal — quase ninguém sai. Auditar *o que funcionou* para repetir mais cedo.
  - **Picos (subidas na curva):** replays ou compartilhamentos — pode ser cena/dado marcante ou gráfico rápido demais que obrigou a voltar (`2g6hbhclpKo`).
  - **Quedas (degraus abruptos):** abandono ou avanço rápido.

### Método de auditoria de quedas (pós-publicação)
1. Identificar os 2–3 maiores degraus fora dos primeiros 5–7 s (queda inicial de cliques acidentais é normal).
2. **Voltar 5 a 10 segundos antes** do timestamp da queda na legenda/vídeo (`2g6hbhclpKo`) — o motivo da saída acontece *antes* do ponto em que o espectador clica para sair.
3. Classificar a causa raiz (árvore `canal` §4 + frameworks Paddy Galloway / Film Booth):
   - **Promessa adiada / frustrada:** o título prometeu X e o roteiro empurrou X para o fim ou abriu com vinheta/contexto genérico.
   - **Pausa morta / quebra de ritmo:** silêncios longos (> 3–4 s), vinhetas ou cartões de capítulo sem re-hook.
   - **Fadiga de meio (40%–65%):** sequência enciclopédica ou mudança de assunto sem abrir nova tensão/pergunta.
   - **Visual monótono ou áudio confuso:** cena parada ou excesso de informação difícil de acompanhar.
   - **Desalinhamento de tráfego:** checar no Modo Avançado se a queda veio de uma origem específica (ex.: Externo ou Sugeridos frios).

---

## 3. Embalagem: Impressões, CTR e Origem de Tráfego
### Regra da diluição do CTR (**oficial** — YouTube Help / Creator Insider; reforçada em `IHDJkJpYC90` e `2g6hbhclpKo`)
- **CTR é inversamente proporcional ao alcance:** quando o vídeo sai do núcleo de inscritos/público quente para públicos mais frios (Home / Sugeridos amplos), o CTR **cai naturalmente**. Um vídeo com 50 mil impressões e 4% de CTR pode estar muito melhor que um com 500 impressões e 10%.
- **Nunca julgar CTR sem separar por origem de tráfego** (Modo Avançado > Origem de tráfego):
  - **Pesquisa do YouTube:** alta intenção → CTR naturalmente mais alto; retenção cai assim que a dúvida é respondida (precisa de re-hook).
  - **Recursos de navegação (Home / Inscrições):** público navegando sem busca ativa → depende de contraste visual, clareza instantânea e curiosidade na thumb/título.
  - **Vídeos sugeridos:** o CTR costuma ser mais baixo e varia muito conforme os vídeos hospedeiros. Em canal novo, checar **"Conteúdo que sugere este vídeo"**: se o YouTube estiver sugerindo ao lado de temas desconexos, o CTR baixo indica **distribuição ainda descalibrada**, não necessariamente thumb ruim.

### Matriz diagnóstica rápida (CTR × Retenção)
| Cenário | Diagnóstico provável | Ação |
|---|---|---|
| **CTR alto + Retenção baixa** | Embalagem forte, mas gancho lento ou promessa frustrada (*clickbait* involuntário) | Cortar introdução/vinheta; confirmar a promessa nos primeiros 10–15 s |
| **CTR baixo + Retenção alta** | Conteúdo bom para quem entra, mas embalagem fraca (ou tráfego em Sugeridos errados) | Conferir origem de tráfego; se o problema estiver em Navegação (≥ 1.000 impr.) e sem Teste A/B rodando, testar nova thumb/título |
| **CTR baixo + Retenção baixa** | Tema/ângulo fraco ou desalinhado com o público alcançado | Revisar ângulo e estrutura antes de repetir o tema |
| **CTR alto + Retenção alta** | Ajuste forte produto-público | Dobrar a aposta no formato/série e conectar via tela final |

---

## 4. Shorts: o funil correto de leitura
Desde a mudança de contagem do YouTube (**oficial** — YouTube Help 2025/2026), **Visualizações** contam qualquer início de reprodução/replay, enquanto **Visualizações intencionais (*Engaged views*)** medem quem realmente ficou além dos primeiros instantes (e são a métrica que vale para o YPP).

Ler o Short em 4 degraus:
1. **Exibido no feed / Visualizações:** o YouTube testou o Short?
2. **Continuaram assistindo vs. Ignorado (*Viewed vs. Swiped away*):** mede exclusivamente o **quadro 0 + primeiros 1–2 s**. Referência de mercado (**opinião/faixas agregadas**, calibrar pela mediana do canal): < 50% = gancho fraco; 50–60% = médio; ≥ 65–70% = forte.
3. **Duração média e % assistida:** mede se o corpo do roteiro sustentou a curiosidade após o gancho (em Shorts de 45–60 s, buscar ≥ 60–70%+).
4. **Conversão para o canal:** inscritos ganhos, evolução de **público casual** (sinal de retorno no feed) e tráfego gerado para o longo (medido no vídeo longo em `Alcance > Origens de tráfego > Shorts relacionados`).

---

## 5. Público, Satisfação e Relatórios Úteis no Studio (Modo Avançado)
- **Satisfação além do tempo assistido** (**oficial** — Creator Insider): pesquisas pós-vídeo, curtidas/não curtidas, retorno ao canal e continuidade de sessão pesam na distribuição.
- **Novos vs. Casuais vs. Frequentes** (`Público`): canal saudável equilibra descoberta (novos) e retorno (casuais/frequentes) (`IHDJkJpYC90`, `2g6hbhclpKo`).
- **Tipo de dispositivo** (`Modo Avançado > Tipo de dispositivo`): se grande parte do tempo de exibição for na **TV**, a sessão tende a ser mais longa e a legibilidade em tela grande/à distância (tipografia, contraste, ritmo) importa ainda mais (`IHDJkJpYC90`).
- **4 visualizações prontas para conferir no Modo Avançado** (`2g6hbhclpKo`):
  1. `Origem de tráfego` (com colunas: Impressões, CTR, Views, Duração média, % assistida).
  2. `Desempenho nas primeiras 24h` (quando houver ≥ 3 vídeos, para comparar lançamentos na mesma régua).
  3. `Telas finais` (`Elementos exibidos`, `Cliques`, `Cliques por elemento exibido` — confirmar que todo longo tem tela final ligada para outro longo do canal).
  4. `Conteúdo > Momentos importantes da retenção` (visão cross-vídeo de melhores/piores intros e momentos de destaque ao longo do ano, `IHDJkJpYC90`).

---

## 6. Regra operacional de decisão (evitar paralisia)
- **Checkpoints fixos:** 24h (alcance/CTR), 72h (retenção 30s + origens), 7d (curva completa + post-mortem v1), 28d (post-mortem final → `learnings.md`).
- **1 melhoria concreta por vídeo** (`2g6hbhclpKo`): não tentar consertar 10 coisas ao mesmo tempo; escolher 1–2 alavancas claras vindas dos dados e aplicar no próximo vídeo.
