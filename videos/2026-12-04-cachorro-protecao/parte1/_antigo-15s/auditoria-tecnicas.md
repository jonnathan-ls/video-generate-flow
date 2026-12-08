# Auditoria de técnicas — 15 s do cachorro (2026-12-05)

Só medição e comparação com fonte; nada foi alterado. Vídeo: `videos/2026-12-04-cachorro-protecao/15s/15s.mp4` (1920×1080, 30 fps, 450 quadros, 15,00 s). Todo caminho de fonte parte da raiz do repositório; `scene.js` = `videos/2026-12-04-cachorro-protecao/15s/cena/scene.js`.

**Fala do usuário (2026-12-05, literal):** "A animação tá muito lerda. Não traz uma animação boa, sabe? De produção de vídeo. ... você só fez o vídeo em cima da narrativa, sem aplicar técnica nenhuma, sem aplicar estratégia nenhuma ... Não atraiu." A voz não é o problema (item "fala em rajada" do `diagnostico-gancho.md` descartado).

## 1. Resultado em uma tabela

- **Técnicas listadas:** 50 (todas tiradas das referências e do fluxo, nenhuma criada aqui).
- **Aplicadas (SIM):** 13 · **Parciais:** 23 · **Ausentes (NÃO):** 14.
- **Movimento medido (largura da tela por segundo):** 15s.mp4 = 1,69 %/s (câmera 1,49 %/s); régua do mesmo estilo = 3,10 %/s; Ampulheta II Guerra = 9,04 %/s; Coliseu = 12,28 %/s; Âncora low-poly nossa = 16,12 %/s. Contra os dois breakouts do nicho de cães (1,41 e 2,09 %/s) o nosso fica no mesmo patamar.
- **Onde a cadeia pulou:** ver §4.

## 2. Medida de movimento

**Método.** `ffmpeg` reamostra a 30 quadros/s, 480 px de largura, cinza. `OpenCV` (Farneback) calcula o fluxo óptico entre quadros vizinhos; pares que cruzam um corte são descartados (cortes achados por diferença de quadro; os 6 batem com o `scdet` do diagnóstico anterior: 2,27 / 5,00 / 6,37 / 7,57 / 9,40 / 12,17 s). Em cada par ajusta-se um modelo afim (translação, giro, zoom) ao campo: o que o modelo explica é **câmera**; o resto é **movimento próprio** (cão, partículas, paralaxe). Unidade: % da largura da tela por segundo (px do quadro de 480 ÷ 480 × 100 × 30). Rodou em CPU (o OpenCV do ambiente não tem CUDA; é só análise, não render). Roteiro do script: `scratchpad/medir_mov.py`.

**Limites.** (a) O movimento próprio inclui paralaxe da câmera 3D e grão de filme; por isso é teto, não só o cão. (b) As referências estão em 854×480 e têm compressão do YouTube; o nosso é 1080p com grão (0,018). (c) A Ampulheta II Guerra abre com uma montagem de flashes de ~6 s (ampulheta-segunda-guerra.md:18); o fluxo dela sobe por isso. (d) Cortes por minuto das referências: ver A10, que usa o `analysis.json` do 1º minuto, e não esta janela de 15 s.

### 2.1 Os 15 s do nosso vídeo, plano a plano

| Plano | Tempo (s) | Fluxo total (%/s) | Câmera (%/s) | Movimento próprio (%/s) | Pixels com movimento próprio | Quadros quase parados | Zoom (%/s) | Giro da cabeça do cão (scene.js) |
|---|---|---|---|---|---|---|---|---|
| P1 | 0,00–2,27 (2,27) | 1,18 | 1,32 | 1,27 | 11,2% | 22,4% | 2,98 | 23° (1646) |
| P2 | 2,27–5,00 (2,73) | 0,43 | 0,29 | 0,52 | 1,9% | 39,5% | 0,8 | 30° (1660) |
| P3 | 5,00–6,37 (1,37) | 1,47 | 0,96 | 1,76 | 16,5% | 25,0% | 2,75 | 60° (1673) |
| P4 | 6,37–7,57 (1,2) | 1,81 | 1,21 | 2,26 | 22,4% | 17,1% | 3,45 | 3° (1685) |
| P5 | 7,57–9,40 (1,83) | 0,79 | 0,64 | 1,09 | 6,3% | 1,9% | 0,55 | 1° (1696) |
| P6 | 9,40–12,17 (2,77) | 1,37 | 1,17 | 1,15 | 5,9% | 13,4% | 1,39 | 6°, sobe 16° (1708–1709) |
| P7 | 12,17–15,00 (2,83) | 4,28 | 4,03 | 5,66 | 47,7% | 0,0% | -0,34 | 6° (1726) |
| **Total** | 0,00–15,00 | **1,69** | **1,49** | **2,04** | 16,2% | 16,9% | | |

Leitura: P2 (2,73 s) é o plano mais parado (0,43 %/s; 39,5% dos quadros quase sem mudança); só P7 (macro do focinho, 2,83 s) tem movimento forte (4,28 %/s). Deslocamento de câmera no código por plano: P1 16 cm, P2 21 cm, P3 15 cm, P4 18 cm, P5 31 cm, P6 39 cm, P7 7 cm (de `camPos`, scene.js:1842–1895); mudança de campo de visão de 1 a 3,5° por plano.

### 2.2 Lado a lado com as referências (primeiros 15 s de cada uma)

| Vídeo | Origem | Fluxo total (%/s) | Câmera (%/s) | Movimento próprio (%/s) | Pixels com movimento próprio | Quadros quase parados | Maior plano (s) |
|---|---|---|---|---|---|---|---|
| 15s.mp4 (nosso, 7 planos) | este vídeo | 1,69 | 1,49 | 2,04 | 16,2% | 16,9% | 2,83 |
| Régua do mesmo estilo (1 plano contínuo; = v1-estatico.mp4) | media/catalogo/15s/fotorreal_codigo_cao.mp4 | 3,1 | 2,76 | 3,56 | 33,8% | 8,2% | 15,0 |
| Coliseu, Deconstructed (3D realista) | media/reference/ref-blender/ (deconstructed-coliseu.md) | 12,28 | 11,78 | 5,71 | 38,1% | 4,5% | 15,0 |
| Ampulheta, II Guerra (vetor; 0–6 s é montagem de flashes) | media/reference/ref-codigo/ (ampulheta-segunda-guerra.md) | 9,04 | 9,09 | 8,4 | 37,0% | 13,4% | 4,33 |
| History In Bold, Mussolini (IA animada) | media/reference/ref-ia-animacao/ (history-in-bold-mussolini.md) | 2,84 | 2,37 | 2,79 | 18,0% | 29,8% | 6,1 |
| Steve Cooper Dogs, 12 sinais (breakout EN do nicho) | media/reference/steve-cooper-bad-person/ (research.md:56) | 1,41 | 1,19 | 1,23 | 8,0% | 34,1% | 6,0 |
| Decifrando Cães, cão no carro (breakout PT do nicho) | media/reference/decifrando-caes-carro/ (research.md:65) | 2,09 | 1,42 | 2,64 | 19,7% | 31,6% | 15,0 |
| Âncora low-poly nossa v1 (o que o usuário elogiou) | media/reference/ancora-lowpoly/ | 16,12 | 15,55 | 13,91 | 82,3% | 2,9% | 15,0 |
| Vietnã v2 nosso (low-poly) | media/reference/nosso-vietna-v2/ | 2,68 | 1,74 | 2,68 | 23,3% | 1,8% | 6,63 |

Leitura honesta:
- Contra a **régua de qualidade do usuário** (Ampulheta II Guerra e Coliseu: `project-visual-quality-bar` e `ampulheta-segunda-guerra.md:4`/`deconstructed-coliseu.md:11`), a câmera do nosso 15 s anda 6 a 8 vezes menos. Contra a Âncora low-poly que o usuário elogiou por "câmera contínua e fluida" (memória `feedback-motion-and-turnaround.md:11`), 10 vezes menos.
- Contra os dois **breakouts de cães** (live-action, câmera quase parada), o nosso está no mesmo patamar, e nossos 24 cortes/min superam os 16 do Steve Cooper nos 15 s. Esses dois vídeos vêm da pesquisa do tema (research.md:56,65), não são régua de movimento do usuário.
- A versão aprovada como **régua do estilo** (`v1-estatico.mp4`, 1 plano contínuo) se movia 3,10 %/s; a versão decupada final se move 1,69 %/s. O corte em 7 planos veio com menos movimento por plano, não com mais.

### 2.3 Texto, gráficos e som sincronizado

- **Texto na tela:** 0 caracteres. **Rótulos/selos/mapas/documentos/gráficos:** 0. Elementos luminosos de cena: 2 halos, 48 pontos de olhar (7,55–9,38 s), 18 fios de pluma (9,45 s em diante), 160 partículas (9,65 s em diante), 72 de poeira (scene.js:1509–1580).
- **Eventos de som (som/events.json):** 12 (1 ambiente + 11 pontuais). 9 caem em palavra do `words.json` (Δ 0,00 s); 2 em cena (3,85 s, 13,55 s). Cortes com som a ≤ 0,25 s depois: 3 de 6 (5,00→5,22 swish; 6,37→6,36 thud; 7,57→7,68 whoosh); nenhum som antes de corte.
- **Efeito+leito menos voz, janela de 0,5 s após cada evento (dB):** perigo −6,2; você +7,1; largou −10,4; porta −4,9; cravou −5,8; corpo −1,2; hálito −5,7; suor −0,3; nariz −5,9. Mediana −5,7. O stem de efeitos inclui o leito, então o efeito puro é menor.
- **Referência de som:** a Ampulheta mede 13 respiros em 7 min e fundo ~10 dB abaixo da voz (ampulheta-primeira-guerra.md:18,19); sem medição de eventos por minuto nos primeiros 15 s dela (não medido).

## 3. Técnicas: fonte, aplicada? e evidência

Legenda: SIM = aplicada e medida/vista; PARCIAL = aplicada pela letra ou só em parte; NÃO = ausente nos 15 s. As linhas "knowledge/…" e ".claude/skills/…" citam `arquivo:linha` da regra; "memória" = `/home/jonnathan/.claude/projects/-home-jonnathan-projects-ai-youtube-channel/memory/`. `tecnicas-por-area.md` = `knowledge/referencias/aprilynne/tecnicas-por-area.md`.


### A. Gancho e retenção (estratégia)

| # | Técnica | Fonte (arquivo:linha) | Aplicada? | Evidência / número |
|---|---|---|---|---|
| A1 | 1ª cena = thumb e 1ª frase = título em ≤ 5 s, entendível sem som | knowledge/hooks.md:4,9; tecnicas-por-area.md:113; .claude/skills/video/etapas/mapa-de-cenas.md:9,23 | **SIM** | Frase 1 = título literal em 0,00–3,26 s (voz/words.json); P1 0,00–2,27 s mostra cão à esquerda + halo do dono (folha de 1 quadro/s, quadro 0). "Entendível sem som" é julgamento visual, sem métrica (revisao.md:29). |
| A2 | Cold open sem vinheta; imagem de cena em ≤ 2 s | knowledge/hooks.md:21; knowledge/retention.md:26; .claude/skills/roteiro/SKILL.md:29 | **SIM** | Quadro 0 já é cena; 0 vinheta, 0 cartão, 0 saudação. |
| A3 | Elevar a estaca: o que está em jogo para o espectador, em até 20 s | knowledge/hooks.md:5,9; tecnicas-por-area.md:115 | **PARCIAL** | "você" a 2,80 s (words.json), mas o "perigo" nunca é nomeado nos 15 s (diagnostico-gancho.md §1). |
| A4 | Abrir loop: pergunta concreta ou lacuna | knowledge/hooks.md:6,10; knowledge/retention.md:4; tecnicas-por-area.md:115; knowledge/referencias/externas/ampulheta-primeira-guerra.md:11 | **NÃO** | 0 "?" nas 36 palavras (voz/roteiro_15s.md). A 1ª pergunta do roteiro está em CENA 03, 00:25 (script.md:13). Ampulheta: 3 perguntas em 0:12–0:30. |
| A5 | Especificidade: nomes, números com fonte, lugares, cenas | knowledge/retention.md:7 | **PARCIAL** | Cena concreta existe (sala, cão, sofá). 0 número, 0 nome, 0 lugar. Nas referências do usuário, 12 de 17 abrem com número/data/escala (diagnostico-gancho.md §2). |
| A6 | Esforço visível: documento/prova com fonte na tela até 0:30 | knowledge/hooks.md:12; .claude/skills/roteiro/SKILL.md:43; .claude/skills/video/etapas/mapa-de-cenas.md:10; tecnicas-por-area.md:117 | **NÃO** | 0 selo, 0 documento, 0 número na tela. Previsto para CENA 02 em 00:14 (script.md:10; structure.md:42), ou seja, o 15 s corta antes. |
| A7 | Relance épico de 1–2 s (Jenga) + superação da expectativa | knowledge/hooks.md:12; .claude/skills/video/etapas/mapa-de-cenas.md:11; .claude/skills/roteiro/SKILL.md:44; tecnicas-por-area.md:118 | **NÃO** | Nenhum plano é "o momento mais épico". Previsto na CENA 03 (script.md:13, 00:25+). |
| A8 | Amostra variada dos melhores visuais 3D até 0:30 (USP do canal) | .claude/skills/video/etapas/mapa-de-cenas.md:10; .claude/skills/roteiro/SKILL.md:52; .claude/skills/estilo/SKILL.md:31; tecnicas-por-area.md:119 | **PARCIAL** | 7 enquadramentos, mas uma única família visual (sala fotorreal). Outras famílias (mapa térmico, calendário, pelo em macro) só aparecem em CENA 03 (script.md:13). |
| A9 | Não entregar a resposta no gancho (manter o loop) | knowledge/hooks.md:17 | **PARCIAL** | Os 15 s dizem o "como" (hálito e suor) e deixam o "perigo" em aberto (diagnostico-gancho.md §3). |
| A10 | Gancho com as trocas de cena mais rápidas do vídeo | knowledge/hooks.md:18; knowledge/retention.md:5; knowledge/referencias/externas/ampulheta-segunda-guerra.md:8; knowledge/referencias/externas/history-in-bold-mussolini.md:7 | **SIM** | 24,0 cortes/min (6 cortes em 15 s). Referências no 1º minuto: Ampulheta II Guerra 14,0; History In Bold 9,6; Coliseu 4,8 (media/reference/*/analysis.json, gancho_60s); Steve Cooper Dogs 11,7 (research.md:58). |
| A11 | Evento visual a cada ≤ 2 s no 1º minuto (≤ 5 s no corpo) | .claude/skills/video/etapas/mapa-de-cenas.md:18; .claude/skills/estilo/SKILL.md:31; tecnicas-por-area.md:120; knowledge/hooks.md:22 | **PARCIAL** | Planos de 1,20 a 2,83 s; 4 de 7 passam de 2 s sem corte (2,27/2,73/2,77/2,83). Dentro deles o movimento é pequeno: P2 = 0,43 %/s e 39,5% dos quadros quase parados. |
| A12 | Nada parado na tela por mais de ~3 s (a câmera anda sempre e algo se mexe) | channels/pt-br-historia/learnings.md:35; .claude/skills/video/etapas/mapa-de-cenas.md:18; memória do usuário (…/memory/) feedback-motion-and-turnaround.md:11 | **PARCIAL** | Pela letra: maior plano 2,83 s e render_check "congelado" = [] (render_check.json). Pelo espírito: P2 (2,73 s) tem fluxo 0,43 %/s, 1,9% dos pixels com movimento próprio. |
| A13 | Cada imagem com acontecimento concreto, micro-evento frase a frase, densidade máxima no 1º minuto | knowledge/hooks.md:22; channels/pt-br-historia/learnings.md:43; knowledge/retention.md:12; tecnicas-por-area.md:121 | **PARCIAL** | 7/7 planos têm palavra-gatilho (decupagem.md). Mas cada evento é pequeno (ver B1, C1) e a imagem só ilustra a frase, sem dado novo (diagnostico-gancho.md §3). |
| A14 | Entrada na palavra: o que representa a palavra entra no tempo dela | .claude/skills/estilo/SKILL.md:43; knowledge/retention.md:12; channels/pt-br-historia/learnings.md:37 | **PARCIAL** | Som: 9/9 eventos de palavra no início exato da palavra (Δ 0,00 s). Imagem: a pluma começa em 9,45 s e "hálito" é 10,32 s (−0,87 s); as partículas começam em 9,65 s e "suor" é 11,54 s (−1,89 s) (scene.js:1793,1809). Olhar→peito entra 0,13 s depois de "corpo" (scene.js:1773). |
| A15 | Revisar a intro sem som e sob distração | .claude/skills/video/SKILL.md:33; tecnicas-por-area.md:122 | **PARCIAL** | Só o item "0–5 s confirmam título e thumb" (revisao.md:29). Nenhum registro de teste com distração nem em celular para a imagem. |

### B. Câmera, corte e luz

| # | Técnica | Fonte (arquivo:linha) | Aplicada? | Evidência / número |
|---|---|---|---|---|
| B1 | Câmera viajando sem cortar (panorama maior que a tela; voo contínuo) | knowledge/referencias/externas/ampulheta-segunda-guerra.md:12,21; knowledge/referencias/externas/deconstructed-coliseu.md:11; .claude/skills/estilo/SKILL.md:45; .claude/skills/video/etapas/mapa-de-cenas.md:27; memória do usuário (…/memory/) feedback-motion-and-turnaround.md:11 | **NÃO** | Câmera 1,49 %/s da largura (média dos 7 planos); deslocamento real 7–39 cm por plano (scene.js:1842–1895). Referências: Ampulheta II Guerra 9,09; Coliseu 11,78; Âncora low-poly nossa 15,55. |
| B2 | A câmera conta a história: cada pergunta/ideia vira um movimento (entrar, descer, atravessar) | knowledge/referencias/externas/deconstructed-coliseu.md:20; .claude/skills/video/etapas/mapa-de-cenas.md:28 | **NÃO** | Nenhum movimento entra, desce ou atravessa algo. Maior deslocamento: P6, 0,39 m em 2,77 s (scene.js:1886). |
| B3 | Câmera sem engasgo (trajeto contínuo, sem frear a cada chave) | .claude/skills/estilo/SKILL.md:39; studio/estilos/fotorreal-codigo/prompt.md:33 | **PARCIAL** | Dentro de cada plano a câmera usa ease in-out (scene.js:1841,1849,1859,1875,1885,1894): velocidade ~0 no começo e no fim de cada plano. |
| B4 | Hierarquia de velocidade: elemento entra rápido (~0,5 s), câmera devagar por baixo | .claude/skills/estilo/SKILL.md:38 | **PARCIAL** | Câmera devagar: sim. O contraste vem de elementos que entram rápido: só o olhar dourado (0,35 s, scene.js:1773) e as partículas (0,9 s, scene.js:1809) entram; o resto já está em cena. |
| B5 | Câmera para emoção: zoom lento para tensão, close para intimidade, corte rápido para urgência | .claude/skills/video/etapas/mapa-de-cenas.md:21; tecnicas-por-area.md:153 | **PARCIAL** | Maior push-in: P4 (fov 33→29,5°, 3,45 %/s medido); os outros planos 0,55–2,98 %/s (zoom do fluxo, ver §2). |
| B6 | Alternar escalas e ângulos (5 escalas) | .claude/skills/video/etapas/mapa-de-cenas.md:18; tecnicas-por-area.md:148 | **SIM** | MCU, OTS, MS, ECU, MS-baixo, MWS, macro; fov 29,5–42° (scene.js:1844–1897); decupagem.md:7. |
| B7 | Ponto focal isolado por luz/desfoque; foco que acompanha | .claude/skills/video/etapas/mapa-de-cenas.md:20; tecnicas-por-area.md:150; .claude/skills/estilo/SKILL.md:40 | **SIM** | Halo âmbar + profundidade de campo (abertura 0,015–0,036); rack focus 3,45–4,45 s (scene.js:1854). |
| B8 | Luz e cor para o clima (fria/fechada para tensão, quente para alívio) | .claude/skills/video/etapas/mapa-de-cenas.md:22; .claude/skills/estilo/SKILL.md:42 | **PARCIAL** | Halo pulsa de 0,64 a 0,90 de opacidade (scene.js:1758); luma média por segundo fixa em 41–58/255 (diagnostico-gancho.md §1); sem mudança de temperatura de cor entre planos. |
| B9 | Câmera presa a um corpo: mão, vibração, tranco | knowledge/referencias/externas/fotorreal-por-codigo.md:31,75; studio/estilos/fotorreal-codigo/prompt.md:33,92 | **PARCIAL** | Balanço de 5,5 mm e roll de 0,18° (scene.js:1903–1905); nenhum tranco nem parada brusca. |
| B10 | Câmera física: DOF óptico, obturador 180°, AgX, GI, grão, bloom contido | knowledge/referencias/externas/fotorreal-por-codigo.md:24; studio/estilos/fotorreal-codigo/prompt.md:24–30,69–79 | **SIM** | scene.js:13–25 (shutter 0,5; grain 0,018; ca 0,0014; bloom 0,22 com limiar 0,92; AgX); revisao.md:32. O borrão do obturador quase não aparece porque o movimento é pequeno. |
| B11 | Corte seco | .claude/skills/estilo/SKILL.md:41; channels/pt-br-historia/learnings.md:39 | **SIM** | 6/6 cortes secos em meio-quadro (decupagem.md). |
| B12 | Corte J/L e riser nas trocas (som entra antes/continua depois do corte) | .claude/skills/estilo/SKILL.md:41; .claude/skills/audio/SKILL.md:42 | **NÃO** | 0 de 6 cortes têm som anterior ao corte; o nível do fundo muda ≤ 1,2 dB nos cortes (medido em som/sfx.wav, janelas de 0,3 s). |

### C. Vida da cena, ator e material na tela

| # | Técnica | Fonte (arquivo:linha) | Aplicada? | Evidência / número |
|---|---|---|---|---|
| C1 | Toda tomada tem vida própria além da câmera | channels/pt-br-historia/learnings.md:36; knowledge/referencias/externas/ampulheta-segunda-guerra.md:13; knowledge/referencias/externas/history-in-bold-mussolini.md:13 | **PARCIAL** | Pixels com movimento próprio >0,5 px/quadro: P1 11,2%; P2 1,9%; P3 16,5%; P4 22,4%; P5 6,3%; P6 5,9%; P7 47,7% (§2). |
| C2 | Protagonista que atua, com expressão (cão em todo plano) | knowledge/referencias/externas/history-in-bold-mussolini.md:12,22; .claude/skills/video/etapas/mapa-de-cenas.md:29; studio/estilos/fotorreal-codigo/prompt.md:90; tecnicas-por-area.md:132 | **PARCIAL** | Cão em 7/7 planos (P5 só orelha/focinho no canto). Giro da cabeça por plano: P1 23°, P2 30°, P3 60°, P4 3°, P5 1°, P6 6° (cabeça sobe 16°), P7 6° (scene.js:1646–1727). O cão não anda nem muda de lugar; dono: 4,5 mm (scene.js:1752). |
| C3 | Animação pequena e contínua em cada objeto da cena | knowledge/referencias/externas/ampulheta-segunda-guerra.md:13 | **PARCIAL** | Poeira 72, olhar 48, pluma 18, partículas 160 (scene.js:1509,1525,1551,1580); dono respira 4,5 mm; porta, sofá, abajur e planta não têm animação no laço de quadros (scene.js:1633–1910; a luz do abajur é fixada uma vez, scene.js:1470,1493). |
| C4 | A cena inteira se mexe; efeito sutil de ambiente não conta como movimento | memória do usuário (…/memory/) feedback-collage-ceiling.md:8,11 | **NÃO** | Fluxo total 1,69 %/s vs 3,10 %/s na régua do mesmo estilo e 16,12 %/s na Âncora low-poly (§2). Nossa animação é o tipo "ambiente sutil" descrito na memória. |
| C5 | Variar o tipo de material (3D, mapa, documento, foto, texto, gráfico) | tecnicas-por-area.md:149; .claude/skills/video/etapas/mapa-de-cenas.md:18 | **NÃO** | 7/7 planos são a mesma sala 3D; 0 mapa, 0 documento, 0 foto, 0 gráfico. |
| C6 | Texto curto na tela (lugar + data, nome, selo, citação) | knowledge/referencias/externas/ampulheta-primeira-guerra.md:31; knowledge/referencias/externas/history-in-bold-mussolini.md:14,24; .claude/skills/roteiro/SKILL.md:68; .claude/skills/video/etapas/mapa-de-cenas.md:29 | **NÃO** | 0 caracteres na tela (folha de 15 quadros). O roteiro não prevê texto na CENA 01 (script.md:7); os selos começam na CENA 02. |
| C7 | Legenda queimada só nas perguntas do gancho, palavra-chave em cor | knowledge/referencias/externas/ampulheta-primeira-guerra.md:11,41 | **NÃO** | 0 legenda; como não há pergunta nos 15 s (A4), a técnica não tinha onde entrar. |
| C8 | Pessoas e animais de longe, sem rosto de perto | knowledge/referencias/externas/deconstructed-coliseu.md:13,22; .claude/skills/video/etapas/mapa-de-cenas.md:28; studio/estilos/fotorreal-codigo/prompt.md:94 | **PARCIAL** | Humano só em silhueta: sim. Cão em close extremo em P1, P4, P7 (3/7 planos): a referência do Coliseu evita rosto de perto para fugir de animação difícil. |
| C9 | Imagem/enquadramento novo a cada frase, sem repetir fundo | knowledge/referencias/externas/history-in-bold-mussolini.md:23; .claude/skills/video/etapas/mapa-de-cenas.md:29 | **PARCIAL** | 7 enquadramentos, 1 cenário: porta+sofá+dono reaparecem em P1, P3, P5, P6. |
| C10 | Vinheta fraca (teto 0,2 definido após reclamação do usuário no kit de colagem) | memória do usuário (…/memory/) feedback-collage-fx-quality.md:10 | **NÃO** | vignette 0,26 (scene.js:23). Ressalva: o teto nasceu no kit de colagem, não neste estilo. |
| C11 | Trabalho novo com pelo menos o mesmo movimento da régua do estilo | .claude/skills/estilo/SKILL.md:29 | **NÃO** | 15s.mp4: fluxo 1,69 %/s, câmera 1,49 %/s. Régua (media/catalogo/15s/fotorreal_codigo_cao.mp4, idêntica a 15s/v1-estatico.mp4 pelo md5): 3,10 e 2,76 %/s. O novo se mexe 45% menos que a régua. |

### D. Som sincronizado

| # | Técnica | Fonte (arquivo:linha) | Aplicada? | Evidência / número |
|---|---|---|---|---|
| D1 | Efeito cai na palavra (±0,25 s) | .claude/skills/audio/SKILL.md:26; knowledge/referencias/externas/ampulheta-primeira-guerra.md:20,37 | **SIM** | 9/9 eventos "word:" no início exato da palavra (som/events.json × voz/words.json). |
| D2 | Som nasce de uma lista de eventos da cena | knowledge/referencias/externas/fotorreal-por-codigo.md:39; studio/estilos/fotorreal-codigo/prompt.md:95; .claude/skills/audio/SKILL.md:26 | **SIM** | 12 eventos em 15 s (1 ambiente + 11), 48/min (fx_check, revisao.md:25). |
| D3 | Ambiente contínuo, que troca no corte; nunca silêncio | .claude/skills/audio/SKILL.md:27; knowledge/referencias/externas/ampulheta-primeira-guerra.md:19,21 | **PARCIAL** | 1 só leito para os 15 s (events.json, t=0). Nunca silêncio: stem de som entre −32 e −21 dB em cada segundo. Mas não troca nos 6 cortes (variação ≤ 1,2 dB). |
| D4 | Respiro de 1,5–2,5 s depois de frase forte, com fundo ~10 dB abaixo | .claude/skills/audio/SKILL.md:19,20,55; knowledge/retention.md:11; knowledge/referencias/externas/ampulheta-primeira-guerra.md:18,19,25 | **SIM** | Respiros de 1,78 s e 1,74 s (words.json). Fundo no respiro 1 = −7,8 dB em relação à voz (Ampulheta: −9,6 dB). No respiro 2, o riser (13,55 s) fica +2,3 dB acima da voz. |
| D5 | Timbre Earshot como padrão do som | .claude/skills/audio/SKILL.md:29 | **NÃO** | som/ só tem events.json, scenes.json, sfx.wav, mix.wav; nenhum arquivo de Earshot. O timbre vem de lib/sound.js (sintetizado). |
| D6 | Música/fundo musical grave por emoção | .claude/skills/audio/SKILL.md:61; knowledge/referencias/externas/ampulheta-primeira-guerra.md:19; tecnicas-por-area.md:155 | **NÃO** | 0 música: mix = voz + efeitos + leito. |
| D7 | Movimento relevante tem som com a duração do movimento | channels/pt-br-historia/learnings.md:47 | **PARCIAL** | Pluma de 4,8 s e partículas 9,65–15 s têm só sons pontuais (whoosh 10,32 s, thud 11,54 s, riser 13,55 s). |
| D8 | Medir o que ele ouve: efeito−voz por evento + gates | .claude/skills/audio/SKILL.md:57; memória do usuário (…/memory/) feedback-measure-what-he-hears.md:17 | **SIM** | fx_check PASS (voz/resto 12,8 dB, revisao.md:26). Medido aqui: efeito+leito−voz por evento, mediana −5,7 dB; só "você" (+7,1 dB) passa da voz. |
| D9 | Mix conferido em alto-falante de celular | tecnicas-por-area.md:158 | **SIM** | 19,1 dB palavra/resto em 300–4000 Hz (revisao.md:28). |

### E. Processo de revisão

| # | Técnica | Fonte (arquivo:linha) | Aplicada? | Evidência / número |
|---|---|---|---|---|
| E1 | Passe do tédio (trecho sem evento visual) | .claude/skills/video/SKILL.md:33; tecnicas-por-area.md:137 | **PARCIAL** | Feito com limite de > 5 s (revisao.md:30), que é a régua do corpo. A régua da intro é ≤ 2 s (A11). |
| E2 | Stills revisados antes do render | studio/estilos/fotorreal-codigo/prompt.md:44; .claude/skills/estilo/SKILL.md:33 | **SIM** | 3 rodadas de stills (revisao.md:10-14). |
| E3 | Vídeo novo ao lado da régua antes da nota | .claude/skills/estilo/SKILL.md:34 | **PARCIAL** | Comparação com v1-estatico.mp4 só de defeitos de textura, luz e modelo (revisao.md:31). Movimento não foi comparado. |

## 4. A cadeia do fluxo: o que deveria alimentar o 15 s e onde pulou

`video/SKILL.md` = `.claude/skills/video/SKILL.md`; `estilo` = `.claude/skills/estilo/SKILL.md`; `mapa` = `.claude/skills/video/etapas/mapa-de-cenas.md`.

| Etapa (video/SKILL.md) | O que ela manda para o 15 s (fonte:linha) | Seguida? | Evidência |
|---|---|---|---|
| 1 Pesquisa | Ritmo medido das referências do tema | SIM | Steve Cooper 11,7 cortes/min no 1º minuto (research.md:58); nosso 15 s tem 24,0 (A10). |
| 2 Embalagem | 1º quadro confirma a thumb (video/SKILL.md:15; mapa:23) | SIM | A1. Texto da thumb ("OLHE PARA SI", seta) não entra no vídeo, como previsto. |
| 3 Roteiro | `script.md:7` define 8 batidas visuais para CENA 01. `roteiro/SKILL.md:43,44,52` e `hooks.md:6,12` mandam esforço visível, relance épico, amostra 3D variada e pergunta dentro do gancho | PARCIAL | O roteiro empurrou prova, relance e pergunta para CENA 02 (00:14) e CENA 03 (00:25) (script.md:10,13; structure.md:42). O 15 s termina em 15,00 s: A4, A6, A7 ficam de fora por posição, não por esquecimento. |
| 4 Estilo | `fotorreal-codigo/prompt.md:33,92`: câmera de operador/trilho suave, aceleração limitada; `:18,111`: fraco com cena agitada | SIM, e é a origem da câmera lenta | A câmera lenta (B1) é o que o prompt do estilo pede. O fluxo tem duas réguas de câmera: lenta e física (prompt.md:33,92) e viagem contínua (`estilo:45`, `mapa:27`, ampulheta-segunda-guerra.md:12,21). Nenhuma regra diz qual vale quando conflitam. |
| 5 15 s | `estilo:29`: "O trabalho novo tem pelo menos o mesmo entorno, movimento e som" da régua | NÃO | Régua 3,10 %/s; 15s.mp4 1,69 %/s (C11). A régua aprovada era um plano contínuo; a versão final trocou por 7 planos de câmera mais lenta. |
| 5 15 s | `estilo:31`: lista do 15 s (promessa em 5 s, protagonista, prova 3D até 0:30, evento ≤ 2 s, escalas, close/aberto) | PARCIAL | Cumpriu promessa, protagonista, escalas. Evento ≤ 2 s só nos cortes (A11). Esta lista **não cita** viagem contínua da câmera, vida própria da tomada, variação de material nem texto na tela: essas técnicas estão no "Ofício de movimento" (`estilo:38–45`) e no mapa (etapa 7), e a decupagem não as usa. |
| 5 15 s | `video/SKILL.md:26`: mapa de cenas é a etapa 7, depois do 15 s | NÃO se aplica | Sem `mapa.md` nem quadros parados aprovados (mapa:32–35) para o 15 s. A `decupagem.md` fez o papel do mapa e só cita ritmo e escalas (decupagem.md:7). |
| 5 15 s | `estilo:34`: gates = `render_check` + `fx_check`, "ao lado da régua" | PARCIAL | Os dois gates deram PASS, e nenhum mede movimento (`render_check` mede só quadro congelado > 3 s). A régua entrou na revisão só para defeitos de textura, luz e modelo (revisao.md:31). |
| 14 Revisão | `video/SKILL.md:33`: passe do tédio (> 5 s sem evento) e teste sem som/distração | PARCIAL | O passe usou 5 s (revisao.md:30), limite do corpo; o da intro é ≤ 2 s (`mapa:18`, `estilo:31`). Resultado "PASS, maior plano 2,85 s" vale por construção. Distração não testada (A15). |

**Onde a cadeia pulou, em ordem de efeito:**
1. **Régua de movimento nunca medida.** `estilo:29` pede movimento igual ou maior que a régua; ninguém mediu. O 15 s final ficou 45% abaixo da régua do próprio estilo.
2. **Lista do 15 s incompleta.** `estilo:31` resume o 15 s sem as técnicas de câmera viajante, vida própria, material variado e texto, que vivem em `estilo:38–45` e no mapa (depois do 15 s).
3. **Gate com limiar de outra etapa.** O passe do tédio de 5 s aprova o que a regra da intro (≤ 2 s) reprovaria em 3 planos.
4. **Duas réguas de câmera sem desempate** (prompt do estilo vs. referências do usuário).

## 5. As 5 técnicas ausentes de maior peso

Critério de peso (meu, declarado): número de fontes independentes do fluxo que citam a técnica, mais marca "usuário" com data, mais proximidade com a queixa de hoje (animação lerda, sem técnica). Só entram linhas "NÃO" da tabela. Nenhuma técnica nova.

| # | Técnica ausente | Fonte | Peso na própria referência | Nosso 15 s |
|---|---|---|---|---|
| 1 | **Câmera viajando contínua** (B1; B2 junto) | `ampulheta-segunda-guerra.md:12,21`; `deconstructed-coliseu.md:11,20`; `estilo:45`; `mapa:27,28`; memória `feedback-motion-and-turnaround.md:11` | 5 fontes. A memória diz que foi o que mais prendeu o usuário nos ~10 estilos (2026-11-22). Régua de qualidade citada por ele (`ampulheta-segunda-guerra.md:4`) | 1,49 %/s contra 9,09 (Ampulheta), 11,78 (Coliseu), 15,55 (Âncora low-poly) |
| 2 | **Cena inteira viva, não efeito sutil** (C4; C1 junto) | `channels/pt-br-historia/learnings.md:36,41`; memória `feedback-collage-ceiling.md:8,11`; `ampulheta-segunda-guerra.md:13` | Regra 2 do canal (usuário, 2026-11-22). A memória registra que ambiente sutil "não conta como movimento" | 1,69 %/s; P2 com 1,9% dos pixels em movimento próprio |
| 3 | **Variar o tipo de material na tela** (C5; texto/rótulo C6 junto) | `tecnicas-por-area.md:149` (8 citações de vídeo); `mapa-de-cenas.md:18`; `ampulheta-primeira-guerra.md:10,31`; `history-in-bold-mussolini.md:14` | A Ampulheta abre com mapa → retratos → telegramas nos primeiros 12 s e rótulo lugar+data | 7/7 planos na mesma sala 3D; 0 texto, 0 mapa, 0 documento |
| 4 | **Loop aberto: pergunta concreta** (A4) | `hooks.md:6,10`; `retention.md:4`; `tecnicas-por-area.md:115` (7 citações); `ampulheta-primeira-guerra.md:11` | Uma das 3 funções do gancho (`hooks.md:4–6`); Ampulheta faz 3 perguntas em 0:12–0:30. Só 4 de 17 breakouts PT têm pergunta nos 30 s (diagnostico-gancho.md §2), então não é uniforme | 0 pergunta; a 1ª está em 00:25 do roteiro (script.md:13) |
| 5 | **Esforço visível / prova na tela** (A6; relance épico A7 junto) | `hooks.md:12`; `roteiro/SKILL.md:43,44`; `mapa:10,11`; `tecnicas-por-area.md:117,118` | 4 citações de vídeo para esforço e 3 para o relance; 12 de 17 breakouts abrem com número (diagnostico-gancho.md §2) | 0 número, 0 selo, 0 documento; previsto para 00:14 em diante (script.md:10) |

Fora do top 5 e também ausentes: corte J/L (B12), Earshot (D5), música (D6), vinheta acima do teto (C10), legenda em pergunta (C7).

## 6. Observações de método e de erro

- O `diagnostico-gancho.md` cita `retention.md:27,29,34`. As linhas reais são 5 (variedade visual), 7 (especificidade) e 12 (visual sincronizado). O arquivo tem 29 linhas; a linha 34 não existe. As outras citações conferidas daquele diagnóstico (`hooks.md`, `ampulheta-*.md`, `history-in-bold-mussolini.md:7`) batem.
- "Aplicada" por texto da decupagem ou da revisão só vale quando conferi no vídeo, no código ou em medida. O que ficou como julgamento visual sem métrica está dito na linha (A1).
- A pluma e as partículas começarem antes das palavras (A14) vem do código (`scene.js:1793,1809`) e bate com `decupagem.md`, que as põe "em 10,32 s" e "em 11,54 s"; o código as inicia antes.
- Não editei nenhum outro arquivo e não fiz commit. Arquivos de apoio da medição: `scratchpad/medir_mov.py` e `scratchpad/m/*.json`.
