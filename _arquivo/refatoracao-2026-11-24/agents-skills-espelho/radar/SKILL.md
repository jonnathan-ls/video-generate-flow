---
name: radar
description: Roda o radar de outliers e demanda para um canal e atualiza o backlog com ideias pontuadas.
argument-hint: "<canal>"
---

## Como fazer
Siga a seção "Radar" abaixo para `channels/$ARGUMENTS/`, usando o agente `trend-researcher`. Ao final, reporte quantas ideias entraram e as 5 melhores, com a nota.

## Referência: radar-and-selection
**Agentes:** trend-researcher (radar) → strategist (seleção) · **Status:** `idea` → `selected` · **Usuário:** B2

## Radar (2x por semana)
1. Para cada canal em `competitors.md` (mínimo 10, sendo pelo menos 5 do mesmo porte ou menores): coletar vídeos dos últimos 30 dias com views, data e duração.
2. Calcular **múltiplo de outlier** = views do vídeo ÷ mediana de views dos últimos 20 vídeos do canal. Considerar só vídeos com ≥ 7 dias. **Outlier = múltiplo ≥ 3.** Considerar só vídeos na **janela de recência** (7–120 dias; ver `rubrics/idea-scoring.md`); os de 121–365 dias só com crescimento medido (`snapshot.py`); os mais antigos nunca contam como demanda. Marcar como **breakout** (prioridade máxima no backlog) quando o canal tiver < 50 mil inscritos ou < 50 vídeos, o múltiplo for ≥ 10 e o vídeo tiver ≥ 100 mil views (ver `rubrics/niche-scoring.md`). Além dos concorrentes fixos, buscar todo radar por canais pequenos novos no nicho (busca "este ano" ordenada por views) e adicioná-los a `competitors.md`.
3. Para cada outlier, extrair: tema, ângulo, estrutura do título, conceito da thumbnail, duração.
4. Gerar a ideia para o nosso canal: **mesmo desejo do público, ângulo diferente** (mais profundo, mais atual, outro recorte, outra pergunta). Proibido copiar título ou roteiro.
5. Complementar com demanda: autocomplete do YouTube para palavras-semente do nicho e Google Trends.
6. Pontuar com `rubrics/idea-scoring.md` e inserir em `backlog.md` com status `idea`.

## Radar de tendências por canal (2026-11-19)
`python3 pipeline/research/trend_radar.py` (só yt-dlp, ~3 min) varre o YouTube "este mês, ordenado por views" com consultas amplas e lista **ondas**: canais com ≤ 20 vídeos longos e < 100 mil inscritos cujo vídeo longo recente (3 a 45 dias) tem views altas. Mostra a **fórmula** que está funcionando (formato, duração, tipo de abertura), não só o tema. Resultado em `data/trends/AAAA-MM-DD.json`. Rodar antes de cada seleção; é triagem (a oferta do tema se confirma com `supply.py`). Canal de referência dado pelo usuário: History In Bold (ver `data/trends`).

## Triagem x confirmação (regra do usuário, 2026-11-19)
O radar é **triagem**: serve para listar candidatos, nunca para decidir. Antes de qualquer ideia virar `selected`, rodar a **confirmação de oferta**: `python3 pipeline/research/supply.py <slug> --regex "<termos do tema>" -q ... (≥ 8 consultas)`. Só vale como decisão a medida marcada **NÍVEL DECISÃO** (≥ 8 consultas, ≥ 12 vídeos e convergência). Números de oferta no `brief.md` e no `research.md` vêm desse script; número de subagente ou de triagem entra só como "triagem". Se a medida for TRIAGEM, ampliar as consultas (sem novos subagentes) antes de selecionar. Motivo: em 2026-11-19 a mediana fora do líder da Geada Negra foi 47 mil (triagem), 6.436 (subagente) e 1.080 (script): a decisão foi tomada sobre o número errado. Antes disso, filtrar cada candidato por procura: `python3 pipeline/research/valida_tema.py "tema"` (~8 s; BAIXA = só com outro motivo forte; método em `knowledge/crescimento/metodos.md`).

## Relatório de decisão: página visual (regra do usuário, 2026-11-24)
O usuário decide **olhando a página** `pesquisa.html` do app (link pelo IP da rede: `python3 pipeline/catalogo/link.py pesquisa.html`; nunca localhost), não por tabela no chat (tabela de muitas colunas foi reprovada: "não consigo ter clareza do que olhar").
1. Gravar `channels/<canal>/pre-producao/AAAA-MM-DD.json` (modelo: `pre-producao/2026-11-24.json`) com o top 7 (ou todos, se forem menos), o funil (quantos temas em cada etapa) e, por tema: `slug` (= `data/supply/<slug>.json`), `nome`, `curto`, `procura`, `ruido` (música/time/homônimo, se houver), `o_que_e` + `fonte` (1-2 frases simples), `antigos_1mi` (vídeos 1 mi+ de todas as datas, do `valida_tema.py`), `narrativa` {`texto`, `status`: livre | feita | nao_buscada, `nota`, `ja_feita`: vídeos do mesmo ângulo com views}, `prova` {`status`: pt | fora | nenhuma, `curto`, `nota`, `videos`}, `riscos`.
2. Rodar `python3 pipeline/catalogo/pesquisa.py` (gera a página; concorrência e vídeos recentes saem sozinhos do `data/supply`).
3. No chat: só o link da página e no máximo 3 linhas (quem lidera e por quê). Recomendação marcada como recomendação, com o motivo.

**Semáforo (4 perguntas, a cor sai da régua em `pesquisa.py`, igual para todo tema; cada corte tem a origem escrita no código e em `knowledge/crescimento/metodos.md`):**
- **Gente assiste?** (`python3 pipeline/research/demanda.py <slug> --regex ... -q ...`, mesmas consultas do `supply.py`): vídeos longos em PT do último ano que passaram de 3× o normal do próprio canal. Verde = 2+ desses vídeos E 50+ sugestões de busca; amarelo = 2+ mas busca fraca ou misturada (novela, música, outra língua); vermelho = 0–1. Origem: calibração com 37 vídeos (`data/calibracao_demanda_2026-11-24.json`): 0–1 acertou 41%, 2+ acertou 75%, 2+ com busca 7/8; média 59%. Provisório. **Proibido** usar a contagem de sugestões sozinha como demanda: ela ignora a língua ("gestapo" 201 sugestões, 7 em PT e sobre a história). Segundo sinal (substitui as sugestões como confirmação): `python3 pipeline/research/busca_br.py "termo central"` (Google Trends, só YouTube, só Brasil, relativo a "guerra fria"). **Atualização 2026-11-24 (calibração 2, 155 vídeos, sem olhar o futuro):** esses números (7/7, 75%) eram vazamento; nenhum sinal de tema de 365 dias previu acerto. Usar `python3 pipeline/research/decide.py`: só a "onda" (1+ vídeo PT acima de 3× nos últimos 90 dias) tem força fraca (≈ 24% vs 15% de acerto). Detalhe em `knowledge/crescimento/metodos.md`. Ruído nas sugestões (novela, música) não rebaixa o tema. vidIQ e TubeLab são pagos: descartados.
- **Quantos já fizeram?** canais com vídeo longo em PT nos últimos 120 d: verde ≤ 3; amarelo 4–7; vermelho ≥ 8 (tercis dos temas medidos; provisório, a contagem não previu resultado na calibração).
- **Minha narrativa já foi contada?** o ângulo que eu levaria, buscado no YouTube em qualquer data: vermelho se alguém contou **em português** e passou de 100 mil views (corte de breakout do radar, provisório; versão em outra língua é outro público, aparece só como informação; o público já foi absorvido, mesmo que seja 1 ou 2 canais); amarelo se contou sem viralizar; verde se ninguém contou; cinza se ainda não buscado.
- **O tema já provou público?** só **confirma**, nunca é vermelho: verde se canal pequeno (< 50 mil inscritos) passou de 100 mil no Brasil; amarelo se só fora do Brasil. Ninguém ter feito em português é espaço livre, não problema.
Ordem: menos alertas (vermelho ou cinza) nas 3 primeiras perguntas, depois mais verdes. Na calibração, o número de concorrentes sozinho não previu resultado (procura previu): a página diz isso na régua; quem decide o peso é o usuário.
Filtros antes do top 7 continuam: medida NÍVEL DECISÃO (TRIAGEM entra só para completar, marcada), sem homônimo dominando a procura. O `.md` do dia guarda o detalhe textual para histórico.

## Seleção (1x por semana)
1. Ler `learnings.md`, `experiments.md` e o último `weekly-review`.
2. Selecionar o nº de ideias da cadência (padrão: 1 longo + 4–5 shorts). Shorts devem preferir recortes do longo da semana ou ideias com nota de embalagem ≥ 4.
3. Garantir variedade: no máximo 2 vídeos seguidos do mesmo sub-tema, salvo se um learning mandar dobrar a aposta.
4. Associar a cada ideia uma hipótese de `experiments.md`, se houver uma ativa.
5. Apresentar ao usuário: tabela (ideia, nota, outlier de referência, por que agora). Recomendação primeiro.
6. Após a aprovação, criar `videos/<AAAA-MM-DD-slug>/` a partir de `_video-template`, preencher `brief.md` e avançar para `selected`.

## Definition of Done
- [ ] Toda ideia tem pelo menos 1 outlier ou sinal de demanda com URL.
- [ ] Nota calculada pela rubrica, não "estimada".
- [ ] `brief.md` preenchido com promessa, ângulo original e IDs de learnings aplicados.

## Escalar
- Nenhuma ideia ≥ nota mínima na semana → reportar e propor expandir a lista de concorrentes ou o sub-tema.
