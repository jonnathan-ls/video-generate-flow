# Guia de Análise de Métricas do YouTube Analytics

Consolidado em 2026-11-29 a partir de documentação oficial do YouTube Help / Creator Insider, frameworks de mercado (Paddy Galloway, Film Booth) e insumos revisados (`IHDJkJpYC90`, `2g6hbhclpKo`).
Cada regra indica seu nível de evidência: **oficial** (YouTube), **dado** (teste/amostra medida) ou **opinião** (prática de mercado/criador sem teste controlado).

---

## 1. Princípio-mãe: nunca ler métrica isolada
1. **Ordem de leitura obrigatória** (**oficial** — YouTube Help / Creator Insider; ref: EBMhiweVN2E 32:19; SXN9SMLWLzw 88:10; IHDJkJpYC90; 2g6hbhclpKo):
   `Origem de tráfego` → `Impressões + CTR (por origem)` → `Curva de retenção (forma + Momentos-chave)` → `Satisfação / retorno (likes, inscritos, novos vs. recorrentes)`.
2. **Canal novo = amostra instável** (**oficial** — Creator Insider; ref: EBMhiweVN2E 6:31, 12:11): com pouco público, porcentagens oscilam muito; um vídeo isolado gera **hipótese**, não regra fixa (tratar o nicho como hipótese até 10 vídeos publicados).
3. **Sem pânico em 24h** (**opinião** — `2g6hbhclpKo` + **oficial** — Test & Compare): evitar trocar título/thumb por ansiedade nas primeiras 24–48h ou enquanto houver teste A/B rodando; o teste A/B escolhe o vencedor por **participação no tempo de exibição**, não por CTR ([answer/16391400](https://support.google.com/youtube/answer/16391400)).

---

## 2. Retenção de Público (onde o vídeo perde ou segura gente)
### Métricas principais
- **Duração média da visualização (AVD):** tempo real gasto pelo espectador. Atenção: quem assiste em 2× reduz a AVD pela metade, mesmo vendo tudo (**opinião/mecânica** — `IHDJkJpYC90`).
- **Porcentagem média assistida (AVP):** fração do vídeo consumida; independe da velocidade de reprodução e mede melhor o quanto o vídeo foi concluído. O algoritmo olha **tempo absoluto assistido + % assistida** juntos (**oficial** — Creator Insider).
- **Momentos-chave da retenção** (**oficial** — [answer/9314415](https://support.google.com/youtube/answer/9314415); aparece em vídeos > 60 s com ≥ 100 views; abaixo disso, ler a curva por hover/Modo Avançado ou API — ref: IHDJkJpYC90):
  - **Introdução (0:30):** % ainda assistindo aos 30 s. Mede se o gancho confirmou a promessa da thumb/título sem enrolação.
  - **Segmentos contínuos / Momentos de destaque (platôs):** trechos onde a curva fica quase horizontal — quase ninguém sai. Auditar *o que funcionou* para repetir mais cedo.
  - **Picos (subidas na curva):** replays ou compartilhamentos — pode ser cena/dado marcante ou gráfico rápido demais que obrigou a voltar (`2g6hbhclpKo`).
  - **Quedas (degraus abruptos):** abandono ou avanço rápido.

### Método de auditoria de quedas (pós-publicação)
1. Identificar os 2–3 maiores degraus fora dos primeiros 5–7 s (queda inicial de cliques acidentais é normal).
2. **Voltar 5 a 10 segundos antes** do timestamp da queda na legenda/vídeo (`2g6hbhclpKo`) — o motivo da saída acontece *antes* do ponto em que o espectador clica para sair. Ler a curva também pelas **marcas de capítulos** (saltos e quedas 10–15 s antes da troca por entregar o ponto cedo demais); não cortar o final por padrão se uma queda pequena mantiver 30 s–1 min de valor ao público fiel (ref: SXN9SMLWLzw 93:24, 96:06, 96:54).
3. Classificar a causa raiz (árvore `canal` §4 + frameworks Paddy Galloway / Film Booth):
   - **Promessa adiada / frustrada:** o título prometeu X e o roteiro empurrou X para o fim ou abriu com vinheta/contexto genérico.
   - **Pausa morta / quebra de ritmo:** silêncios longos (> 3–4 s), vinhetas ou cartões de capítulo sem re-hook (usuário, 2026-11-28; ref: goywHYyxG-E; SXN9SMLWLzw 66:10).
   - **Fadiga no meio do vídeo:** sequência enciclopédica ou mudança de assunto sem abrir nova tensão/pergunta.
   - **Visual monótono ou áudio confuso:** cena parada ou excesso de informação difícil de acompanhar.
   - **Desalinhamento de tráfego:** checar no Modo Avançado se a queda veio de uma origem específica (ex.: Externo ou Sugeridos frios).

---

## 3. Embalagem: Impressões, CTR e Origem de Tráfego
### Regra da diluição do CTR (**oficial** — YouTube Help / Creator Insider; reforçada em `IHDJkJpYC90` e `2g6hbhclpKo`)
- **CTR é inversamente proporcional ao alcance:** quando o vídeo sai do núcleo de inscritos/público quente para públicos mais frios (Home / Sugeridos amplos), o CTR **cai naturalmente**. Um vídeo com 50 mil impressões e 4% de CTR pode estar muito melhor que um com 500 impressões e 10%.
- **Nunca julgar CTR sem separar por origem de tráfego** (Modo Avançado > Origem de tráfego; ref: IHDJkJpYC90 2:04; 2g6hbhclpKo 16:31):
  - **Pesquisa do YouTube:** alta intenção → CTR naturalmente mais alto; retenção cai assim que a dúvida é respondida (precisa de re-hook).
  - **Recursos de navegação (Home / Inscrições):** público navegando sem busca ativa → depende de contraste visual, clareza instantânea e curiosidade na thumb/título.
  - **Vídeos sugeridos:** o CTR costuma ser mais baixo e varia muito conforme os vídeos hospedeiros. Em canal novo, checar **"Conteúdo que sugere este vídeo"**: se o YouTube estiver sugerindo ao lado de temas desconexos, o CTR baixo indica **distribuição ainda descalibrada**, não necessariamente thumb ruim.

### Matriz diagnóstica rápida (CTR × Retenção)
| Cenário | Diagnóstico provável | Ação |
|---|---|---|
| **CTR alto + Retenção baixa** | Embalagem forte, mas gancho lento ou promessa frustrada (*clickbait* involuntário) | Cortar introdução/vinheta; confirmar a promessa nos primeiros 5 s (ref: 5zu8s38ZwtQ 0:47; eRWyf-oDdCI 3:50) |
| **CTR baixo + Retenção alta** | Conteúdo bom para quem entra, mas embalagem fraca (ou tráfego em Sugeridos errados) | Conferir origem de tráfego; se o problema estiver em Navegação e sem Teste A/B rodando, testar nova thumb/título (ref: IHDJkJpYC90 2:04; 0TolBiTrUg4 26:51; cF0wTWOQE1s 5:43) |
| **CTR baixo + Retenção baixa** | Tema/ângulo fraco ou desalinhado com o público alcançado | Revisar ângulo e estrutura antes de repetir o tema |
| **CTR alto + Retenção alta** | Ajuste forte produto-público | Dobrar a aposta no formato/série e conectar via tela final |

---

## 4. Shorts: o funil correto de leitura
Desde a mudança de contagem do YouTube (**oficial** — YouTube Help 2025/2026), **Visualizações** contam qualquer início de reprodução/replay, enquanto **Visualizações intencionais (*Engaged views*)** medem quem realmente ficou além dos primeiros instantes (e são a métrica que vale para o YPP).

Ler o Short em 4 degraus:
1. **Exibido no feed / Visualizações:** o YouTube testou o Short?
2. **Continuaram assistindo vs. Ignorado (*Viewed vs. Swiped away*):** mede o início do Short. Calibrar pela mediana do próprio canal (ref: cF0wTWOQE1s 6:16).
3. **Duração média e % assistida:** mede se o corpo do roteiro sustentou a curiosidade após o gancho.
4. **Conversão para o canal:** inscritos ganhos, evolução de **público casual** (sinal de retorno no feed) e tráfego gerado para o longo (medido no vídeo longo em `Alcance > Origens de tráfego > Shorts relacionados`).

---

## 5. Público, Satisfação e Relatórios Úteis no Studio (Modo Avançado)
- **Satisfação além do tempo assistido** (**oficial** — Creator Insider): pesquisas pós-vídeo, curtidas/não curtidas, retorno ao canal e continuidade de sessão pesam na distribuição.
- **Novos vs. Casuais vs. Frequentes** (`Público`): canal saudável equilibra descoberta (novos) e retorno (casuais/frequentes) (`IHDJkJpYC90`, `2g6hbhclpKo`).
- **Tipo de dispositivo** (`Modo Avançado > Tipo de dispositivo`): conferir se **≥ 10%** das visualizações vêm da **TV**; nesse caso, adaptar thumbnails (teste dos 50% superiores) e legibilidade para tela grande (ref: KE4zqD0ONDI 0:42, 1:25; IHDJkJpYC90).
- **4 visualizações prontas para conferir no Modo Avançado** (`2g6hbhclpKo`):
  1. `Origem de tráfego` (com colunas: Impressões, CTR, Views, Duração média, % assistida).
  2. `Desempenho nas primeiras 24h` (para comparar lançamentos na mesma régua; ref: 2g6hbhclpKo 21:35).
  3. `Telas finais` (`Elementos exibidos`, `Cliques`, `Cliques por elemento exibido` — confirmar que todo longo tem tela final ligada para outro longo do canal).
  4. `Conteúdo > Momentos importantes da retenção` (visão cross-vídeo de melhores/piores intros e momentos de destaque ao longo do ano, `IHDJkJpYC90`).

---

## 6. Regra operacional de decisão (evitar paralisia)
- **Checkpoints fixos:** 3h (CTR/impressões vs. típico da série — só observa; ref: iUNQyMGAx8s 7:30), 24h (alcance/CTR), 72h (retenção 30s + origens), 7d (curva completa + post-mortem v1), 28d (post-mortem final → `knowledge/regras.md` (Caderno)).
- **1 melhoria concreta por vídeo** (`2g6hbhclpKo`): não tentar consertar 10 coisas ao mesmo tempo; escolher 1–2 alavancas claras vindas dos dados e aplicar no próximo vídeo.
