# Tema

> Texto recortado literalmente das fontes antigas (repositório e memória), sem reescrita. Cada bloco traz `origem:`. Só os caminhos de código foram trocados pelos novos (`pipeline/…` e `studio/…` → `tools/…`; tabela no `tools.md`). Montado em 2026-12-13.

## O que é / quando entra

### Radar (etapa 1: tema)
> origem: .claude/skills/radar/SKILL.md §Radar (etapa 1: tema)

- descrição: Escolha do tema do próximo vídeo só com dado atual - ondas do YouTube (trend_radar), procura (valida_tema), oferta (supply, NÍVEL DECISÃO) e a página pesquisa.html com o semáforo de 4 perguntas. Use para "qual o próximo tema?", "roda o radar" e antes de abrir um vídeo novo.

Leia antes `videos/_temas.md` (banco de temas e público; ref: iUNQyMGAx8s 11:57; SXN9SMLWLzw 51:53; 1S0mNJ9Mskc 1:08; 659t-D3e0Z0 3:09) e o último vídeo publicado/métricas (para a regra dos 80% e a escada amplo × nicho; ref: SXN9SMLWLzw 98:13).

Ordem: **ondas** (`trend_radar.py`) → **narrativa já contada?** (`unicidade.py`, usuário 2026-12-02) → **procura** (`valida_tema.py`) → **oferta** (`supply.py`, NÍVEL DECISÃO) → página `pesquisa.html` → o usuário escolhe. Tema de backlog antigo não entra (`../ai-youtube-channel-arquivo/repo-arquivo/radar-2026-11-19/`, usuário 2026-11-24); a tabela do dia fica em `channels/<canal>/backlog.md`.

### project-trend-radar-and-portfolio
> origem: memória/project-trend-radar-and-portfolio.md (project)

- descrição: User wants channel-level trend radar (small channels, few videos, high views, weeks) and plans 1 video/day later; rigor on supply measurement
2026-11-19: user wants to "surf waves": find small/returning channels with few long videos and big views in weeks, and model the FORMULA (format, duration, opening), not only themes. Reference given: @historyinbold (PT-BR, animated/AI images, 7k subs, 3 long videos: Mussolini 1.02M in 21 d, Napoleão 139k, Gengis 99k; 18-22 min, 11-18 chapters, cold open with place/date). Built tools/tema/trend_radar.py (found 40 waves incl. HIB and Ampulheta) and supply.py (rigorous supply measure).
User plans ~1 video/day with this flow later, so the FIRST video matters and "adjust in 7 days for the second" is not acceptable.
Supply measurements (supply.py) show winner-takes-most everywhere: few big winners, median of the rest ~1k views.
**Why:** radar numbers once flipped a decision (47k -> 6.4k -> 1.1k median) and the user demanded rigor. **How to apply:** triage vs confirmation rule in protocols/radar-and-selection.md; see [[feedback-small-channel-breakout]] and [[project-lacre-channel-creation]].

**Update 2026-11-19:** YouTube blocked yt-dlp per-video reads (anti-bot) after my parallel scans. Fix: created Google Cloud project `lacre-pesquisa` (personal account) with YouTube Data API v3 + restricted API key in repo `.env` (never print/commit). Scripts now use API for metadata (tools/tema/ytapi.py), yt-dlp only for flat search. Never use the user's browser cookies. Runbook: runbooks/gcloud-youtube-api-key.md.

### project-niche-mente
> origem: memória/project-niche-mente.md (project)

- descrição: Since 2026-12-03 the channel produces themes he likes (mind, behavior, hidden patterns, cosmos, dogs) from his own 35-title list; Berlin 1936 paused
2026-12-03: the user dropped news/documentary history themes. Videos now come from his profile and 35 titles in `knowledge/criador/perfil-e-temas-2026-12-03.md` (anonymous, no coach/teacher tone, clean lit visuals). Berlin 1936 paused, not discarded. Channel name not a focus. Video 1 runs in its own session through the full `video` flow (brief in `knowledge/criador/brief-sessao-video1.md`).

**Why:** he wants to produce what he enjoys, not copied themes.

**How to apply:** theme choice = objective pick from his list (he is indecisive: 1 recommended). Related: [[feedback-no-unrequested-questions]], [[project-trend-radar-and-portfolio]].

## Especificações (como fazer)

### Narrativa própria antes de ranquear (usuário, 2026-12-02)
> origem: .claude/skills/radar/SKILL.md §Narrativa própria antes de ranquear (usuário, 2026-12-02)

O tema nasce da bolha: leia a bolha, o fio condutor e o banco em `videos/_temas.md`; tema fora da bolha não entra (ref: omTkOkjWYyQ 2:14; 659t-D3e0Z0 3:09; usuário, 2026-12-06). Nada de notícia (usuário, 2026-12-02). **Tema conhecido vale** (já contado em PT, ES ou EN); o que não pode é **copiar a narrativa** de um vídeo existente (usuário, 2026-12-02). Canal sem backlog próprio (ex.: `pt-br-historia`) segue a regra do próprio `brand.md`.
Para cada candidato, **antes de procura e oferta** (usuário, 2026-12-02): `python3 tools/tema/unicidade.py <slug> --pt ... --es ... --en ... --regex "<termos>"` lista o que já existe. Ler a legenda dos vídeos existentes (PT primeiro) e registrar no brief as diferenças de narrativa (arco, personagem, ponto de vista, recorte, fecho). Cai só se a nossa história repete a deles. Modelar formato pode (ref: 659t-D3e0Z0 17:27).

### Radar de tendências por canal (2026-11-19)
> origem: .claude/skills/radar/SKILL.md §Radar de tendências por canal (2026-11-19)

`python3 tools/tema/trend_radar.py` (só yt-dlp, ~3 min) varre o YouTube "este mês, ordenado por views" com consultas amplas e lista **ondas**: canais pequenos cujo vídeo longo recente tem views altas (critério de outlier: ≥ 3× mediana do canal, ≥ 100 mil views, < 500 mil inscritos, vídeo > 14 dias; ref: BSx1r5kj_OE 5:06, 6:35; 659t-D3e0Z0 15:38). Mostra a **fórmula** que está funcionando (formato, duração, tipo de abertura), não só o tema. Resultado em `tools/dados/trends/AAAA-MM-DD.json`. Rodar antes de cada seleção; é triagem (a oferta do tema se confirma com `supply.py`). Canal de referência dado pelo usuário: History In Bold (ver `tools/dados/trends`).

### Triagem x confirmação (usuário, 2026-11-19)
> origem: .claude/skills/radar/SKILL.md §Triagem x confirmação (usuário, 2026-11-19)

O radar é **triagem**: serve para listar candidatos, nunca para decidir. Antes de qualquer ideia virar `selected`, rodar a **confirmação de oferta**: `python3 tools/tema/supply.py <slug> --regex "<termos do tema>" -q ...`. Só vale como decisão a medida marcada **NÍVEL DECISÃO** (convergência em várias consultas; usuário, 2026-11-19). Números de oferta no `brief.md` e no `research.md` vêm desse script; número de subagente ou de triagem entra só como "triagem". Se a medida for TRIAGEM, ampliar as consultas (sem novos subagentes) antes de selecionar. Antes disso, medir a procura de cada candidato: `python3 tools/tema/valida_tema.py "tema"` (ref: mOFJLBV0LbM 1:48; BSx1r5kj_OE 1:49).

### Relatório de decisão: página visual (usuário, 2026-11-24)
> origem: .claude/skills/radar/SKILL.md §Relatório de decisão: página visual (usuário, 2026-11-24)

O usuário decide **olhando a página** `pesquisa.html` do app (link pelo IP da rede: `python3 tools/app/link.py pesquisa.html`; nunca localhost — usuário, 2026-11-24), não por tabela no chat.
1. Gravar `tools/dados/pre-producao/AAAA-MM-DD.json` (modelo: o mais recente dessa pasta) com os candidatos avaliados, o funil (quantos temas em cada etapa) e, por tema: `slug` (= `tools/dados/supply/<slug>.json`), `nome`, `curto`, `procura`, `ruido` (música/time/homônimo, se houver), `o_que_e` + `fonte` (1-2 frases simples), `antigos_1mi` (vídeos 1 mi+ de todas as datas, do `valida_tema.py`), `narrativa` {`texto`, `status`: livre | feita | nao_buscada, `resumo`, `ja_feita`: vídeos do mesmo ângulo com views}, `prova` {`status`: pt | fora | nenhuma, `curto`, `resumo`, `videos`}, `riscos`.
2. Rodar `python3 tools/app/pesquisa.py` (gera a página; concorrência e vídeos recentes saem sozinhos do `tools/dados/supply`).
3. No chat: só o link da página e no máximo 3 linhas (quem lidera e por quê). Recomendação marcada como recomendação, com o motivo (usuário, 2026-11-20, 2026-11-24).

**Dados da página (sem cortes inventados; quem decide o peso é o usuário):**
- Coletar dados objetivos para a página com `demanda.py`, `busca_br.py` (Google Trends, só YouTube, só Brasil), `supply.py` e `unicidade.py`. Contagem bruta de sugestões de busca mistura idiomas (falha medida em 2026-11-24); vidIQ e TubeLab são pagos e descartados (usuário, 2026-11-20, 2026-11-28).
- Prova de demanda pelas referências: ordenar busca por views para validar procura (ref: mOFJLBV0LbM 1:48; BSx1r5kj_OE 1:49) e checar outliers reais (≥ 3× mediana do canal, ≥ 100 mil views, < 500 mil inscritos, > 14 dias; ref: BSx1r5kj_OE 5:06, 6:35; 659t-D3e0Z0 15:38). O `.md` do dia guarda o detalhe textual para histórico.

### Tema e embalagem
> origem: .claude/skills/radar/SKILL.md §Tema e embalagem

Antes de propor, o tema se vende a um desconhecido em 1–3 frases e passa na embalagem: sem título forte possível, o tema cai (ref: 4wMc7C1vVeo 3:10; 5wvmDSMH9AM 3:12, 8:44; 0TolBiTrUg4 6:19; BSx1r5kj_OE 20:07).

### Depois da escolha
> origem: .claude/skills/radar/SKILL.md §Depois da escolha

1. Criar `videos/<AAAA-MM-DD-slug>/` a partir de `videos/_video-template/` e preencher `brief.md` (promessa, ângulo, emoção principal e cena de recompensa emocional — ref: 4wMc7C1vVeo 1:05, 2:02 —, números do `supply.py` e da procura com a fonte, regras do caderno que se aplicam, **meta de melhoria**: 1 coisa a melhorar frente ao vídeo anterior — ref: oC240AOSSRI 8:34, 10:23; n5upxXteYuY 13:13 — e, quando for o 1 em cada 6 vídeos experimentais, marcar `experimento: sim` com hipótese escrita antes — ref: 6YiBI17oICI 13:35, 13:41).
2. Atualizar `ESTADO.md` e seguir para a etapa seguinte da skill `video`.

### Pesquisa de nicho: canal PT-BR (2026-11-19, v2 corrigida)
> origem: research/niche-pt-br-2026-11-19.md §Pesquisa de nicho: canal PT-BR (2026-11-19, v2 corrigida)

**Protocolo:** `protocols/niche-research.md` · **Rubrica:** `rubrics/niche-scoring.md` (versão com o critério de breakout)
**Versão anterior:** `_arquivo/refatoracao-2026-11-24/research/niche-pt-br-2026-11-19-v1-SUPERADA.md`

### O que mudou da v1 para a v2 (correção de erro, regra R9)
> origem: research/niche-pt-br-2026-11-19.md §O que mudou da v1 para a v2 (correção de erro, regra R9)

A v1 recomendou **Geografia explicada** com base em um único canal **grande** (Capital Financeiro, 508 mil inscritos, outliers de ~3×). A rubrica misturava "demanda de canais grandes" com "canais pequenos explodindo", e o sinal mais importante para um canal novo ficou diluído:

> **Breakout de canal pequeno:** um canal com < 50 mil inscritos (ou < 50 vídeos) que publica um vídeo longo, nos últimos 12 meses, com ≥ 10× a própria mediana **e** ≥ 100 mil views.

Se canais pequenos estão explodindo, o algoritmo está distribuindo aquele tema para quem está começando. Geografia não tem **nenhum** breakout em vídeo longo (o único sinal de canal pequeno é um Short). Por isso caiu para o 7º lugar e ficou inelegível para o top 3.

Correções aplicadas ao processo: critério novo na rubrica (peso 3, mínimo 3 para o top 3), coleta obrigatória no protocolo de nicho e no radar.

---

### Resumo
> origem: research/niche-pt-br-2026-11-19.md §Resumo

| # | Candidato | Nota | Breakouts (canais pequenos distintos) | Em uma frase |
|---|---|---|---|---|
| **1 (recomendado)** | **História documental do Brasil: tragédias, fortunas e revoltas** | 78–80 | **6** | A família de sub-nichos com mais canais pequenos explodindo, perene, RPM médio |
| 2 | Psicologia do cotidiano | 78,1 | 2 | Os breakouts mais fortes por canal (1,2 mi em canal de 21 mil) e os melhores Shorts, mas RPM baixo e muitos clones |
| 3 | IA e tecnologia por dentro | 77,1 | 2 | Produção mais "por código", risco de política mínimo, mas o tema envelhece mais rápido |

---

### Ranking completo (v2)
> origem: research/niche-pt-br-2026-11-19.md §Ranking completo (v2)

| # | Sub-nicho | Breakout×3 | Dem×2 | Brecha×2 | RPM×2 | Faceless×3 | Perene×2 | Shorts×1 | Escala×2 | Política×3 | Int×1 | Nota | Top 3? |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Tragédias e desastres históricos | 4 | 5 | 4 | 3 | 5 | 5 | 3 | 4 | 3 | 3 | **80,0** | sim |
| 2 | Ascensão e queda de famílias BR | 4 | 4 | 4 | 4 | 4 | 5 | 3 | 4 | 4 | 3 | **80,0** | sim |
| 3 | História do Brasil como thriller | 3 | 4 | 4 | 3 | 5 | 5 | 3 | 4 | 4 | 3 | **78,1** | sim |
| 4 | Psicologia do cotidiano | 4 | 4 | 3 | 2 | 5 | 5 | 5 | 5 | 3 | 3 | **78,1** | sim |
| 5 | IA e tecnologia por dentro | 3 | 4 | 4 | 3 | 5 | 3 | 3 | 4 | 5 | 3 | **77,1** | sim |
| 6 | Ascensão e queda de marcas/empresas | 2 | 5 | 3 | 4 | 5 | 4 | 2 | 5 | 4 | 3 | 76,2 | não (breakout < 3) |
| 7 | Geografia explicada | 0 | 4 | 4 | 3 | 5 | 5 | 4 | 5 | 5 | 3 | 75,2 | não (breakout 0) |
| 8 | Acidentes aéreos explicados | 4 | 5 | 4 | 3 | 4 | 4 | 4 | 5 | 2 | 3 | 75,2 | sim |
| 9 | Crises, bolhas e fraudes da história | 2 | 4 | 4 | 4 | 5 | 5 | 2 | 3 | 4 | 3 | 74,3 | não |
| 10 | Origem de impérios e fundadores | 1 | 4 | 3 | 4 | 5 | 5 | 2 | 5 | 4 | 3 | 73,3 | não |
| 11 | Engenharia por dentro | 2 | 5 | 4 | 4 | 3 | 5 | 4 | 5 | 3 | 3 | 73,3 | não |
| 12 | Desastres de engenharia/náuticos | 2 | 3 | 5 | 3 | 5 | 5 | 3 | 4 | 3 | 3 | 72,4 | não |
| 13 | Pré-história e civilizações antigas | 1 | 4 | 3 | 3 | 5 | 5 | 3 | 4 | 3 | 3 | 67,6 | não |
| 14 | Megaobras Brasil/China | 1 | 4 | 3 | 4 | 4 | 3 | 4 | 4 | 4 | 3 | 66,7 | não |
| 15 | Corpo humano mórbido/limites | 2 | 3 | 4 | 2 | 4 | 5 | 5 | 3 | 3 | 3 | 65,7 | não |
| 16–25 | Geopolítica da tecnologia, biografias, espaço, corpo "o que acontece se", economia do cotidiano, casos reais, geopolítica atual, mistérios, psicologia sombria, ciência para dormir | 0–2 | | | | | | | | | | 50–64 | não |

**Eliminados:** educação financeira prática (exige rosto e é YMYL), "como é feito" em fábricas (footage de terceiros) e compilações Top N (produção em massa).

#### Evidência de breakout (vídeos longos, últimos 12 meses)
| Sub-nicho | Canal pequeno → vídeo |
|---|---|
| Tragédias | [Minutos Finais](https://www.youtube.com/@canalminutosfinais) (20 mil) → [Pompeia](https://youtube.com/watch?v=OL6Wytpl59I) 1,1 mi (~46×) · [Histórias do Ancião](https://www.youtube.com/@HistóriasdoAncião) (5,7 mil) → [Titanic](https://youtube.com/watch?v=R4jA79FHl2o) 985 mil (~16×) |
| Famílias BR | [Grandes Dinastias](https://www.youtube.com/@grandesdinastias) (30 mil) → [família que construiu SP](https://youtu.be/8QMhW2Kcxyg) 735 mil (13,6×) · [Ruínas Industriais](https://www.youtube.com/@RuínasIndustriais) (41,7 mil) → [terras raras](https://youtu.be/7T8rZjLvY-0) 302 mil (36×) |
| Brasil thriller | [Legado esquecido](https://www.youtube.com/@legado-esquecido) (37,9 mil) → [155 brasileiros](https://youtube.com/watch?v=gTn9bfDq_h8) 314 mil (~131×) · [Brasil de Outrora](https://www.youtube.com/@BrasildeOutrora) (2 mil) → [Sobradinho](https://youtube.com/watch?v=SKECk2kRT50) 210 mil (~68×) |
| Psicologia | [Psicopulso](https://www.youtube.com/@Psicopulsoyt) (21,7 mil) → [Psicologia da Inteligência](https://youtu.be/d-cVta3mqpY) 1,2 mi (75×) · [Rulo Explica](https://www.youtube.com/@Ruloexplica) (1,4 mil) → [experimentos mentais](https://youtu.be/-ZCI_GX4ePA) 101 mil (67×) |
| IA/tech | [Mundo da Ciência](https://www.youtube.com/@MundoCienciaBR) (11,8 mil) → [dentro de uma IA](https://youtu.be/s6FD7pLtvz0) 330 mil (52×) · [Tech em 10](https://www.youtube.com/@Techem10) (18,9 mil) → [componentes eletrônicos](https://youtu.be/TZFHLhnjW6c) 380 mil (27×) |
| Acidentes aéreos | [Fault Lines](https://www.youtube.com/@FaultLinesOficial) (11 mil) → [Learjet](https://youtu.be/dcfldWqanJc) 1,9 mi (905×) · Inteligencendo (5,4 mil) → [Learjet](https://youtu.be/FYURYo0wfxQ) 770 mil (105×) |

**Limitações:**
- Os dados e as medianas vêm da coleta de 19/11/2026.
- Nenhum canal teve o status faceless confirmado visualmente.
- O RPM em PT-BR não tem fonte auditada.
- Canais com mediana instável (poucos vídeos) podem distorcer o múltiplo. O piso de 100 mil views reduz esse efeito, mas não o elimina.
- O ARQUIVO 19 (90 mil inscritos, número de vídeos desconhecido) não foi contado.

---

### 1. História documental do Brasil: tragédias, fortunas e revoltas (RECOMENDADO)
> origem: research/niche-pt-br-2026-11-19.md §1. História documental do Brasil: tragédias, fortunas e revoltas (RECOMENDADO)

Funde os sub-nichos 1, 2 e 3 do ranking. É um único canal com 3 séries, unidas pela mesma promessa.

**Promessa:** "As histórias reais do Brasil (e do mundo, quando tocam o Brasil) que ninguém te contou direito, contadas como documentário."

**Persona:** adulto de 20 a 55 anos que vê documentário no YouTube pela TV ou ouvindo enquanto faz outra coisa, gosta de história sem cara de aula e tem orgulho/curiosidade sobre o Brasil.

**Por que é o recomendado:**
- **6 canais pequenos distintos explodindo** nos últimos 12 meses (o maior sinal da pesquisa): a porta está aberta para canal novo.
- A demanda dos líderes é enorme: o Um Documentário tem mediana de 871 mil views com 136 mil inscritos.
- É perene: um vídeo bom continua rendendo por anos.
- O foco Brasil é a diferenciação contra os líderes globais (Um Documentário, Astraway). Os canais brasileiros pequenos são inconsistentes, e consistência é exatamente o que o nosso sistema entrega.

**Séries:**
1. **Tragédias brasileiras**, minuto a minuto, com a causa explicada.
2. **Fortunas que sumiram**: famílias, impérios e empresas que caíram.
3. **O Brasil que não te contaram**: guerras, revoltas, cidades perdidas.

**Produção:**
- **Mapas e linhas do tempo por código** (determinístico, reutilizável).
- **Fotos de arquivo em domínio público** (Arquivo Nacional, Biblioteca Nacional, Wikimedia), com a licença registrada.
- **Reconstruções de época pelo Google Flow** só em cenas-chave.
- Viabilidade de qualidade profissional: alta, mas exige pesquisa histórica séria em cada vídeo (fontes em todo roteiro, regra R1).

**10 ideias:**
1. Césio-137: como uma cápsula contaminou Goiânia
2. Como os Guinle perderam a maior fortuna do Rio
3. Canudos: a guerra que o Brasil quis esquecer
4. Bateau Mouche: o réveillon que virou tragédia
5. Fordlândia: a cidade americana perdida na Amazônia
6. Como o Barão de Mauá perdeu tudo
7. A Revolta da Vacina: o dia em que o Rio parou
8. As cidades que a represa de Sobradinho engoliu
9. O incêndio do Gran Circo em Niterói
10. Contestado: a guerra esquecida do Sul

**Riscos:**
- As tragédias com vítimas podem ter anúncios limitados; equilibrar com as outras duas séries, que são *brand safe*.
- Há imitação da fórmula "A TRAGÉDIA DE…", então os nossos títulos precisam de variedade (rubrica de embalagem).
- Pessoas vivas e famílias reais exigem cuidado com difamação (fontes).
- Temas políticos sensíveis atraem polarização: evitar política partidária.
- É a área da sua tentativa anterior (Titanic), mas ela entra aqui **pelos dados** (6 breakouts), não pelo histórico.

---

### 2. Psicologia do cotidiano
> origem: research/niche-pt-br-2026-11-19.md §2. Psicologia do cotidiano

**Promessa:** "Entenda por que você (e todo mundo) pensa e age do jeito que age, com ciência."

**Evidência:**
- Breakouts: Psicopulso (21,7 mil inscritos), com 1,2 mi e 1,1 mi em 2 meses; Rulo Explica (1,4 mil inscritos), com 101 mil e 56 mil.
- O Metaforando (5,7 mi inscritos) mostra a demanda de longo prazo.
- O formato "Cada X explicado em N minutos" funciona.

**Pontos fortes:** os melhores Shorts da pesquisa ("sinais de que…") e escala de ideias infinita.

**Pontos fracos:**
- RPM baixo (público amplo).
- Muitos clones com voz de IA: o Psicologia da alma tem 27 mil inscritos e mediana de **184** views. Prova de que o genérico não pega.
- Risco de pseudociência: cada vídeo precisa citar estudos de verdade.

**10 ideias:**
1. Por que você lembra mais das coisas ruins
2. Por que pessoas inteligentes tomam decisões ruins
3. O experimento que mostrou como obedecemos
4. Todo viés cognitivo que te engana, explicado
5. Por que procrastinamos mesmo sabendo o custo
6. O efeito Dunning-Kruger explicado
7. Por que gostamos de músicas tristes
8. O que a solidão faz com o cérebro
9. Os paradoxos que quebram a lógica
10. Por que a primeira impressão é difícil de mudar

---

### 3. IA e tecnologia por dentro
> origem: research/niche-pt-br-2026-11-19.md §3. IA e tecnologia por dentro

**Promessa:** "Como a tecnologia que você usa todo dia funciona por dentro, sem enrolação."

**Evidência:**
- Breakouts: Mundo da Ciência (11,8 mil), com 330 mil (52×); Tech em 10 (18,9 mil), com 380 mil (27×).
- O infinitamente (com rosto) chega a 3,3 mi, o que prova o teto do tema.

**Pontos fortes:**
- **A produção mais "por código"** de todas (diagramas, fluxos, animações técnicas), portanto a mais previsível e repetível.
- Risco de política mínimo.
- Demanda atual alta: o autocomplete "como funciona a ia…" traz ChatGPT, Claude e Gemini.

**Pontos fracos:**
- Perenidade média: as ferramentas mudam, então é preciso focar em fundamentos.
- Um canal de IA feito com IA precisa de profundidade real para não parecer "slop".
- RPM médio.

**10 ideias:**
1. Como o ChatGPT escolhe cada palavra
2. Como um chip de 3 nm é fabricado
3. Por que a internet passa por cabos no fundo do mar
4. Como o Pix funciona por dentro
5. Como o GPS sabe onde você está
6. Por que a IA gasta tanta energia
7. Como funciona a criptografia do WhatsApp
8. Como a Netflix sabe o que você quer ver
9. O que existe dentro de um data center
10. Como o computador entende zeros e uns

---

### Fora do top 3, mas notáveis
> origem: research/niche-pt-br-2026-11-19.md §Fora do top 3, mas notáveis

- **Acidentes aéreos explicados (75,2):** tem os breakouts mais explosivos (905×), mas é dependente de notícia e tem risco de anúncio limitado. Pode virar **série** dentro do candidato 1 (tragédias).
- **Geografia (75,2):** continua sendo a mais fácil de produzir por código, mas **não há evidência** de que canal novo consiga romper. Fica como ideia de série (vídeos "Por que [lugar brasileiro] é assim?" encaixam no candidato 1).
- **Marcas e empresas (76,2):** demanda forte, mas só 1 canal pequeno com breakout. A série "Fortunas que sumiram" do candidato 1 testa esse tema com risco menor.

### Recomendação
> origem: research/niche-pt-br-2026-11-19.md §Recomendação

**Candidato 1: História documental do Brasil.** É o único que combina o sinal que você descreveu (muitos canais pequenos explodindo) com perenidade, risco controlado e produção viável em qualidade profissional. As 3 séries funcionam como experimento interno: o post-mortem mostra qual série dobrar, sem trocar de canal.

**Próximos passos após a escolha** (protocolo, passo 7):
- registrar em `decisions.md`;
- criar `channels/pt-br-<slug>/`;
- definir nome, handle e identidade visual;
- preencher `audience.md` e `competitors.md` com os canais acima;
- montar o backlog de 30 ideias pontuadas.

### Perfil do criador e temas que ele quer produzir (colado pelo usuário, 2026-12-03)
> origem: knowledge/criador/perfil-e-temas-2026-12-03.md §Perfil do criador e temas que ele quer produzir (colado pelo usuário, 2026-12-03)

Decisão do usuário (2026-12-03): produzir vídeos de temas que ele **tem vontade de produzir**, escolhidos desta lista, em vez de temas de notícia/documentário copiados do YouTube. Nome e canal não são o foco agora. Berlim 1936 pausado.

### Perfil (resumo dele)
> origem: knowledge/criador/perfil-e-temas-2026-12-03.md §Perfil (resumo dele)

- 35 anos, negro, origem humilde, criado pela mãe e tias. 9 anos no financeiro imobiliário (não gostava) + 7 anos de programador front-end/design/interfaces.
- Perfeccionista, detalhista, reservado e muito indeciso (trava com opções demais). Bem-humorado, direto, valoriza humildade e respeito; detesta gente esnobe, "gurus" e papo de coach.
- Interesses: tecnologia, automação, iluminação/estética visual limpa, cosmos, mar/água, espiritualidade prática (Cabala/sincronicidade, sem religião rígida), cachorros, comportamento humano sem filtro (desejo, relações), jogos competitivos (Dota 2).
- Restrições: 100% anônimo (sem rosto, sem voz própria, sem vida pessoal); zero papel de professor (nada de aula, tutorial, cara de guru/curso); produção simples e conduzida por IA; fugir de finanças, cripto e corporativo.

### Guarda-chuva
> origem: knowledge/criador/perfil-e-temas-2026-12-03.md §Guarda-chuva

Canal anônimo sobre como a mente humana, o comportamento, os padrões ocultos e a realidade funcionam de verdade, com curiosidade bruta, identificação real e zero filtro (sem romantização, sem coach, sem religião chata).

### 7 pilares e 35 títulos
> origem: knowledge/criador/perfil-e-temas-2026-12-03.md §7 pilares e 35 títulos

1. **Vida Real, Solidão & Pós-30**
   - Por que a sua casa vira o único lugar onde o seu cérebro realmente desliga
   - O dia em que você percebe que não tem mais energia para fingir simpatia
   - Por que amizades de 10 anos morrem em silêncio sem nenhuma briga
   - A matemática invisível do cansaço: por que você acorda cansado mesmo dormindo 8 horas
   - Por que quem cresceu resolvendo problema cedo vira um adulto que não sabe pedir ajuda
2. **Desejo, Atração & Relações Sem Filtro**
   - Por que a gente sempre sente mais atração por quem não tenta agradar
   - O erro silencioso que mata a química de um casal muito antes da primeira briga
   - Por que o sexo fica melhor quando você para de tentar provar alguma coisa
   - A psicologia do ego: por que pessoas inseguras precisam humilhar quem está quieto
   - O que a linguagem corporal revela nos primeiros 7 segundos de interesse real
3. **Cosmos, Código & Realidade**
   - Por que a velocidade da luz parece um limite de processamento de um computador
   - O paradoxo do universo vazio: se existem bilhões de galáxias, por que está tudo em silêncio?
   - Como o cérebro humano inventa a sensação de que o tempo passa mais rápido depois dos 30
   - O que aconteceria com a sua mente se você ficasse 30 minutos na sala mais silenciosa do mundo
   - Por que a matemática aparece escondida em tudo na natureza, das conchas às galáxias
4. **Padrões Ocultos, Energia & Sincronicidade**
   - Por que certas pessoas sugam a sua energia em 5 minutos sem falar nada de errado
   - O efeito invisível do ambiente: como a iluminação da sua casa muda o seu humor e suas decisões
   - Por que as coisas começam a destravar exatamente quando você para de forçar
   - A lógica por trás da intuição: como o seu cérebro calcula perigo antes de você perceber
   - Por que a gente repete os mesmos erros em relacionamentos diferentes até aprender o padrão
5. **Conexão, Percepção & Luto Animal**
   - Como o seu cachorro sabe a hora exata em que você está chegando em casa pelo cheiro do tempo
   - Por que os cães escolhem dormir encostados em você — e o que isso significa no cérebro deles
   - O que realmente muda no cérebro humano durante anos de convivência com um cachorro
   - Por que a despedida de um animal deixa um silêncio na casa que nada consegue preencher
   - Sinais silenciosos de que o seu cachorro está tentando te proteger de algo que você não viu
6. **A Mente Travada, Perfeccionismo & Dopamina**
   - Por que ter opções demais trava o cérebro e faz você não escolher nenhuma
   - A armadilha do perfeccionismo: como querer fazer o melhor te impede de fazer o básico
   - Por que o cérebro vicia em jogos competitivos mesmo quando você passa mais raiva do que se diverte
   - Como a dopamina barata destrói a sua paciência para construir qualquer coisa grande
   - Por que a gente sempre deixa para "segunda-feira" a mudança que sabe que precisa fazer hoje
7. **Curiosidade Bruta & O Lado B do Mundo**
   - O som misterioso captado no fundo do oceano que intrigou cientistas por décadas
   - Por que o ser humano já mapeou Marte melhor do que o fundo dos próprios oceanos
   - O experimento que provou em 6 dias como pessoas comuns viram tiranas com um pouco de poder
   - Coisas que o seu cérebro faz enquanto você dorme e apaga da sua memória antes de acordar
   - Por que quase todas as grandes invenções da história nasceram de acidentes ou preguiça

### O que ele pediu à outra LLM (contexto)
> origem: knowledge/criador/perfil-e-temas-2026-12-03.md §O que ele pediu à outra LLM (contexto)

Escolher o melhor tema/título para o 1º vídeo de forma objetiva, sem opções demais; roteiro direto, envolvente, sem cara de aula ou coach; visual simples por IA ou código com estética limpa e iluminação.

### Banco de temas
> origem: videos/_temas.md §Banco de temas

Temas partem da lista de gosto do usuário (`knowledge/criador/perfil-e-temas-2026-12-03.md`); dados (procura, oferta, onda, outliers) informam e moldam o ângulo, nunca eliminam o tema; recomendar 1 opção (usuário, 2026-12-03). O radar (`pesquisa.html`) mostra a avaliação.

Fórmula (usuário, 2026-12-06): observar algo que todo mundo vê ou sente no dia a dia + explicar o que a ciência descobriu + conectar com o impacto humano e emocional.

### Piloto
> origem: videos/_temas.md §Piloto

**O Olhar Deles** (usuário, 2026-12-06): músculo da sobrancelha do cão (LAOM), experimento da tarefa impossível, pico mútuo de ocitocina (+300% em humanos, +130% em cães, números do usuário: confirmar na fonte primária na pesquisa antes de usar), núcleo caudado, peso silencioso desse olhar na rotina.

### Banco inicial (ponte cães → mente e comportamento humano)
> origem: videos/_temas.md §Banco inicial (ponte cães → mente e comportamento humano)

1. O Olhar Deles: anatomia da expressão, ocitocina e leitura emocional entre espécies.
2. Como Eles Medem o Tempo: relógio olfativo e a percepção da ausência pela dissipação do cheiro.
3. O Que Acontece Quando Eles Sonham: sono REM canino e memória durante o sono.
4. Eles Sentem Quando Você Não Está Bem?: cortisol, contágio emocional e empatia biológica.
5. A Memória dos Cães: memória associativa e o que eles guardam ao longo dos anos.
6. O Silêncio da Casa: neurociência do luto e a ausência física na percepção do espaço e da rotina.
7. O Contrato Invisível: coevolução entre humanos e cães e a necessidade biológica de companhia.
8. A Psicologia da Rotina: rituais diários e sensação de segurança para o cérebro, deles e o nosso.

### Temas de cachorro na lista do usuário
> origem: videos/_temas.md §Temas de cachorro na lista do usuário

#### 1. Títulos de cachorro/animais (pilar 5) e reações
Fonte: `knowledge/criador/perfil-e-temas-2026-12-03.md` (linhas 39–44). No perfil há só a menção geral `"Interesses: (...) cachorros"` (`perfil-e-temas-2026-12-03.md:8`). Por título:

- **L40:** Como o seu cachorro sabe a hora exata em que você está chegando em casa pelo cheiro do tempo — sem reação registrada.
- **L41:** Por que os cães escolhem dormir encostados em você — e o que isso significa no cérebro deles — sem reação registrada.
- **L42:** O que realmente muda no cérebro humano durante anos de convivência com um cachorro — sem reação registrada.
- **L43:** Por que a despedida de um animal deixa um silêncio na casa que nada consegue preencher — sem reação registrada.
- **L44:** Sinais silenciosos de que o seu cachorro está tentando te proteger de algo que você não viu — sem reação registrada.

#### 2. Outros títulos com reação positiva registrada
Nenhum dos 35 títulos tem elogio ou reação positiva específica. Só constam:
- Lista geral: `"temas que ele tem vontade de produzir, escolhidos desta lista"` (`perfil-e-temas-2026-12-03.md:3`).
- "A armadilha do perfeccionismo: como querer fazer o melhor te impede de fazer o básico" (L47): aceite seco `"Ok."` (`ESTADO.md:9`; `videos/2026-12-03-perfeccionismo/brief.md:23-24`).

#### 3. Cena central e dados no repositório (03/12/2026)
Fontes: `tools/dados/pre-producao/2026-12-03-procura.md`, `tools/dados/supply/m-cachorro.json`, `tools/dados/demanda/m-cachorro.json`.

- **L40:** Cão prevê a chegada do dono pelo olfato — procura **baixa** (2 buscas; 20 longos, 2 de 1 mi+, mediana 692.333); oferta em 120 dias (`m-cachorro`, nível decisão): 0 longos; em 90 dias: 2 vídeos, 61 visualizações totais, 0 acima do normal do canal.
- **L41:** Cão dorme encostado no dono e o que ocorre no cérebro dele — procura **baixa** (1 busca; 28 longos, 1 de 100 mil+, 0 de 1 mi+, mediana 1.433); sem oferta medida.
- **L42:** Mudanças no cérebro humano após anos com um cão — procura **baixa** (4 buscas em "cachorro cérebro"; 16 longos, 2 de 1 mi+, mediana 134.870); sem oferta medida.
- **L43:** O silêncio da casa após perder um animal — procura **média** (16 buscas em "luto pet"; 34 longos, 6 de 100 mil+, 0 de 1 mi+, mediana 136.016); sem oferta medida.
- **L44:** Sinais discretos de que o cão protege o dono — procura **média** (11 buscas; 14 longos, 13 de 100 mil+, 7 de 1 mi+, mediana 1.512.383); entrou em 1 consulta do pacote `m-cachorro` (0 longos em 120 dias), sem oferta isolada.

#### 4. Ordem de preferência ou nota
Não há ordem de preferência nem nota dada pelo dono. A lista apenas divide 35 títulos em 7 pilares de 5 ideias (`perfil-e-temas-2026-12-03.md:14-56`)..

## Regras

### feedback-niche-priorities
> origem: memória/feedback-niche-priorities.md (feedback)

- descrição: What the user values when choosing niche/format — success and repeatable pro quality over personal interest; frustration with wasted attempts
User has no strong topic preference and has never stuck with a niche. Past attempts: manual code-edited videos (painful), many hours with GPT models producing nothing finished; best result was one "reasonable" Titanic video. Explicitly does NOT want to be biased by past attempts.

What they want: a channel that actually grows; output that looks professional and satisfies them; no wasted hours on trial and error; niches that are strong/trending now for engagement and retention.

**Why:** repeated frustration with failed, unfinished productions.
**How to apply:** score "interest" neutral (3) for all niches; weight evidence of demand and *repeatable professional production feasibility* heavily; prefer formats whose pipeline can be templated and validated; deliver finished, verifiable outputs over exploratory attempts. Related: [[user-ai-youtube-goals]], [[project-ai-youtube-plan]].

### feedback-small-channel-breakout
> origem: memória/feedback-small-channel-breakout.md (feedback)

- descrição: User expects niche/idea evaluation to prioritize small-channel breakouts (small channel, video far above its own median) over big-channel demand
When judging niches or ideas, the decisive signal for the user is **small channels getting outsized views** (proof the topic is open to newcomers), not big channels' averages. First PT-BR niche report (2026-11-19) got this wrong — recommended Geografia off one 508k-sub channel with ~3x outliers; user caught it.

**Why:** a new channel competes like a small channel; big-channel medians reflect brand, not opportunity.
**How to apply:** use the "breakout" definition in rubrics/niche-scoring.md (<50k subs or <50 videos, long-form, ≤12 months, ≥10x median, ≥100k views); require breakout ≥3 for top 3; show the breakout evidence table in every niche/radar report. Also normalize subagent score scales before scoring (one group inverted the policy-risk scale). Related: [[feedback-niche-priorities]].

**Update 2026-11-19 (recency + modeling):** evidence must also be RECENT. Video age classes: 7–120 days = window (counts fully); 121–365 = extended (only with measured growth via tools/tema/snapshot.py); >365 = old (never counts as demand, only as established competitor or structure reference). Also: model referenced videos in ALL aspects (duration, structure, opening, rhythm, title pattern, thumbnail composition, narrative type) but never copy text/titles/images; title similarity <70% (packaging_check) and script overlap ≤3% (originality_check). Content, angle, script and narration are original. See knowledge/modeling.md.

### feedback-taste-first-themes
> origem: memória/feedback-taste-first-themes.md (feedback)

- descrição: In the new mind/behavior niche, theme choice starts from the user's taste list; demand/supply radar is info, never a filter that kills his themes
On 2026-12-03 the user rejected a theme recommendation where I ran the history-channel radar (demand → supply → narrative) over his 35 liked titles, cut 32 and recommended one he didn't like (oceano/Marte). His words: "de tudo que eu tinha gostado dos temas lá, matou tudo e me trouxe uma recomendação que eu não gostei. Então, não fez sentido algum."

**Why:** the radar protocol was built for a channel where the theme comes from the market; here he started from his own themes and identity ([[project-niche-mente]]). Research is meant to work on a theme he already likes, not to choose for him.

**How to apply:** for the mente niche, start from what he likes in his list; data (procura, onda, narrativa já contada) only informs and shapes the angle, never eliminates. He is indecisive, so keep options few. Related: [[feedback-sourced-answers-user-decides]], [[feedback-no-unrequested-questions]].

### feedback-research-semaforo
> origem: memória/feedback-research-semaforo.md (feedback)

- descrição: Topic research is shown as a visual traffic-light page in the local app, not chat tables; narrative already told + viral = alert, small-channel proof only validates
Research results go to the app page http://localhost:8780/pesquisa.html (semáforo of 4 questions), not dense chat tables. The user rejected a 10-column table and a bubble scatter map ("não consegui ler"); loved the traffic light.

Criteria the user set (2026-11-24):
- "Small channel already succeeded" is only a validator, never red: no PT competitor = room to win the Brazilian audience.
- The alert is competition: many channels (~10) on the theme, and above all **the same narrative already told and viral** — even 1–2 channels absorbing the audience kills that angle.

**Why:** he needs to see at a glance what to look at, with objective criteria.
**How to apply:** follow skill `radar` "Relatório de decisão: página visual"; in chat only the link + ≤3 lines. Related: [[feedback-visual-reports]], [[feedback-narrative-originality]].

### feedback-narrative-originality
> origem: memória/feedback-narrative-originality.md (feedback)

- descrição: before choosing a video's narrative/title, search YouTube for the exact angle and read transcripts; narrative must never repeat an existing video
Before fixing a video's narrative and title, search YouTube for the **exact angle** (not just the theme): PT and EN, several phrasings, small channels included. Read the transcripts of the closest videos and compare the hook, the central question, the sequence and the payoff. Facts can coincide; the narrative cannot. The title promise must not repeat either.

**Why:** the Vietnã video (Brazil asked for troops; Castelo's answer) was scheduled before we learned Sala de Guerra (2025, 67k) and Top Militar LHB (2021, 134k) had told the same hook and answer. The research had compared only general Vietnam videos. The user said this "não deveria ter acontecido" and does not want copied, modeled or replicated content.

**How to apply:** video-research step 5b, `## Recorte já feito` in research.md (now required by status_gate), and roteiro skill "Narrativa original". Another chat is also adding originality context, so check for overlap. Related: [[feedback-sourced-answers-user-decides]], [[feedback-small-channel-breakout]].

## Modelos e checklists

### Ficha de cada candidato (`knowledge/referencias/aprilynne/tecnicas-por-area.md` §1)
> origem: .claude/skills/radar/SKILL.md §Ficha de cada candidato (`knowledge/referencias/aprilynne/tecnicas-por-area.md` §1)

Escrita no `.json` do dia (campo `ficha`) e mostrada na página como leitura para o usuário decidir.
- **6 verificações eliminatórias + empolgação:** viabilidade prática, apelo a público novo, ≥ 80% do público atual, potencial de views, alinhamento à marca e embalagem forte; checar premissa original/extrema e empolgação ≥ 7/10 do usuário (ref: BSx1r5kj_OE 18:24, 20:46; SXN9SMLWLzw 25:24; EBMhiweVN2E 29:54; 5wvmDSMH9AM 2:29).
- **Tema + formato + ângulo** em 3 campos separados; elevar a ideia-base com 1–2 ângulos (superlativo, escala/tempo/dinheiro, esforço, abrangência, lista, familiaridade, reviravolta, comparação ou transformação), inclusive de fora do nicho — o ângulo é o que nos separa da narrativa que já existe (ref: BSx1r5kj_OE 1:01, 13:46, 17:14).
- **Diferencial e barreira de entrada:** em tema já coberto, ser significativamente melhor ou diferente; vencer em 2 de 3 trunfos (produção 3D própria + valor de fontes primárias) com ≥ 1 elemento difícil de copiar (ref: BSx1r5kj_OE 10:32; 659t-D3e0Z0 6:37, 10:42; SXN9SMLWLzw 19:48).
- **Regra dos 80% e "programa de TV":** quem gostou do último vídeo do canal se interessaria por este? sim / não e por quê. As linhas de assunto do canal (no máximo 3) são decisão do usuário; manter experiência consistente entre vídeos e, quando um vídeo decolar, priorizar o próximo tema pensando no que o espectador daquele vídeo clicaria em seguida (ref: 659t-D3e0Z0 3:09; EBMhiweVN2E 22:39; mOFJLBV0LbM 4:48, 6:50; e1wcnodjdzY 6:54; SXN9SMLWLzw 8:55).
- **Apelo universal (âncora familiar + transformação):** testar se quem nunca viu o canal nem conhece o tema se importa (anti-"se você sabe, você sabe"); apoiar em algo que todo brasileiro já conhece (filme, expressão, objeto, lugar) e trocar o nome cru do assunto por transformação, medo ou desejo (ref: mOFJLBV0LbM 0:42, 3:50; -G34rwQFWcI 7:48).
- **Emoção principal e recompensa:** espanto (gerado por escala, superlativos ou abrangência, mesmo sem orçamento) ou indignação rendem mais compartilhamento que tristeza; definir o final / recompensa emocional que resolve a tensão e a cena que a entrega antes de aprovar (ref: 4wMc7C1vVeo 1:05, 2:02, 2:31).
- **Prova por outlier:** vídeo ≥ 3× a mediana do próprio canal, ≥ 100 mil views, canal < 500 mil inscritos, vídeo com mais de 14 dias; apontar qual dos 3 elementos (ideia, título ou thumb) gerou o clique e garantir ≥ 1 elemento validado adaptado, sem clonar (ref: BSx1r5kj_OE 5:06, 6:35, 6:43; 659t-D3e0Z0 13:01, 15:38, 16:48, 17:27).
- **Busca como complemento:** 98% do nosso tráfego vem de Sugeridos, então o título é de navegação; checar autocomplete em aba anônima (sem histórico) anotando a pergunta que o público digita; na aba Inspiração do Studio, buscar alta procura + pouca oferta + interseção com outros interesses do público; em vídeo de busca, conferir se há canais < 10 mil inscritos ranqueando (ref: SXN9SMLWLzw 40:11; CUft-1LV34Y 1:36, 2:09, 5:46; oGjHGcmHin4 15:43, 16:32).
- **Escada de espectadores:** alternar vídeos amplos e vídeos mais de nicho para quem já assiste, guiado pelos espectadores recorrentes no Studio (ref: SXN9SMLWLzw 98:13).
- **Banco contínuo de ideias:** alimentar o backlog com perguntas e pedidos recorrentes nos comentários do canal e manter arquivo contínuo de títulos, thumbs e ganchos outliers (ref: e1wcnodjdzY 6:27; -G34rwQFWcI 6:52; n5upxXteYuY 3:27; EBMhiweVN2E 29:17).

### Critérios de avaliação de sub-nicho
> origem: rubrics/niche-scoring.md §Critérios de avaliação de sub-nicho


### Escolha de nicho
> origem: rubrics/niche-scoring.md §Escolha de nicho

- Escolher na interseção entre **interesses × habilidades × demanda de mercado**, evitando nicho amplo demais (ref: ZGN_bxJXnmM 0:54, 4:20; SXN9SMLWLzw 2:20).
- Tratar o nicho como hipótese e dar pelo menos **10 vídeos** antes de julgar (ref: EBMhiweVN2E 12:11).

### Definição: breakout de canal pequeno
> origem: rubrics/niche-scoring.md §Definição: breakout de canal pequeno

Um canal pequeno com vídeo muito acima do próprio padrão vale mais que a média de um canal grande (usuário, 2026-11-19; ref: BSx1r5kj_OE 2:48, 3:44). Critérios de referência:
- **canal pequeno:** sem selo de verificação (`< 100 mil` inscritos na busca manual) ou `< 500 mil` inscritos (ref: BSx1r5kj_OE 5:16, 6:35);
- vídeo **longo** dentro da **janela de recência** (`7 a 120 dias` — usuário, 2026-11-19; Aprilynne usa `> 14 dias` em ref: BSx1r5kj_OE 5:06);
- múltiplo **≥ 3×** a mediana do canal (ref: BSx1r5kj_OE 6:35; kpCOGP-U6jA);
- **≥ 100 mil views absolutas** (ref: BSx1r5kj_OE 6:35, 6:43).

Contagem: número de **canais distintos** com pelo menos 1 breakout.

### Eliminatórios (qualquer um → fora)
> origem: rubrics/niche-scoring.md §Eliminatórios (qualquer um → fora)

- Exige rosto, voz ao vivo ou filmagem própria para ser competitivo (usuário, 2026-12-03).

### Critérios de avaliação de ideia (backlog)
> origem: rubrics/idea-scoring.md §Critérios de avaliação de ideia (backlog)

> Nota: vale a decisão do usuário (2026-12-03, `knowledge/regras.md`): o tema parte da lista de gosto dele; dados informam e moldam o ângulo, nunca eliminam o tema.

### Verificações de ideia
> origem: rubrics/idea-scoring.md §Verificações de ideia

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

### Recência (usuário, 2026-11-19)
> origem: rubrics/idea-scoring.md §Recência (usuário, 2026-11-19)

Um vídeo antigo acumula views com o tempo e não diz nada sobre o que funciona **agora**. Toda evidência tem idade, e a idade decide se ela vale *(nota: Aprilynne usa idade mínima de `> 14 dias` para outliers em `ref: BSx1r5kj_OE 5:06`)*:

| Idade do vídeo | Classe | Como conta |
|---|---|---|
| < 7 dias | NOVO | Ainda não estabilizou: só acompanhar (usuário, 2026-11-19) |
| **7 a 120 dias** | **JANELA** | Conta plenamente como breakout e como demanda |
| 121 a 365 dias | ESTENDIDA | Só conta se houver **crescimento medido** (views/dia nas últimas coletas) ou prova de perenidade |
| > 365 dias | ANTIGO | **Nunca** conta como demanda ou breakout. Serve para **modelar a estrutura** e para saber quem é o concorrente estabelecido, sempre com a ressalva de idade (usuário, 2026-11-19) |

- **Como medir o crescimento:** `tools/tema/snapshot.py` guarda uma "foto" das métricas a cada coleta e, da 2ª foto em diante, calcula as views/dia reais entre elas.
- **Métrica de velocidade:** views por dia desde a publicação, ao lado do múltiplo sobre a mediana do canal.
- Toda tabela de evidência traz a **data de publicação** e a **idade em dias**. Sem data, a evidência vale zero (ref: SXN9SMLWLzw 49:32; -G34rwQFWcI 8:37).

### Gate de espaço (usuário, 2026-11-19)
> origem: rubrics/idea-scoring.md §Gate de espaço (usuário, 2026-11-19)

Demanda comprovada não basta: o tema pode ter dono (como ocorreu no I01 em 2026-11-19, quando 3 breakouts vieram de um único canal e os demais tiveram poucas views). Antes de selecionar, verificar no tema exato, na janela de 7 a 120 dias, se a demanda está distribuída entre canais pequenos distintos ou capturada por um canal só:
- **Demanda distribuída:** breakouts (`≥ 3×` e `≥ 100 mil` views — ref: BSx1r5kj_OE 6:35, 6:43) em canais pequenos distintos e boa mediana fora do líder.
- **Demanda capturada:** só 1 canal performa e os demais não ganham distribuição.

**Como medir (obrigatório):** só vale a medida do `tools/tema/supply.py` em NÍVEL DECISÃO. Medidas de triagem ou de subagente não habilitam seleção (usuário, 2026-11-19).

## Ferramentas desta etapa

### Scripts desta etapa (descrição tirada do cabeçalho de cada um; detalhe no `tools.md`)

- `tools/tema/analytics.py` — Coleta as métricas do próprio canal (YouTube Analytics API v2, grátis) para data/metrics.sqlite.
- `tools/tema/busca_br.py` — BUSCA NO BRASIL dentro do YouTube (Google Trends, propriedade "YouTube", país BR, 12 meses). Grátis, sem chave.
- `tools/tema/contact_sheet.py` — Folha de contato de um vídeo de referência (quadros com tempo + mudança entre quadros).
- `tools/tema/decide.py` — Tabela de decisão de tema: Demanda (onda recente no Brasil), Prova no mundo, Concorrência no Brasil e Chance.
- `tools/tema/demanda.py` — DEMANDA de um tema medida por quem ASSISTIU (não por sugestão de busca).
- `tools/tema/estrutura.py` — Mede COMO vídeos de referência prendem o público (forma, não conteúdo) — base do roteirista.
- `tools/tema/historias.py` — Mede as perguntas objetivas de cada HISTÓRIA candidata (o julgamento da narrativa vem depois, lendo títulos e transcrições).
- `tools/tema/insumo.py` — Baixa só a fala (legenda do YouTube; sem ela, Whisper na GPU) de um vídeo público (dica de outro criador) para a caixa de insumos.
- `tools/tema/legenda_yt.py` — Fala de um vídeo do YouTube, com tempo: um só lugar para isso no repositório (insumo.py e ref_analyze.py usam).
- `tools/tema/policy_watch.py` — Vigia das páginas oficiais de política do YouTube: avisa quando o texto mudou desde a última leitura.
- `tools/tema/ref_analyze.py` — Análise de um vídeo de referência: o que ele faz na tela, medido, para virar ficha em knowledge/referencias/.
- `tools/tema/retencao_quedas.py` — Acha onde o vídeo perdeu público e diz o que estava passando: frase da legenda, bloco do filme e capítulo.
- `tools/tema/sinais.py` — Sinais de um tema para decidir vídeo: demanda no Brasil, prova no mundo, concorrência no Brasil e engajamento.
- `tools/tema/snapshot.py` — Medidor de recência e crescimento de vídeos de referência (rubrics/idea-scoring.md, "Recência").
- `tools/tema/supply.py` — Medição de OFERTA de um tema (gate de espaço, rubrics/idea-scoring.md). Um script, mesma conta para todo tema.
- `tools/tema/territorios.py` — Territórios de história: onde o público brasileiro está assistindo AGORA (nível acima do tema).
- `tools/tema/trend_radar.py` — Radar de TENDÊNCIAS por canal (não por tema). Acha "ondas": canais com poucos vídeos longos e views altas em semanas.
- `tools/tema/unicidade.py` — Unicidade do ângulo: alguém já contou isto no YouTube em PT, ES ou EN? Roda ANTES de ranquear.
- `tools/tema/valida_tema.py` — Ficha rápida de um tema: tem gente procurando? quanto já existe? o que as pessoas querem saber sobre ele?
- `tools/tema/ytapi.py` — Cliente mínimo da YouTube Data API v3 (cota gratuita de 10.000 unidades/dia). Chave em .env (YOUTUBE_API_KEY), nunca no git.

## Fontes do texto

- .claude/skills/radar/SKILL.md §Radar (etapa 1: tema)
- memória/project-trend-radar-and-portfolio.md (project)
- memória/project-niche-mente.md (project)
- .claude/skills/radar/SKILL.md §Narrativa própria antes de ranquear (usuário, 2026-12-02)
- .claude/skills/radar/SKILL.md §Radar de tendências por canal (2026-11-19)
- .claude/skills/radar/SKILL.md §Triagem x confirmação (usuário, 2026-11-19)
- .claude/skills/radar/SKILL.md §Relatório de decisão: página visual (usuário, 2026-11-24)
- .claude/skills/radar/SKILL.md §Tema e embalagem
- .claude/skills/radar/SKILL.md §Depois da escolha
- research/niche-pt-br-2026-11-19.md §Pesquisa de nicho: canal PT-BR (2026-11-19, v2 corrigida)
- research/niche-pt-br-2026-11-19.md §O que mudou da v1 para a v2 (correção de erro, regra R9)
- research/niche-pt-br-2026-11-19.md §Resumo
- research/niche-pt-br-2026-11-19.md §Ranking completo (v2)
- research/niche-pt-br-2026-11-19.md §1. História documental do Brasil: tragédias, fortunas e revoltas (RECOMENDADO)
- research/niche-pt-br-2026-11-19.md §2. Psicologia do cotidiano
- research/niche-pt-br-2026-11-19.md §3. IA e tecnologia por dentro
- research/niche-pt-br-2026-11-19.md §Fora do top 3, mas notáveis
- research/niche-pt-br-2026-11-19.md §Recomendação
- knowledge/criador/perfil-e-temas-2026-12-03.md §Perfil do criador e temas que ele quer produzir (colado pelo usuário, 2026-12-03)
- knowledge/criador/perfil-e-temas-2026-12-03.md §Perfil (resumo dele)
- knowledge/criador/perfil-e-temas-2026-12-03.md §Guarda-chuva
- knowledge/criador/perfil-e-temas-2026-12-03.md §7 pilares e 35 títulos
- knowledge/criador/perfil-e-temas-2026-12-03.md §O que ele pediu à outra LLM (contexto)
- videos/_temas.md §Banco de temas
- videos/_temas.md §Piloto
- videos/_temas.md §Banco inicial (ponte cães → mente e comportamento humano)
- videos/_temas.md §Temas de cachorro na lista do usuário
- memória/feedback-niche-priorities.md (feedback)
- memória/feedback-small-channel-breakout.md (feedback)
- memória/feedback-taste-first-themes.md (feedback)
- memória/feedback-research-semaforo.md (feedback)
- memória/feedback-narrative-originality.md (feedback)
- .claude/skills/radar/SKILL.md §Ficha de cada candidato (`knowledge/referencias/aprilynne/tecnicas-por-area.md` §1)
- rubrics/niche-scoring.md §Critérios de avaliação de sub-nicho
- rubrics/niche-scoring.md §Escolha de nicho
- rubrics/niche-scoring.md §Definição: breakout de canal pequeno
- rubrics/niche-scoring.md §Eliminatórios (qualquer um → fora)
- rubrics/idea-scoring.md §Critérios de avaliação de ideia (backlog)
- rubrics/idea-scoring.md §Verificações de ideia
- rubrics/idea-scoring.md §Recência (usuário, 2026-11-19)
- rubrics/idea-scoring.md §Gate de espaço (usuário, 2026-11-19)
