---
name: radar
description: Escolha do tema do próximo vídeo só com dado atual - ondas do YouTube (trend_radar), procura (valida_tema), oferta (supply, NÍVEL DECISÃO) e a página pesquisa.html com o semáforo de 4 perguntas. Use para "qual o próximo tema?", "roda o radar" e antes de abrir um vídeo novo.
argument-hint: "<canal>"
---
# Radar (etapa 0: tema)

Ordem: **ondas** (`trend_radar.py`) → **procura** (`valida_tema.py`, o único sinal que previu acerto) → **oferta** (`supply.py`, NÍVEL DECISÃO) → **narrativa já contada?** (skill `video-research` passo 5b, busca do recorte exato) → página `pesquisa.html` → o usuário escolhe. Tema de backlog antigo não entra (`_arquivo/radar-2026-11-19/`); a tabela do dia fica em `channels/<canal>/backlog.md`.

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

## Tema amplo x micro-história (2026-12-01)
Dos 99 estouros históricos em PT de canais < 100 mil (≥ 3× a mediana do canal), 68% são temas amplos (época, guerra, figura famosa) e 32% casos pequenos; os pequenos que estouraram quase sempre têm gatilho extremo (morte, espionagem, número chocante). Fonte: `knowledge/referencias/estouros/diagnostico.md`. Na página, marcar cada tema como **amplo** ou **micro** e, se micro, qual é o gatilho e a âncora conhecida que vai no título. **Proporção (decidida pelo Claude, o usuário delegou em 2026-12-01; provisória):** 2 de cada 3 vídeos em tema amplo, 1 em micro-história com gatilho forte e âncora conhecida no título. Origem: 68% dos estouros são amplos; o canal tem 9 inscritos e ainda precisa que o YouTube entenda o nicho. Recalibrar depois de 6 vídeos publicados, comparando clique e retenção dos dois tipos.
Antes de propor, o tema se vende a um desconhecido em 1–3 frases e passa na embalagem: sem título forte possível, o tema cai (Aprilynne §1).

## Ficha de cada candidato (Aprilynne, `knowledge/referencias/aprilynne/tecnicas-por-area.md` §1, 2026-12-02)
Escrita no `.json` do dia (campo `ficha`) e mostrada na página junto do semáforo; não muda a cor, é leitura para o usuário decidir.
- **Tema + formato + ângulo** em 3 campos separados; o ângulo é o que nos separa da narrativa que já existe (T6).
- **Regra dos 80%:** quem gostou do último vídeo do canal se interessaria por este? sim / não e por quê. As linhas de assunto do canal (no máximo 3) são decisão do usuário; até ele decidir, vale "o que o público do último vídeo veria" (T3).
- **Âncora familiar + transformação:** o que todo brasileiro já conhece no tema (filme, expressão, objeto, lugar) e o que muda para quem assiste (T8).
- **Emoção principal** (espanto ou indignação rendem mais compartilhamento que tristeza) e **a cena que a entrega** (T9).
- **Prova por outlier:** vídeo ≥ 3× a mediana do próprio canal, canal < 500 mil inscritos, vídeo com mais de 14 dias; dizer por que estourou e qual elemento adaptamos, sem clonar (T4). Cortes da fonte, provisórios.
- **Busca como complemento:** 98% do nosso tráfego vem de Sugeridos, então o título é de navegação; anotar a pergunta que o público digitaria e, se o Studio mostrar, conferir a aba Inspiração (T11).
- **Escada de espectadores (provisório):** a cada 3 vídeos amplos, 1 mais de nicho para quem já assiste; calibrar pelos espectadores recorrentes no Studio (C14). Convive com a proporção amplo × micro acima.

## Depois da escolha
1. Criar `channels/<canal>/videos/<AAAA-MM-DD-slug>/` a partir de `channels/_template/videos/_video-template/` e preencher `brief.md` (promessa, ângulo, números do `supply.py` e da procura com a fonte, regras do caderno que se aplicam).
2. Variedade: no máximo 2 vídeos seguidos do mesmo sub-tema, salvo aprendizado que mande dobrar.
3. Atualizar `ESTADO.md` e seguir para a etapa seguinte da skill `video`.
