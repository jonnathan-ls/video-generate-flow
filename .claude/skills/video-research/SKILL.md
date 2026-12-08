---
name: video-research
description: Pesquisa de um vídeo selecionado (tendência do tema, referências estruturais com heatmap, lacunas, dossiê de fontes) e gera research.md.
argument-hint: "<id-do-video>"
---

## Como fazer
1. Gate: `python3 pipeline/validate/status_gate.py videos/$ARGUMENTS --to researched --check-only`.
2. Siga a referência abaixo por completo. A coleta pesada vai para subagentes/scripts e grava em `research/raw/` do vídeo; só o resumo volta ao contexto principal.
3. Escreva `videos/$ARGUMENTS/research.md` com as 8 seções lidas pelo `status_gate`.
4. `python3 pipeline/validate/status_gate.py videos/$ARGUMENTS --to researched`.

## Referência: video-research
**Status:** `selected` → `researched` · **Saída:** `research.md` na pasta do vídeo · **Usuário:** só vê o resumo

Objetivo: chegar à embalagem e ao roteiro sabendo **o que o público já assiste sobre o tema, como os melhores vídeos prendem a atenção, o que falta neles e onde estão as fontes confiáveis**. Sem isso, o vídeo repete o que já existe ou erra os fatos.

## Leitura obrigatória
o `brief.md` do vídeo (direção e público; ref: iUNQyMGAx8s 11:57; SXN9SMLWLzw 51:53) e `knowledge/regras.md`. Consulta sob demanda (não abrir por padrão; usuário, 2026-12-06): `knowledge/retention.md`, `knowledge/hooks.md`, `knowledge/packaging.md`.

## Economia de contexto (usuário, 2026-12-03)
Coleta pesada (buscas, metadados, legendas, comentários) roda em **subagente ou script**, grava em `research/raw/` do vídeo e devolve **só o resumo** (usuário, 2026-12-03). Extraia por script a estrutura (blocos de tempo, palavras-chave, cortes de tópico) e leia só trechos.

## Passos
1. **Panorama de demanda do tema exato.** Toda linha traz **data e idade em dias**; só a janela de recência (7–120 dias) prova demanda (usuário, 2026-11-19), os mais antigos entram como "concorrente estabelecido". Rode `pipeline/research/snapshot.py snap <ids> --tag <vídeo>` para começar a medir o crescimento. Busca no YouTube em PT (e EN para o tema, se houver líder estrangeiro) no último ano ordenado por views (ref: BSx1r5kj_OE 1:49; 659t-D3e0Z0 15:54), mais o autocomplete em aba anônima registrando o **termo/pergunta exata que o público digita** para orientar `package`, `roteiro` e `publicar` (ref: CUft-1LV34Y 1:36, 9:25, 9:56, 10:18). Tabela com: título, canal, inscritos, nº de vídeos, data, duração, views, múltiplo da mediana do canal. Marcar **outlier/breakout** (vídeo ≥ 3× a mediana do canal, ≥ 100 mil views, canal < 500 mil inscritos, vídeo > 14 dias; ref: BSx1r5kj_OE 6:35; 659t-D3e0Z0 15:38; usuário, 2026-11-19).
2. **Escolher referências estruturais** (incluindo breakouts de canal pequeno — usuário, 2026-11-19; ref: BSx1r5kj_OE 2:48, 3:44). Para cada uma, via `yt-dlp`:
   - metadados (`--dump-json`): `chapters`, **`heatmap`** ("mais repetidos": picos = interesse, vales = queda) quando disponível, duração, views, likes;
   - legendas automáticas (`--write-auto-subs`) **só para análise de estrutura**;
   - os comentários mais curtidos como fonte de dúvidas e lacunas (ref: -G34rwQFWcI 6:52; SXN9SMLWLzw 17:42).
3. **Modelar a estrutura de cada referência** (por script + leitura de trechos): tempo do gancho, número de atos, viradas, loops abertos e fechados, onde o payoff aparece, duração por bloco, momentos de pico e de vale do heatmap. Para medir ritmo visual e cortes de vídeos de referência externa, usar `pipeline/research/ref_analyze.py` (ref: knowledge/referencias/README.md; usuário, 2026-11-22) e `pipeline/tools/cenas.py` (PySceneDetect; ref: 5w1MaQHh-xc). **Proibido reaproveitar frases, sequência de pontos ou títulos** (usuário, 2026-11-19; usuário, 2026-12-02; ref: 659t-D3e0Z0 17:27; CUft-1LV34Y 7:34). O objetivo é aprender o padrão, não copiar.
4. **Modelo identificado.** O padrão comum das referências, **com números**, para duração, atos, abertura, ritmo, padrão de título, composição/cores das thumbnails reais do nicho (para `package` contrastar no feed e `estilo` honrar o foco visual esperado pelo público — ref: 0TolBiTrUg4 22:32; igk3kvNQRVQ 12:10) e tipo de narrativa (usuário, 2026-11-19).
5. **Lacunas e ângulo.** O que as referências omitem, simplificam ou erram — incluindo **mitos populares do nicho** a desmentir com fonte (ref: -G34rwQFWcI 4:22, 8:37) —, perguntas, dores e reclamações visuais dos comentários mais curtidos (ref: -G34rwQFWcI 6:52; SXN9SMLWLzw 17:42); ângulo original verificável (usuário, 2026-12-02; ref: goywHYyxG-E); no canal `pt-br-historia`, a conexão com o Brasil (pilar Mundo + Brasil; usuário, 2026-11-19), se aplicável.
5b. **Recorte já feito (obrigatório, depois de escolher o ângulo; usuário, 2026-12-02).** Buscar no YouTube **o recorte exato**, não só o tema: PT e EN, em várias formas de dizer (ex.: "Brasil Guerra do Vietnã", "EUA pediram tropas ao Brasil", "Brazil Vietnam War troops"), sem filtro de data, incluindo canais pequenos. Para os concorrentes mais próximos, ler a transcrição (`yt-dlp --write-auto-subs`) e anotar numa tabela: título, data, views, **gancho, pergunta, sequência de fatos e resposta final**.
   - **Narrativa igual não passa (usuário, 2026-12-02):** se um vídeo já faz o mesmo gancho, a mesma pergunta e a mesma resposta, trocar o recorte ou a pergunta. Fato histórico pode coincidir; promessa, pergunta central, sequência e payoff não podem.
   - **Título:** a promessa do título não pode repetir a de um vídeo desse recorte (`packaging_check` recebe esses títulos também; usuário, 2026-12-02).
   - Registrar em `## Recorte já feito`, com a conclusão: o que só nós contamos (fatos, fontes, estrutura) e o que já foi contado.
6. **Dossiê de fontes em 2 etapas (coleta → conexão):** (1) coletar primeiro **fontes primárias ou acadêmicas** e só depois secundárias e referências de setores vizinhos, cada uma com URL, tipo, trecho/timestamp, o que sustenta e confiabilidade; (2) agrupar os pontos por bloco/tema até cada bloco ter múltiplas fontes independentes (ref: SXN9SMLWLzw 49:32; -G34rwQFWcI 8:37). Anotar controvérsias historiográficas e números contestados (para o roteiro usar "cerca de" ou dar a faixa).
7. **Hipóteses de embalagem.** Promessas candidatas, com o desejo ou emoção de cada uma (ref: SXN9SMLWLzw 27:27; 4wMc7C1vVeo 1:05), conferidas contra os outliers do passo 1.
8. **Riscos.** Saturação, controvérsias factuais e risco de erro de fonte (ref: -G34rwQFWcI 8:37).

## Saída `research.md` (seções lidas pelo `status_gate`)
`## Panorama` · `## Referências estruturais` · `## Modelo identificado` · `## Lacunas e ângulo` · `## Recorte já feito` · `## Dossiê de fontes` · `## Hipóteses de embalagem` · `## Riscos`

## Definition of Done
- [ ] As 8 seções lidas pelo `status_gate` existem; a tabela do panorama traz os vídeos encontrados com URL e múltiplo.
- [ ] Referências estruturais analisadas, com heatmap ou, na falta dele, justificativa.
- [ ] Fontes com URL, priorizando primárias ou acadêmicas (ref: SXN9SMLWLzw 49:32).
- [ ] Ângulo original verificável contra as referências (usuário, 2026-12-02).
- [ ] Nenhum número sem fonte (ref: SXN9SMLWLzw 49:32; -G34rwQFWcI 8:37); o que não foi verificado está marcado "n/v".

## Erros comuns → ação
| Erro | Ação |
|---|---|
| Pesquisar só os líderes | Incluir breakouts pequenos: são o sinal de que o tema está aberto a canal novo (ref: BSx1r5kj_OE 2:48, 3:44; usuário, 2026-11-19) |
| Fontes só de blogs e vídeos | Exigir primárias ou acadêmicas; sem elas, o roteiro fica como opinião (ref: SXN9SMLWLzw 49:32) |
| Copiar a estrutura de uma referência | Combinar o padrão das referências e acrescentar o ângulo próprio (ref: 659t-D3e0Z0 17:27; usuário, 2026-12-02) |
| Ler transcrições inteiras | Usar script de estrutura e amostras (economia de contexto) |

## Quando escalar
- Nenhum diferencial verificável: o tema está saturado; propor trocar o ângulo ou o vídeo.
- Fontes primárias inexistentes ou contraditórias a ponto de impedir uma narrativa responsável.
