---
name: radar
description: Escolha do tema do próximo vídeo só com dado atual - ondas do YouTube (trend_radar), procura (valida_tema), oferta (supply, NÍVEL DECISÃO) e a página pesquisa.html com o semáforo de 4 perguntas. Use para "qual o próximo tema?", "roda o radar" e antes de abrir um vídeo novo.
argument-hint: ""
---
# Radar (etapa 1: tema)

Leia antes `videos/_temas.md` (banco de temas e público; ref: iUNQyMGAx8s 11:57; SXN9SMLWLzw 51:53; 1S0mNJ9Mskc 1:08; 659t-D3e0Z0 3:09) e o último vídeo publicado/métricas (para a regra dos 80% e a escada amplo × nicho; ref: SXN9SMLWLzw 98:13).

Ordem: **ondas** (`trend_radar.py`) → **narrativa já contada?** (`unicidade.py`, usuário 2026-12-02) → **procura** (`valida_tema.py`) → **oferta** (`supply.py`, NÍVEL DECISÃO) → página `pesquisa.html` → o usuário escolhe. Tema de backlog antigo não entra (`../ai-youtube-channel-arquivo/repo-arquivo/radar-2026-11-19/`, usuário 2026-11-24); a tabela do dia fica em `channels/<canal>/backlog.md`.

## Narrativa própria antes de ranquear (usuário, 2026-12-02)
O tema nasce da bolha: leia a bolha, o fio condutor e o banco em `videos/_temas.md`; tema fora da bolha não entra (ref: omTkOkjWYyQ 2:14; 659t-D3e0Z0 3:09; usuário, 2026-12-06). Nada de notícia (usuário, 2026-12-02). **Tema conhecido vale** (já contado em PT, ES ou EN); o que não pode é **copiar a narrativa** de um vídeo existente (usuário, 2026-12-02). Canal sem backlog próprio (ex.: `pt-br-historia`) segue a regra do próprio `brand.md`.
Para cada candidato, **antes de procura e oferta** (usuário, 2026-12-02): `python3 pipeline/research/unicidade.py <slug> --pt ... --es ... --en ... --regex "<termos>"` lista o que já existe. Ler a legenda dos vídeos existentes (PT primeiro) e registrar no brief as diferenças de narrativa (arco, personagem, ponto de vista, recorte, fecho). Cai só se a nossa história repete a deles. Modelar formato pode (ref: 659t-D3e0Z0 17:27).

## Radar de tendências por canal (2026-11-19)
`python3 pipeline/research/trend_radar.py` (só yt-dlp, ~3 min) varre o YouTube "este mês, ordenado por views" com consultas amplas e lista **ondas**: canais pequenos cujo vídeo longo recente tem views altas (critério de outlier: ≥ 3× mediana do canal, ≥ 100 mil views, < 500 mil inscritos, vídeo > 14 dias; ref: BSx1r5kj_OE 5:06, 6:35; 659t-D3e0Z0 15:38). Mostra a **fórmula** que está funcionando (formato, duração, tipo de abertura), não só o tema. Resultado em `data/trends/AAAA-MM-DD.json`. Rodar antes de cada seleção; é triagem (a oferta do tema se confirma com `supply.py`). Canal de referência dado pelo usuário: History In Bold (ver `data/trends`).

## Triagem x confirmação (usuário, 2026-11-19)
O radar é **triagem**: serve para listar candidatos, nunca para decidir. Antes de qualquer ideia virar `selected`, rodar a **confirmação de oferta**: `python3 pipeline/research/supply.py <slug> --regex "<termos do tema>" -q ...`. Só vale como decisão a medida marcada **NÍVEL DECISÃO** (convergência em várias consultas; usuário, 2026-11-19). Números de oferta no `brief.md` e no `research.md` vêm desse script; número de subagente ou de triagem entra só como "triagem". Se a medida for TRIAGEM, ampliar as consultas (sem novos subagentes) antes de selecionar. Antes disso, medir a procura de cada candidato: `python3 pipeline/research/valida_tema.py "tema"` (ref: mOFJLBV0LbM 1:48; BSx1r5kj_OE 1:49).

## Relatório de decisão: página visual (usuário, 2026-11-24)
O usuário decide **olhando a página** `pesquisa.html` do app (link pelo IP da rede: `python3 pipeline/catalogo/link.py pesquisa.html`; nunca localhost — usuário, 2026-11-24), não por tabela no chat.
1. Gravar `data/pre-producao/AAAA-MM-DD.json` (modelo: o mais recente dessa pasta) com os candidatos avaliados, o funil (quantos temas em cada etapa) e, por tema: `slug` (= `data/supply/<slug>.json`), `nome`, `curto`, `procura`, `ruido` (música/time/homônimo, se houver), `o_que_e` + `fonte` (1-2 frases simples), `antigos_1mi` (vídeos 1 mi+ de todas as datas, do `valida_tema.py`), `narrativa` {`texto`, `status`: livre | feita | nao_buscada, `resumo`, `ja_feita`: vídeos do mesmo ângulo com views}, `prova` {`status`: pt | fora | nenhuma, `curto`, `resumo`, `videos`}, `riscos`.
2. Rodar `python3 pipeline/catalogo/pesquisa.py` (gera a página; concorrência e vídeos recentes saem sozinhos do `data/supply`).
3. No chat: só o link da página e no máximo 3 linhas (quem lidera e por quê). Recomendação marcada como recomendação, com o motivo (usuário, 2026-11-20, 2026-11-24).

**Dados da página (sem cortes inventados; quem decide o peso é o usuário):**
- Coletar dados objetivos para a página com `demanda.py`, `busca_br.py` (Google Trends, só YouTube, só Brasil), `supply.py` e `unicidade.py`. Contagem bruta de sugestões de busca mistura idiomas (falha medida em 2026-11-24); vidIQ e TubeLab são pagos e descartados (usuário, 2026-11-20, 2026-11-28).
- Prova de demanda pelas referências: ordenar busca por views para validar procura (ref: mOFJLBV0LbM 1:48; BSx1r5kj_OE 1:49) e checar outliers reais (≥ 3× mediana do canal, ≥ 100 mil views, < 500 mil inscritos, > 14 dias; ref: BSx1r5kj_OE 5:06, 6:35; 659t-D3e0Z0 15:38). O `.md` do dia guarda o detalhe textual para histórico.

## Tema e embalagem
Antes de propor, o tema se vende a um desconhecido em 1–3 frases e passa na embalagem: sem título forte possível, o tema cai (ref: 4wMc7C1vVeo 3:10; 5wvmDSMH9AM 3:12, 8:44; 0TolBiTrUg4 6:19; BSx1r5kj_OE 20:07).

## Ficha de cada candidato (`knowledge/referencias/aprilynne/tecnicas-por-area.md` §1)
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

## Depois da escolha
1. Criar `videos/<AAAA-MM-DD-slug>/` a partir de `videos/_video-template/` e preencher `brief.md` (promessa, ângulo, emoção principal e cena de recompensa emocional — ref: 4wMc7C1vVeo 1:05, 2:02 —, números do `supply.py` e da procura com a fonte, regras do caderno que se aplicam, **meta de melhoria**: 1 coisa a melhorar frente ao vídeo anterior — ref: oC240AOSSRI 8:34, 10:23; n5upxXteYuY 13:13 — e, quando for o 1 em cada 6 vídeos experimentais, marcar `experimento: sim` com hipótese escrita antes — ref: 6YiBI17oICI 13:35, 13:41).
2. Atualizar `ESTADO.md` e seguir para a etapa seguinte da skill `video`.
