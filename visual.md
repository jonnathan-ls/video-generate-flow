# Visual

> Texto recortado literalmente das fontes antigas (repositório e memória), sem reescrita. Cada bloco traz `origem:`. Só os caminhos de código foram trocados pelos novos (`pipeline/…` e `studio/…` → `tools/…`; tabela no `tools.md`). Montado em 2026-12-13.
> Fonte e porquê das regras desta etapa: seção `## Visual` do `referencias.md` (ler só a sua, com `grep -n "^## "`).

## O que é / quando entra

### Estilo (produção visual)
> origem: .claude/skills/estilo/SKILL.md §Estilo (produção visual)

- descrição: Faz cenas 3D por código (three.js, ou Blender no Fotorreal) num estilo aprovado do catálogo - Low-Poly, Paper Pop-Up, Ink and Toon, Soft Clay, Diorama, Shadow Box, Pencil Sketch, Voxel, Spotlight Stage, Cartum sobre mapa, Fotorreal, Fotorreal em código  - a partir do prompt inteiro e da base aprovada em tools/estilos/<estilo>. Use para quadros do mapa de cenas, 1ª parte do vídeo e demais blocos.

O **prompt inteiro do estilo** é o centro da produção visual. Esta skill só diz como usá-lo.

| Estilo | Pasta (prompt + base) | Régua com som |
|---|---|---|
| Low-Poly | `tools/estilos/lowpoly/` | `tools/midia/catalogo/15s/ps_lowpoly.mp4` |
| Paper Pop-Up | `tools/estilos/popup/` | `tools/midia/catalogo/15s/ps_popup.mp4` |
| Ink and Toon | `tools/estilos/inktoon/` | `tools/midia/catalogo/15s/ps_inktoon.mp4` |
| Soft Clay | `tools/estilos/softclay/` | `tools/midia/catalogo/15s/ps_softclay.mp4` |
| Diorama | `tools/estilos/diorama/` | `tools/midia/catalogo/15s/diorama.mp4` |
| Shadow Box | `tools/estilos/shadowbox/` | `tools/midia/catalogo/15s/titanic_shadowbox.mp4` |
| Pencil Sketch | `tools/estilos/pencil/` | `tools/midia/catalogo/15s/titanic_pencil.mp4` |
| Voxel (encher o quadro: sobrou fundo vazio na régua) | `tools/estilos/voxel/` | `tools/midia/catalogo/15s/titanic_voxel.mp4` |
| Spotlight Stage | `tools/estilos/spotlight/` | `tools/midia/catalogo/15s/titanic_spot.mp4` |
| Cartum sobre mapa (mapa aquarelado + bonecos de feltro) | `tools/estilos/cartum/` | `tools/midia/catalogo/15s/cartum_berlim.mp4` |
| Fotorreal (Blender + Cycles na GPU; render lento, minutos por tomada) | `tools/estilos/fotorreal/` | `tools/midia/catalogo/15s/blender_fotorreal.mp4` |
| Fotorreal em código (three.js na GPU com GI, PBR orgânico e bokeh óptico; sem pelo fio a fio — usuário, 2026-12-04) | `tools/estilos/fotorreal-codigo/` | `tools/midia/catalogo/15s/fotorreal_codigo_cao.mp4` |
| Nimel Híbrido (caderno naturalista vivo em código + recortes de vídeo real 16:9 com camadas/2.5D; estilo do vídeo `o-olhar-deles` — usuário, 2026-12-06, 2026-12-07) | `tools/estilos/nimel-hibrido/` | `tools/midia/catalogo/nimel-parte1-v8-motor.mp4` |
| Editorial Claro (legado substituído por `nimel-hibrido` no Nimel — usuário, 2026-12-07) | `tools/estilos/editorial-claro/` | histórico |

### Mapa de cenas e materiais (etapa 3 — antes do 1º render; usuário, 2026-12-05, 2026-12-06)
> origem: .claude/skills/video/etapas/mapa-de-cenas.md §Mapa de cenas e materiais (etapa 3 — antes do 1º render; usuário, 2026-12-05, 2026-12-06)

Origem do método: fluxo de edição de Lucas Leite (ref: W7E7Ln0z6aY; github.com/LeiteZ/fluxo-de-edicao, MIT, guias `etapa-motion-mapa` e `etapa-assets`), adaptado a documentário sem rosto em 3D por código.
**Por quê:** mudar o plano aqui custa uma conversa; depois do render, custa um bloco inteiro.

### Escolha de estilo por vídeo
> origem: studio/escolha-estilo/README.md §Escolha de estilo por vídeo

Mostra ao usuário os melhores estilos para o roteiro aprovado e as cenas reais do vídeo (etapa 3, quando o `brief.md` ainda não tem `estilo:`, depois do roteiro e antes do mapa de cenas e da 1ª parte do vídeo; usuário, 2026-12-04, 2026-12-05, 2026-12-06), com imagem, para ele escolher. Entram os estilos aprovados aqui (`tools/estilos/`) e os 99 do Lemo-Opuscar (github.com/lemomo-ai/lemo-opuscar).

### Física real nas cenas (Rapier)
> origem: studio/fisica/README.md §Física real nas cenas (Rapier)

Aprovada pelo usuário em 2026-11-25 (prédio desabando, `../ai-youtube-channel-arquivo/lab/predio-fisica`, vídeo `out/predio_desabando.mp4`).
Roda na CPU uma vez por cena (o prédio: 1,3–1,5 s); o render continua na GPU.

**Quando usar:** desabamento, explosão que espalha coisas, pilha que cai, objetos atirados, dominó. Movimento que a física
faria melhor que uma curva desenhada à mão. Não usar para câmera, texto ou movimento de personagem.

### project-visual-quality-bar
> origem: memória/project-visual-quality-bar.md (project)

- descrição: The user's visual quality reference (Ampulheta motion graphics), the old-kit approaches they liked, and the clean-room reuse strategy agreed for kit-flow-generate
Quality bar = professional motion graphics like the Ampulheta channel (@ampulheta_ac). The user has analysis videos of it in ~/projects/kit-flow-generate/temp/research/ (videos, transcripts, ampulheta-longform). Claude-made motion graphics (Remotion, HyperFrames) are what motivated the user to retry AI video.

Old-kit approaches the user liked: collage (kit-director-de-collage + Google Flow), prompt styles (kit-style-video-prompts), and the "video approach with Claude Fable" kit (kit-motion-graphics-com-fable-5). Everything there is publicly available material; the user considers Remotion free for them (individual).

Reuse strategy (2026-11-19): clean-room. The old repo is a quarry of ideas and evidence, never copied wholesale. Small utilities enter only after review + our own test; rules are never copied, only re-derived from evidence. Prove quality on a short vertical slice compared against the Ampulheta reference before scaling to 50–75 min. Choose style and engine by a side-by-side bake-off.

**Why:** the old flow was built through endless iterations with a weak LLM (Titanic opening reached v11 and was never approved). **How to apply:** see [[feedback-niche-priorities]]; triage report at research/kit-triage/triage-report.md.

**Brand decided 2026-11-19:** channel "Lacre", identity family "Selo L" = REAL wax seal image from Flow (chroma-keyed) + serif wordmark in code. User rejected code-drawn seals ("parece uma borra") — rule: realism/texture elements come from Flow; code is for typography, maps, layout. Final files in media/pt-br-historia/brand/final/. Channel NOT yet created on YouTube (needs explicit user authorization). Sketch gallery + comparison pages were published as private artifacts because SendUserFile images did not show in the user's chat (Remote Control).

### project-vietna-video-state
> origem: memória/project-vietna-video-state.md (project)

- descrição: Estado da produção do vídeo Guerra do Vietnã (canal Lacre) em Low-Poly: régua aprovada, blocos, onde retomar
Publicado em 2026-11-24. Histórico da produção em `_arquivo/refatoracao-2026-11-24/ESTADO-vietna-ate-2026-11-24.md`; motor de blocos em `channels/pt-br-historia/videos/2026-11-19-guerra-do-vietna/cenas/_motor`. Fatos antigos abaixo valem só como história.

Desde 2026-11-22 o vídeo do Vietnã é feito em Low-Poly three.js (colagem/Flow abandonados, arquivados em `_arquivo/`).

- Régua: gancho 15 s `ps_lowpoly` + âncora 60 s `lab/vietna-ancora-v2/` (nota 9 na imagem do usuário, som por objeto).
- Blocos B01–B08 copiam a pasta da âncora para `lab/vietna-blocos/<ID>/`; quadros vão para `media/pt-br-historia/vietna/render_v2/stills/<ID>/` (página de produção ao vivo).
- Usuário quer parar antes do render final de todos os blocos e dar o ok.
- Estado detalhado e próximo passo: `ESTADO.md` na raiz e `lab/vietna-blocos/medicao.md`.

**Why:** o usuário retoma em chat novo; o estado vive em ESTADO.md + git ([[feedback-session-per-lot]]).
**How to apply:** vídeo novo começa pela skill `video` (lê ESTADO.md e a pasta do vídeo); acompanhamento do Vietnã está em ESTADO.md.

## Especificações (como fazer)

### Passos
> origem: .claude/skills/estilo/SKILL.md §Passos

0. **Vídeo com `estilo:` já preenchido no `brief.md`** (ex.: `nimel-hibrido`) pula a avaliação do catálogo e vai direto ao passo 1 (ref: 659t-D3e0Z0 3:09; 1S0mNJ9Mskc 5:14; usuário, 2026-12-06, 2026-12-07). Luz lateral de janela e variedade de planos vêm de R2_V8Fe5-_A 1:51, 4:36. Para refinar o estilo com assinatura própria sem copiar um único canal, consultar micro-referências recortadas de 2–5 s e pranchas visuais anotadas com o que o usuário gostou e não gostou em `channels/<canal>/referencias-curtas/` (ref: 81Wyc063P3w 3:23, 3:48, 4:17; usuário, 2026-12-07). **Estilo ainda não escolhido?** Primeiro a página de escolha (`tools/escolha-estilo/README.md`), feita **depois** do roteiro aprovado contra as cenas reais e antes do mapa de cenas e da 1ª parte do vídeo (usuário, 2026-12-04, 2026-12-05). Estilo do Opuscar escolhido: escrever/adaptar o `prompt.md`, produzir a 1ª parte real do vídeo com todas as técnicas (substitui o antigo teste isolado de 15 s — usuário, 2026-12-05: "tira essa porra dessa etapa de 15 segundos. O ponto é o primeiro render de visualização já é tipo a primeira parte do vídeo em si") e, aprovado, criar `tools/estilos/<id>/`, salvar a amostra de catálogo em `tools/midia/catalogo/15s/`, atualizar `knowledge/referencias/estilos.md` (ref: knowledge/referencias/estilos.md; usuário, 2026-12-05).
1. **Leia `prompt.md` do estilo inteiro.** Não resuma. Não leia o prompt nem a base de outro estilo (contamina a cena).
2. **Copie `base/`** para a pasta do trabalho (a pasta `cenas/` do vídeo) e escreva a cena sobre ela. Nunca parta de motor antigo nem de cena de outro estilo (usuário, 2026-11-22).
3. **Assista à régua com som** (e, na etapa 4 de render dos demais blocos, à `1ª parte` aprovada do próprio vídeo — usuário, 2026-11-22, 2026-12-05). O trabalho novo tem pelo menos o mesmo entorno (cenário até o horizonte), movimento (medido por `movimento_check.py` contra as referências do usuário: Ampulheta 9,04 %/s, Coliseu 12,28 %/s e piso por plano ≥ 3,10 %/s — ref: knowledge/referencias/externas/ampulheta-segunda-guerra.md; knowledge/referencias/externas/deconstructed-coliseu.md; usuário, 2026-11-22, 2026-12-05) e som.
4. **Leia as decisões anteriores e monte o brief curto:** ler `packaging.md` (título e conceito da thumb escolhida), `script.md` (gancho/cenas reais), `research.md` (público e expectativas visuais), `mapa.md` (sempre pronto antes do 1º render — usuário, 2026-12-05) e a `1ª parte` aprovada (na etapa 4) (usuário, 2026-12-04, 2026-12-05). Narração com tempo por palavra e tabela tempo → câmera → o que se move → som → palavra. Quem decide a arte é o Opus (usuário, 2026-11-22; ref: knowledge/referencias/estilos.md).
   - **Na 1ª parte do vídeo (etapa 3 — 1º bloco real, sem deixar nenhuma técnica para depois; usuário, 2026-12-05, 2026-12-06):** confirmar a promessa visual da thumb de `packaging.md` nos primeiros 5 s (entendível sem som, sem ficar parado nela), manter o protagonista atuando em cena viva (efeito sutil de ambiente não conta — usuário, 2026-11-22, 2026-12-05), câmera viajando contínua no nível das referências (sem frear a zero em cada plano — ref: knowledge/referencias/externas/ampulheta-segunda-guerra.md; knowledge/referencias/externas/deconstructed-coliseu.md), variar tipo de material (3D, dados/gráficos, selos/provas, texto curto na tela e legenda queimada nas perguntas do gancho — ref: knowledge/referencias/externas/ampulheta-primeira-guerra.md; knowledge/referencias/externas/history-in-bold-mussolini.md), exibir prova/amostra visual 3D variada + relance épico até 0:30, manter ritmo intenso de evento visual a cada ≤ 2 s no 1º minuto (≤ 5 s no corpo), variar escalas/enquadramento pela emoção e renderizar/polir a 1ª parte com o maior capricho (ref: 5zu8s38ZwtQ 0:47, 7:28; eRWyf-oDdCI 3:50, 4:32, 13:34, 21:58; TOHQXdCAo5k 2:08, 9:22, 9:35; igk3kvNQRVQ 12:10; PIjeg7mAF4g 6:57, 17:55; 4wMc7C1vVeo 21:01; SXN9SMLWLzw 77:42).
5. **Som é parte da cena** (`lib/sound.js` da base + Earshot + música por emoção + cortes J/L; ref: PIjeg7mAF4g 12:04, 19:07; usuário, 2026-11-19, 2026-11-25): cada coisa visível que se mexe soa no tempo da imagem. Regras na skill `audio`.
6. **Quadros de teste e prévia de movimento**, depois vídeo final e som (comandos no topo de `base/render.mjs`; GPU: Chrome com Vulkan + `h264_nvenc`). Antes do render final, gerar folha com 1 quadro por plano e rodar `movimento_check.py` em prévia baixa (usuário, 2026-12-05).
7. **Gates obrigatórios:** `python3 tools/travas/render_check.py <mp4> --dur <s>`, `fx_check` (skill `audio`) e `python3 tools/travas/movimento_check.py <mp4> --intro 60` (mede fluxo óptico % da largura/s total e por plano, planos parados e passe do tédio da intro ≤ 2 s — ref: knowledge/referencias/externas/ampulheta-segunda-guerra.md; knowledge/referencias/externas/deconstructed-coliseu.md; TOHQXdCAo5k 9:22; usuário, 2026-12-05). Não confiar só em % de movimento: confirmar no olho cena viva e sem fundo repetido (ref: knowledge/referencias/README.md). Ponha o vídeo na página **ao lado da régua** e peça a nota (usuário, 2026-11-22).

### Ofício de movimento (vale para todo estilo; o prompt do estilo manda no visual)
> origem: .claude/skills/estilo/SKILL.md §Ofício de movimento (vale para todo estilo; o prompt do estilo manda no visual)

Base: fluxo de Lucas Leite (ref: W7E7Ln0z6aY; github.com/LeiteZ/fluxo-de-edicao, MIT), conferido com o kit `K` da base.
- **Hierarquia de velocidade:** elemento entra em ~0,5 s e sai mais rápido (~0,25 s, um movimento só); a câmera anda devagar por baixo (1,5–3,5 s por movimento). O contraste é o que dá fluidez (ref: W7E7Ln0z6aY).
- **Câmera sem engasgo:** para um plano contínuo use `K.path` (passa pelas chaves sem parar); `K.track` freia em cada chave e, encadeado, faz a câmera parar e recomeçar. Aproximação (com freio) e deriva lenta (linear) são **camadas separadas somadas** (dois grupos aninhados ou duas trilhas), nunca uma depois da outra (ref: W7E7Ln0z6aY).
- **Ponto focal e um protagonista por vez:** um foco claro no centro ou terços, isolado do fundo com luz, cor ou desfoque; guiar o olhar por movimento; o resto deriva na periferia; manter o foco no mesmo lugar em cortes/zooms (se mudar de posição, usar transição mais lenta ou segurar o plano) (ref: PIjeg7mAF4g 9:46, 10:28, 10:47, 13:14; W7E7Ln0z6aY).
- **Cortes e transições:** preferir corte seco; usar corte J/L (ambiente ou ação sonora entra ~0,5 s antes ou continua após o corte) e *match cut* para suavizar saltos de lugar/tempo (ref: PIjeg7mAF4g 12:04).
- **Luz e cor para clima:** dentro da paleta do estilo, ajustar iluminação e temperatura de cor pelo clima emocional da cena (fria/fechada para tensão, quente/aberta para alívio) (ref: o4yf_v6vBDA 8:34).
- **Entrada na palavra:** o que representa uma palavra entra no tempo dela (`words.json`), não em intervalo fixo (usuário, 2026-11-28). Placa fica 1–1,5 s depois da última palavra (ref: W7E7Ln0z6aY).
- **Troca de lugar e transições que se transformam (morphing):** o que sai acelera, o que entra chega na mesma direção e freia; a chegada nunca para seco, nenhum elemento em tela fica 100% estático esperando a fala terminar (manter deriva ou crescimento sutil contínuo) e, sempre que possível, um cartão ou quadro lateral se transforma na próxima composição em vez de sumir em corte seco (ref: W7E7Ln0z6aY; 81Wyc063P3w 6:40, 7:13, 7:26; usuário, 2026-12-07).
- **Camadas reais com ferramentas locais na GPU:** nunca resolver cena híbrida ou de arquivo de forma chapada quando houver sujeito claro — usar recorte sem fundo (`recorte.py` BEN2 ou `objeto.py` SAM 2.1) para passar texto ou traço por trás da figura, mapa de profundidade (`profundidade.py` Depth Anything V2) para relevo 2.5D e detecção de rosto/corpo (`rostos.py` YuNet + ViTPose++) para foco sem cortar o sujeito (ref: 5w1MaQHh-xc 3:50, 5:13, 6:43, 7:26; 81Wyc063P3w 9:47, 10:12; usuário, 2026-12-07).
- **Direção visual das referências externas:** panorama maior que a tela para a câmera viajar sem corte, paleta por bloco (noite/dia/neve/fogo), líderes reconhecíveis por silhueta e animação pequena contínua em cada objeto (ref: knowledge/referencias/externas/ampulheta-segunda-guerra.md); câmera que entra/desce/atravessa para explicar mecanismo, medidas e comparação de escala com objeto conhecido, gente/animais de longe sem close de rosto ou passada (ref: knowledge/referencias/externas/deconstructed-coliseu.md); protagonista visual recorrente e tomada nova sem repetir fundo (ref: knowledge/referencias/externas/history-in-bold-mussolini.md).

#### Física real (desabar, explodir, espalhar, pilha que cai)
Aprovada em 2026-11-25 (usuário, 2026-11-25; prédio desabando). Ler `tools/fisica/README.md` quando a cena tiver coisa caindo, quebrando ou sendo atirada: grava a física uma vez (`fisica.mjs`, modelo `exemplos/predio.mjs`), o estilo desenha as peças do seu jeito e toca a gravação (`FISICA.posar`), e as pancadas viram som (`FISICA.sons`, já com descrição para o Earshot).

#### Zoom em foto de arquivo
- `rostos.py` dá onde está cada rosto (olhe a prévia e escolha pelo número; o foco automático é só o maior rosto).
- **Nunca mostrar a borda da foto:** o deslocamento é limitado pela margem da escala (ref: W7E7Ln0z6aY; github.com/LeiteZ/fluxo-de-edicao).
- Um movimento emenda no outro sem a velocidade chegar a zero; dois zooms ao mesmo tempo na mesma camada brigam.

### Vídeo inteiro: motor de blocos (Low-Poly; os outros estilos seguem o mesmo desenho)
> origem: .claude/skills/estilo/SKILL.md §Vídeo inteiro: motor de blocos (Low-Poly; os outros estilos seguem o mesmo desenho)

O motor de blocos do Vietnã está em `tools/estilos/lowpoly/motor-blocos/` (kit `lib/lowpoly.js`). Vídeo novo: copie `motor-blocos/` para `cenas/_motor/` do vídeo novo e `tools/estilos/lowpoly/base/vendor/` para `cenas/_motor/vendor/`; cada bloco é `cenas/<ID>/style.js` (`L.style({base, RESP, TS, lights, sea, build, keys, sound})`).
- **Respiros** em `RESP` `{s0: at−0,6, s1: at+d, d, at}`: meio-termo de `1,5–2,5 s` após frases fortes (`3–4 s` só em viradas grandes; evitar 4–6 s; usuário, 2026-11-28). A cena desacelera, nunca para; a troca de lugar (`TS`) acompanha o final do respiro. Depois de respiros, tempo real = tempo da cena + soma dos `d` anteriores.
- Fechar um bloco: `bash cenas/_motor/bloco.sh <ID>` (som → timbre Earshot → mix → vídeo em trechos de 5 s com cache → gates). Ajuste: `--redo 30-36` refaz só aquele intervalo; `--so-som` troca só o áudio. Voz do bloco: `cenas/_motor/voz_bloco.py`. Tempos em `knowledge/tempos.md`.
- Cartão de capítulo (`L.chapterCard`; usuário, 2026-11-28): só o nome do capítulo (sem "Parte 1/2/3"), curto (`1,5–2,5 s`), **sem narração do título** — apenas batida/transição sonora curta entrando direto na próxima frase.
- Armadilhas do kit: variáveis usadas em `sound()` ficam no topo do módulo; `personGeo` mede 0,37 (falante em close: escala 4–4,6); `carGeo()` é Object3D (posicione direto); placas `flag()` leem de +z (câmera de −z: `rotation.y = Math.PI`); `paperSheet` é dupla face.

### Mapa de cenas
> origem: .claude/skills/video/etapas/mapa-de-cenas.md §Mapa de cenas

Parte do roteiro aprovado (`script.md`, marcas `[CENA ...]`), de `packaging.md` (título e conceito da thumb escolhida — ref: 5zu8s38ZwtQ 0:47; igk3kvNQRVQ 12:10), de `research.md` (ritmo medido, capas do nicho e comentários do público — ref: -G34rwQFWcI 6:52), da persona (seção "Público" do `brief.md`, para calibrar edição e clareza visual — ref: PIjeg7mAF4g 0:35; iUNQyMGAx8s 11:57; SXN9SMLWLzw 51:53), do prompt inteiro do estilo escolhido e, para os blocos seguintes, da `1ª parte` aprovada (régua visual e sonora do vídeo — usuário, 2026-11-22, 2026-12-05). O mapa da 1ª parte vem **antes** da voz e do 1º render, para que a 1ª visualização já traga todas as técnicas aplicadas (usuário, 2026-12-05: "O ponto é o primeiro render de visualização já é tipo a primeira parte do vídeo em si"): a palavra-gatilho é a do texto; na etapa de voz, o `words.json` dá o tempo exato de cada uma.
1. **Gancho primeiro, frase a frase.** Para cada frase do gancho: o que aparece, em que palavra entra, o que a câmera faz, o que soa. O gancho pesa mais na retenção e recebe o maior cuidado; o corpo pode ir por cena (ref: SXN9SMLWLzw 72:30, 77:42, 80:25; eRWyf-oDdCI 22:13; DmIvnjYkmn4 7:15; TOHQXdCAo5k 9:41; usuário, 2026-11-28). Prever na intro:
   - **Autoplay sem som (0–5 s):** mostrar visualmente o assunto da thumb de modo entendível sem áudio (prévia muda no feed), mantendo esse tema dominante nas cenas da intro (ref: eRWyf-oDdCI 4:32; 5wvmDSMH9AM 10:35; 4wMc7C1vVeo 12:36).
   - **Prova e amostra visual até 0:30:** o documento real/prova de escala citado no roteiro aparecendo na tela + amostra variada dos melhores visuais 3D do vídeo (USP) (ref: 5zu8s38ZwtQ 3:56–5:36; eRWyf-oDdCI 13:34, 14:23, 21:58).
   - **Relance épico (Jenga) + superação:** relance de 1–2 s do momento mais épico sem revelar o desfecho e escalada que supera a expectativa ainda na intro (ref: 4wMc7C1vVeo 11:55; eRWyf-oDdCI 17:52; 5wvmDSMH9AM 12:20).
2. **Uma linha por cena** no `mapa.md` da pasta do vídeo (usuário, 2026-11-28; ref: PIjeg7mAF4g 4:26; SXN9SMLWLzw 72:30; ref: knowledge/referencias/externas/ampulheta-segunda-guerra.md):
   - **o que aparece** (mostrar o fato/ação acontecendo na tela em vez de contar — que prenda mesmo sem áudio — nascido *desta* fala; se serviria para qualquer vídeo, está fraca; ref: TOHQXdCAo5k 8:05);
   - **quando:** a palavra-gatilho de cada entrada importante (o elemento entra *na palavra*);
   - **como:** o que a câmera faz (intenção em palavras: "desce devagar até o porto"), o que se move por conta própria, qual é o ápice;
   - **batidas de som:** os momentos fortes, que viram eventos na etapa de som;
   - **material:** o que não dá para fazer em código (foto de arquivo, documento, mapa histórico), com o termo de busca.
3. **Duração, ritmo, ponto focal e câmera:** a cena dura a fala que ilustra. Nada parado por mais de ~3 s (usuário, 2026-11-19). No 1º minuto, evento visual a cada ~1,5–2 s; no corpo, evento visual/corte a cada **≤ 5 s**, alternando **5 escalas** (superaberto, aberto, médio, close, superclose) e tipos de material (cena 3D, mapa, documento, foto de arquivo) (ref: TOHQXdCAo5k 9:22, 9:35; 5zu8s38ZwtQ 7:17, 7:28; PIjeg7mAF4g 6:57, 7:49).
   - **Picos e vales de energia:** cada ciclo abre em alta energia (cortes rápidos) e cede para exploração mais calma (planos mais longos e pausas deliberadas) para respirar (ref: 5zu8s38ZwtQ 10:26; PIjeg7mAF4g 21:13).
   - **Ponto focal:** um foco claro no centro ou terços, isolado do fundo por luz, cor ou desfoque; guiar o olhar por movimento; manter o foco no mesmo lugar em cortes/zooms (se mudar de posição, usar transição mais lenta ou segurar o plano) (ref: PIjeg7mAF4g 9:46, 10:28, 10:47, 13:14).
   - **Câmera para emoção e clareza:** close para intimidade, plano aberto/aéreo para escala ou isolamento, zoom lento para tensão, corte rápido para perto para urgência, câmera firme e plano aberto dividindo explicações complexas em etapas curtas que antecipam a dúvida (ref: PIjeg7mAF4g 17:55; 4wMc7C1vVeo 21:01; JrtiBIx59do 10:39).
  - _(linha repetida omitida; está em .claude/skills/estilo/SKILL.md §Ofício de movimento (vale para todo estilo; o prompt do estilo manda no visual))_
   - **Thumb e intro têm papéis separados (alinhados à promessa):** a thumb para a rolagem (gerada no Flow após o vídeo) e o 1º quadro confirma a promessa visual da thumb escolhida em `packaging.md` (mesmo foco/cores/composição ou cena coerente conforme definido lá) sem ficar parado nela (ref: 5zu8s38ZwtQ 0:47; igk3kvNQRVQ 12:10).
4. **Tempo de leitura:** placa ou texto na tela fica **1–1,5 s depois da última palavra** que ele acompanha (salvo corte ou cena seguinte que obrigue) (ref: W7E7Ln0z6aY; github.com/LeiteZ/fluxo-de-edicao).
5. **Viradas, clímax e fecho:** depois de cada revelação, a cena da próxima pergunta entra em 1–2 s (ref: SXN9SMLWLzw 66:10); reservar planos abertos / maior escala visual para o clímax e desfecho (ref: 4wMc7C1vVeo 23:12); a última cena retorna ao lugar/imagem da primeira evidenciando o contraste visual antes × depois (mudado) (ref: fdcJoPZKm9c 1:46).
6. **Direção visual das referências externas:**
   - Panorama maior que a tela para câmera viajar sem corte; paleta por bloco (noite, dia, neve, fogo) marcando mudança de tempo/lugar; personagens simples/líderes reconhecíveis por silhueta; animação pequena contínua em cada objeto + tools/dados/hora discretas (ref: knowledge/referencias/externas/ampulheta-segunda-guerra.md).
   - Cada pergunta da fala vira um movimento de câmera (entrar, descer, atravessar) que explica o mecanismo; medidas sobre a maquete e comparação de escala com objeto conhecido; pessoas/animais de longe, evitando close de rosto ou passada (ref: knowledge/referencias/externas/deconstructed-coliseu.md).
   - Manter protagonista visual recorrente quando a narrativa permitir (nunca substituir o sujeito principal por gráficos abstratos quando a história é sobre ele — ref: 4wMc7C1vVeo 13:25; knowledge/referencias/externas/history-in-bold-mussolini.md); cada tomada traz cena/enquadramento novo sem repetir fundo; data e nome pequenos no canto (texto grande só para número-chave) (usuário, learnings.md).
7. **Antes de mostrar, releia:** a energia combina com o ponto do vídeo? Estou repetindo a mesma entrada e o mesmo zoom em todas? Há um protagonista por vez? (ref: PIjeg7mAF4g 9:46, 21:13).

#### Aprovação do usuário (barata e visual)
- Para o gancho e as cenas-chave, faça os **quadros parados** do passo de painéis do prompt do estilo (um quadro por momento, já com o visual final). Para o resto, uma frase basta.
- Ponha numa página do app: quadro + 1 frase por cena, na ordem do vídeo. Mande o link pelo IP (`python3 tools/app/link.py <pagina>`).
- Fale das cenas pelo conteúdo ("a cena do porto"), nunca por código (usuário, 2026-11-24). Ele aprova, ajusta ou risca; grave a decisão no `mapa.md` sem perder o que já estava aprovado. Num vídeo longo, aprovar por trecho, começando pelo gancho.

### Materiais
> origem: .claude/skills/video/etapas/mapa-de-cenas.md §Materiais

1. Liste o que o mapa pede — cruzando com `research.md` (`## Dossiê de fontes`) e `packaging.md` (provas reais previstas para o vídeo ou para a thumb final; ref: igk3kvNQRVQ 10:24) — e confira primeiro o que já existe em `media/` (pode estar com outro nome).
2. **Quem resolve:**
   | Precisa de | Quem |
   |---|---|
   | maquete, veículo, mapa estilizado, placa, diagrama | o render, em código (não é material) |
   | foto ou filme de arquivo, documento, mapa histórico | Claude busca |
   | material sem acesso direto (acervo fechado, foto de família) | o usuário: pedir com o nome do arquivo esperado |
3. **Fontes de arquivo:** registrar cada item em `sources.md` (URL, data de acesso, o que mostra — ref: SXN9SMLWLzw 49:32).
4. **Mostrar:** uma folha de contato por rodada (opções lado a lado), descartando antes o que está claramente errado (época errada, marca d'água, recorte ruim). A primeira opção de cada item é a recomendação.
5. Foto de pessoa e objeto: `rostos.py` acha onde está cada rosto (para o zoom), `recorte.py` tira o fundo, `objeto.py` (SAM 2.1; ref: 5w1MaQHh-xc) recorta/rastreia objetos específicos e `profundidade.py` faz a foto virar 2.5D. Uso e tempos em `tools/visao/README.md`.
6. O que faltar: o render segue com um marcador visível no lugar e a lista do que falta vai ao usuário.

### Como fazer (Opus decide a arte — usuário, 2026-11-20, 2026-12-03)
> origem: studio/escolha-estilo/README.md §Como fazer (Opus decide a arte — usuário, 2026-11-20, 2026-12-03)

1. Leia **todas as decisões anteriores do vídeo** antes de abrir a lista (usuário, 2026-12-04):
   - `script.md` (roteiro aprovado, protagonista e cenas reais — usuário, 2026-12-04);
   - `packaging.md` (título escolhido e conceito visual da thumb: foco principal, composição, cores e emoção — ref: 5zu8s38ZwtQ 0:47; eRWyf-oDdCI 3:50, 4:32; igk3kvNQRVQ 12:10);
   - `research.md` (`## Modelo identificado` com capas do nicho, `## Referências estruturais` com comentários/expectativas do público e `## Lacunas e ângulo` — ref: -G34rwQFWcI 6:52; SXN9SMLWLzw 17:42; 0TolBiTrUg4 22:32);
   - `brief.md` (tema, ângulo, emoção principal e riscos — ref: 4wMc7C1vVeo 1:05, 2:02) e seções "Direção do vídeo" e "Público" do `brief.md` (persona, identidade e diferencial 3D — ref: iUNQyMGAx8s 11:57; BSx1r5kj_OE 10:32; 659t-D3e0Z0 6:37).
2. Rode `python3 tools/escolha-estilo/escolher.py lista`. Sai uma linha por estilo: id, nome, categoria, usos e o que o filme de demonstração faz.
3. **Avalie todos** (usuário, 2026-12-02: «dado todos os estilos… isso deveria fazer parte do flow»). Nada de pré-lista de 15.
   - Olhe a imagem de **cada** estilo (folhas de contato de `tools/midia/catalogo/nossos/*.jpg` e `tools/midia/catalogo/opuscar/*.jpg`). Nome e descrição sozinhos enganam.
   - **Coerência com a thumb e a 1ª cena (eliminatório):** o estilo precisa conseguir entregar a 1ª cena = promessa visual da thumb de `packaging.md` (mesmo foco/protagonista, clima e leitura imediata sem som em 0–5 s), sem ficar parado nela (ref: 5zu8s38ZwtQ 0:47; eRWyf-oDdCI 3:50, 4:32; TOHQXdCAo5k 2:08; 5wvmDSMH9AM 10:35; 4wMc7C1vVeo 12:36; igk3kvNQRVQ 12:10).
   - **Protagonista em cena e variedade visual do roteiro:** o estilo precisa manter o protagonista do roteiro em cena (nunca trocá-lo por gráficos/mapas abstratos quando o roteiro e os comentários de `research.md` pedem o sujeito vivo em foco — ref: 4wMc7C1vVeo 13:25; knowledge/referencias/externas/history-in-bold-mussolini.md), sustentar a variedade de planos/escalas e emoções do roteiro (close íntimo + plano aberto para explicação complexa — ref: PIjeg7mAF4g 6:57, 7:49, 17:55; 4wMc7C1vVeo 21:01; JrtiBIx59do 13:51), respeitar o clima emocional (ref: o4yf_v6vBDA 8:34; 1S0mNJ9Mskc 5:14) e sustentar a USP visual 3D já nos 30 s iniciais (ref: eRWyf-oDdCI 13:34, 21:58).
   - Avalie o movimento **com o material que este vídeo tem**, não com o da demonstração: estilo que na demo se move por filme e aqui teria só foto parada vira "PowerPoint" e não serve (usuário, 2026-11-22, 2026-12-02).
   - **Custo não ordena** (usuário, 2026-12-02: «não deve tomar vieses… porque tá aprovado no canal»): "pronto" ou "novo" aparece só como informação.
   - Grave `<pasta-do-video>/estilo-avaliacao.md` com todos (hoje 110), justificando eliminações e ordenação (usuário, 2026-12-02).
   - No ranking, campo opcional `nome` (português) para a página; o `cuidado` de quem põe foto real na cena avisa do risco de "PowerPoint" (usuário, 2026-11-22). Exemplo real: `tools/escolha-estilo/exemplos/estilo-avaliacao.md`.
4. Escreva `<pasta-do-video>/estilo-ranking.json` em ordem, do melhor para o pior:
   `{"video","tema","contexto","top":[{"id":"nosso:<id>"|"opuscar:<slug>","porque","cuidado"}]}`
   - `porque`: uma frase simples citando **como o estilo entrega a cena da thumb (1ª cena)** e mantém o protagonista e as cenas reais do roteiro em foco (ref: 5zu8s38ZwtQ 0:47; igk3kvNQRVQ 12:10; usuário, 2026-12-04).
   - `cuidado`: o risco — movimento (nada parado mais de 3 s; recorte sobre foto parada vira "PowerPoint" — usuário, 2026-11-19, 2026-11-22), desalinhamento com o protagonista/thumb ou incapacidade de close emocional (ref: igk3kvNQRVQ 12:10; PIjeg7mAF4g 17:55), tom errado para o tema.
5. Rode `python3 tools/escolha-estilo/escolher.py pagina <json>`. Ele gera a página e imprime o link pelo IP. O usuário responde no chat com o número.

### Se o escolhido for do Opuscar
> origem: studio/escolha-estilo/README.md §Se o escolhido for do Opuscar

- Caminho:
  1. Assistir ao filme deles (link no card).
  2. Adaptar/escrever o `prompt.md` do estilo para o nosso fluxo.
  3. Validar o estilo diretamente na **1ª parte real do vídeo** (1º bloco do roteiro aprovado, já com mapa de cenas e todas as técnicas — não existe mais etapa isolada de 15 s; usuário, 2026-12-05: "tira essa porra dessa etapa de 15 segundos. O ponto é o primeiro render de visualização já é tipo a primeira parte do vídeo em si").
  4. Após aprovação do usuário, o estilo vira `tools/estilos/<id>/`, entra em `NOSSOS` no `escolher.py` e ganha um quadro em `tools/midia/catalogo/nossos/`.

### Como funciona
> origem: studio/fisica/README.md §Como funciona

1. **Gravar** (`fisica.mjs`, Node): a cena descreve as peças (caixas) e o roteiro (o que quebra e quando). A simulação grava
   posição e giro de cada peça a 60 quadros/s e as **pancadas** (quando uma queda para de repente). Resultado: um JSON.
2. **Tocar** (`replay.js`, no navegador): o estilo desenha cada peça do seu jeito e só lê a gravação. Quadro t é determinístico:
   render por trechos e cache continuam valendo.
3. **Som:** `FISICA.sons(bake)` agrupa as pancadas em eventos (grave para peça grande, entulho para caco), com `som` para o
   Earshot. A cena chama `k.P(...)` e `k.ev(t, kind, nota, undefined, som)`.

### Na cena de um bloco (motor `_motor`)
> origem: studio/fisica/README.md §Na cena de um bloco (motor `_motor`)

1. `cenas/<ID>/fisica.mjs` importa `simular` de `tools/fisica/fisica.mjs` (caminho relativo) e grava `cenas/<ID>/bake.json`.
   Modelo: `exemplos/predio.mjs`. Rodar: `node cenas/<ID>/fisica.mjs cenas/<ID>/bake.json`.
2. No `style.js` da cena: `window.PRELOAD = [fetch('./bake.json').then(r => r.json()).then(b => (window.BAKE = b))]`.
   O `boot.js` já carrega o `replay.js` (`window.FISICA`).
3. `build`: um mesh por peça (`bake.pieces[i]`: `kind`, `size`, dados livres como `floor`, `colour`); `update(t)`: `FISICA.posar(BAKE, t, meshes)`;
   tremida: `FISICA.tremida(BAKE, t)`; poeira nas `marcas` e nas pancadas fortes (ver `../ai-youtube-channel-arquivo/lab/predio-fisica/style.js`).
4. Som: `for (const s of FISICA.sons(BAKE, { somGrande: '...', somPequeno: '...' })) { k.P(s.kind, T0 + s.t, { gain: s.gain, pan: s.pan }); k.ev(T0 + s.t, s.kind, s.nota, undefined, s.som); }`.

### API da gravação (`F` dentro de `montar` e do `roteiro`)
> origem: studio/fisica/README.md §API da gravação (`F` dentro de `montar` e do `roteiro`)

- `F.peca(kind, [l, a, p], [x, y, z], { density, friction, restitution, acordada, ...dados })`: caixa dinâmica; começa parada.
- `F.fixa([l, a, p], [x, y, z])`: obstáculo fixo (não gravado). Chão em y = 0 já existe (`chao: false` tira).
- `F.tira(p)`, `F.empurra(p, [vx, vy, vz], giro)`, `F.quebrar(p, { n, tam, alt, vel, sobe, giro })`, `F.acorda()`, `F.marca(nome, dados)`, `F.rnd()` (determinístico).
- `simular({ dur, fps = 60, sub = 4, seed, montar, roteiro: [{ t, fazer(F, t) }], saida, impacto: { queda, freio } })`.

### Medidas (prédio, 2026-11-25)
> origem: studio/fisica/README.md §Medidas (prédio, 2026-11-25)

- 389 peças, 475 pancadas, gravação 5,2 MB; o exemplo reproduz a gravação aprovada idêntica (diferença 0 m no último quadro).
- Pancada = velocidade de queda > 1,6 m/s que freia > 1,4 m/s num quadro (calibrado a olho e ouvido no prédio; provisório para outros materiais).

### Base Oficial — Nimel Híbrido (`tools/estilos/nimel-hibrido/`)
> origem: studio/estilos/nimel-hibrido/README.md §Base Oficial — Nimel Híbrido (`studio/estilos/nimel-hibrido/`)

Toda produção de vídeo do canal Nimel parte desta pasta oficial, copiando `base/` (`nimel_kit.js` e `render_nimel.mjs`) para `cenas/_motor/` do vídeo novo (usuário, 2026-11-22, 2026-12-07).

### O que a base entrega pronta
> origem: studio/estilos/nimel-hibrido/README.md §O que a base entrega pronta

- **Textura e movimento sereno:** papel algodão `#F2ECE0`, grade milimetrada calma e partículas suaves em meia velocidade, com margens fixas de 84 px e zero cabeçalho no topo (usuário, 2026-12-07).
- **Desenho e escrita ao vivo + zero congelado:** `inkPoly`, `inkSmooth`, `writeText`, `aliveDrift` (deriva sutil contínua para nada ficar 100% parado esperando a fala) e `morphRect` (transição em que um quadro lateral se transforma na próxima composição em vez de corte seco) (usuário, 2026-12-07; ref: 81Wyc063P3w 6:40, 7:26).
- **Camadas reais com GPU:** `drawSubjectCutout` (passa texto/traço atrás de figura recortada por `recorte.py` ou `objeto.py`) e `drawDepthParallax` (relevo 2.5D com mapa de `profundidade.py`), preparados por `tools/visao/prepara_hibrido.py` (ref: 5w1MaQHh-xc 5:13, 6:43; 81Wyc063P3w 9:47, 10:12).
- **Integração direta com a Mesa de Prévia ao Vivo (`mesa-edicao.html`):** ajustes de posição, tamanho e moldura feitos pelo usuário no navegador salvam `overrides.json` na pasta da cena e entram automaticamente no render GPU Vulkan + `h264_nvenc` (usuário, 2026-12-07; ref: 81Wyc063P3w 11:59).

### Estilo Editorial Claro (híbrido; estilo fixo do canal Nimel, definido em 2026-12-06)
> origem: studio/estilos/editorial-claro/README.md §Estilo Editorial Claro (híbrido; estilo fixo do canal Nimel, definido em 2026-12-06)

- **Prompt:** `prompt.md`, inteiro, sem resumo. É a direção visual e de som do estilo (usuário, 2026-12-06).
- **Origem:** documento estratégico do canal Nimel (usuário, 2026-12-06). Estética de revista científica moderna e documentário editorial (Vox / Kinfolk), longe do padrão dark com neon.
- **Paleta fixa:** fundo off-white quente `#F5F3EF` (papel matte, grid sutil), texto e traços grafite `#1C1C1E`, acento mel/caramelo `#C88A4B` (usuário, 2026-12-06).
- **Dois mundos sob a mesma paleta, alternando de forma contínua (usuário, 2026-12-06):**
  1. **Cenas naturalistas (real ou IA gratuita):** luz natural de janela, luz diurna limpa ou fim de tarde, ambientes minimalistas, tons neutros, estética de filme 35 mm. Sustentam emoção, ritmo e respiro visual. Luz lateral e planos variados vêm da análise de filmagem solo (ref: R2_V8Fe5-_A 4:36, 4:51, 1:51, 3:00).
  2. **Blocos gráficos e científicos (código na GPU):** dados minimalistas, anatomia comparada em traço fino, wireframes de neurociência, radares, linhas do tempo, plantas baixas de rotina, cartelas tipográficas e divisórias de capítulo sobre o off-white.
- **Material das cenas naturalistas:** clipe real de licença livre, quadro do Google Flow com profundidade 2.5D (`tools/visao/profundidade.py`) ou foto de arquivo; sem API paga (regra 3 do `CLAUDE.md`; usuário, 2026-11-20).
- **Render:** código dos blocos gráficos na GPU, Chrome com Vulkan e `h264_nvenc` (regra 4 do `CLAUDE.md`; usuário, 2026-11-24).
- **Thumbnails:** limpas e cinematográficas, olhar ou elemento central em luz natural, espaço negativo, 2 a 4 palavras nas cores da marca (usuário, 2026-12-06; ref: omTkOkjWYyQ 8:20).
- **Base:** `base/` ainda não existe. Ela nasce da 1ª parte real do piloto "O Olhar Deles" e, aprovada pelo usuário, vira a base do estilo (fluxo da skill `estilo`; usuário, 2026-12-05).
- **Régua:** a 1ª parte aprovada do piloto será a régua visual e sonora dos demais blocos (usuário, 2026-12-05).

### Estilo lowpoly (aprovado)
> origem: studio/estilos/lowpoly/README.md §Estilo lowpoly (aprovado) · studio/estilos/popup/README.md §Estilo popup (aprovado) · studio/estilos/inktoon/README.md §Estilo inktoon (aprovado) · studio/estilos/softclay/README.md §Estilo softclay (aprovado) · studio/estilos/diorama/README.md §Estilo diorama (aprovado) · studio/estilos/pencil/README.md §Estilo pencil (Pencil Sketch, aprovado) · studio/estilos/spotlight/README.md §Estilo spotlight (Spotlight Stage, aprovado)

- **Prompt:** `prompt.md`, inteiro, sem resumo. É a direção visual e de som do estilo.
- **Base:** `base/` é o código do vídeo de 15 s aprovado (Saigon). Toda produção começa copiando esta base, e não de outro motor.
- **Régua:** `tools/midia/catalogo/15s/ps_lowpoly.mp4`. Nada novo vai adiante sem ser comparado lado a lado com ela.
- **Som faz parte do estilo:** a base gera os efeitos (`lib/sound.js`). Cada ação visível tem som (motor, rotor, passos, mar, vento, bandeira, impacto), e o som não fica abaixo do da régua.
- **Render:** ver o topo de `base/render.mjs` (GPU: chrome-headless-shell com Vulkan e h264_nvenc).

> diferente em studio/estilos/popup/README.md §Estilo popup (aprovado):

#### Estilo popup (aprovado)
- **Régua:** `tools/midia/catalogo/15s/ps_popup.mp4`. Nada novo vai adiante sem ser comparado lado a lado com ela.

> diferente em studio/estilos/inktoon/README.md §Estilo inktoon (aprovado):

#### Estilo inktoon (aprovado)
- **Régua:** `tools/midia/catalogo/15s/ps_inktoon.mp4`. Nada novo vai adiante sem ser comparado lado a lado com ela.

> diferente em studio/estilos/softclay/README.md §Estilo softclay (aprovado):

#### Estilo softclay (aprovado)
- **Régua:** `tools/midia/catalogo/15s/ps_softclay.mp4`. Nada novo vai adiante sem ser comparado lado a lado com ela.

> diferente em studio/estilos/diorama/README.md §Estilo diorama (aprovado):

#### Estilo diorama (aprovado)
- **Régua:** `tools/midia/catalogo/15s/diorama.mp4`. Nada novo vai adiante sem ser comparado lado a lado com ela.

> diferente em studio/estilos/pencil/README.md §Estilo pencil (Pencil Sketch, aprovado):

#### Estilo pencil (Pencil Sketch, aprovado)
- **Régua:** `tools/midia/catalogo/15s/titanic_pencil.mp4`. Nada novo vai adiante sem ser comparado lado a lado com ela.

> diferente em studio/estilos/spotlight/README.md §Estilo spotlight (Spotlight Stage, aprovado):

#### Estilo spotlight (Spotlight Stage, aprovado)
- **Régua:** `tools/midia/catalogo/15s/titanic_spot.mp4`. Nada novo vai adiante sem ser comparado lado a lado com ela.

### Estilo shadowbox (Shadow Box, aprovado)
> origem: studio/estilos/shadowbox/README.md §Estilo shadowbox (Shadow Box, aprovado)

  - _(linha repetida omitida; está em studio/estilos/lowpoly/README.md §Estilo lowpoly (aprovado))_
- **Base:** `base/` é o código do vídeo de 15 s aprovado (Titanic: Rostron e a luz verde, foto de domínio público em base/assets). Toda produção começa copiando esta base, e não de outro motor.
- **Régua:** `tools/midia/catalogo/15s/titanic_shadowbox.mp4`. Nada novo vai adiante sem ser comparado lado a lado com ela.
- **Som faz parte do estilo:** a base gera os efeitos (`lib/sound.js`). Cada ação visível tem som, e o som não fica abaixo do da régua.
  - _(linha repetida omitida; está em studio/estilos/lowpoly/README.md §Estilo lowpoly (aprovado))_

### Estilo voxel (Voxel, aprovado)
> origem: studio/estilos/voxel/README.md §Estilo voxel (Voxel, aprovado)

  - _(linha repetida omitida; está em studio/estilos/lowpoly/README.md §Estilo lowpoly (aprovado))_
- **Base:** `base/` é o código do vídeo de 15 s aprovado (Titanic: Rostron e a luz verde, foto de domínio público em base/assets; pede quadro cheio, sem sobra de fundo vazio). Toda produção começa copiando esta base, e não de outro motor.
- **Régua:** `tools/midia/catalogo/15s/titanic_voxel.mp4`. Nada novo vai adiante sem ser comparado lado a lado com ela.
  - _(linha repetida omitida; está em studio/estilos/shadowbox/README.md §Estilo shadowbox (Shadow Box, aprovado))_
  - _(linha repetida omitida; está em studio/estilos/lowpoly/README.md §Estilo lowpoly (aprovado))_

### Estilo cartum (Cartum sobre mapa, aprovado em 2026-12-03)
> origem: studio/estilos/cartum/README.md §Estilo cartum (Cartum sobre mapa, aprovado em 2026-12-03)

  - _(linha repetida omitida; está em studio/estilos/lowpoly/README.md §Estilo lowpoly (aprovado))_
- **Base:** `base/` é o código do 15 s aprovado (Berlim 1936: cartolas CBD × COB, carimbo NEGADO, barquinho rumo à Europa). Toda produção começa copiando esta base.
- **Régua:** `tools/midia/catalogo/15s/cartum_berlim.mp4`. Nada novo vai adiante sem ser comparado lado a lado com ela.
- **Aprovação:** revisor 9,0/10 (QA 3, `../ai-youtube-channel-arquivo/lab/cartum-mapa/logs/qa-3.md`); usuário deu nota ≥ 7 no chat em 2026-12-03 («a nota ficou acima de 7 [...] tá condizente. Esse estilo também eu gostei»).
- **Pontos fracos conhecidos (corrigir no 60 s):** boneco borra quando cai e gira ao mesmo tempo; virada rápida demais deixa letreiro ilegível (usuário, 2026-12-03); sombra de contato do lápis fraca; barquinho atravessa a silhueta do último atleta; rota alterna tracejado e linha fina.
- **Som faz parte do estilo:** `lib/sound.js` gera papel, fita, carimbo, lápis, mar e feltro por código. Cada ação visível tem som.
- **Render:** topo de `base/render.mjs` (GPU: Chrome com Vulkan e h264_nvenc). ~53 s por render de 15 s (`knowledge/tempos.md`).

### Estilo fotorreal (Fotorreal no Blender, aprovado)
> origem: studio/estilos/fotorreal/README.md §Estilo fotorreal (Fotorreal no Blender, aprovado)

- **Prompt:** `prompt.md`, inteiro, sem resumo.
- **Base:** `base/` é o código do vídeo de 15 s aprovado (Saigon): `cena.py` monta e renderiza cada tomada no Blender (Cycles na GPU), `pos.py` faz a pós, `render_all.sh` roda tudo e anota o tempo de cada tomada.
- **Régua:** `tools/midia/catalogo/15s/blender_fotorreal.mp4`.
- **Texturas e céus:** escaneados (Poly Haven). Sem pessoas.
- **Render:** lento (minutos por tomada): estimar pelo `tempos_render` do lab e por `knowledge/tempos.md` antes de rodar.

### Estilo fotorreal-codigo (Fotorreal em código — three.js GPU, aprovado em 2026-12-04)
> origem: studio/estilos/fotorreal-codigo/README.md §Estilo fotorreal-codigo (Fotorreal em código — three.js GPU, aprovado em 2026-12-04)

- **Prompt:** `prompt.md`, inteiro, sem resumo. É a direção visual e de som do estilo (adaptado de `tools/estilos/fotorreal/prompt.md` para three.js na GPU).
- **Base:** `base/` é o código e os assets promovidos do teste `../ai-youtube-channel-arquivo/lab/fotorreal-codigo/` (8 s em 78,5 s, 0,327 s/quadro na RTX 3060) e aprimorados com iluminação indireta/GI por GPU, materiais orgânicos de pele/pelagem e bokeh limpo. Toda produção começa copiando esta base (nunca do `lab/` — usuário, 2026-11-20).
- **Aprovação do usuário (2026-12-04, literal):**
  > "vamos seguir nesse estilo inteiro ... pra mim tá bom ... prossigamos com ela, incluindo o aprimoramento das técnicas, qualidade total no fluxo ... Pode prosseguir normal com o fluxo."
  - Decisão anterior do usuário sobre pelo (usuário, 2026-12-04): *"não precisa ser tão fotorrealista, por exemplo, a questão de pelo"* (sem pelo fio a fio; usar textura de pelagem, micro-normal procedural de pelo curto e *sheen* / translucidez aproximada).
- **Régua:** `tools/midia/catalogo/15s/fotorreal_codigo_cao.mp4` (comparada visualmente à régua `tools/midia/catalogo/15s/blender_fotorreal.mp4` na luz, bokeh e realismo, mantendo render rápido na GPU).
- **Som faz parte do estilo:** `lib/sound.js` gera ambiente, respiração, pulsos e ações sincronizados com o tempo por palavra (`events.json` + Earshot quando aplicável).
- **Render:** GPU obrigatória — Chrome headless com `--use-angle=vulkan` (recusa SwiftShader) + `h264_nvenc` (nunca `libx264`; usuário, 2026-11-24). Ver topo de `base/render.mjs` e `knowledge/tempos.md`.

### Referência visual: Ampulheta (aberturas)
> origem: research/visual-reference-ampulheta.md §Referência visual: Ampulheta (aberturas)

**Fonte:** 3 aberturas de 75 s em 720p, baixadas na pesquisa anterior (`kit-flow-generate/temp/research/ampulheta-longform/openings/videos`): 2ª Guerra (mTVdsVL8Y0U), Hitler (lGbl3BFD17k), Roma (6HrCdP_4RZk). Material usado só para análise privada. As folhas de contato estão em `tools/midia/reference/ampulheta/*.sheet.jpg`, com 1 quadro a cada 3 s, e ficam fora do git.

**Limite desta análise:** cobre só os **primeiros 75 s**. O ritmo do corpo do vídeo (os 30 a 90 min seguintes) **não foi medido**.

### Métricas medidas (cortes secos, ffmpeg scene > 0,30)
> origem: research/visual-reference-ampulheta.md §Métricas medidas (cortes secos, ffmpeg scene > 0,30)

| Vídeo | Cortes/min | Plano mediano | p25 | Maior plano | 0–15 s | 15–45 s | 45–75 s |
|---|---|---|---|---|---|---|---|
| 2ª Guerra | 12,0 | 4,7 s | 1,5 s | 11,2 s | 2 | 10 | 3 |
| Hitler | 13,6 | 3,5 s | 2,4 s | 11,4 s | 3 | 8 | 6 |
| Roma | 15,2 | 1,3 s | 0,8 s | 30,7 s | 6 | 13 | 0 |

**Leitura:**
- O trecho de 15 a 45 s é um trailer acelerado, com 8 a 13 cortes em 30 s.
- Depois o ritmo cai, e aparecem planos longos de até 30 s. Nesses planos, o movimento dentro da cena substitui o corte.
- O detector só pega cortes secos. Transições com movimento contínuo não são contadas, então o ritmo percebido é maior que o medido.

### Linguagem visual observada
> origem: research/visual-reference-ampulheta.md §Linguagem visual observada

1. **Ilustração vetorial plana** (flat 2D), com paleta de cores dessaturadas e cinematográficas que mudam por cena (azul-noite, sépia, neve, fogo). Não usa foto nem vídeo real.
2. **Personagens ilustrados consistentes:** imperador, gladiadores, soldados, diplomatas no vagão de Compiègne. Mesmo traço do começo ao fim.
3. **Cenários em camadas (parallax):** floresta, montanhas, mar e arena em planos de profundidade, com câmera lateral e zoom lento.
4. **Atmosfera:** brilho de fogo, fumaça, neve caindo, chuva, raios de luz e partículas. É o que dá o ar "premium".
5. **Vinheta de abertura:** viagem no tempo ("250 a.C." → "1969 d.C."), depois o logo com ampulheta e o slogan.
6. **Cartela de título:** título em serifada caixa-alta com espaçamento largo, sobre mapa-múndi sépia antigo com linhas de luz.
7. **Rótulos de lugar e data:** ícone de relógio de bolso + "FLORESTA DE COMPIÈGNE / NORTE DA FRANÇA" ou "11 DE NOVEMBRO DE 1918", no canto inferior esquerdo.
8. **Tipografia cinética sobre fundo preto:** frases de impacto com uma palavra em vermelho ("PRA OUTROS, SANGUE E SOBREVIVÊNCIA").
9. **Números em destaque:** "50.000 PESSOAS" sobreposto à cena. Nomes de personagens como rótulo ("TITO, IMPERADOR DE ROMA", "PRISCO", "VERO").
10. **Mapas:** sépia antigo para o contexto global; mapa político plano com a região destacada ("ROMA", "MAR MEDITERRÂNEO"); transição da cena para o mapa por sobreposição.

### Implicações para o Lacre
> origem: research/visual-reference-ampulheta.md §Implicações para o Lacre

- **A qualidade dele vem de consistência de estilo + camadas + atmosfera + tipografia disciplinada**, não de realismo.
- Há três caminhos de estilo para o teste comparativo:
  - **A. Ilustração flat em camadas**, o caminho comprovado. Imagens do Flow num estilo fixo, recorte por chroma, animação de parallax por código. Risco: parecer cópia do Ampulheta. Diferenciar pela paleta (vermelho-cera e papel) e pelo traço.
  - **B. Colagem documental:** fotos de arquivo de domínio público recortadas e animadas, com papel, selos e tipografia. É o conceito "Lacre" de documento aberto (kit de colagem). Mais diferenciado, mas sem prova de mercado nesse formato.
  - **C. Híbrido:** ilustração flat para reencenações + documentos e fotos reais como "provas" + mapas por código.
- **Correção do `style-guide.md`:** a v1 tinha a foto de arquivo como base. Isso é hipótese, não fato. O teste comparativo decide.
- **Evitar no slogan e na marca:** a ideia de "o que o tempo guardou" é o slogan dele ("Histórias que o tempo guardou"). A frase do Lacre ("A história do mundo e do Brasil, aberta do começo ao fim.") não colide.

### Rubrica visual (rascunho v0, para calibrar no teste comparativo)
> origem: research/visual-reference-ampulheta.md §Rubrica visual (rascunho v0, para calibrar no teste comparativo)

Nota de 0 a 5 por critério. **Mínimo de 4 em todos** para aprovar um trecho.

| # | Critério | Medição |
|---|---|---|
| V1 | Consistência de estilo (traço, paleta, luz) em todas as cenas | Folha de contato do trecho: nenhuma cena "de outro vídeo" |
| V2 | Profundidade: pelo menos 3 camadas com parallax nas cenas ilustradas | Inspeção por cena no `scenes.json` + quadros |
| V3 | Movimento contínuo: nenhum quadro parado por mais de 2 s | Diferença entre quadros (luma) > limiar a cada 2 s, por script |
| V4 | Ritmo: abertura com ≥ 8 cortes entre 15 e 45 s; corpo com mudança de padrão a cada ≤ 45 s | ffmpeg scene + marcações do roteiro |
| V5 | Tipografia: no máximo 2 famílias, hierarquia fixa (cartela, rótulo, impacto), legível em 360p | Quadros reduzidos a 640x360 |
| V6 | Atmosfera: luz, partículas ou textura em ≥ 70% das cenas | Checklist por cena |
| V7 | Rótulos de contexto (lugar/data/nome) sempre que o roteiro muda de lugar ou tempo | Cruzamento roteiro × cenas |
| V8 | Lado a lado com a referência: não parece amador | Avaliação do usuário (decisiva) |

### Pesquisa de mercado: motion graphics programático com IA, nível profissional (2026-11-19)
> origem: research/motion-market-2026-11-19.md §Pesquisa de mercado: motion graphics programático com IA, nível profissional (2026-11-19)

Pergunta: como criadores e estúdios estão chegando a qualidade profissional em vídeo feito por código, com Claude escrevendo o código, para documentários longos de história (mapas, linhas do tempo, fotos de arquivo, títulos, infográficos).

Método: cerca de 45 buscas e fetches em docs oficiais, GitHub e blogs de criadores. Onde não deu para confirmar algo, o texto diz **"não verificado"**. Estimativas próprias estão marcadas como **[estimativa]**. Nada aqui é aconselhamento jurídico sobre licenças.

---

### 1. Resumo executivo (≤12 linhas)
> origem: research/motion-market-2026-11-19.md §1. Resumo executivo (≤12 linhas)

1. **Motor principal: Remotion** (React → headless Chrome → FFmpeg). Hoje é o ecossistema mais maduro para "Claude escreve o vídeo": tem skills oficiais de agente, incluindo `/remotion-maps` com MapLibre e Turf, além de render em chunks com `combineChunks()` e encode NVENC no Linux. A licença é gratuita para indivíduo ou empresa com até 3 pessoas ([license](https://remotion.dev/license), [FAQ](https://www.remotion.dev/docs/license/faq)).
2. **Plano B / complemento: HyperFrames (HeyGen)**, Apache-2.0, HTML+CSS+GSAP, com skills e plugin para Claude Code ([GitHub](https://github.com/heygen-com/hyperframes)). Passa a ser o principal se o canal virar empresa com mais de 3 pessoas ou se a licença do Remotion virar problema. Existe uma skill `remotion-to-hyperframes` que reduz o custo de migrar.
3. **O que tira a IA do "amador"** não é o motor, é a disciplina. Os pontos que funcionam: um design system escrito em CLAUDE.md (cores, escala tipográfica, springs, durações); uma biblioteca de componentes parametrizados por props/JSON; áudio primeiro e animação sincronizada depois; e revisão por stills/frames antes do render final ([mejba](https://www.mejba.me/blog/claude-code-remotion-youtube-motion-graphics), [claudecodeformarketers](https://claudecodeformarketers.com/blog/motion-graphics-with-hyperframes/)).
4. **Mapas:** MapLibre GL (BSD-3) dentro do Remotion ou d3-geo em SVG/Canvas, alimentados por Natural Earth (domínio público), geoBoundaries (CC BY 4.0, exige crédito) e historical-basemaps (GPL-3.0, precisão limitada).
5. **Fotos de arquivo:** parallax 2.5D com Depth Anything V2 **Small** (Apache-2.0; os modelos maiores são NC) e um shader próprio em three.js, ou DepthFlow (AGPL-3.0). As fotos são pré-renderizadas como clipes e entram no Remotion como vídeo.
6. **Desempenho:** 50–75 min em 1080p30 dá 90k–135k frames. É viável na RTX 3060 com 15 GB de RAM se o vídeo for renderizado **por cena/capítulo**, com concorrência moderada (4–6), WebGL só nas cenas de mapa (`--gl=angle-egl`, concorrência 1), cache das cenas que não mudaram e concat com FFmpeg ou `combineChunks`. Ordem de grandeza **[estimativa]**: algumas horas por episódio, rodando à noite.

---

### 2. Tabela comparativa de motores
> origem: research/motion-market-2026-11-19.md §2. Tabela comparativa de motores

| Motor | Faz bem | Licença (verificada?) | Renderização | Maturidade | Uso com Claude/LLMs |
|---|---|---|---|---|---|
| **Remotion** | Vídeo como componentes React; dados→vídeo; legendas; mapas (MapLibre); áudio; Studio com timeline | Source-available. Grátis para indivíduos, empresas com fins lucrativos de até 3 funcionários e ONGs; acima disso, Company License. "Creators" a US$25/mês por seat; a contagem é do headcount total da empresa ([license](https://remotion.dev/license), [FAQ](https://www.remotion.dev/docs/license/faq), [pricing](https://remotion.dev/pricing)). Verificado via snippets oficiais | Headless Chromium, um screenshot por frame, depois FFmpeg. `--concurrency` ajustável, `npx remotion benchmark` ([performance](https://www.remotion.dev/docs/performance)). GPU via `--gl` (`angle-egl` sugerido no Linux) ([gl-options](https://www.remotion.dev/docs/gl-options)). NVENC H.264/H.265 no Linux a partir da v4.0.484 ([hardware-acceleration](https://www.remotion.dev/docs/hardware-acceleration)). Render em chunks com `combineChunks()` ([distributed-rendering](https://www.remotion.dev/docs/distributed-rendering)) | Alta (v4, Lambda, Cloud Run) | **Skills oficiais**: `npx skills add remotion-dev/skills` / `npx remotion skills add` (best-practices, create, markup, studio, render, **maps**, captions etc.) ([docs/ai/skills](https://www.remotion.dev/docs/ai/skills)). Vários relatos de criadores ([mejba](https://www.mejba.me/blog/claude-code-remotion-youtube-motion-graphics), [digg: filme de 3 min "todo em código" com Claude+Remotion](https://digg.com/ai/w8kapzh5)) |
| **HyperFrames (HeyGen)** | HTML/CSS/GSAP→MP4, sem build step; bom para títulos, cards, social | **Apache-2.0** ([GitHub](https://github.com/heygen-com/hyperframes)). Verificado | Headless Chrome (Puppeteer) que busca cada frame, mais FFmpeg; determinístico; Node 22+ ([GitHub](https://github.com/heygen-com/hyperframes)). `--workers` 1–8, 4 costuma ser o ideal; `--gpu` para encoder em GPU; presets draft/looks (CRF 16)/high ([rendering](https://hyperframes.heygen.com/guides/rendering)) | Jovem (2026), mas muito ativo (~86k stars no fetch) | **Plugin e skills oficiais para Claude Code**: `claude plugin marketplace add heygen-com/hyperframes`; skills `hyperframes`, `style-sampling`, `reverse-any-video`, `remotion-to-hyperframes`, `media-use` etc. ([GitHub](https://github.com/heygen-com/hyperframes), [skills dir](https://github.com/heygen-com/hyperframes/tree/main/skills)) |
| **Motion Canvas** | Animação imperativa (generators) em Canvas; explicações técnicas | MIT ([GitHub](https://github.com/motion-canvas/motion-canvas)). Houve uma discussão sobre mudar para GPL ([#1015](https://github.com/orgs/motion-canvas/discussions/1015)); o repo ainda mostra MIT | Render pelo editor/UI. Segundo o README do Revideo, não tem render headless nativo ([Revideo](https://github.com/redotvideo/revideo)); a fonte é concorrente, então não verificado de forma independente | Média; atividade recente não verificada | Sem skill oficial encontrada |
| **Revideo** | Fork do Motion Canvas com `renderVideo()` headless, áudio/vídeo, Player React | MIT ([GitHub](https://github.com/redotvideo/revideo)) | Headless browser; render dividido entre workers | Média/baixa; mantido sob a org "midrender", data do último commit não verificada | O README diz que "Claude ou Codex" geram cenas; sem skill oficial verificada |
| **Manim (Community)** | Matemática/diagramas vetoriais, LaTeX | MIT ([fonte](https://nibble-app.com/blog/manim), não verificado no LICENSE) | Cairo (CPU, lento) ou OpenGL (GPU, mais rápido) ([fonte](https://codevideorenderer.readthedocs.io/en/latest/_sources/faq.rst.txt)). Sem benchmark confiável para vídeos longos | Alta no nicho de matemática | LLMs geram Manim com frequência; fraco para foto, mapa e tipografia editorial |
| **Canvas 2D puro / SVG** | Controle total, zero dependência | — (código próprio) | Precisa de um harness próprio (Puppeteer + FFmpeg) ou rodar dentro do Remotion/HyperFrames | — | Reinventa o que Remotion/HyperFrames já resolvem. Melhor usar Canvas dentro deles |
| **three.js / React Three Fiber** | 3D, câmera 2.5D, shaders (parallax de foto, globo) | MIT (conhecido; LICENSE não buscado nesta pesquisa) | WebGL, precisa de GPU. No Remotion: `@remotion/three` + `--gl=angle`/`angle-egl` ([gpu](https://www.remotion.dev/docs/gpu), [gl-options](https://www.remotion.dev/docs/gl-options)) | Alta | Funciona bem como camada dentro do Remotion |
| **GSAP** | Timelines e easing de altíssima qualidade; SplitText, MorphSVG | "Standard No Charge License" da Webflow. Grátis inclusive para uso comercial, **não é open source**; proíbe ferramentas visuais no-code que concorram com a Webflow; código gerado por IA não é uso proibido ([standard-license](https://gsap.com/standard-license)) | Engine de tempo; no HyperFrames é o padrão | Muito alta | As skills do HyperFrames ensinam GSAP |
| **Theatre.js** | Editor visual de keyframes para three.js/DOM | `@theatre/core` Apache-2.0; `@theatre/studio` **AGPL-3.0**; desenvolvimento público pausado ("temporarily moved to a private repo") ([GitHub](https://github.com/theatre-js/theatre)) | — | **Risco**: projeto parado | Não recomendado |
| **Lottie / Rive** | Animações vetoriais desenhadas em ferramenta (AE/Rive) e tocadas em runtime | Runtimes Rive: MIT ([Rive docs](https://help.rive.app/runtimes/overview)). lottie-web: MIT, **não verificado nesta pesquisa**. O editor Rive é comercial | Embutíveis no Remotion (`@remotion/lottie`) | Alta | Útil para ícones e elementos prontos; LLMs não "desenham" bem em Lottie JSON |
| **After Effects + scripting** | Padrão da indústria (GEOlayers, Plexus, plugins) | Adobe, proprietário/assinatura. Automação via ExtendScript/`aerender`/nexrender: licença do nexrender **não verificada** | CPU/GPU local, lento para automação em massa | Máxima | Claude escreve ExtendScript, mas o loop de iteração é pior (sem diff/preview web) |
| **FFmpeg (filtros)** | Concat, zoompan (Ken Burns simples), grão, LUTs, mix de áudio, encode final NVENC | LGPL/GPL conforme o build (não verificado aqui) | CPU/GPU, muito rápido | Máxima | Ótimo como "cola" final; ruim como motor de motion design |

---

### 3. Receita profissional: práticas objetivas
> origem: research/motion-market-2026-11-19.md §3. Receita profissional: práticas objetivas

#### 3.1 Processo com Claude (o que os workflows que deram certo fazem)
1. **Instalar as skills oficiais** (Remotion ou HyperFrames). Sem elas, o agente inventa APIs e erra convenções de timing ([mejba](https://www.mejba.me/blog/claude-code-remotion-youtube-motion-graphics)).
2. **Design system escrito no CLAUDE.md**: paleta (hex), escala tipográfica, fontes, damping/stiffness padrão dos springs, durações padrão e margens/grid. Agentes "executam bem gosto articulado e inventam mal gosto de motion" ([mejba](https://www.mejba.me/blog/claude-code-remotion-youtube-motion-graphics)). O HyperFrames tem o conceito `frame.md` (spec de design invertida para o frame) e uma skill `style-sampling` ([autoae](https://autoae.online/blog/claude-motion-graphics-skills), [skills](https://github.com/heygen-com/hyperframes/tree/main/skills)).
3. **Biblioteca de componentes parametrizados** (TitleCard, MapScene, TimelineScene, PhotoParallax, QuoteCard, LowerThird, DataBar), cada um recebendo props/JSON. Um episódio novo vira "dados novos", não animação nova. Comece com **um** template reutilizável antes de generalizar ([mejba](https://www.mejba.me/blog/claude-code-remotion-youtube-motion-graphics)).
4. **Referência visual concreta no brief**: screenshots de referência, mood, trilha e palavras-chave. Isso deu "80–90%" já na primeira tentativa ([claudecodeformarketers](https://claudecodeformarketers.com/blog/motion-graphics-with-hyperframes/)).
5. **Áudio primeiro**: narração gravada/TTS antes, com cenas temporizadas pela duração medida. Fazer o visual antes obriga a esticar tudo depois ([mejba](https://www.mejba.me/blog/claude-code-remotion-youtube-motion-graphics)).
6. **Planejar onde entram os gráficos no roteiro antes de escrever código** ([claudecodeformarketers](https://claudecodeformarketers.com/blog/motion-graphics-with-hyperframes/)).
7. **Revisão por frames**: `remotion still` / preview em pontos-chave (início, pico e fim de cada animação) e Claude lendo os PNGs. Correções pedidas em linguagem de motion ("barra cresce em ~1,2 s com ease-out"), não em pixels. Espere correção em mais ou menos 1 de cada 5 prompts: timing apressado, texto colidindo e fonte ilegível ([mejba](https://www.mejba.me/blog/claude-code-remotion-youtube-motion-graphics)). Observação: os relatos não detalham um loop automatizado de screenshots; é prática recomendada aqui, **não verificada** como padrão de mercado.
8. **Gate de aprovação por bloco**: o criador do documentário de 17 min relata ter construído primeiro um "kit" reutilizável e depois animado nível por nível, com render aprovado antes de seguir ([search snippet / skool](https://www.skool.com/cliefnotes/recent-project-using-opus-55-gpt-61?p=b541d0e6); post truncado, detalhes **não verificados**).
9. **Git para tudo** (composições + props), para re-renderizar qualquer versão ([mejba](https://www.mejba.me/blog/claude-code-remotion-youtube-motion-graphics)).
10. **Skills de "gosto"** como complemento: Claude Motion Studio (decisões de motion design) e a skill `motion-design` da LottieFiles (princípios Disney, "regra de 1/3", padrões de stagger) ([autoae](https://autoae.online/blog/claude-motion-graphics-skills), [skills.sh](https://skills.sh/LottieFiles/motion-design-skill/motion-design)). Conteúdo detalhado da skill da LottieFiles **não verificado** (404 no SKILL.md).

#### 3.2 Técnica de motion (amador × profissional)
| Amador | Profissional | Fonte |
|---|---|---|
| Easing linear ou `ease` genérico | Curvas definidas como tokens: entrada desacelerando, saída acelerando, "standard" para movimento contínuo. Ex. IBM Carbon expressive: entrada `cubic-bezier(0,0,0.3,1)`, standard `cubic-bezier(0.4,0.14,0.3,1)`, saída `cubic-bezier(0.4,0.14,1,1)` | [Carbon motion](https://carbondesignsystem.com/elements/motion/overview/) |
| Tudo com a mesma duração | Duração proporcional à distância/escala; tokens de 70 ms a 700 ms em UI. Em vídeo, títulos costumam ficar em 0,4–1,2 s **[estimativa]** | [Carbon](https://carbondesignsystem.com/elements/motion/overview/) |
| Tudo entra ao mesmo tempo | **Stagger** que conduz o olho; excesso de stagger deixa lento | [animation-craft](https://cdn.jsdelivr.net/npm/@memi-design/cli@2.6.2/notes/animation-craft/animation-craft.md), [Marvel/Disney](https://blog.marvelapp.com/disneys-motion-principles-in-designing-interface-animations/) |
| Bounce exagerado | **Overshoot sutil + settle** (spring com damping alto); antecipação de 2–4 frames | [animation-craft](https://cdn.jsdelivr.net/npm/@memi-design/cli@2.6.2/notes/animation-craft/animation-craft.md), [skills.lc](https://www.skills.lc/dylantarre/animation-principles/dylantarre-animation-principles-skills-01-by-domain-video-motion-graphics-skill-md) |
| Movimento "porque sim" | Movimento com propósito, discreto; reservar o expressivo para momentos importantes | [Carbon](https://carbondesignsystem.com/elements/motion/overview/) |
| Fontes aleatórias | Hierarquia tipográfica fixa (2 famílias no máximo, escala modular), grid de margens seguras | prática de design, **sem fonte específica nesta pesquisa** |
| Plano chapado | Profundidade: parallax de camadas, câmera 2.5D, sombras suaves, vinheta, **grão/textura** | parallax: [DepthFlow](https://github.com/BrokenSource/DepthFlow); grão/textura: **sem fonte específica** |
| Objetos rápidos "pulando" | **Motion blur** real (`<HtmlInCanvasMotionBlur>` no Remotion; `<CameraMotionBlur>`/`<Trail>` são legados) | [Remotion motion-blur](https://www.remotion.dev/docs/motion-blur) |
| Cortes no meio da frase / fora do ritmo | Cortes e entradas sincronizados com a narração/beat; transições motivadas (o mapa dá zoom no lugar citado, a foto entra pela borda do mapa) | áudio primeiro: [mejba](https://www.mejba.me/blog/claude-code-remotion-youtube-motion-graphics); restante é prática de edição, **sem fonte específica** |
| Princípios ignorados | 12 princípios da Disney adaptados: slow in/out, arcs, follow-through, staging | [Marvel/Disney](https://blog.marvelapp.com/disneys-motion-principles-in-designing-interface-animations/), [UI wiki](https://mintlify.com/raphaelsalaja/userinterface-wiki/animation/12-principles-of-animation) |

---

### 4. Mapas animados: stack recomendada
> origem: research/motion-market-2026-11-19.md §4. Mapas animados: stack recomendada

**Como os canais fazem:** o padrão da indústria é After Effects + **GEOlayers**. Segundo a aescripts, o RealLifeLore faz "todas" as animações de mapa com GEOlayers ([aescripts](https://aescripts.com/learn/learn-how-to-animate-maps-for-youtube-using-after-effects/)), uma fonte secundária. Existem tutoriais de mapas históricos em GEOlayers que importam os dados do repo historical-basemaps ([aescripts historical](https://aescripts.com/learn/how-to-create-historical-maps-in-after-effects-using-geolayers)). O processo do Kings and Generals ficou **não verificado**.

**Replicando por código (recomendado):**
- **Renderização:**
  - (a) **MapLibre GL JS** (BSD-3, fork do Mapbox GL v1.13) ([geoapify](https://geoapify.com/mapbox-gl-new-license-and-6-free-alternatives)) dentro do Remotion, seguindo o guia oficial: `useDelayRender`, `interactive:false`, `fadeDuration:0`, câmera calculada por frame com `jumpTo` + espera de `idle`, Turf para rotas, `--gl=angle` e `--concurrency=1` ([Remotion maps](https://www.remotion.dev/docs/maps)). Existe a skill `/remotion-maps` ([skills](https://www.remotion.dev/docs/ai/skills)).
  - (b) Para o look "editorial/papel" (estilo Ampulheta/Kings and Generals), **d3-geo** (ISC, via notice do Mapbox, [gist](https://gist.github.com/stepankuzmin/be7cd3688840b3cdffc930cb1711d94a)) gerando SVG/Canvas. É determinístico, não precisa de tiles nem de GPU, e é mais leve para renderizar em paralelo. **Recomendação: d3-geo como padrão e MapLibre só para voos de câmera com relevo/satélite.**
- **Evitar Mapbox GL JS v2+** em pipeline offline: é proprietário e exige conta e ToS da Mapbox ([wptavern](https://wptavern.com/mapbox-gl-js-is-no-longer-open-source)).
- **Dados:**
  - **Natural Earth**: domínio público, crédito opcional ([termos](https://www.naturalearthdata.com/about/terms-of-use/)). Base física (costas, rios, relevo) e fronteiras atuais.
  - **geoBoundaries**: CC BY 4.0, **exige crédito** "geoBoundaries" + URL nos créditos do vídeo ([geoboundaries.org](https://www.geoboundaries.org/)). Divisões administrativas detalhadas (ex.: estados e municípios do Brasil).
  - **historical-basemaps (aourednik)**: **GPL-3.0**, GeoJSON WGS84 por ano (ex.: 1492, 1880, 1938), campo `BORDERPRECISION` 1–3. O autor avisa que é trabalho em andamento, que deve ser verificado contra outras fontes, que serve para escala mundo/continente e que costas e rios mudam ao longo do tempo ([GitHub](https://github.com/aourednik/historical-basemaps)). **Risco:** como a GPL se aplica a um vídeo derivado de dados GPL **não verificado**. Alternativa segura: usar o dataset como referência e redesenhar as fronteiras do episódio em GeoJSON próprio, citando as fontes historiográficas.
  - Fontes de mapas históricos raster: Wikimedia Commons, com licença verificada por arquivo (ver §5).
- **Receita visual:** base com relevo dessaturado + textura de papel; fronteiras animadas por `stroke-dashoffset`; preenchimento por território com crossfade entre anos; setas de campanha com Turf/curvas Bézier e cabeça de seta; rótulos com hierarquia (capital > cidade > região); câmera com ease-in-out e zoom motivado pela narração. **[recomendação própria]**

---

### 5. Fotos de arquivo: stack recomendada
> origem: research/motion-market-2026-11-19.md §5. Fotos de arquivo: stack recomendada

- **Profundidade:**
  - **Depth Anything V2 Small**: **Apache-2.0**. Base, Large e Giant são **CC-BY-NC-4.0**, então não servem para canal monetizado ([GitHub](https://github.com/DepthAnything/Depth-Anything-V2)).
  - Depth Anything 3: código Apache-2.0, mas as licenças dos pesos são **conflitantes entre fontes** (Giant/Nested NC; Mono-Large disputado) → **não verificado**, conferir o model card oficial ([busca DA3](https://huggingface.co/SpatialHub/depth-anything-3-onnx)).
  - Video Depth Anything: licença não verificada.
- **Parallax 2.5D:**
  - **DepthFlow**: AGPL-3.0; shader GLSL de raymarching, "até 8k50fps em RTX 3060-class", com FFmpeg piping. O autor incentiva uso comercial ([GitHub](https://github.com/BrokenSource/DepthFlow)). Usar como ferramenta local para gerar MP4 é o caso comum. Os efeitos da AGPL sobre o vídeo gerado **não verificados** (normalmente a AGPL mira código modificado e servido em rede).
  - Alternativa: shader próprio em three.js dentro do Remotion (desloca UV pelo depth map; ex. [freefrontend](https://freefrontend.com/code/halloween-2-5d-parallax-shader-2026-05-07/)), ou corte manual de camadas (figura / fundo com inpainting) para fotos-chave.
  - Ken Burns simples: `zoompan` do FFmpeg ou `transform` no Remotion.
- **Restauração e colorização:**
  - **DeOldify**: MIT (código e pesos), mas **arquivado desde out/2024** ([GitHub](https://github.com/jantic/DeOldify)).
  - **Real-ESRGAN**: BSD-3 (upscale) ([license copy](https://huggingface.co/coding-alt/stable-diffusion-webui/blob/main/html/licenses.html)).
  - **CodeFormer** (rostos): NTU S-Lab License 1.0. Uso comercial provavelmente restrito, **termos não verificados** → evitar ([GitHub](https://github.com/sczhou/CodeFormer)).
  - Ética: rotular na tela "colorizado digitalmente" e não colorizar documentos usados como prova histórica **[recomendação editorial]**.
- **Fontes de domínio público:**
  - **Library of Congress, "Free to Use and Reuse"**: domínio público, sem copyright conhecido ou liberado. Mesmo assim, conferir o rights statement de cada item ([data.labs.loc.gov](https://data.labs.loc.gov/free-to-use/)).
  - **Wikimedia Commons**: licença por arquivo, sem garantia da WMF. CC BY/BY-SA exigem crédito; BY-SA tem ShareAlike para derivados; direitos de personalidade continuam valendo ([Commons reuse](https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia)).
  - **Arquivo Nacional (BR)**: no Commons há um template "Arquivo Nacional PD license" com crédito "Domínio público / Acervo Arquivo Nacional" ([template](https://download.osmand.net/wiki/Template:Arquivo_Nacional_PD-license)). A política geral do SIAN **não verificada**; conferir item a item.
  - Brasiliana Fotográfica: diz que fotos antigas estão em domínio público pela Lei 9.610/98 (70 anos), mas cobra por alta resolução ou uso comercial em alguns casos (via [busca](https://tribunadonorte.com.br/?p=232698); **não verificado diretamente**).
- **Pipeline sugerido:** foto → upscale (Real-ESRGAN) → depth (DA-V2 Small) → parallax (DepthFlow ou shader) → clipe MP4 em cache → entra no Remotion como `<Video>` de `@remotion/media` (o `OffthreadVideo` não é otimizado, segundo a doc de [performance](https://www.remotion.dev/docs/performance)) → grão, vinheta e moldura por cima.

---

### 6. Desempenho e estratégia de render (RTX 3060 6GB, 20 threads, 15 GB RAM)
> origem: research/motion-market-2026-11-19.md §6. Desempenho e estratégia de render (RTX 3060 6GB, 20 threads, 15 GB RAM)

- **Volume:** 50–75 min × 30 fps = 90.000–135.000 frames (a 24 fps: 72k–108k).
- **Fatos verificados:**
  - Remotion e HyperFrames renderizam um screenshot de browser por frame, então o tempo cresce de forma linear com a duração ([mejba](https://www.mejba.me/blog/claude-code-remotion-youtube-motion-graphics)).
  - O Remotion recomenda dividir renders longos em partes porque `angle` tem vazamento de memória ([gl-options](https://www.remotion.dev/docs/gl-options)).
  - Sombras, blur e gradientes CSS são caros sem GPU; a recomendação é pré-computar como imagem ([performance](https://www.remotion.dev/docs/performance)).
  - NVENC disponível ([hardware-acceleration](https://www.remotion.dev/docs/hardware-acceleration)).
  - No HyperFrames, 4 workers costuma ser o ideal ([rendering](https://hyperframes.heygen.com/guides/rendering)).
  - DepthFlow cita uma GPU classe RTX 3060 como referência ([GitHub](https://github.com/BrokenSource/DepthFlow)).
- **Benchmarks de vídeo de 1 h: não encontrados.** Rodar `npx remotion benchmark` nas nossas cenas ([benchmark](https://www.remotion.dev/docs/cli/benchmark)).
- **Estimativa [estimativa, não verificada]:** cenas DOM/SVG a ~10–30 fps agregados com concorrência 4–6 dão ~1,5–4 h para 75 min. Cenas WebGL (MapLibre/three) com concorrência 1 são bem mais lentas, por isso o peso delas deve ser limitado. A RAM (15 GB) é o gargalo provável: cada Chromium usa centenas de MB, então concorrência acima de ~6 tende a fazer swap.
- **Estratégia:**
  1. **Uma composição por cena/capítulo** (alvo de 30 s a 3 min), cada uma renderizada separadamente para `scenes/<hash>.mp4`. **Cache por hash** de (código do componente + props + assets): só re-renderiza o que mudou.
  2. **Fila local** (script Node) com 2 trilhas: CPU/DOM (concurrency 4–6, `--gl` padrão) e GPU/WebGL (concurrency 1, `--gl=angle-egl`). Pré-renderizar parallax de fotos (DepthFlow) e voos de mapa como clipes, para que o render final só faça composição.
  3. **Formato intermediário uniforme** (mesmo fps, resolução, pix_fmt e codec, ex. H.264 CRF baixo ou ProRes), assim o concat com FFmpeg sai sem re-encode (`-f concat -c copy`), ou usar `combineChunks()` com `h264-ts` e `forSeamlessAacConcatenation` ([distributed-rendering](https://www.remotion.dev/docs/distributed-rendering)).
  4. **Áudio separado**: mixar narração, trilha e efeitos no FFmpeg no final (o render de áudio já foi apontado como a parte lenta no Lambda, [faster-lambda](https://www.remotion.dev/blog/faster-lambda)).
  5. **Encode final NVENC** (h264_nvenc/hevc_nvenc), mais o grão aplicado uma vez só no master, se for via FFmpeg.
  6. **Previews em `--scale=0.5`** / preset draft e stills nos keyframes; render completo à noite.
- **Veredito:** viável em **Remotion** (ou HyperFrames) com essa arquitetura. **Manim e After Effects não são indicados** para esse volume com essa máquina e esse fluxo.

---

### 7. Riscos
> origem: research/motion-market-2026-11-19.md §7. Riscos

1. **Licença do Remotion**: grátis só até 3 pessoas no total da empresa. Se o canal crescer, Company License ou migração para o HyperFrames (Apache-2.0). Os preços podem mudar ([license](https://remotion.dev/license)).
2. **GSAP** não é open source; os termos são da Webflow e revogáveis em caso de violação ([standard-license](https://gsap.com/standard-license)).
3. **Licenças de modelos**: Depth Anything V2 Base/Large/Giant, alguns DA3 e CodeFormer são não comerciais ou restritos; DeOldify está arquivado. Fixar versões e registrar a licença de cada peso.
4. **historical-basemaps (GPL-3.0)** e precisão histórica limitada: risco de erro factual e de licença. Validar contra atlas acadêmicos.
5. **Direitos de imagem**: "domínio público" varia por item e por país. CC BY-SA tem ShareAlike. Manter uma planilha de proveniência por asset e créditos na descrição/vídeo (geoBoundaries obrigatório).
6. **Homogeneidade e "cara de IA"**: sem design system e referências, a saída fica com look de template ([mejba](https://www.mejba.me/blog/claude-code-remotion-youtube-motion-graphics), [autoae](https://autoae.online/blog/claude-motion-graphics-skills)). Existe uma opinião publicada de que o tooling é confiável para 30 s mas não para documentários de 5 min (via [busca](https://aiproductivity.ai/news/claude-code-motion-graphics-jsx-youtube-workflow/); **não verificado**). Mitigar com componentes testados e revisão por frames.
7. **Bugs de render**: artefatos de blur intermitentes, resolvidos com `--workers 1` no HyperFrames ([claudecodeformarketers](https://claudecodeformarketers.com/blog/motion-graphics-with-hyperframes/)); vazamento de memória com `angle` ([gl-options](https://www.remotion.dev/docs/gl-options)); erros do Turf em segmentos de comprimento zero ([maps](https://www.remotion.dev/docs/maps)).
8. **Projetos parados**: Theatre.js (dev privado), DeOldify (arquivado); maturidade do Revideo e do Motion Canvas incerta.
9. **Hype e métricas infladas**: números virais (ex. "8,89M views") e contagens de stars variam entre fontes. As alegações de criadores são autorrelatos ([digg](https://digg.com/ai/w8kapzh5)).

## Regras

### Imagem e movimento
> origem: knowledge/regras.md §Regras › Imagem e movimento

1. Nada parado na tela por mais de ~3 s: a câmera anda sempre, e algo entra ou se move na palavra que o nomeia (usuário, 2026-11-19; ref: 5zu8s38ZwtQ 7:28).
2. Toda tomada tem vida própria além da câmera (água, fumaça, fogo, luz, bandeira, gente, veículo). Fundo só com pan parece slide (usuário, 2026-11-22; ref: ampulheta-segunda-guerra.md).
3. A tomada mostra o que a frase diz naquele instante; texto e mapa acompanham uma cena, não são a cena (usuário, 2026-11-19).
4. Física óbvia: o nariz do veículo aponta para onde ele anda, barco na água, carro na rua, quem não voa não desce do ar. Animação difícil (passada de perna) se evita com o que desliza (usuário, 2026-11-21; ref: deconstructed-coliseu.md).
5. Transição não chama mais atenção que a cena: corte seco ou dissolução curta, a câmera seguindo o mesmo sentido (usuário, 2026-11-22; ref: history-in-bold-mussolini.md; PIjeg7mAF4g 12:04).
6. Documentário respira: pausa depois do acontecimento forte, cartão de capítulo, texto grande só para o número que importa (ref: ampulheta-primeira-guerra.md; usuário, 2026-11-28).
7. Recorte deslizando sobre foto parada tem teto baixo ("PowerPoint"); movimento vem da cena inteira ou de animação do próprio objeto. Não iterar nessa abordagem (usuário, 2026-11-22).
8. A produção parte do código e do prompt do estilo aprovado, nunca de um motor antigo parecido; a amostra é comparada lado a lado com a régua antes do 1º bloco (usuário, 2026-11-22).
9. **Alinhamento visual frase-a-frase e rehooks:** cada ideia concreta relevante da frase dispara um micro-evento/foco visual explícito (meio-termo entre vazio e poluído), concentrando a maior densidade no 1º minuto (entrada *cold open* → 1ª cena em ≤ 2 s); todo fim de bloco fecha com rehook antes do cartão curto (`1,5–2,5 s`), nunca em ponto final seco + silêncio (usuário, 2026-11-28; ref: goywHYyxG-E; N6iqRTF5MZM; SXN9SMLWLzw 66:10).

### Regras do estilo `nimel-hibrido`
> origem: knowledge/regras.md §Regras do estilo `nimel-hibrido`

Prompt inteiro em `tools/estilos/nimel-hibrido/prompt.md`.
- **Desenho e escrita progressivos sem ícone de ferramenta:** traço e texto nascem ao vivo na tela com espessura firme, sem ícone de caneta ou pincel, acompanhados por som sutil da biblioteca de sons do estilo apenas nos destaques principais (usuário, 2026-12-07; ref: 81Wyc063P3w 12:28).
- **Movimento contínuo sereno e transições que se transformam:** papel e partículas derivam devagar sem correria, nenhum elemento fica 100% congelado esperando a fala acabar e cartões ou quadros laterais se transformam suavemente na próxima composição em vez de sumir em corte seco (usuário, 2026-12-07; ref: 81Wyc063P3w 6:40, 7:26).
- **Quadros reais com camadas, foco seguro e molduras variadas no grid:** vídeos reais únicos em 16:9 ou 4:3 dentro das margens fixas de 84 px, alternando 3 molduras de caderno e aplicando ferramentas locais de foco, recorte de sujeito/objeto ou profundidade 2.5D quando a cena pedir interação com o desenho (usuário, 2026-12-07; ref: 81Wyc063P3w 9:47; 5w1MaQHh-xc 3:50, 5:13, 6:43).
- **Cenas aprovadas ficam travadas contra regressão:** toda cena marcada como aprovada na Mesa de Prévia ao Vivo fica bloqueada em `locks.json` e nenhuma revisão seguinte pode alterar seus quadros (usuário, 2026-12-07; ref: 81Wyc063P3w 1:25, 12:11).
- **Grid e margens uniformes:** margem segura fixa de `84 px` nos 4 lados (`1920×1080`), colunas alinhadas e espaçamento uniforme entre título, cena e rodapé — nenhum texto ou elemento encosta nas quinas. (usuário, 2026-12-07)
- **Fundo vivo sem cabeçalho inventado (nunca liso/cru):** papel creme texturizado com grade pontilhada sutil em velocidade serena, moldura dupla editorial e marcas de registro discretas nos cantos — nunca colocar cabeçalho com nome do canal, "caderno de ciência", tópico ou minutagem no topo do vídeo (usuário, 2026-12-07).
- **Vídeos reais integrados sem zoom/corte exagerado:** vídeos inéditos (zero repetição no filme inteiro) distribuídos de forma uniforme a cada ~10–15 s (nunca buracos de 40–50 s), sempre em **molduras 16:9 ou 4:3 inteiras** (nunca espremidos em faixas verticais estreitas que dão zoom e cortam o sujeito), variando posição (esquerda, direita, central grande, Polaroid angulado com fita crepe). (usuário, 2026-12-07)
- **Desenho editorial nítido (não cartoon infantil, não cubos esbranquiçados):** traço forte e claro em nanquim + pincel/gravura científica representando literalmente a cena narrada, com dinamismo visual a cada 2–3 s. (usuário, 2026-12-07)
- **Som fiel e sutil:** som sutil de caneta/escrita apenas nos destaques principais e pincel leve nas marcações, sem excesso de barulho de lápis e nunca som deslocado sobre vídeo real. (usuário, 2026-12-07)

### feedback-collage-fx-quality
> origem: memória/feedback-collage-fx-quality.md (feedback)

- descrição: Usuário gostou das colagens animadas; quer efeitos e sons casados com precisão; vinheta forte incomoda
Em 2026-11-20 o usuário disse que gostou muito das colagens animadas (recortes do Flow se movendo): "deu vida à animação". Quer mais efeitos e acontecimentos, casados exatamente com FX e sons. Pediu ao maestro cuidar muito da qualidade dessa parte.

Incomodou:
- borda e sombra fortes no contorno do quadro (vinheta, agora com teto de 0,2);
- palavra e ação fora de sincronia;
- "Viet Minh" confundido com "Vietnã" (a pronúncia de Vietnã está certa, teste A; explicar Viet Minh na tela na 1ª menção).

**Why:** é o que dá cara profissional ao canal. Descasamento derruba a atenção (R16).
**How to apply:** em cada lote, conferir quadro na palavra e som no mesmo quadro de cada efeito antes de aprovar. Testar a pronúncia de nomes próprios antes de narrar. Ver [[project-vietna-video-state]].

### feedback-collage-ceiling
> origem: memória/feedback-collage-ceiling.md (feedback)

- descrição: User rejected cutouts-sliding-over-still-image (template film v1/v2) as "PowerPoint"; wants whole-scene motion like the low-poly lab
2026-11-22: the template "film" approach (Flow still + cutouts sliding + subtle ambient fog/birds/glow) scored 5 then "não mudou porra nenhuma". User sees it as PowerPoint; subtle ambient effects don't register as motion; repeated backgrounds/objects, backwards vehicles, ships off water, floating people killed trust. The older per-scene collage (typewriter shaking and typing) felt more alive.

**Why:** what holds attention is the whole scene living (low-poly lab: continuous camera through a 3D world, objects always animating), not objects passing over a photo.
**How to apply:** don't iterate this approach again (R8). Never claim "N things moving" without watching frames in sequence. Prefer whole-scene motion (3D/low-poly or video) and object-specific animations. See [[feedback-motion-and-turnaround]], [[feedback-collage-fx-quality]].

### feedback-full-style-prompt
> origem: memória/feedback-full-style-prompt.md (feedback)

- descrição: Production quality comes from the whole style prompt (kit md) + brief, not from distilled skills/protocol MDs
Tested 2026-11-22 (Low-Poly and Painted, Saigon 15 s): full style prompt from `lab/bakeoff-saigon/kits/kit-style-video-prompts/<estilo>.md` + short brief beat both the full protocol and ~50-line distilled skills. The distilled skill version even copied the Low-Poly scene with a new texture (it had also read estilo-lowpoly).

**Why:** summarizing a style strips the direction that makes scenes rich (set dressing, sound on the hit, camera beats); extra MDs anchor the model on earlier work.

**How to apply:** feed one style's full prompt + brief/script, nothing from other styles; don't write new rule MDs to chase quality. Related: [[feedback-collage-ceiling]], [[project-north-star-one-prompt]].

### feedback-motion-and-turnaround
> origem: memória/feedback-motion-and-turnaround.md (feedback)

- descrição: User rejects any static image >3 s; loved continuous fluid camera travel of the low-poly lab; full-video draft must take ≤1-2 h
Nothing static on screen for more than ~3 s. What held the user's attention most across ~10 lab styles was the low-poly pilot's continuous, fluid camera that travels to follow the action, plus synced sounds and transitions (the style itself is paused; the camera language is what matters). A full-video draft or re-render must take at most 1–2 h; 3–5 h per iteration is unacceptable because fixes need repeat cycles and the goal is to work one day and post the next. First-30-s previews alone failed before (the rest of the video drifted from the pattern).

**Why:** user said this on 2026-11-22 after 3 days with only 1 of 10 lots done.
**How to apply:** prefer deterministic, template-driven motion (camera travel, parallax) applied the same way to the whole video over hand-made per-scene animation; show time estimates against the 1–2 h ceiling. See [[feedback-collage-fx-quality]], [[project-north-star-one-prompt]].

### feedback-no-camera-orbit
> origem: memória/feedback-no-camera-orbit.md (feedback)

- descrição: Constant circling/orbiting camera drift = dizziness, rejected; never raise camera motion just to pass the motion gate
On 2026-12-08 the user rejected the full desktop-style film "O olhar deles" v3. He said "A câmera não para de se movimentar, não para de girar… tontura total."
- **Cause:** I had raised a constant circular drift (motor.js DRIFT w 2.3, radius 250/160 px, about one loop every 2.7 s) only so the camera number in movimento_check would reach the Ampulheta ruler of 9.09 %/s.

**Why:** a nonstop orbiting camera makes viewers dizzy. A gate number never justifies motion that he can see is bad.

**How to apply:**
- The camera holds still and moves only on purpose: push in to the active window, pull back on pauses, then hold.
- Movement comes from the elements on screen: windows, cursor, typing.
- If the camera gate fails because of this, tell him the gate's ruler doesn't fit the style. Never inflate the drift.
- Related: [[feedback-hybrid-motion-graphics-camera]], [[feedback-motion-and-turnaround]].

### feedback-code-clipart-rejected
> origem: memória/feedback-code-clipart-rejected.md (feedback)

- descrição: Flat 2D clipart animation drawn by code (canvas shapes, chips, icons) was rejected for \"O olhar deles\"; not pro quality
On 2026-12-08 the user stopped the free 2D motion-graphics version of "O olhar deles". He said: "Pode parar, não tá ficando bom não."
- **What he rejected:** canvas-drawn flat clipart. That meant a cartoon dog head, a house, clocks, label chips, and empty cream backgrounds with blobs.

**Why:** it reads as children's clipart or a slideshow. Frames are empty, the elements are generic, and there's no depth or texture. That's the same ceiling as [[feedback-collage-ceiling]].

**How to apply:**
- Don't propose hand-coded flat-shape illustration as the pro look again.
- Pro quality needs real illustrated assets or a validated style from the catalog. Related: [[project-visual-quality-bar]].

### feedback-hybrid-motion-graphics-camera
> origem: memória/feedback-hybrid-motion-graphics-camera.md (feedback)

- descrição: Hybrid (nimel) style = motion-graphics camera moves (zoom/slide/highlight with holds), not Low-Poly continuous travel; living wallpaper bg; stronger support colors
In the hybrid style (code drawings + framed real clips), the camera does motion-graphics moves: zoom in, zoom out, lateral slide and back, highlight an object, each with a soft arrival and a short reading hold. Scene changes use short transitions. Continuous camera travel through a world belongs to Low-Poly only. No dizziness. Background is a living paper wallpaper with a soft effect and particles. Support colors (ocre, ardósia, sálvia) are stronger, for more life. Overrides the "continuous camera travel" part of [[feedback-motion-and-turnaround]] for this style.

**Why:** user, 2026-12-08, after v9 of the dog video: quality improved, but continuous travel "é do low poly, não aqui".

**How to apply:** a camera shot list per idea. The camera ≥ 9.09 %/s gate floor does not apply to hybrid. Claude directs and AGY/Gemini executes (see [[feedback-claude-intermediary-gemini-heavy]]). Rule 11 is in tools/estilos/nimel-hibrido/prompt.md.

User, 2026-12-08: Claude may code too, mainly the quality-critical parts (drawing, composition, polish). AGY does what it does well, and Claude guarantees the quality.

### feedback-posts-are-style-refs
> origem: memória/feedback-posts-are-style-refs.md (feedback)

- descrição: When the user sends an Instagram/social post, the default ask is to extract its VISUAL STYLE as a catalog reference, not to evaluate the tool/workflow it promotes
When the user sends a post/reel (Instagram etc.), the main goal is usually the **visual style**: analyze the look (palette, type, texture, motion, composition) and judge whether it is worth extracting as a style reference for `tools/estilos/`, the same way Low-Poly and the other validated styles were extracted from outside references and then validated by him. The workflow is his and already lives in the repo; don't judge the post as a tool/flow replacement.

**Why:** 2026-12-08 he corrected me after I evaluated a "Vox-style skill" reel as a workflow/tool ("o fluxo é meu... a maioria das vezes que te mando post é do estilo").

**How to apply:** Default to style analysis (frames + description of the look + whether it fits/adds to the catalog). Only evaluate tool/flow when he asks about it explicitly. Growth/tips posts (title, thumbnail) still go through the insumos flow. Related: [[feedback-full-style-prompt]], [[feedback-rules-from-analysis-not-bias]].

### feedback-lab-one-format
> origem: memória/feedback-lab-one-format.md (feedback)

- descrição: Lab tests only validate a style — one format (16:9), stop as soon as the user validates; no vertical/extras
In the lab (style bake-offs like `lab/bakeoff-saigon`), deliver ONE format (16:9) only. The moment the user validates the style, stop: no 9:16 version, no extra polish. Vertical and extras belong to production.

**Why:** 2026-11-24 I kept rendering a 9:16 Blender version after he had approved the style; he got angry ("lab é só um tipo de validação"). The old BRIEF.md asked for both formats; fixed.

**How to apply:** before any long lab run, check whether he already validated; if a brief asks for production-style extras in the lab, follow this rule and fix the brief. Related: [[feedback-plan-confirm]], [[feedback-estimate-before-run]].

## Travas

### Travas de produção (usuário, 2026-12-07)
> origem: knowledge/regras.md §Regras › Travas de produção (usuário, 2026-12-07)

1. **ZERO imagem estática / slide / PowerPoint:** todo elemento desenhado precisa ser animado ao vivo em código com dinamismo a cada 2–3 s, nunca substituído por `.jpg` parado (usuário, 2026-12-07).
2. **ZERO repetição de qualquer ativo:** nenhum vídeo, desenho ou prancha pode aparecer mais de uma vez no vídeo inteiro (usuário, 2026-12-07).
3. **ZERO elemento não pedido na tela:** nunca colocar cabeçalho com nome do canal, "caderno de ciência", tópico ou minutagem no topo do vídeo (usuário, 2026-12-07).
4. **Música por bloco/emoção:** seguir `.agents/skills/audio/SKILL.md` §Música e trocar de música/clima a cada bloco/virada narrativa, nunca 1 loop único contínuo (usuário, 2026-12-07; ref: PIjeg7mAF4g 19:07; iUNQyMGAx8s 0:42).
5. **Conferência visual obrigatória de cada clipe:** todo clipe de vídeo precisa ser verificado visualmente contra a frase exata antes do render e entrar em moldura 16:9/4:3 sem zoom excessivo (usuário, 2026-12-07).

- **Partícula em cena 3D por código:** só muito leve, fina e rara; partícula densa ou sempre em movimento é coisa de motion graphics puro e atrapalha a leitura da cena (usuário, 2026-12-10, nota do filme O olhar deles em Low-Poly: "nos primeiros minutos ficou as partículas muito grossas, toda hora movimentando").
- **Enquadramento mostra a cena inteira:** cortes e aproximações dinâmicos sim, mas sem zoom forte que corta o quadro; título/placa nunca cortado na borda (usuário, 2026-12-10, mesma nota: "ficou cortando muito... títulos de motion ficaram cortados. Às vezes ficou com zoom muito forte").

## Modelos e checklists

### Avaliação de estilo: todos os 109 contra a narrativa (2026-12-02)
> origem: studio/escolha-estilo/exemplos/estilo-avaliacao.md §Avaliação de estilo: todos os 109 contra a narrativa (2026-12-02)

Método (`tools/escolha-estilo/README.md` §Avaliar todos): cinco critérios tirados do `brief.md`, todos os quadros vistos em folha de contato (10 nossos + 99 Opuscar). Sem nota numérica: cada critério é ✓ passa, ~ passa com cuidado, ✗ falha. Regras (`README` §Avaliar todos):
- Sai quem tem ✗ em **Tom**, **Cenas** ou **Movimento** (recorte sobre foto parada = "PowerPoint", reprovado pelo usuário em 2026-11).
- **Neste vídeo, ✗ em Arquivo também tira**: as cenas-chave do brief são documentos reais de 1936 (passaporte, ofício do Itamaraty, jornais que se contradizem); estilo que não aceita foto ou jornal teria de redesenhá-los, e o documento é a prova.
- Ordem dos que ficam: Cenas > Movimento > Tom > Arquivo > Custo (pronto antes de novo). O top 7 é a ordem, sem pular ninguém.

Licença do catálogo Opuscar: imagens e filmes CC BY 4.0, código MIT; os textos STYLE.md e DEMO.md são CC BY-NC e não entram na produção (prompt sempre nosso).

| Critério | Pergunta (do brief) |
|---|---|
| Tom | Sério, anos 1930, absurdo e humilhação, vizinho do nazismo; nada infantil nem fofo |
| Cenas | Leva as cenas-chave: dois lados rivais, documentos (passaporte, jornais de 1936, ofício do Itamaraty), estação de trem à noite em Berlim, navio, Vargas, versões que se contradizem (Richter × Palma), guerra de jornais |
| Arquivo | Aceita foto e jornal de 1936 com licença sem virar outro filme |
| Movimento | A cena inteira se move (regra: nada parado > 3 s; recorte sobre foto parada = "PowerPoint", reprovado em 2026-11) |
| Custo | Já aprovado aqui (pronto) ou novo (prompt nosso + 15 s antes) |

### Eliminados em grupo (falham em Tom ou Cenas)
> origem: studio/escolha-estilo/exemplos/estilo-avaliacao.md §Eliminados em grupo (falham em Tom ou Cenas)

| Grupo | Estilos | Por que sai |
|---|---|---|
| Produto, tecnologia e tela | glass-product, dark-keynote, living-screencast, hologram-hud, desktop-flythrough, spreadsheet, teardown, hardcore-info, precise-mechanism, instruction-manual, circuit-board, security-xray, thermal-camera | Linguagem de produto e interface de hoje; nenhuma cena de 1936 cabe |
| Infantil e fofo | crayon-book, crayon-world, brick-toy, paper-popup, memphis-diorama, lowpoly-island, isometric-picture-book, firefly-pointillism, pictogram-motion, midcentury-toon, scifi-toon, halftone-dossier | Tom de livro infantil ou comercial; ao lado de Hitler soa errado |
| Jogo | pixel-rpg, hd-2d, microgame, game-show | Linguagem de videogame; tira a seriedade |
| Ciência, instrumento e dado | microscope, lidar-survey, satellite-briefing, oscilloscope-math, flow-field, pen-plotter, dataviz, data-physical, pip-simulation, white-model, bauhaus-shapes, swiss-motion, flat-space-explainer, iso-infographic, assembly-line-diagram, blueprint | Feitos para medir e explicar dado; a história é de gente e papel, não de número |
| Quadro e aula | whiteboard, marker-paper, sketchnote, stick-explainer, ipad-sketch, chalkboard, one-line | Tom de aula; não carrega estação nem navio com peso |
| Arte tradicional asiática | ink-wash, shadow-puppet, ukiyoe, papercut-red, printed-long-take | Linguagem visual de outra cultura; confunde o lugar (Berlim, Rio) |
| Pintura e ilustração leve | watercolor, impasto, urban-sketch, colored-pencil, risograph, pop-art, gilded-illumination, stained-glass | Tom poético ou alegre; sem lugar para documento |
| Notícia e esporte de hoje | caption-news, news-package, telestrator, countdown | Voz de telejornal (regra do canal: documentário, nunca notícia) |
| Desenho e anime | rubber-hose, cel-anime-80s, manga-panels, text-flash-cuts | Desenho anos 30 de xícara dançando, ou anime: tom errado |
| Outros | backrooms, ascii-crt, neon-tubes, city-symphony, silhouette-rhythm, tilt-shift, transit-map, double-exposure, scratch-film | Terror de internet, tela antiga, letreiro, sinfonia urbana, natureza ou cidade de brinquedo; nenhum leva as cenas |
| Nossos com tom infantil | nosso:softclay, nosso:voxel, nosso:lowpoly, nosso:diorama, nosso:popup | Massinha, blocos, maquete colorida e pop-up: bons para guerra vista de longe, fofos demais para a humilhação de 1936 ao lado do nazismo |

### Avaliados um a um (os que não caíram no grupo; quem tem ✗ está marcado **sai** na última coluna)
> origem: studio/escolha-estilo/exemplos/estilo-avaliacao.md §Avaliados um a um (os que não caíram no grupo; quem tem ✗ está marcado **sai** na última coluna)

| Estilo | Tom | Cenas | Arquivo | Movimento | Custo | Leitura |
|---|---|---|---|---|---|---|
| nosso:inktoon | ~ | ✓ | ~ | ✓ | pronto | Quadrinho em nanquim com cor chapada: lugares, gente e datas em letreiro; histórico e sério o bastante; foto de 1936 entra num quadro |
| nosso:spotlight | ✓ | ✓ | ✓ | ✓ | pronto | Palco escuro: dois holofotes = duas delegações; foto de 1936 em moldura; navio e estação como cenário |
| opuscar:kino-montage | ✓ | ✓ | ✓ | ✓ | novo | Montagem soviética dos anos 30, a mesma época; manchetes em diagonal fazem a guerra de jornais; quadro todo se move |
| nosso:shadowbox | ✓ | ✓ | ✓ | ✓ | pronto | Caixa com silhuetas: navio, estação e plataforma em camadas; sério |
| opuscar:visual-investigation | ✓ | ✓ | ✓ | ~ | novo | Fontes lado a lado com marcação: o que melhor mostra "o resultado tem duas versões" e jornais que se contradizem; escuro e cheio de texto, cansa num filme inteiro |
| opuscar:comic-history | ~ | ✓ | ~ | ✓ | novo | Caricatura sobre mapa: dirigentes brigando, o absurdo fica visível; risco de ficar infantil e de caricaturar Vargas |
| opuscar:archive-lighttable | ✓ | ✓ | ✓ | ~ | novo | Jornais e fotos de 1936 sob a lupa; sério; tudo é papel parado, depende de câmera sempre andando |
| nosso:pencil | ✓ | ~ | ✓ | ~ | pronto | Desenho a lápis com foto presa: sóbrio e barato; pouca força para a estação à noite |
| opuscar:newsreel | ✓ | ~ | ✓ | ✓ | novo | Cinejornal dos anos 30, tom perfeito; depende de filme de 1936 livre de direitos com a delegação brasileira, que ainda não sabemos se existe |
| opuscar:silent-film | ~ | ✓ | ✗ | ✓ | novo | Cenário de papel cinza, cinema mudo: a noite na estação vira cena; puxa para a comédia pastelão; não leva foto real · **sai (Arquivo ✗)** |
| opuscar:vintage-collage | ✓ | ✓ | ✓ | ✗ | novo | Selo, carta, passaporte: o material certo; mas é recorte sobre papel, o "PowerPoint" que o usuário reprovou · **sai (Movimento ✗)** |
| opuscar:art-deco | ~ | ~ | ✗ | ✓ | novo | Anos 30 bonito; boneco de desenho, sem lugar para foto · **sai (Arquivo ✗)** |
| opuscar:dark-documentary | ✓ | ~ | ~ | ✓ | novo | Noturno e sério; feito para paisagem e técnica, não para gente e papel |
| opuscar:paper-lantern | ~ | ~ | ✗ | ✓ | novo | O trem à noite é lindo, mas é só isso: uma cena, tom de conto · **sai (Arquivo ✗)** |
| opuscar:woodcut | ✓ | ~ | ✗ | ✓ | novo | Xilogravura forte e séria; não aceita foto, tudo teria de ser desenhado · **sai (Arquivo ✗)** |
| opuscar:engraving | ✓ | ✗ | ✗ | ~ | novo | Prancha de museu; não leva ação · **sai (Cenas ✗)** |
| opuscar:silkscreen-poster | ~ | ~ | ✗ | ✓ | novo | Cartaz de viagem anos 30: bom para a rota Rio → Berlim, só isso · **sai (Arquivo ✗)** |
| opuscar:spy-titles | ~ | ~ | ✗ | ✓ | novo | Abertura de filme de espião: silhueta e ritmo; sugere espionagem, que é o arco de outro vídeo (Pessôa) · **sai (Arquivo ✗)** |
| opuscar:one-bit-dither | ✓ | ~ | ~ | ~ | novo | Foto em pontos, tela velha; frio demais |
| opuscar:map-explainer | ✓ | ✗ | ✗ | ✓ | novo | Serve para um trecho (a rota do navio), não para o vídeo · **sai (Cenas ✗)** |
| opuscar:briefing-board | ✓ | ~ | ✓ | ✗ | novo | Quadro de engenharia com fotos presas; parado · **sai (Movimento ✗)** |
| nosso:fotorreal | ✓ | ~ | ~ | ✓ | pronto | Estação e navio vazios ficam muito bons; sem gente (regra de IA realista), e a história é de gente |

### Top 7 (vai para `estilo-ranking.json`)
> origem: studio/escolha-estilo/exemplos/estilo-avaliacao.md §Top 7 (vai para `estilo-ranking.json`)

Ordem pela regra (Cenas ✓ primeiro; dentro, Movimento; depois Tom, Arquivo, Custo):
1. nosso:spotlight (✓✓✓✓, pronto) · 2. nosso:shadowbox (✓✓✓✓, pronto) · 3. opuscar:kino-montage (✓✓✓✓, novo) · 4. nosso:inktoon (Cenas ✓, Mov ✓, Tom ~, pronto) · 5. opuscar:comic-history (Cenas ✓, Mov ✓, Tom ~, Arquivo ~, novo) · 6. opuscar:visual-investigation (Cenas ✓, Mov ~, novo) · 7. opuscar:archive-lighttable (Cenas ✓, Mov ~, novo)
Desempates: spotlight e shadowbox empatam em tudo; spotlight antes porque dois holofotes mostram as duas delegações. inktoon antes de comic-history: empatam em Cenas, Movimento, Tom e Arquivo; ganha em Custo (pronto). visual-investigation antes de lighttable: empatam; mostra as versões que se contradizem.
Logo abaixo, pela mesma regra: 8 newsreel, 9 fotorreal, 10 dark-documentary, 11 pencil, 12 one-bit-dither.
Nota: dois estilos podem conviver no mesmo vídeo (ex.: o principal + visual-investigation só nos trechos de "duas versões"); decisão depois da escolha do principal.

### Revisão 2026-12-02: sem peso para "já aprovado" (pedido do usuário)
> origem: studio/escolha-estilo/exemplos/estilo-avaliacao.md §Revisão 2026-12-02: sem peso para "já aprovado" (pedido do usuário)

O usuário: «Não deve tomar vieses de, porque tá aprovado no canal… analise como especialista e… independente de coisas passadas». Custo sai da ordem (vira só informação); empates decididos pela **lente de retenção**, três pontos com fonte, avaliados no quadro de cada estilo:
- **Gente na tela:** rosto atrai o olhar em vídeo, e rosto real mais que desenhado (Rahman et al. 2014, JEMR, bop.unibe.ch/JEMR/article/download/2378/3574/8602; Frontiers in Psychology 2019, doi 10.3389/fpsyg.2019.02877).
- **Troca de imagem:** o ritmo de cortes de filmes evoluiu para acompanhar a oscilação natural da atenção (Cutting, DeLong e Nothelfer 2010, Psychological Science 21:440, pmc.ncbi.nlm.nih.gov/articles/PMC3485803; há críticas à ligação com atenção).
- **Destaque do documento:** realçar o que importa melhora a compreensão, efeito médio g = 0,53 em 103 estudos (Schneider et al. 2018, Educational Research Review 23:1). Mede aprendizado, não tempo assistido.
Nada disso mede retenção de estilo no YouTube: é hipótese, não medido. A prova é a nota do usuário no 15 s e, depois, a curva do Studio.

| Estilo | Gente | Troca | Destaque |
|---|---|---|---|
| kino-montage | ✓ foto real em tela cheia | ✓ cortes e diagonais | ✓ manchete enorme |
| spotlight | ~ foto pequena na moldura | ~ mesmo palco | ✓ holofote aponta |
| shadowbox | ✗ silhueta | ~ mesma caixa | ~ |
| inktoon | ~ gente desenhada, pequena | ✓ | ✓ letreiro |
| comic-history | ✓ caricatura | ✓ | ~ |
| archive-lighttable | ✓ foto real | ~ papel parado | ✓ lupa |
| visual-investigation | ~ | ~ | ✓ marcação (cansa no filme inteiro) |

Nova ordem: 1 kino-montage · 2 spotlight · 3 shadowbox (os três ✓✓✓✓; desempate pela lente) · 4 inktoon · 5 comic-history (empate; inktoon sem o risco de caricaturar Vargas) · 6 archive-lighttable · 7 visual-investigation (empate; lighttable ganha em gente real e cansa menos).

#### Lente aplicada a todos os que sobraram (12, nossos e da biblioteca no mesmo critério)
Esclarecimento do usuário (2026-12-02): «não é excluindo os que já tá… analisar de forma independente. Todos os estilos do canal e os estilos lá da biblioteca». Os 109 passaram pela mesma régua; os 5 nossos que saíram (Massinha, Voxel, Low-Poly, Diorama, Pop-Up) saíram pelo mesmo motivo de tom dos da biblioteca no grupo "infantil e fofo", não por serem nossos. Os 5 sobreviventes fora do top 7, na lente:
| Estilo | Gente | Troca | Destaque | Por que fica fora |
|---|---|---|---|---|
| opuscar:newsreel | ✓ | ✓ | ✓ | Cenas ~: depende de filme de 1936 com a delegação, sem licença achada |
| nosso:pencil | ~ | ✗ lento | ✓ | Cenas ~ e Movimento ~ |
| nosso:fotorreal | ✗ sem gente (regra de IA realista) | ✓ | ~ | Cenas ~ |
| opuscar:dark-documentary | ✗ | ~ | ~ | Cenas ~ |
| opuscar:one-bit-dither | ~ | ~ | ~ | Cenas ~, frio |
Cinejornal (newsreel) é o único que empata com a Montagem anos 30 na lente; cai por Cenas. Se a pesquisa achar filme de 1936 livre, ele volta a disputar.

#### Correção 2026-12-02: Movimento medido com o nosso material
O usuário apontou: «pode ficar com cara de PowerPoint, já não é um ponto negativo… deveria ter recomendado esse estilo?». Erro meu: dei ✓ em Movimento à Montagem anos 30 pela demonstração, que se move com filme. Para a parte brasileira só existem fotos e jornais parados (filme livre de 1936 é dos Jogos em geral, [Arquivo Nacional dos EUA](https://unwritten-record.blogs.archives.gov/?p=3845); *Olympia* tem dono). Movimento passa a ~, e o "gente em tela cheia" da lente era foto parada. Palco com refletores e Caixa de sombras se movem pelo nosso código 3D, sem depender de filme: ficam ✓✓✓✓ e voltam à frente. Nova ordem: 1 spotlight (holofote aponta o documento; duas luzes = duas delegações) · 2 shadowbox · 3 kino-montage · 4–7 iguais.

## Ferramentas desta etapa

### Arquivos
> origem: studio/escolha-estilo/README.md §Arquivos

- `tools/midia/catalogo/opuscar/` guarda `catalog.json` e uma imagem 1280×720 por estilo, baixadas do repositório deles em 2026-11-25.
- `tools/midia/catalogo/nossos/<id>.jpg` é um quadro tirado a 55% de cada 15 s aprovado.
- Exemplo real: `tools/escolha-estilo/exemplos/estilo-ranking.json`.

### Scripts desta etapa (descrição tirada do cabeçalho de cada um; detalhe no `tools.md`)

- `tools/visao/_gpu.py` — Base comum das ferramentas de visão e áudio (rodam em .venv-ferramentas, só na GPU).
- `tools/visao/cenas.py` — Acha os cortes de um vídeo com PySceneDetect (BSD-3) e, opcional, separa cada tomada num arquivo.
- `tools/visao/instalar.sh` — Recria o ambiente das ferramentas de visão e áudio (.venv-ferramentas) e baixa os modelos que não vêm do
- `tools/visao/objeto.py` — Recorta QUALQUER coisa (tanque, avião, bandeira, documento, pessoa) com SAM 2.1 (Apache-2.0, código e pesos),
- `tools/visao/palavras_wx.py` — Tempo por palavra com WhisperX (BSD-2): Whisper ouve, depois um segundo modelo (wav2vec2 português,
- `tools/visao/prepara_hibrido.py` — Prepara materiais reais para o estilo híbrido na GPU em uma chamada única (.venv-ferramentas).
- `tools/visao/profundidade.py` — Profundidade de uma foto (Depth Anything V2 Small) e, opcional, um parallax 2.5D de prévia.
- `tools/visao/recorte.py` — Separa a pessoa (ou o objeto principal) do fundo com BEN2 (MIT, código e pesos). Sai PNG com transparência.
- `tools/visao/rostos.py` — Onde estão as pessoas numa foto de arquivo: rostos (YuNet) e, opcional, corpo e pulsos (ViTPose++).
- `tools/visao/separa_audio.py` — Separa um áudio em camadas com Demucs (htdemucs, MIT, código e pesos): voz e o resto, ou voz, bateria,
- `tools/visao/sons.py` — Busca de efeito sonoro por descrição em texto com CLAP (LAION, pesos Apache-2.0, via transformers).
- `tools/estilos/cartum/base/render.mjs` — render.mjs — headless Chrome frame-by-frame render of the promptstyle diorama.
- `tools/estilos/desktop/base/render.mjs` — render.mjs: renderiza o ps-lowpoly quadro a quadro em Chrome headless na GPU (Vulkan) e codifica com h264_nvenc.
- `tools/estilos/desktop/base/som_desktop.py` — Som do filme no estilo desktop: eventos saem da própria linha do tempo da tela (out/timeline.json).
- `tools/estilos/diorama/base/render.mjs` — render.mjs — headless Chrome frame-by-frame render of the promptstyle diorama.
- `tools/estilos/fotorreal/base/cena.py` — (sem descrição no cabeçalho)
- `tools/estilos/fotorreal/base/pos.py` — Pós do teste Blender: junta as 4 tomadas, põe textos (≤6 palavras), silhueta, grão leve, áudio e encoda com h264_nvenc.
- `tools/estilos/fotorreal/base/render_all.sh` — Render das 4 tomadas, 16:9 e depois 9:16, retomável (pula quadros prontos).
- `tools/estilos/fotorreal-codigo/base/render.mjs` — render.mjs — GPU frame-by-frame render (reused from studio/estilos/inktoon/base/render.mjs)
- `tools/estilos/inktoon/base/render.mjs` — render.mjs — headless Chrome frame-by-frame render of the promptstyle diorama.
- `tools/estilos/lowpoly/base/render.mjs` — render.mjs: renderiza o ps-lowpoly quadro a quadro em Chrome headless na GPU (Vulkan) e codifica com h264_nvenc.
- `tools/estilos/lowpoly/motor-blocos/bloco.sh` — bloco.sh <ID> [opções do render.mjs, ex.: --redo 30-36]
- `tools/estilos/lowpoly/motor-blocos/render.mjs` — render.mjs: motor único dos blocos do Vietnã (Low-Poly). Chrome headless na GPU (Vulkan) + h264_nvenc.
- `tools/estilos/lowpoly/motor-blocos/short.sh` — short.sh <ID> <fatia1> [fatia2 ...] [--so-som]
- `tools/estilos/lowpoly/motor-blocos/voz_bloco.py` — Corta a voz de um bloco do voz12b (48 kHz estéreo, mesmo nível dos blocos B01/B02) e insere os respiros.
- `tools/estilos/nimel-hibrido/base/render_nimel.mjs` — render_nimel.mjs — Motor único GPU (Chrome Vulkan + h264_nvenc) da base oficial nimel-hibrido.
- `tools/estilos/pencil/base/render.mjs` — render.mjs: renderiza a base do estilo pencil quadro a quadro em Chrome headless na GPU (Vulkan) e codifica com h264_nvenc.
- `tools/estilos/popup/base/render.mjs` — render.mjs — headless Chrome frame-by-frame render of the promptstyle diorama.
- `tools/estilos/shadowbox/base/render.mjs` — render.mjs: renderiza a base do estilo shadowbox quadro a quadro em Chrome headless na GPU (Vulkan) e codifica com h264_nvenc.
- `tools/estilos/softclay/base/build.sh` — (sem descrição no cabeçalho)
- `tools/estilos/softclay/base/render.mjs` — render.mjs — headless Chrome frame-by-frame render of the promptstyle diorama.
- `tools/estilos/softclay/base/sheet.py` — (sem descrição no cabeçalho)
- `tools/estilos/spotlight/base/render.mjs` — render.mjs: renderiza a base do estilo spotlight quadro a quadro em Chrome headless na GPU (Vulkan) e codifica com h264_nvenc.
- `tools/estilos/voxel/base/render.mjs` — render.mjs: renderiza a base do estilo voxel quadro a quadro em Chrome headless na GPU (Vulkan) e codifica com h264_nvenc.
- `tools/fisica/exemplos/predio.mjs` — Exemplo aprovado (2026-11-25, ../ai-youtube-channel-arquivo/lab/predio-fisica, Low-Poly): prédio de 5 andares cede pelos pilares do térreo.
- `tools/fisica/fisica.mjs` — studio/fisica/fisica.mjs: física real (Rapier, Apache-2.0) gravada UMA vez para qualquer estilo three.js.
- `tools/escolha-estilo/escolher.py` — Escolha de estilo de um vídeo: os nossos estilos aprovados + os 99 do Lemo-Opuscar, numa página com imagem.

## Fontes do texto

- .claude/skills/estilo/SKILL.md §Estilo (produção visual)
- .claude/skills/video/etapas/mapa-de-cenas.md §Mapa de cenas e materiais (etapa 3 — antes do 1º render; usuário, 2026-12-05, 2026-12-06)
- studio/escolha-estilo/README.md §Escolha de estilo por vídeo
- studio/fisica/README.md §Física real nas cenas (Rapier)
- memória/project-visual-quality-bar.md (project)
- memória/project-vietna-video-state.md (project)
- .claude/skills/estilo/SKILL.md §Passos
- .claude/skills/estilo/SKILL.md §Ofício de movimento (vale para todo estilo; o prompt do estilo manda no visual)
- .claude/skills/estilo/SKILL.md §Vídeo inteiro: motor de blocos (Low-Poly; os outros estilos seguem o mesmo desenho)
- .claude/skills/video/etapas/mapa-de-cenas.md §Mapa de cenas
- .claude/skills/video/etapas/mapa-de-cenas.md §Materiais
- studio/escolha-estilo/README.md §Como fazer (Opus decide a arte — usuário, 2026-11-20, 2026-12-03)
- studio/escolha-estilo/README.md §Se o escolhido for do Opuscar
- studio/fisica/README.md §Como funciona
- studio/fisica/README.md §Na cena de um bloco (motor `_motor`)
- studio/fisica/README.md §API da gravação (`F` dentro de `montar` e do `roteiro`)
- studio/fisica/README.md §Medidas (prédio, 2026-11-25)
- studio/estilos/nimel-hibrido/README.md §Base Oficial — Nimel Híbrido (`studio/estilos/nimel-hibrido/`)
- studio/estilos/nimel-hibrido/README.md §O que a base entrega pronta
- studio/estilos/editorial-claro/README.md §Estilo Editorial Claro (híbrido; estilo fixo do canal Nimel, definido em 2026-12-06)
- studio/estilos/lowpoly/README.md §Estilo lowpoly (aprovado)
- studio/estilos/popup/README.md §Estilo popup (aprovado)
- studio/estilos/inktoon/README.md §Estilo inktoon (aprovado)
- studio/estilos/softclay/README.md §Estilo softclay (aprovado)
- studio/estilos/diorama/README.md §Estilo diorama (aprovado)
- studio/estilos/pencil/README.md §Estilo pencil (Pencil Sketch, aprovado)
- studio/estilos/spotlight/README.md §Estilo spotlight (Spotlight Stage, aprovado)
- studio/estilos/shadowbox/README.md §Estilo shadowbox (Shadow Box, aprovado)
- studio/estilos/voxel/README.md §Estilo voxel (Voxel, aprovado)
- studio/estilos/cartum/README.md §Estilo cartum (Cartum sobre mapa, aprovado em 2026-12-03)
- studio/estilos/fotorreal/README.md §Estilo fotorreal (Fotorreal no Blender, aprovado)
- studio/estilos/fotorreal-codigo/README.md §Estilo fotorreal-codigo (Fotorreal em código — three.js GPU, aprovado em 2026-12-04)
- research/visual-reference-ampulheta.md §Referência visual: Ampulheta (aberturas)
- research/visual-reference-ampulheta.md §Métricas medidas (cortes secos, ffmpeg scene > 0,30)
- research/visual-reference-ampulheta.md §Linguagem visual observada
- research/visual-reference-ampulheta.md §Implicações para o Lacre
- research/visual-reference-ampulheta.md §Rubrica visual (rascunho v0, para calibrar no teste comparativo)
- research/motion-market-2026-11-19.md §Pesquisa de mercado: motion graphics programático com IA, nível profissional (2026-11-19)
- research/motion-market-2026-11-19.md §1. Resumo executivo (≤12 linhas)
- research/motion-market-2026-11-19.md §2. Tabela comparativa de motores
- research/motion-market-2026-11-19.md §3. Receita profissional: práticas objetivas
- research/motion-market-2026-11-19.md §4. Mapas animados: stack recomendada
- research/motion-market-2026-11-19.md §5. Fotos de arquivo: stack recomendada
- research/motion-market-2026-11-19.md §6. Desempenho e estratégia de render (RTX 3060 6GB, 20 threads, 15 GB RAM)
- research/motion-market-2026-11-19.md §7. Riscos
- knowledge/regras.md §Regras › Imagem e movimento
- knowledge/regras.md §Regras do estilo `nimel-hibrido`
- memória/feedback-collage-fx-quality.md (feedback)
- memória/feedback-collage-ceiling.md (feedback)
- memória/feedback-full-style-prompt.md (feedback)
- memória/feedback-motion-and-turnaround.md (feedback)
- memória/feedback-no-camera-orbit.md (feedback)
- memória/feedback-code-clipart-rejected.md (feedback)
- memória/feedback-hybrid-motion-graphics-camera.md (feedback)
- memória/feedback-posts-are-style-refs.md (feedback)
- memória/feedback-lab-one-format.md (feedback)
- knowledge/regras.md §Regras › Travas de produção (usuário, 2026-12-07)
- studio/escolha-estilo/exemplos/estilo-avaliacao.md §Avaliação de estilo: todos os 109 contra a narrativa (2026-12-02)
- studio/escolha-estilo/exemplos/estilo-avaliacao.md §Eliminados em grupo (falham em Tom ou Cenas)
- studio/escolha-estilo/exemplos/estilo-avaliacao.md §Avaliados um a um (os que não caíram no grupo; quem tem ✗ está marcado **sai** na última coluna)
- studio/escolha-estilo/exemplos/estilo-avaliacao.md §Top 7 (vai para `estilo-ranking.json`)
- studio/escolha-estilo/exemplos/estilo-avaliacao.md §Revisão 2026-12-02: sem peso para "já aprovado" (pedido do usuário)
- studio/escolha-estilo/README.md §Arquivos
