# Tools

> Texto recortado literalmente das fontes antigas (repositório e memória), sem reescrita. Cada bloco traz `origem:`. Só os caminhos de código foram trocados pelos novos (`pipeline/…` e `studio/…` → `tools/…`; tabela no `tools.md`). Montado em 2026-12-13.
> Fonte e porquê das regras desta etapa: seção `## Ferramentas` do `referencias.md` (ler só a sua, com `grep -n "^## "`).

## O que é / quando entra

### Ferramentas de visão e áudio (`tools/visao/`)
> origem: pipeline/tools/README.md §Ferramentas de visão e áudio (`pipeline/tools/`)

Origem: vídeo "7 ferramentas grátis que fazem o Claude Code editar muito melhor" (Lucas Leite, 2026-11-23,
transcrição em `tools/midia/insumos/5w1MaQHh-xc.txt`). Adaptadas ao nosso canal: documentário sem rosto, com fotos e
filmes de arquivo públicos e cenas 3D. Todas locais, grátis, **só GPU**.

Ambiente próprio: `tools/ambientes/ferramentas` (torch 2.8 + CUDA 12.8). Recriar: `bash tools/visao/instalar.sh`.
Rodar: `tools/ambientes/ferramentas/bin/python tools/visao/<ferramenta>.py ...` (cada arquivo explica o uso no topo).
Modelos fora do Hugging Face ficam em `tools/midia/modelos/` (fora do git).

| Ferramenta | Comando | Para que serve no canal | Tempo medido (2026-11-24, RTX 3060 6 GB, inclui carregar o modelo) |
|---|---|---|---|
| YuNet + ViTPose++ | `rostos.py foto.jpg saida.json [--corpo] [--previa p.jpg]` | Onde está cada rosto e corpo (ombros, pulsos) numa foto de arquivo: zoom e câmera até a pessoa certa, reenquadrar 16:9 → 9:16 | 26 s (foto de 20 rostos, com corpo) |
| BEN2 | `recorte.py foto.jpg saida.png [--fundo-escuro e.jpg]` | Pessoa sem fundo: thumbnail, texto atrás da figura, escurecer só o fundo. Melhor com 1–3 pessoas; em multidão a borda de baixo borra | 20 s |
| Depth Anything V2 **Small** | `profundidade.py foto.jpg mapa.png [--video p.mp4 --foco X,Y]` | Foto parada vira cena 2.5D (perto mexe mais que longe). O mapa alimenta a cena 3D/HyperFrames; `--video` faz a prévia | 24 s (mapa + prévia de 6 s) |
| SAM 2.1 small | `objeto.py foto.jpg m.png --ponto X,Y` · `objeto.py clipe.mp4 pasta/ --caixa X,Y,W,H` | Recorta qualquer coisa (tanque, bandeira, documento) e segue no vídeo de arquivo | 16 s (foto); vídeo não medido |
| WhisperX | `palavras_wx.py roteiro.md narration.wav words.json` | Tempo por palavra com alinhamento forçado; mesmo `words.json` do `align_words.py` | 93 s para 59 s de áudio |
| CLAP | `sons.py indexa pasta/` · `sons.py busca pasta/ "metal door slam"` · `sons.py nota a.wav "explosion"` | Achar efeito sonoro por descrição numa biblioteca nossa (descrição em inglês acerta mais) | 25 s (índice de 6 sons + busca) |
| Demucs | `separa_audio.py entrada pasta/ [--4]` | Separar voz e música: limpar som de arquivo, estudar a trilha de uma referência | 13 s para 30 s de áudio |
| PySceneDetect | `cenas.py video.mp4 cenas.json [--corta pasta/]` | Cortes e ritmo de uma referência; quebrar filme de arquivo em tomadas | 7 s para um vídeo de 10,5 min |

Já usadas antes deste lote: **FFmpeg** (montagem, NVENC), **HyperFrames** e **Remotion** (skill `claude-video`,
placas e vinhetas por código).

### project-orchestra-free-executors
> origem: memória/project-orchestra-free-executors.md (project)

- descrição: Claude como maestro econômico; execução no OpenCode (modelos grátis) e Gemini CLI via orchestra/
ATUALIZAÇÃO 2026-11-24: a orquestra foi arquivada (`_arquivo/`); `.agents/skills/<nome>` agora é atalho para `.claude/skills/<nome>` (espelho para Codex/OpenCode). Conferir se `orchestra/` existe antes de usar o que segue.

Desde 2026-11-20 o usuário quer Claude só como cérebro (planejar, brief curto, decidir, aprovar), por causa do limite de 5 h do plano (lote 1 com agentes Opus gastou ~740 mil tokens).

**Why:** cada falha custava 5 h de espera; o usuário pediu para economizar tokens operacionais.

**How to apply:**
- Tarefas vão em `orchestra/tasks/<id>.md` e rodam com `orchestra/run.sh opencode|gemini <id> [modelo]`. Leio só `orchestra/results/<id>.json`.
- Revisão visual pelo Gemini com `orchestra/review.sh <cena> <ciclo>`. O Gemini Flash é leniente, então confiro 1 folha de contato.
- Flow pelo flow-mcp (`~/flow-mcp`, 0 crédito).
- Gemini CLI usa a chave `GEMINI_API_KEY` do `.env`, com `-m gemini-3.5-flash`. O Pro tem cota 0.
- OpenCode 1.19.6, configurado em `opencode.json` e `AGENTS.md`.

Regras em CLAUDE.md (R15 revisada + seção Orquestração). Ver [[project-vietna-video-state]].

### project-workflow-app-vision
> origem: memória/project-workflow-app-vision.md (project)

- descrição: User wants the local app (localhost:8780) to become a visual production-workflow board showing each role/agent's output
Stated 2026-11-24: the local app should become a visual workflow of the whole video production — from topic research (first piece: pesquisa.html) through each stage — showing what each role/agent produced (researcher, scriptwriter, visual producer, etc.), objective, simple, good UI.

**Why:** he wants to follow and judge each agent's results visually instead of reading chat.
**How to apply:** new stage pages should plug into this board; start from tools/app/ (galeria.py, pesquisa.py, serve.py). Related: [[feedback-research-semaforo]], [[feedback-always-app-link]].

## Especificações (como fazer)

### Decisões e limites (medidos)
> origem: pipeline/tools/README.md §Decisões e limites (medidos)

- **MediaPipe** está instalado mas **não é usado**: no Linux a GPU dele falha justamente quando acha alguém
  ("Failed to create custom tensor buffer"; versão 0.10.21 nem abre a GPU), e foi feito para UMA pessoa perto da
  câmera (achou 0 pessoas na foto de grupo). No lugar: **ViTPose++** (Apache-2.0, GPU), dentro do `rostos.py --corpo`.
  Ele dá 17 pontos do corpo; mão = pulso (sem os dedos).
- **YuNet** roda pelo onnxruntime-gpu (o OpenCV do pip não tem CUDA). Foto inteira + ladrilhos, para achar rosto
  pequeno de foto de grupo. Na foto da Lei dos Direitos Civis (1964): 19 rostos certos e 1 falso (o selo
  presidencial, confiança 0,70, maior que a de um rosto real cortado na borda, 0,66). Por isso: **olhar a prévia**
  e escolher o rosto pelo número; o `foco` automático é só o maior rosto.
- Acham **onde** está a pessoa, nunca **quem** é: identidade vem da fonte da foto em `sources.md`.
- **WhisperX × align_words (faster-whisper)** no Short 2 do Vietnã (133 palavras): o início da palavra difere
  mediana 0,04 s, 90% abaixo de 0,18 s, máximo 0,71 s. Isso mede a diferença, não quem acerta: não há gabarito
  marcado à mão. O padrão segue o `align_words.py`; trocar só com um teste de sincronia aprovado pelo usuário.
- **CLAP** (teste com 6 sons: voz, música, bipe, ruído grave, aplausos, locomotiva): a busca por
  texto achou o arquivo certo em 4 de 6. Acerta som com cara própria (voz, bipe, aplausos, trem); erra som
  abstrato ("ruído grave" deu o bipe; "música" deu os aplausos, embora a nota do arquivo de música aponte "music").
  Serve para **filtrar** uma biblioteca grande, não para escolher sozinho: ouvir os 5 primeiros.
- Quase todo o tempo é carregar o modelo (~10-15 s); várias fotos numa chamada só ficam bem mais rápidas.
- Recorte sobre foto parada sozinho = "PowerPoint" (feedback do usuário): use com movimento de cena inteira.

### Tempos medidos (base das estimativas, R20)
> origem: knowledge/tempos.md §Tempos medidos (base das estimativas, R20)

| Etapa | Tempo | Medido em |
|---|---|---|
| Shadow Box three.js (Vulkan + nvenc, RTX 3060), 15 s 1920×1080 com 56 amostras de foco, 450 quadros | 11,4 min de render (1,5 s/quadro; 1 quadro avulso de teste: 2,4 s); trabalho inteiro (cena + 2 rodadas + som + gates) 45 min | 2026-11-25, 15 s cemitério Salvador |
| Render de 1 cena (GPU, Remotion vulkan) | ~20 s (28 s de vídeo) | 2026-11-22, S10 |
| Blender Cycles (OptiX, RTX 3060 6 GB), 15 s 1920×1080 com 48 amostras, 450 quadros | 35 min (2,9 s/quadro no telhado; 7,2 s/quadro no portão com árvores) + pós 17 s | 2026-11-24, teste Saigon |
| Blender Cycles Low-Poly (OptiX, RTX 3060 6 GB), 1920×1080 com 32 amostras | ~9,8 s/quadro (medido nos últimos 20 quadros) → 15 s ≈ 73 min; parado em 12,2 s para validar | 2026-11-24, teste Saigon Low-Poly |
| Render de 5 cenas (2,2 min de vídeo) | 1 min 36 s | 2026-11-22, L2 |
| Quadros de conferência de 1 cena | ~11 s | 2026-11-22 |
| scene_gates + render_check de 1 cena | ~15 s | 2026-11-22 |
| Física por visão de 1 cena (Gemini grátis, 5 votos) | ~4 min | 2026-11-22 (substituída) |
| Antigravity (agy), 1 pergunta com 1 imagem | ~13 s | 2026-11-22, teste 8/8 |
| Antigravity, gate de época de 46 imagens numa chamada | 5 min 10 s | 2026-11-22 |
| Ollama qwen3-vl:4b local, 1 pergunta | 2–4 s (1ª carga 58 s) | 2026-11-22, teste 7/8 |
| Download de 92 imagens do Flow | 1 min 41 s | 2026-11-20 |
| Flow Agent, 2 imagens | 66 s | 2026-11-20 |
| Flow Agent, lote de 18 imagens (com referências) | 7 min 57 s | 2026-11-22, poses L2 |
| Flow Agent, lote de 50 imagens | não medido (projeção ~15–20 min, chute) | medir no L3 |
| Física por visão (agy), 5 cenas / 42 perguntas, junto com a revisão | 29 min | 2026-11-22 |
| Revisão com nota (agy flash-high), 1 cena | ~6–11 min (5 cenas, 3 em paralelo: ~6 min no total) | 2026-11-22 |
| Gate de época (agy), 18 imagens | 6 min 26 s | 2026-11-22 |
| Flow Agent, 18 poses sem referência | 4 min 57 s | 2026-11-22 |
Flow 1 imagem (folha de marcha): 1 min 33 s, 2026-11-22
| Visão local, gabarito de 8 casos: qwen3-vl:4b | 7/8 em 27 s (cabe todo na VRAM) | 2026-11-22 |
| Visão local: qwen3-vl:8b | 7/8 em 73 s (4,0 de 6,3 GB na VRAM) | 2026-11-22 |
| Visão local: qwen2.5vl:7b 7/8 em 111 s · gemma3:4b 4/8 · minicpm-v:8b 4/8 (aprovam tudo) | — | 2026-11-22 |
| Visão local, consenso 4b+8b (reprova se qualquer um reprovar) | 8/8 em 157 s (~20 s/pergunta, troca de modelo na VRAM) | 2026-11-22 |
| Low-poly 3D, 60 s 1080p (32 amostras, GPU), render + mix | 3 min 18 s – 3 min 27 s | 2026-11-22, âncora ANC |
| Low-poly 3D, bloco de 72,5 s 1080p (32 amostras, GPU), render + mux | 2 min 44 s | 2026-11-23, B01 com respiros |
| Mix de um bloco a partir dos sons salvos (`mix_auto`, gera as camadas) | 31–110 s (9 blocos: 7 min 8 s) | 2026-11-23, Vietnã |
| Mixagem do filme pelas camadas (`mixagem.py`: música por capítulo nivelada + ajustes + mux) | 85 s para 11:27; 80 s para 11:47 | 2026-11-23, Vietnã |
| Cartão de capítulo de 5 s (`bloco.sh`, som + vídeo + mux) | 20 s cada | 2026-11-23, Vietnã |
| Upload do filme no Studio (1,2 GB, 11:47) pelo Chrome do projeto + preencher tudo por CDP | envio ~3 min; preenchimento ~10 min | 2026-11-23, Vietnã |
| Low-poly 3D, amostra de 60 s do zero (direção + código + 2 renders + conferência), Opus | ~17 min; ~10 pontos do limite de 5 h | 2026-11-22 |
| Validar tema (`valida_tema.py`: autocompletar a..z + busca de 40 vídeos) | ~7-8 s por tema | 2026-11-24 |
| Calibração da régua de tema (37 temas) | 4 min 42 s | 2026-11-24 |
| Radar de tendências (`trend_radar.py`, 12 consultas) | 3 min 19 s | 2026-11-24 |
| Oferta de um tema (`supply.py`, 9 consultas) | ~50 s por tema | 2026-11-24 |
| Validar 15 temas de uma vez (`valida_tema.py`) | 1 min 57 s | 2026-11-24 |
| Limpeza de fechamento do Vietnã (mover entrega + apagar cache) | < 1 min, liberou 10 GB | 2026-11-24 |
| Oferta de 12 temas em lote (`supply.py`, 9 consultas cada) | 10 min 2 s (~50 s por tema) | 2026-11-24 |
| Histórias candidatas medidas (`historias.py`, 12 histórias) | 2 min 55 s | 2026-11-24 |
| Estrutura de 11 vídeos de referência (`estrutura.py`: legenda + gráfico "mais repetidos") | ~5 min sem cache (com novas tentativas por limite do YouTube); 21 s com cache | 2026-11-24 |
| Rodada de narrativa de uma história (fontes + referências medidas + estrutura + página) | ~16 min (17:07–17:23) | 2026-11-24, cemitério de Salvador |
| Voz clonada do usuário (Chatterbox Multilingual, GPU RTX 3060, pico 3,6 GB) | 42 s de geração para 61 s de áudio; 9 s para carregar o modelo; instalação 1 min + modelo ~1 min | 2026-11-24 |
| Voz Kokoro pm_santa agora na GPU (onnxruntime-gpu) | 5,4 s para 63 s de áudio, contando a carga | 2026-11-24 |
| Transcrição Whisper small na GPU (antes caía no processador sem avisar) | 3–4 s para 61 s de áudio | 2026-11-24 |
| Voz clonada, versão pt-br (Chatterbox V3 pt-br, GPU, pico 3,7 GB) | 72–76 s de geração para ~80 s de áudio; download do modelo ~4 min | 2026-11-24 |
| Instalar as ferramentas de visão e áudio (`tools/visao/instalar.sh`, ~8 GB) | 3 min 53 s de pacotes + ~1 min de modelos | 2026-11-24 |
| Rostos + corpo numa foto de grupo (`rostos.py --corpo`, GPU) | 26 s, quase tudo carga do modelo | 2026-11-24 |
| Pessoa sem fundo (`recorte.py`, BEN2, GPU) | 20 s por foto, com carga | 2026-11-24 |
| Profundidade + prévia de parallax de 6 s (`profundidade.py`, GPU + NVENC) | 24 s | 2026-11-24 |
| Recorte de objeto numa foto (`objeto.py`, SAM 2.1, GPU) | 16 s | 2026-11-24 |
| Tempo por palavra com WhisperX (`palavras_wx.py`, GPU) | 93 s para 59 s de áudio | 2026-11-24 |
| Separar voz e música (`separa_audio.py`, Demucs, GPU) | 13 s para 30 s de áudio | 2026-11-24 |
| Cortes de um vídeo de 10,5 min (`cenas.py`, PySceneDetect) | 7 s | 2026-11-24 |
| Busca de som por texto (`sons.py`, CLAP, GPU, meia precisão) | 25 s para indexar 6 sons + buscar | 2026-11-24 |
| Quadro parado Low-Poly 1920×1080, 32 amostras (three.js, GPU) | ~2 s | 2026-11-25, cemitério quadro 1 |
| Quadro parado Diorama 1920×1080, 26 amostras (three.js, GPU) | 2,8 s no total | 2026-11-25, cemitério quadro 1 |
| Quadro parado Fotorreal (Blender Cycles OptiX) | teste 960×540 64 spp: ~6 s; final 1920×1080 128 spp: 11 s no total, com montagem da cena | 2026-11-25, cemitério quadro 1 |
| Quadro parado Fotorreal 1920×1080 por amostras (Blender OptiX + denoiser, cena do cemitério, com carga ~4 s) | 8 spp 4,2 s · 16 spp 4,6 s · 32 spp 7,0 s · 48 spp 10,0 s · 128 spp 17,6 s · 16 spp em 960×540 1,9 s; 16 e 48 quase iguais parados; tremido em movimento não medido | 2026-11-25, ../ai-youtube-channel-arquivo/lab/cemiterio-quadro1/fotorreal/spp |
| Low-Poly 15 s 1920×1080, 40 amostras (three.js, GPU), chuva + cidade + espelho d'água | render 2,6 min (2 renders: 160 s e 157 s); estimativa era chute de 5–15 min; mix com 2 gates ~20 s | 2026-11-25, cemitério 15 s |
| Quadros parados Low-Poly 1920×1080, 32 amostras (three.js, GPU), 6 quadros para thumbs | 7 s no total (0,7–1,6 s/quadro); estimativa era ~1 min | 2026-11-25, thumbs do cemitério |
| Earshot: instalação / gerar sons | instalação ~30 s; 19 sons 45,3 s · 12 sons 16,6 s · 2 sons 2,7 s | 2026-11-25, ../ai-youtube-channel-arquivo/lab/earshot-teste |
| Earshot no fluxo (troca de timbre do bloco) | 20 sons 43,2 s na 1ª vez · 0,1–0,3 s do cache | 2026-11-25, cemitério 15 s (cópia) |
| Física Rapier: instalação / simulação do prédio (389 peças, 6,5 s, 240 passos/s) | instalação 2 s; simulação 1,3 s (CPU, só uma vez) | 2026-11-25, ../ai-youtube-channel-arquivo/lab/predio-fisica |
| Low-Poly 6 s 1920×1080, 40 amostras, 389 peças com física (three.js, GPU) | render 40 s; estimativa era 25 s (escala do 60 s medido); 6 quadros de teste 960×540 ~3 s | 2026-11-25, ../ai-youtube-channel-arquivo/lab/predio-fisica |
| Quadros-chave do mapa de cenas Low-Poly (8 stills 1920×1080, 56 amostras, three.js GPU) | render 1,0–1,6 s por quadro (testes 960×540 ~1 s); total com escrita das 8 cenas e 2 rodadas de correção 16,8 min | 2026-11-26, cemitério de Salvador (cenas 03, 10, 29, 37, 43, 50, 52, 56) |
| Voz Kokoro pm_santa 0,88, vídeo longo (cemitério, 1569 palavras, 790 s de áudio) + tempo por palavra, GPU | 26 s voz + 49 s alinhamento | 2026-11-26 |
| Voz Kokoro refeita (título de capítulo duplicado removido), 780,5 s + alinhamento, GPU | 71 s no total | 2026-11-26, cemitério |
| Render fase 1 do cemitério (Low-Poly, three.js GPU, 1920×1080, 40 amostras): vinheta, 8 cartões de capítulo, bloco B01 de 40,65 s | VIN 34 s inteiro / 12 s só som; cartões ~39 s cada / ~13 s só som; B01 507 s inteiro (vídeo 6,2 min em 9 trechos; estimativa era ~4 min, chute) e ~60 s por refação só de som; quadros de teste 960×540 ~1 s cada | 2026-11-26, cemitério de Salvador |
| Cemitério B02 retomado do cache (83,5 s de vídeo; 9 de ~17 trechos já prontos) | 455 s | 2026-11-26, medido |
| Cemitério B03 inteiro (47,4 s de vídeo) | 346 s (~7,3 s de render por s de vídeo) | 2026-11-26, medido |
| Cemitério B04 (55,7 s de vídeo) | 320 s inteiro; só som 99–151 s | 2026-11-26, medido |
| Cemitério B05 (45,5 s de vídeo) | 264 s | 2026-11-26, medido |
| Cemitério B06 (52,6 s; multidão 336 + física) | 401 s inteiro; só som 88 s | 2026-11-26, medido |
| Cemitério B07 (53,5 s de vídeo) | 306 s inteiro; só som 71–82 s | 2026-11-26, medido |
| Cemitério B08 (74,1 s de vídeo) | 456 s (~6,2 s por s) | 2026-11-26, medido |
| Cemitério B09 (41,4 s de vídeo) | 236 s (~5,7 s por s) | 2026-11-26, medido |
| Cemitério B12 (52,7 s de vídeo) | ~217 s inteiro (~4,1 s por s; vídeo 126 s, 1ª rodada 214 s + `--so-som` 45 s; 2ª correção `--so-som` F13: 45 s) | 2026-11-28, medido |
| Cemitério B13 (42,8 s de vídeo) | 167 s inteiro (~3,9 s por s; vídeo 92 s); correção fade (2 trechos em cache): 77 s (vídeo 21 s); correção `--so-som` F13: 38 s | 2026-11-28, medido |
| Mixagem do filme inteiro do cemitério (`mixagem.py`: 22 blocos em camadas + 9 partes musicais niveladas + mux, 13:00 / 780,5 s) | 147 s | 2026-11-28, medido |
| Voz Kokoro pm_santa 0,88, vídeo longo v7 (cemitério Opção A, 1.503 palavras, 639,2 s / 10:39 de áudio) + alinhamento `align_words.py`, GPU | 17,5 s voz + 31,1 s alinhamento (48,5 s total) | 2026-11-29, medido |
| Cemitério v7 Lote 1 — 4 cartões curtos de 2,0 s (`CP1`–`CP4`, Low-Poly 1080p 32 spp GPU + Earshot + mix) | CP1 19 s · CP2 13 s · CP3 14 s · CP4 14 s (~5 s vídeo cada; total 60 s) | 2026-11-29, medido |
| Cemitério v7 Lote 1 — `B01` Cold Open 3D (50,69 s, 1080p 32 spp GPU, 11 trechos) | 250 s inteiro (vídeo 151 s / 2,5 min; ~3,0 s/s); `--so-som` 49 s; `--redo 0-5` 74 s (vídeo 12 s); 12 stills 960×540 em 6 s | 2026-11-29, medido |
| Cemitério v7 Lote 1 — `B02` Ato 1a (59,77 s, 1080p 32 spp GPU, 12 trechos) | 234 s inteiro (vídeo 129 s / 2,2 min; ~2,2 s/s); `--so-som` 65–94 s; 10 stills 960×540 em 5 s | 2026-11-29, medido |
| Cemitério v7 Lote 2 — `B03` Ato 1b (69,42 s, 1080p 32 spp GPU, 14 trechos) | 306 s inteiro (vídeo 175 s / 2,9 min; ~2,5 s/s); `--so-som` 85–86 s; 9 stills 960×540 em 5 s | 2026-11-29, medido |
| Cemitério v7 Lote 2 — `B04` Ato 1c (77,06 s, 1080p 32 spp GPU, 16 trechos, multidão 252 + física Rapier `bake.json`) | 301 s inteiro (vídeo 182 s / 3,0 min; ~2,4 s/s); `--so-som` 79 s; 12 stills 960×540 em 5 s | 2026-11-29, medido |
| Cemitério v7 Lote 3 — `B05` Ato 2a (64,56 s, 1080p 32 spp GPU, 13 trechos, escritório + Frézier 1716 + Bellin 1764 + macro lupa) | 276 s inteiro (vídeo 186 s / 3,1 min; ~2,9 s/s); `--so-som` 54 s; 8 stills 960×540 em ~4 s | 2026-11-29, medido |
| Cemitério v7 Lote 3 — `B06` Ato 2b (58,13 s, 1080p 32 spp GPU, 12 trechos, 3 mapas alinhados + satélite Salvador + Iphan + chuva) | 208 s inteiro (vídeo 129 s / 2,2 min; ~2,2 s/s); 1ª passada 0 erro som; 8 stills 960×540 em ~4 s | 2026-11-29, medido |
| Cemitério v7 Lote 4 — `B07` Ato 3a (61,27 s, 1080p 32 spp GPU, 13 trechos, cerimônia 14/05 + temporal/lona 4 dias + corte 3 m) | 270 s inteiro (vídeo 139 s / 2,3 min; ~2,3 s/s); 1ª passada 0 erro som; 8 stills 960×540 em ~3 s | 2026-11-29, medido |
| Cemitério v7 Lote 4 — `B08` Ato 3b (56,95 s, 1080p 32 spp GPU, 12 trechos, chão original + épico 5º dia pincel/dentes + mapa cruz/Y + livros) | 232 s inteiro (vídeo 138 s / 2,3 min; ~2,4 s/s); 2× `--so-som` (65 s cada) para F13/silêncio; 8 stills 960×540 em ~3 s | 2026-11-29, medido |
| Cemitério v7 Lote 5 — `B09` Ato 4a (82,03 s, 1080p 32 spp GPU, 17 trechos, arquivo 11 livros + esquife + página real Banguê + virada/comparativo 80–100 mil vs Pretos Novos + UNESCO + 2 lados) | 391 s inteiro (vídeo 282 s / 4,7 min; ~3,4 s/s); 1ª passada 0 erro som; 9 stills 960×540 em ~5 s | 2026-11-29, medido |
| Cemitério v7 Lote 5 — `B10` Ato 4b (52,69 s, 1080p 32 spp GPU, 11 trechos, peso carros/osso + acordo/cavaletes/placa + auditório/memorial + Enquadramento 3 m/cruz + mapa Brasil CTA) | 200 s inteiro (vídeo 123 s / 2,1 min; ~2,3 s/s); 1ª passada 0 erro som; 9 stills 960×540 em ~4 s | 2026-11-29, medido |
| Mixagem do filme inteiro v7 (`mixagem.py`: 14 peças em camadas + 7 trechos musicais de 6 faixas licenciadas + mux, 10:40,4 / 640,4 s) | 90–101 s; recálculo `--so-som` de B01–B04 para F12: 63 s + 58 s + 79 s + 70 s | 2026-11-29, medido |
| Preenchimento e agendamento no YouTube Studio por CDP (`studio.mjs`: substituir 3 thumbs A/B + criar playlist pública + rádios + 13 tags + `.srt` + programar 29/11 10:00 + conferência) | ~17 min (03:24–03:41; inclui ~3,5 min no anexo da legenda `.srt`) | 2026-11-29, cemitério de Salvador |
| Short vertical 1080×1920 (SH1 cemitério, 38,3 s, 12 fatias Low-Poly) | 291 s inteiro = 7,6 s de render por s de vídeo; só som (--so-som) 43 s | medido 2026-11-30 |
| Short vertical 1080×1920 (SH2 cemitério, 44,5 s, 9 fatias Low-Poly) | 265 s inteiro = 6,0 s de render por s de vídeo; refazer 1 fatia + montar com cache 85 s; só som (--so-som) 43 s | medido 2026-11-30 |
| Short SH2 correção, 3 fatias refeitas (17,8 s de vídeo, 1080×1920) + montagem | 77 s as 3 fatias --full (4,3 s de render por s) + 79 s montagem com cache, som e master = 156 s | medido 2026-11-30 |
| Short vertical 1080×1920 (SH3 cemitério, 42,0 s, 8 fatias Low-Poly) | 273 s inteiro = 6,5 s de render por s de vídeo; só som (--so-som, Earshot) 34–48 s por rodada | medido 2026-11-30 |
| Correção de Short (SH3: refazer 1 fatia de 7,8 s na GPU + juntar + refazer o som) | 71 s (fatia 24 s + som 41 s); só som de novo 35 s | medido 2026-12-01 |
| Correção de Short SH2 (refazer 1 fatia de 6,96 s na GPU + juntar 9 fatias com cache + som + master) | fatia 28 s + montagem 76 s = 104 s | medido 2026-12-01 |
| Correção de Short SH1 (refazer 2 fatias, 9,8 s de vídeo na GPU + juntar 12 fatias com cache + som + master) | fatias 62 s + montagem 85 s = 147 s; quadros de teste 540×960 ~20 s por rodada | medido 2026-12-01 |
| Correção de Short SH1 ciclo 2 (refazer 1 fatia de 5,6 s na GPU + juntar 12 fatias com cache + som + master) | fatia 33 s + montagem 86 s = 119 s | medido 2026-12-01 |
| Correção de Short ciclo 2 (SH3b reenquadrada: 1 fatia de 7,8 s na GPU + juntar + refazer o som) | 65 s (fatia 0,4 min + som) | medido 2026-12-01 |
| Correção de Short ciclo 3 (SH3b rótulos presos à cabeça: 1 fatia de 7,8 s na GPU + juntar + refazer o som) | 66 s (fatia 30 s + som 35 s); quadros de teste 6 por rodada ~5 s | medido 2026-12-01 |
| Upload privado de 2 Shorts no Studio por CDP (título, descrição, capa, rádios, vídeo relacionado, Privado) + conferência dos 3 nas páginas de edição | ~10 min os dois (14:42–14:52), depois da confirmação de identidade feita pelo usuário | medido 2026-12-01 |
| Agendar 3 Shorts já enviados no Studio por CDP (página de edição: data, hora, Concluir, Salvar) + conferência na lista | ~14 min os três (12:16–12:30) | medido 2026-12-01 |
| Cartum sobre mapa, 15 s (estilo novo, kit K three r187): render 1920×1080 de 480 quadros na GPU | 55 s (~0,11 s/quadro); quadro de teste ~1 s cada; som sintetizado 1,2 s; mix+gates ~20 s | medido 2026-12-03 |
| Cartum sobre mapa, 15 s, trabalho inteiro (leitura do prompt, montagem da cena, 3 quadros de teste, 2 rodadas de correção, render, som, gates) | ~2,3 h de relógio (22:15 de 02/12 até ~00:35 de 03/12, fora a pausa pelo limite de uso) | medido 2026-12-03 |
| Cartum sobre mapa, 15 s, rodada de direção (9 correções do Opus: papel claro, barco 3D, cais+atletas, faixa, sombras, rótulos, mesa, calendário, som das letras) | render GPU 1920×1080 480 quadros 51 s (~0,11 s/quadro, confirma 55 s); 3 rodadas de quadros ~3 s cada; som+mix+gates ~30 s; rodada inteira ~40 min (00:32–~01:10) | medido 2026-12-03 |
| Cartum sobre mapa, 15 s, rodada QA 2 (14 problemas do revisor: braço com cotovelo, braços cruzados, oceano azul, câmera cais+barco, calendário cedo, lápis, foco, som) | 2 renders GPU 1920×1080 480 quadros 52 s cada (~0,11 s/quadro); quadros de teste 960×540 ~0,2 s cada; som+mix+gates ~10 s | medido 2026-12-03 |
| Cartum sobre mapa, 15 s, rodada QA 3 (8 pontos: costas com textura, lápis, embarque nítido, atleta opaco, braço/passaporte, fim no mar, calendário, BRASIL) | render GPU 1920×1080 480 quadros 53 s; render+som+mix+gates 60 s; 4 lotes de quadros de teste ~5–15 s cada | medido 2026-12-03 |
| Fotorreal em código (three.js, Vulkan + nvenc, RTX 3060, 48 amostras) 8 s 1920×1080 | 78,5 s (0,327 s/quadro, 240 quadros; stills 1080p 0,30–0,39 s) | 2026-12-04, teste cão |
| Fotorreal em código aprimorado (three.js GPU: LightProbe + SSGI + pelagem/córnea + bokeh Vogel 96 amostras + CoC polish, Vulkan + nvenc, RTX 3060) 15 s 1920×1080 | 277,0 s / 4,6 min (0,616 s/quadro, 450 quadros; stills 1080p 0,55–0,71 s; som 0,5 s; mix + gates ~5 s) | 2026-12-04, 15 s cachorro-protecao |
| Fotorreal em código v2 decupado (7 planos, 6 cortes, pastor-alemão com esqueleto 42 ossos, 96 amostras, LightProbe + SSGI + Vogel bokeh, Vulkan + nvenc, RTX 3060) 15 s 1920×1080 | montagem + decupagem + 3 rodadas de stills + mix/gates: 25,9 min; render final 450 quadros: 287,9 s / 4,8 min (0,640 s/quadro; sfx 0,54 s; quadro.jpg 1,28 s); total 30,7 min | 2026-12-04, 15 s cachorro-protecao v2 |
| Fotorreal em código v3 restauração visual v1 (materiais PBR + manto/máscara/micro-normal, mandíbula soldada, focinho esculpido, gradação fria + GI sem halo, silhueta humana com dobras/mãos, reenquadramento P1/P2/P7, 96 amostras, Vulkan + nvenc, RTX 3060) 15 s 1920×1080 | montagem (mapas sem costura + código + 4 lotes de stills em 3 rodadas + QA/gates): 23,5 min; render final 450 quadros: 288,1 s / 4,8 min (0,640 s/quadro; quadro.jpg 1,24 s; parede com mux 4,9 min); total 28,4 min | 2026-12-04, 15 s cachorro-protecao v3 |
| Fotorreal em código 1ª parte cachorro-protecao (three.js GPU Vulkan + nvenc, RTX 3060, 64 amostras) 65 s 1920×1080, 2 blocos | render final 1950 quadros: 787,7 s / 13,1 min (0,402 s/quadro bloco 1; 0,406 bloco 2; parede com mux e quadro 798 s); montagem anterior (mapa, cena, prévias, som): ver at24 do executor, não cronometrada em conjunto | 2026-12-05, parte1 cachorro-protecao |
| Editorial Claro híbrido 1ª parte Nimel (WebGL2 2.5D depth parallax + Canvas 2D editorial, Vulkan + nvenc, RTX 3060) 79,22 s 1920×1080, 2377 quadros | 6 mapas de profundidade 2.5D GPU ~7 s; 12 stills 1080p ~6 s; render final 2377 quadros: 176,3 s / 2,94 min (0,074 s/quadro; estimativa era 2–4 min); som + mix + mux ~8 s | 2026-12-06, parte1 o-olhar-deles |
| Editorial Claro v2 híbrido (vídeos reais intra-frame + colagem/motion graphics Vox + 24 SFX Earshot GPU, Vulkan + nvenc, RTX 3060) 79,22 s 1920×1080, 2377 quadros | 24 SFX Earshot GPU: 55,2 s; render final 2377 quadros: 188,8 s / 3,15 min (estimativa era 3–5 min) + patch 10 s: 21,7 s | 2026-12-06, parte1 v2 o-olhar-deles |
| Editorial Claro v3 híbrido (10 clipes únicos + 5 pranchas editoriais únicas + Kokoro pm_santa + 24 SFX Earshot cache, Vulkan + nvenc, RTX 3060) 80,47 s 1920×1080, 2415 quadros | voz pm_santa + alinhamento GPU: 22 s; 24 SFX Earshot cache: 0,5 s; render final 2415 quadros: 386,4 s / 6,44 min (estimativa era 3–4 min) | 2026-12-06, parte1 v3 o-olhar-deles |
| Filme inteiro Nimel Editorial Claro híbrido (33 cenas, 13 clipes livres + 7 pranchas/gráficos, 3 chunks paralelos GPU Vulkan + nvenc, RTX 3060) 623 s / 10:23 1920×1080 @ 24 fps, 14952 quadros | voz pm_santa 1704 palavras + alinhamento GPU: ~60 s; 36 SFX Earshot + trilha 4 capítulos + master: ~75 s (3,6 s com cache); render 3 chunks paralelos: 10,57 min de relógio (chunk1 10,57 min · chunk2 8,28 min · chunk3 9,75 min; estimativa era 8–12 min) | 2026-12-07, filme completo o-olhar-deles |
| Bloco 2 Nimel 3D Three.js Pintado + 6 vídeos inéditos (23 beats, 4 mundos 3D, Vulkan + nvenc, RTX 3060) 84,18 s 1920×1080 @ 24 fps, 2020 quadros | render final 2020 quadros: 202 s / 3,37 min (estimativa era 3–4 min) | 2026-12-07, bloco 2 (Cap. 1) o-olhar-deles |

- `2026-12-07` — Nimel Cap. 1 Pencil Sketch 3D bursts (`27 s`, 1080p, 12 samples, RTX 3060 Vulkan + `h264_nvenc`): **1,4 min** (medido).
- `2026-12-07` — Nimel Cap. 1 Hybrid composite (`84,18 s`, 1080p, 30 fps, 18 vídeos intra + 6 bursts Lápis, RTX 3060 Vulkan + `h264_nvenc`): **5,9 min** (medido).
- `2026-12-07` — Nimel Intro v4 Caderno a Lápis 3D (`83,14 s`, 1080p, 12 samples, 30 fps, RTX 3060 Vulkan + `h264_nvenc`): **4,1 min** (render 3D) + **11 s** (composite 4 recortes Polaroid com fita crepe via `h264_nvenc` a 224 fps + mix/master) = **4,3 min total** (medido; estimativa era ~5 min).
- `2026-12-07` — Nimel Intro v5 Nanquim + Pincel + 10 vídeos reais em moldes variados (`83,14 s`, 1080p, 30 fps, Chrome GPU Vulkan + `h264_nvenc`): **4,65 min** (render) + **~12 s** (suavização 2 trechos + mix/master) = **4,85 min total** (medido; estimativa era ~3–4 min).
- `2026-12-07` — Nimel Abertura + Ponte + Cap. 1 Contínuo v6 (`225,36 s` / 3 min 45 s, 1080p, 30 fps, prancha editorial grid 84 px + 5 gravuras + 25 vídeos 16:9 sem zoom/corte, Chrome GPU Vulkan + `h264_nvenc`): **14,40 min** (render) + **~25 s** (suavização + mix/master) = **14,8 min total** (medido; estimativa era ~12–13 min).
- `2026-12-07` — Nimel 1ª Parte Real `B01` v7 no motor único (`84,34 s`, 1080p, 30 fps, 100% desenho animado ao vivo em código + 10 clipes 16:9 únicos, Chrome GPU Vulkan + `h264_nvenc` + Earshot + `mix_auto` + `mixagem.py` 2 trilhas + 4 gates + 2 rodadas revisor Portão B): render 1080p **5,17 min** (R1) e **5,75 min** (R2; estimativa era 4–6 min); Earshot **87,8 s** (1ª vez) / **1,8–2,6 s** (cache); `mixagem.py` **19–20 s**; `movimento_check` **~65 s** (medido).

- `2026-12-07` — Nimel 1ª Parte Real `B01` v8 + Bloco 2 `B02` (Ponte + Cartão Cap. 1) no motor único com kit compartilhado (`nimel_kit.js`: desenho/escrita progressivos sem caneta, fundo calmo, molduras sketch maiores, Earshot sutil + `mixagem.py` camadas + 4 gates + 2 rodadas revisor Portão B): `B01` (`84,34 s`, 1080p 30fps GPU Vulkan + `h264_nvenc`) **5,55–5,63 min**; `B02` (`60,84 s`, 1080p 30fps GPU) **4,53–4,67 min** (total ~10,3 min vs estimativa ~9,5 min); Earshot **38,7–67,1 s** (1ª vez) / **1,2–6,1 s** (cache); `mixagem.py` **13–22 s** (medido).
- `2026-12-08` — Nimel 1ª Parte v9 em three.js (`K.run`, mundo 3D único, nanquim progressivo + 6 Polaroids reais, `83,14 s`, 1920×1080, 30 fps, 32 amostras, RTX 3060 Vulkan + `h264_nvenc`): render final **4,5 min (271 s; 0,109 s/quadro)**; 43 stills 960×540 8 spp **12–13 s**; prévia de fluxo 640×360 2 spp **2,1 min (124 s)**; mix + mux biblioteca fixa **~11 s**; `movimento_check` **~58 s** (medido).
- `2026-12-08` — Nimel 1ª Parte v9 fix1 (acentos, pote `VAZIO` direito, margem segura 84 px em 100% dos quadros, `AU101`/`LAOM` sem sobreposição, anatomia adulta do cão, varredura 1 fps 98 quadros 960×540 6 spp em **6,1 s**, prévia fluxo 480×270 2 spp em **2,1 min / 124 s**, 1920×1080 30 fps 32 amostras GPU Vulkan + `h264_nvenc`): render final **4,4 min (263 s render / 265 s parede; 0,105 s/quadro)**; mux + folha 12 quadros **12 s**; `movimento_check` **62 s** (medido).
- `2026-12-08` — Teste raea × nosso motor, mesma cena de lago (`5 s`, 1920×1080, 30 fps, 150 quadros, RTX 3060): raea (Bevy + ray tracing Solari, offline) **23,9 s**; nosso three.js (32 amostras, Chrome Vulkan + `h264_nvenc`) **15,7 s / 0,1 s por quadro**; vídeo lado a lado com nvenc **~3 s** (medido).
- `2026-12-08` — Teste justo raea × nosso motor (mesmo céu HDR, AgX nas duas, exposição −1, sol 40000 lux branco; `5 s`, 1920×1080, 30 fps, 150 quadros, RTX 3060): raea **17,4 s**; nosso three.js (32 amostras, Chrome Vulkan + `h264_nvenc`) **16,1 s** (medido).
- `2026-12-08` — Testes de estilo híbrido "O olhar deles" (trecho 9,5–14,5 s da 1ª parte, `5 s`, 1920×1080, 30 fps, 4 amostras, Chrome GPU Vulkan + `h264_nvenc`): gravura **20,2 s**, voxel **16,8 s**, papel recortado **17,4 s**, risografia **21,3 s**; still de conferência **~0,5 s** cada (medido).
- `2026-12-08` — Testes de estilo "O olhar deles", 2ª leva (mesmo trecho de `5 s`, 1920×1080, 30 fps, 4 amostras, Chrome GPU Vulkan + `h264_nvenc`, com mux do som): laboratório escuro **17 s**, tipografia em movimento **15 s**, lápis vivo (traço calculado por pixel) **28 s**, vidro 3D (transmissão real) **16 s**; 6 stills de conferência **2–6 s** por estilo (medido).
- `2026-12-08` — Testes de estilo "O olhar deles", 3ª leva (mesmo trecho de `5 s`, 1920×1080, 30 fps, 4 amostras, Chrome GPU Vulkan + `h264_nvenc`, com mux do som): HQ **17,0 s**, mosaico **16,3 s**, desktop **16,6 s**, cinema **17,3 s**, VHS **18,0 s**; 6 stills de conferência **3,3–5,0 s** por estilo (medido).
- `2026-12-08` — 5 testes de estilo 3D (low-poly, ink-toon, argila, diorama, palco), 5 s cada, 1920x1080, GPU: **~15 s por vídeo** (medido).
- `2026-12-08` — Filme completo desktop "O olhar deles" (`623,16 s`, 1920×1080, 30 fps, 4 amostras, 4 pedaços em sequência, Chrome GPU Vulkan + `h264_nvenc`): render **23,1 min (1384 s)** (estimativa era ~35 min); som Earshot 172 eventos **285,6 s** (1ª vez) / **105 s** (com cache); concat + mux **~5 s** (medido).
- `2026-12-08` — Filme completo desktop "O olhar deles" v2 (`635,66 s`, com 10 respiros inseridos, 1920×1080, 30 fps, 4 amostras, 4 pedaços em sequência, Chrome GPU Vulkan + `h264_nvenc`): render **26,8 min** (4 × 6,7 min; estimativa era ~23,5 min, medida pela v1), feito 2× (a 1ª saiu com câmera 8,89 %/s, abaixo da régua); teste de 60 s **2,6 min** (medido).
- `2026-12-08` — Filme desktop "O olhar deles" v3 (correções do Portão B; `637,4 s`): re-render de 3 dos 4 pedaços em sequência (1920×1080, 30 fps, 4 amostras, Chrome GPU Vulkan + `h264_nvenc`) **19,9 min (1195 s)** (estimativa era ~20,5 min, medida pela v2); som com cache do Earshot + gates **~2 min** (medido).
- `2026-12-08` — Low-Poly "O olhar deles" L01 completo (`61,87 s`, 1920×1080, Chrome GPU Vulkan + `h264_nvenc`, com som e mux): render **~5,5 min** (328 s e 314 s, 2 rodadas); passe de som **~1,5 min** (medido).
- `2026-12-09` — Low-Poly "O olhar deles" quadros de conferência (960×540, 6 amostras): **~2 s por bloco** em lote de 6 blocos (13 s no total); lote com grade de conferência **~1 min** (medido).
- `2026-12-09` — Low-Poly "O olhar deles" filme completo, 11 blocos L01–L11 (`635,13 s`, 1920×1080, 30 fps, Chrome GPU Vulkan + `h264_nvenc`, `bloco.sh` = vídeo + som + mux por bloco): render por bloco L01 316 s, L02 311 s, L03 137 s, L04 568 s, L05 228 s, L06 311 s, L07 114 s, L08 397 s, L09 156 s, L10 481 s, L11 317 s = **55,6 min** no total (estimativa era ~55 min, medida pelo L01; ~5,3 min por minuto de bloco); só som (`bloco.sh --so-som`, mix + gates) **48–166 s** por bloco; refazer 1 pedaço de 3 s do L10 + som **219 s**; concatenação + mux AAC **40 s** (script inteiro com gate 113 s) (medido).
- `2026-12-09` — Filme Low-Poly "O olhar deles", rodada 2 de ajustes (11 blocos via `bloco.sh`: som + mix + vídeo 1080p + gates, Chrome GPU Vulkan + `h264_nvenc`, RTX 3060): **51,0 min (3060 s)** — L01 312 s, L02 253, L03 117, L04 477, L05 213, L06 264, L07 101, L08 453, L09 160, L10 434, L11 273; concat + render_check do filme **39 s** (medido).
- `2026-12-09` — Filme Low-Poly "O olhar deles", rodada 3 (cortes em palavra, 11 blocos via `bloco.sh`, mesma máquina): **34,6 min (2074 s)** (estimativa era ~52 min, medida pela rodada 2) — L01 199 s, L02 192, L03 100, L04 233, L05 166, L06 180, L07 67, L08 234, L09 111, L10 395, L11 197; concat **102 s**; quadros de teste 480×270 **~20 s para 10 blocos** (medido).
- `2026-12-09` — Filme Low-Poly "O olhar deles", rodada 3: concat 102 s; movimento_check do filme inteiro (`--intro 60`, 635 s) **447 s (7,5 min)** (medido).
- `2026-12-09` — Filme Low-Poly "O olhar deles", rodada 4 (correções de enquadramento, `bloco.sh --redo` só nos trechos afetados, mesma máquina): L01 152 s, L05 134, L06 233, L09 106, L10 349, L11 180 = **19,2 min (1154 s)** (estimativa era ~18–23 min, medida pela rodada 3); concat **115 s**; render_check do filme **71 s**; depois, L01 inteiro de novo com o motor corrigido (sem fantasma no corte) **313 s** (estimativa ~5,5 min, medida); concat + render_check **103 s** (medido).
- `2026-12-09` — Filme Low-Poly "O olhar deles", rodada 5 (re-render só dos trechos de 5 s com corte em cima de quadro, L02–L11, `bloco.sh --redo` com várias faixas, motor sem fantasma, mesma máquina): L02 218 s, L03 117, L04 408, L05 191, L06 202, L07 75, L08 402, L09 149, L10 436, L11 253 = **40,9 min (2451 s)** (estimativa era ~50 min, chute pela rodada 4); concat + render_check do filme **120 s**; movimento_check do filme (`--intro 60`) **469 s (7,8 min)**; quadros de prova 1080p 32 amostras (3 por bloco) **~1,5 min por bloco** (medido).
- `2026-12-09` — Filme Low-Poly "O olhar deles", rodada 6 (só o pisca de 2 quadros em L10 25,0 s; `bloco.sh L10 --redo` 20–25 e depois 20–30, mesma máquina): 5 tentativas até sair limpo, cada uma L10 195–215 s + concat 93–110 s (+ render_check ~70 s) ≈ **6–7 min por tentativa**; total **~32 min** (estimativa era ~5 min, chute para 1 tentativa) (medido).
- `2026-12-09` — Filme Low-Poly "O olhar deles", rodada 7 (9 cortes secos novos + 2 enquadramentos; `bloco.sh --redo` só nos trechos de 5 s afetados, GPU Vulkan + `h264_nvenc`): L04 222 s, L05 136 s, L06 169 s, L08 267 s, L10 404 s, montagem 114 s = **1312 s (~22 min)**, estimativa era ~30 min (medida da rodada 5) (medido).
- `2026-12-09` — Filme Low-Poly "O olhar deles", rodada 8 (5 ajustes de enquadramento/corte; `bloco.sh --redo` só nos trechos afetados, GPU Vulkan + `h264_nvenc`): L01 158 s, L04 252, L05 117, L08 247, L10 277 = 1051 s; montagem + render_check 116 s; movimento_check 443 s = **1610 s (~27 min)**; estimativa era ~20–23 min de render (medida da rodada 7, sem a checagem) (medido).
- `2026-12-09` — Filme Low-Poly "O olhar deles", rodada 8b (refazer só o corte do L05 em 245,74 s para o detector enxergar; `bloco.sh L05 --redo 15-20`, GPU Vulkan + `h264_nvenc`): 5 tentativas de quadros de teste ~1 min cada; L05 125 s; montagem + render_check 110 s; movimento_check 436 s = **671 s (~11 min)**, estimativa era ~11 min (medida da rodada 8) (medido).
- `2026-12-09` — Filme Low-Poly "O olhar deles", rodada 9 (blocos refeitos inteiros por produtores Sonnet, GPU Vulkan + `h264_nvenc`, fila única de GPU, tempos incluem espera): L01 169 s (1º render 344), L02 324, L03 138 (1º render), L04 543, L05 228, L08 526, L09 171, L10 406, L11 298, L03 2º render 99; L06, L07 pendentes (medido, parcial).
- `2026-12-09` — Filme Low-Poly "O olhar deles", rodada 9, blocos L04–L07 (planos de conteúdo novo, poeira na câmera, 8 recortes reais; `bloco.sh` completo, GPU Vulkan + `h264_nvenc`, com fila da GPU compartilhada): render L04 543 s, L05 228 s, L06 360 s, L07 116 s = **1247 s (~21 min)** sem espera do lock; quadros de conferência 640×360 ~3 s cada lote (medido).
- `2026-12-09` — Filme Low-Poly "O olhar deles", rodada 9, fechamento (sem re-render de bloco; só cópia de vídeo, GPU `h264_nvenc` na cópia leve): montagem 27 s; música (mapa por capítulo, 2 passadas por troca de áudio aac 192k para 256k) 82 s + 92 s; render_check 53 s; fx_check por bloco sobre o áudio final ~13 s; movimento_check 458 s; cópia leve 640x360 106 s (27,1 MB, -b:v 235k). Medido.
- `2026-12-10` — Filme Low-Poly "O olhar deles", troca de 8 clipes Restricted (Mixkit) por Free/CC: extração de quadros na GPU (`h264_nvenc`/cuda) ~1 min; `bloco.sh` L01 149 s, L02 202 s, L05 158 s, L07 83 s, L08 212 s, L09 98 s (medido, PASS em todos; fila de GPU); montagem 33 s + música ~3 min (medido); cópia leve 640x360 na GPU ~1 min. Pesquisa de origem/licença nas páginas do Mixkit ~35 min (inclui espera por limite de requisições). Upload do 995 MB ~3 min (medido).

## Regras

### feedback-autonomy-no-paid-api
> origem: memória/feedback-autonomy-no-paid-api.md (feedback)

- descrição: Flow/pipeline improvements are adopted by Claude autonomously; no paid APIs (use Gemini CLI login from the user's Google plan, OpenCode, local)
O usuário (2026-11-22): "tudo que for de melhoria e reconstrução do fluxo é para ser adotado; o cérebro do fluxo é você". Ele dá a direção (o que espera e o que não espera), não aprova cada mudança técnica.
Proibido propor API paga (ex.: Gemini pago): ele já tem plano Google com Gemini; usar o **Gemini CLI com login** (GEMINI_CLI_LOGIN=1), OpenCode e ferramentas locais.

**Why:** perdeu tempo com perguntas de aprovação técnica; quer produção rápida sem custo extra.
**How to apply:** melhorias de processo → implementar, medir e relatar em 3 pontos. Só perguntar sobre direção editorial, publicação e gasto. Opus fica como maestro; trabalho repetitivo vai para Gemini CLI login, OpenCode ou código determinístico. Ver [[feedback-iterate-until-done]], [[project-orchestra-free-executors]].

### feedback-gpu-everything
> origem: memória/feedback-gpu-everything.md (feedback)

- descrição: Any heavy ML job (transcription, TTS, render) runs on GPU only; never fall back to CPU silently
Everything heavy runs on the GPU: render, TTS, Whisper transcription, any model. Never fall back to CPU on my own.

**Why:** on 2026-11-24 faster-whisper failed on CUDA because libcublas.so.12 was missing. I re-ran it on CPU, and the user was angry: "Nada de renderização roda no processador, é sempre GPU."

**How to apply:**
- If the GPU fails, fix the GPU path, e.g. `uv pip install nvidia-cublas-cu12 nvidia-cudnn-cu12` in `.venv`.
- Never switch to `device="cpu"`.
- Check whether Kokoro (kokoro-onnx) is really using the GPU. See [[project-production-validated]].

### feedback-vidiq-connector-on-demand
> origem: memória/feedback-vidiq-connector-on-demand.md (feedback)

- descrição: vidIQ MCP connector already set up but kept disabled to save tokens; user turns it on only for a specific processing
The user already has the vidIQ MCP connector configured; it stays **disabled** by default because its tools cost context tokens. The user decides when to enable it for a specific job.

**Why:** token/context economy (same reason the repo was slimmed to clean prompts).
**How to apply:** never assume vidIQ is available; when a decision would really gain from vidIQ (keyword volume/competition, outliers), say so and ask him to enable it for that run, then suggest disabling after. Related: [[feedback-autonomy-no-paid-api]].

### feedback-always-app-link
> origem: memória/feedback-always-app-link.md (feedback)

- descrição: At home: end visual results with the LAN-IP app link. Away (remote/phone outside the network): the link does NOT open — put everything he must analyze in the chat text
Always give the user the link to the app page where they can see the result, **with the LAN IP, never localhost**: `python3 tools/app/link.py <pagina>` (e.g. http://192.168.15.10:8780/pesquisa.html; IP read live, it can change). Server: `catalogo` in .claude/launch.json (preview_start). If the phone can't open it, the port needs: `sudo ufw allow from 192.168.15.0/24 to any port 8780 proto tcp` (user runs it).

**Why:** the user asked (2026-11-23) "Sempre me retorne o link da aplicação" and (2026-11-24) "Sempre me entregue o link com IP, nunca localhost, porque eu acesso pelo celular"; big mp4s don't reach the phone via file send.
**How to apply:** every turn that produces something visual ends with the IP link in the closing message. Related: [[feedback-visual-reports]], [[project-workflow-app-vision]].

**Exception, away from home (2026-11-30):** when he is on Remote Control from the phone outside his network, the LAN link does not open. He said: "Não consigo ver a aplicação, já te disse isso, eu tô fora da minha rede. Preciso que você me entregue aqui as informações do que preciso analisar." In that case, every decision goes into the chat text itself: full texts plus a compact scene-by-scene list of what appears on screen. Small images/HTML can go via SendUserFile. Don't send the link as the way to review, and don't repeat it while he is away.

### feedback-estimate-before-run
> origem: memória/feedback-estimate-before-run.md (feedback)

- descrição: Time estimate (measured vs guess) only before renders; real time logged after; no times on questions or quick tools
Só antes de **render** (blocos, filme, Short, Blender): dizer a estimativa em minutos e se é medida (`knowledge/tempos.md`) ou chute; no fim, o tempo real, registrado em `tempos.md`. Pergunta, pesquisa e ferramenta rápida: não falar de tempo.

**Why:** 2026-11-22 ele não sabia quanto as execuções levariam; 2026-11-24 reclamou do contrário — tempo aparecendo até em pergunta boba. O tempo só importa onde ele decide em cima da espera.
**How to apply:** o hook `.claude/hooks/execucao.py` cobra a estimativa só em render. Ver [[feedback-short-answers-steps]].

### feedback-repeated-rules-to-hooks
> origem: memória/feedback-repeated-rules-to-hooks.md (feedback)

- descrição: Regra que o usuário precisa repetir (ele fica irritado) vira hook do repositório, genérico por conceito; revisão geral planejada para uma sessão própria
Em 2026-11-24, depois de eu quebrar a regra de resposta curta que já estava no CLAUDE.md ([[feedback-short-answers-steps]]), o usuário pediu: regra de ouro que ele precisa repetir (os momentos em que ele fica irritado com a abordagem) vira **hook do repositório** (`.claude/` do projeto, não hook global), porque o hook é obedecido e o `.md` é esquecido.

**Why:** texto em `.md` some no meio da conversa; ele não quer ficar repetindo.
**How to apply:** ao notar irritação dele por regra já combinada, anotar o conceito como candidato a hook. O hook é **genérico pelo conceito** (ex.: "resposta objetiva, curta, sem complexidade"), nunca preso ao caso (ex.: legenda). A adaptação do repositório inteiro a hooks fica para uma sessão própria, decidida por ele (não fazer sem ele pedir).

### feedback-token-budget
> origem: memória/feedback-token-budget.md (feedback)

- descrição: Token spend must be controlled automatically; long sessions and many subagents burned his quota
Gasto de tokens tem que ser contido de forma automática, não por aviso. Em 2026-11-25 um quadro em 3 estilos gastou 22% da cota (216 ações × ~143 mil tokens de conversa); antes, um pedido abriu ~30 ajudantes e esgotou a sessão em 5 min.

**Why:** cada ação relê a conversa inteira; ajudantes também consomem a cota.
**How to apply:** o hook `.claude/hooks/tokens.py` NÃO bloqueia por tamanho de conversa (o usuário rejeitou em 2026-11-25: barrava pedidos simples; a sessão já nasce com ~71 mil). Acima de tamanho inicial + 100 mil, oferecer sessão nova ao fim do pedido, nunca no meio. Mais de 3 ajudantes por mensagem continua bloqueado. Juntar passos em um comando só. Ver [[feedback-session-per-lot]].

## Ferramentas desta etapa

### Scripts desta etapa (descrição tirada do cabeçalho de cada um; detalhe no `tools.md`)

- `tools/app/_nav.py` — Barra de navegação superior unificada e utilitários compartilhados (lightbox, symlinks)
- `tools/app/link.py` — Link do app local pelo IP da máquina na rede (o usuário abre no celular; nunca mandar localhost).
- `tools/app/mesa.py` — Mesa de prévia ao vivo: ver o bloco animado com o som ANTES do render, ajustar e travar o que foi aprovado.
- `tools/app/pesquisa.py` — Página da pesquisa de tema (pré-produção) no app local.
- `tools/app/roteiro.py` — Página visual do roteiro de um vídeo: barra de navegação unificada,
- `tools/app/serve.py` — Servidor estático da página de produção com suporte a Range (pular no vídeo).
- `tools/agy.sh` — Delega uma tarefa ao Gemini pelo agy (CLI do Antigravity, login Google, grátis no plano).
- `tools/gpu.py` — Whisper só na GPU (regra do repositório: nada pesado roda no processador).
- `tools/env.sh` — Fonte: `source pipeline/env.sh` antes de rodar ferramentas Python do pipeline (habilita CUDA para faster-whisper).
- `tools/limpeza.py` — Limpeza de fechamento: tira o que sobra de uma produção ou de um teste.

## Mapa: caminho antigo → caminho novo

| antigo | novo |
|---|---|
| `pipeline/research/` | `tools/tema/` |
| `pipeline/validate/` | `tools/travas/` |
| `pipeline/audio/`, `pipeline/tts/`, `pipeline/captions/` | `tools/audio/` |
| `pipeline/catalogo/` | `tools/app/` |
| `pipeline/publish/` | `tools/publicar/` |
| `pipeline/tools/` | `tools/visao/` |
| `pipeline/agy.sh`, `gpu.py`, `env.sh`, `limpeza.py` | `tools/` |
| `studio/estilos/` | `tools/estilos/` |
| `studio/fisica/` | `tools/fisica/` |
| `studio/escolha-estilo/` | `tools/escolha-estilo/` |
| `.claude/hooks/guard.py` | `tools/travas/guard.py` |
| `data/` | `tools/dados/` |
| `.venv/`, `.venv-earshot/`, `.venv-ferramentas/` | `tools/ambientes/principal/`, `earshot/`, `ferramentas/` |
| `.tools/kokoro/` | `tools/modelos/kokoro/` |
| `media/` de recursos: `catalogo`, `biblioteca-sons`, `earshot`, `modelos`, `fontes`, `polyhaven`, `voz-usuario`, `referencias-ritmo`, `reference`, `insumos` | `tools/midia/<mesmo nome>/` |
| Chrome do render (`studio/remotion/node_modules/.remotion/chrome-headless-shell`) | `tools/ambientes/chrome-headless-shell/` |
| `videos/`, `media/finais/` (produção até 2026-12-13) | vídeo em andamento e finais: `../ai-youtube-channel-producao/`; `_modelo/`, `_temas.md` e o resto: `../ai-youtube-channel-arquivo/reorganizacao-2026-12-13/producao/` |
| `studio/remotion/`, `knowledge/referencias/`, skills, agents, hooks desligados, textos antigos | `../ai-youtube-channel-arquivo/reorganizacao-2026-12-13/` (mesma estrutura) |

A produção de vídeo fica na pasta irmã `../ai-youtube-channel-producao/<AAAA-MM-DD-slug>/` e os finais em `../ai-youtube-channel-producao/finais/` (ver `AGENT.md`). Se algum script recriar `videos/` ou `media/` na raiz, o `.gitignore` os mantém fora do git.

## Onde foi parar cada texto antigo

| texto antigo | arquivo de etapa |
|---|---|
| CLAUDE.md §preâmbulo | `AGENT.md` › O que é / quando entra |
| CLAUDE.md §Regras invioláveis | `AGENT.md` › Regras |
| CLAUDE.md §Como fazer um vídeo | `AGENT.md` › Especificações (como fazer) |
| CLAUDE.md §Comunicação | `AGENT.md` › Especificações (como fazer) |
| CLAUDE.md §Pastas | `AGENT.md` › Especificações (como fazer) |
| AGENTS.md §preâmbulo | `AGENT.md` › O que é / quando entra |
| AGENTS.md §Regras invioláveis | `AGENT.md` › Regras |
| AGENTS.md §Como fazer um vídeo | `AGENT.md` › Especificações (como fazer) |
| AGENTS.md §Comunicação | `AGENT.md` › Especificações (como fazer) |
| AGENTS.md §Pastas | `AGENT.md` › Especificações (como fazer) |
| README.md §preâmbulo | `AGENT.md` › O que é / quando entra |
| README.md §Enforcement automático | `AGENT.md` › Travas |
| README.md §Estado da implementação | `AGENT.md` › O que é / quando entra |
| ESTADO.md §preâmbulo | `AGENT.md` › O que é / quando entra |
| ESTADO.md §O que já está pronto e APROVADO (NÃO refazer) | `AGENT.md` › O que é / quando entra |
| ESTADO.md §Blindagem contra o loop de revisão (2026-12-07, pronta) | `AGENT.md` › O que é / quando entra |
| ESTADO.md §Etapa atual (2026-12-09, 22:40) — Low-Poly rodada 9 em andamento (feedback do usuário: mais cortes sem repetir, motion graphics, abertura 0–7 s forte, música, vídeos reais mais longos e dentro da narração) | `AGENT.md` › O que é / quando entra |
| ESTADO.md §Etapa anterior (2026-12-08) — Filme completo no estilo desktop (substituído pelo Low-Poly) | `AGENT.md` › O que é / quando entra |
| ESTADO.md §Histórico — etapa anterior (nimel-hibrido) | `AGENT.md` › O que é / quando entra |
| .claude/skills/video/SKILL.md §preâmbulo | `AGENT.md` › O que é / quando entra |
| .claude/skills/video/SKILL.md §1. Onde estamos | `AGENT.md` › O que é / quando entra |
| .claude/skills/video/SKILL.md §2. As 6 etapas | `AGENT.md` › O que é / quando entra |
| .claude/skills/video/SKILL.md §2b. Revisão em 2 portões (usuário, 2026-12-02, 2026-12-06) | `AGENT.md` › Travas |
| .claude/skills/video/SKILL.md §3. Quem faz: conversa enxuta, ajudantes isolados | `AGENT.md` › Especificações (como fazer) |
| .claude/skills/video/SKILL.md §4. O que é do usuário (4 decisões por vídeo; usuário, 2026-12-06) | `AGENT.md` › O que é / quando entra |
| .claude/skills/video/SKILL.md §5. Caderno de aprendizados | `AGENT.md` › Regras |
| .claude/agents/producer.md §preâmbulo | `AGENT.md` › O que é / quando entra |
| .claude/agents/reviewer.md §preâmbulo | `AGENT.md` › O que é / quando entra |
| .claude/agents/operador.md §preâmbulo | `AGENT.md` › O que é / quando entra |
| knowledge/regras.md §preâmbulo | `AGENT.md` › Regras |
| knowledge/regras.md §Caderno | `AGENT.md` › Regras |
| knowledge/regras.md §Regras | `AGENT.md` › Regras |
| knowledge/regras.md §Imagem e movimento | `visual.md` › Regras |
| knowledge/regras.md §Som | `audio.md` › Regras |
| knowledge/regras.md §Texto | `roteiro.md` › Regras |
| knowledge/regras.md §Processo | `AGENT.md` › Regras |
| knowledge/regras.md §Travas de produção (usuário, 2026-12-07) | `visual.md` › Travas |
| knowledge/regras.md §Regras do estilo `nimel-hibrido` | `visual.md` › Regras |
| .claude/skills/publicar/SKILL.md §preâmbulo | `AGENT.md` › O que é / quando entra |
| .claude/skills/publicar/SKILL.md §Regras (não mudam) | `AGENT.md` › Regras |
| .claude/skills/publicar/SKILL.md §Antes do upload (tudo pronto, nada clicado) | `AGENT.md` › Especificações (como fazer) |
| .claude/skills/publicar/SKILL.md §Upload no YouTube Studio (automático, Chrome do projeto) | `AGENT.md` › Ferramentas desta etapa |
| .claude/skills/publicar/SKILL.md §Upload no YouTube Studio (manual, se a automação falhar) | `AGENT.md` › Ferramentas desta etapa |
| .claude/skills/publicar/SKILL.md §Pedir a aprovação | `AGENT.md` › Especificações (como fazer) |
| .claude/skills/publicar/SKILL.md §Depois da aprovação | `AGENT.md` › Especificações (como fazer) |
| .claude/skills/publicar/SKILL.md §Short (aprendido em 2026-11-23) | `AGENT.md` › Especificações (como fazer) |
| knowledge/postagem.md §preâmbulo | `AGENT.md` › O que é / quando entra |
| knowledge/postagem.md §O que se sabe (com fonte) | `AGENT.md` › Especificações (como fazer) |
| knowledge/postagem.md §Aprofundamento (2026-11-23, segunda rodada) | `AGENT.md` › Especificações (como fazer) |
| knowledge/postagem.md §Regra do canal Lacre (até ter dados próprios) | `AGENT.md` › Regras |
| knowledge/channel-setup.md §preâmbulo | `AGENT.md` › O que é / quando entra |
| knowledge/channel-setup.md §Monetização: mudança que afeta o plano | `AGENT.md` › Especificações (como fazer) |
| knowledge/channel-setup.md §Canal no YouTube (destino do upload) | `AGENT.md` › Especificações (como fazer) |
| runbooks/yt-create-channel.md §preâmbulo | `AGENT.md` › Especificações (como fazer) |
| runbooks/gcloud-youtube-api-key.md §preâmbulo | `AGENT.md` › Especificações (como fazer) |
| videos/_modelo/approval.md §preâmbulo | `AGENT.md` › Modelos e checklists |
| .claude/skills/canal/SKILL.md §preâmbulo | `AGENT.md` › O que é / quando entra |
| .claude/skills/canal/SKILL.md §1. Canal pronto para postar (conferir antes do 1º upload e a cada mês) | `AGENT.md` › Especificações (como fazer) |
| .claude/skills/canal/SKILL.md §2. Ciclo de um vídeo | `AGENT.md` › Especificações (como fazer) |
| .claude/skills/canal/SKILL.md §3. Coleta de métricas | `AGENT.md` › Especificações (como fazer) |
| .claude/skills/canal/SKILL.md §4. Diagnóstico e post-mortem (`videos/<id>/postmortem.md`) | `AGENT.md` › Especificações (como fazer) |
| .claude/skills/canal/SKILL.md §5. Revisão semanal (segunda), mensal e periódica | `AGENT.md` › Travas |
| .claude/skills/crescimento/SKILL.md §preâmbulo | `AGENT.md` › O que é / quando entra |
| .claude/skills/crescimento/SKILL.md §Regras | `AGENT.md` › Regras |
| knowledge/crescimento/analise-metricas.md §preâmbulo | `AGENT.md` › O que é / quando entra |
| knowledge/crescimento/analise-metricas.md §1. Princípio-mãe: nunca ler métrica isolada | `AGENT.md` › Bloqueios (o que nunca fazer) |
| knowledge/crescimento/analise-metricas.md §2. Retenção de Público (onde o vídeo perde ou segura gente) | `AGENT.md` › Especificações (como fazer) |
| knowledge/crescimento/analise-metricas.md §3. Embalagem: Impressões, CTR e Origem de Tráfego | `AGENT.md` › Especificações (como fazer) |
| knowledge/crescimento/analise-metricas.md §4. Shorts: o funil correto de leitura | `AGENT.md` › Especificações (como fazer) |
| knowledge/crescimento/analise-metricas.md §5. Público, Satisfação e Relatórios Úteis no Studio (Modo Avançado) | `AGENT.md` › Especificações (como fazer) |
| knowledge/crescimento/analise-metricas.md §6. Regra operacional de decisão (evitar paralisia) | `AGENT.md` › Bloqueios (o que nunca fazer) |
| knowledge/crescimento/ferramentas.md §preâmbulo | `AGENT.md` › O que é / quando entra |
| knowledge/crescimento/ferramentas.md §vidIQ: ligar (o usuário faz) | `AGENT.md` › Especificações (como fazer) |
| knowledge/crescimento/metodos.md §preâmbulo | `AGENT.md` › O que é / quando entra |
| knowledge/crescimento/metodos.md §Onde está cada assunto | `AGENT.md` › Especificações (como fazer) |
| knowledge/crescimento/metodos.md §Novos (2026-11-23) | `AGENT.md` › Especificações (como fazer) |
| knowledge/crescimento/metodos.md §Validar tema antes de produzir (dado próprio, 2026-11-24) | `AGENT.md` › Especificações (como fazer) |
| knowledge/crescimento/metodos.md §Como entra coisa nova | `AGENT.md` › Especificações (como fazer) |
| knowledge/crescimento/metodos.md §Busca no Brasil pelo Google Trends (2026-11-24) | `AGENT.md` › Especificações (como fazer) |
| knowledge/crescimento/metodos.md §Calibração 2: o que prevê acerto de um vídeo (2026-11-24) — SUBSTITUI os números 7/7 e 75% acima | `AGENT.md` › Especificações (como fazer) |
| knowledge/crescimento/ypp-risco.md §preâmbulo | `AGENT.md` › O que é / quando entra |
| knowledge/crescimento/ypp-risco.md §O que diz o YouTube (fonte, data) | `AGENT.md` › Especificações (como fazer) |
| knowledge/crescimento/ypp-risco.md §Checklist por vídeo (o gate cobre os itens com ✱) | `AGENT.md` › Travas |
| knowledge/crescimento/ypp-risco.md §Checklist do canal (revisão mensal, skill `canal` §5) | `AGENT.md` › Travas |
| knowledge/crescimento/insumos/README.md §preâmbulo | `AGENT.md` › O que é / quando entra |
| knowledge/crescimento/insumos/registro.md §preâmbulo | `AGENT.md` › Especificações (como fazer) |
| knowledge/algorithm.md §preâmbulo | `AGENT.md` › O que é / quando entra |
| knowledge/algorithm.md §O princípio | `AGENT.md` › Regras |
| knowledge/algorithm.md §Superfícies de tráfego | `AGENT.md` › Especificações (como fazer) |
| knowledge/algorithm.md §Sinais que controlamos | `AGENT.md` › Especificações (como fazer) |
| knowledge/algorithm.md §Implicações para canal novo | `AGENT.md` › Especificações (como fazer) |
| knowledge/benchmarks.md §preâmbulo | `AGENT.md` › Especificações (como fazer) |
| knowledge/policies-ai.md §preâmbulo | `AGENT.md` › O que é / quando entra |
| knowledge/policies-ai.md §1. Monetização: conteúdo inautêntico (antes "repetitivo") | `AGENT.md` › Especificações (como fazer) |
| knowledge/policies-ai.md §2. Divulgação de conteúdo alterado ou sintético (conferido em 2026-11-23) | `AGENT.md` › Especificações (como fazer) |
| knowledge/policies-ai.md §4. Requisitos do YPP (verificar a página oficial para valores atuais) | `AGENT.md` › Especificações (como fazer) |
| knowledge/experimentos.md §preâmbulo | `AGENT.md` › Especificações (como fazer) |
| .claude/skills/radar/SKILL.md §preâmbulo | `ideia.md` › O que é / quando entra |
| .claude/skills/radar/SKILL.md §Narrativa própria antes de ranquear (usuário, 2026-12-02) | `ideia.md` › Especificações (como fazer) |
| .claude/skills/radar/SKILL.md §Radar de tendências por canal (2026-11-19) | `ideia.md` › Especificações (como fazer) |
| .claude/skills/radar/SKILL.md §Triagem x confirmação (usuário, 2026-11-19) | `ideia.md` › Especificações (como fazer) |
| .claude/skills/radar/SKILL.md §Relatório de decisão: página visual (usuário, 2026-11-24) | `ideia.md` › Especificações (como fazer) |
| .claude/skills/radar/SKILL.md §Tema e embalagem | `ideia.md` › Especificações (como fazer) |
| .claude/skills/radar/SKILL.md §Ficha de cada candidato (`knowledge/referencias/aprilynne/tecnicas-por-area.md` §1) | `ideia.md` › Modelos e checklists |
| .claude/skills/radar/SKILL.md §Depois da escolha | `ideia.md` › Especificações (como fazer) |
| rubrics/niche-scoring.md §preâmbulo | `ideia.md` › Modelos e checklists |
| rubrics/niche-scoring.md §Escolha de nicho | `ideia.md` › Modelos e checklists |
| rubrics/niche-scoring.md §Definição: breakout de canal pequeno | `ideia.md` › Modelos e checklists |
| rubrics/niche-scoring.md §Eliminatórios (qualquer um → fora) | `ideia.md` › Modelos e checklists |
| rubrics/idea-scoring.md §preâmbulo | `ideia.md` › Modelos e checklists |
| rubrics/idea-scoring.md §Verificações de ideia | `ideia.md` › Modelos e checklists |
| rubrics/idea-scoring.md §Recência (usuário, 2026-11-19) | `ideia.md` › Modelos e checklists |
| rubrics/idea-scoring.md §Gate de espaço (usuário, 2026-11-19) | `ideia.md` › Modelos e checklists |
| research/niche-pt-br-2026-11-19.md §preâmbulo | `ideia.md` › Especificações (como fazer) |
| research/niche-pt-br-2026-11-19.md §O que mudou da v1 para a v2 (correção de erro, regra R9) | `ideia.md` › Especificações (como fazer) |
| research/niche-pt-br-2026-11-19.md §Resumo | `ideia.md` › Especificações (como fazer) |
| research/niche-pt-br-2026-11-19.md §Ranking completo (v2) | `ideia.md` › Especificações (como fazer) |
| research/niche-pt-br-2026-11-19.md §1. História documental do Brasil: tragédias, fortunas e revoltas (RECOMENDADO) | `ideia.md` › Especificações (como fazer) |
| research/niche-pt-br-2026-11-19.md §2. Psicologia do cotidiano | `ideia.md` › Especificações (como fazer) |
| research/niche-pt-br-2026-11-19.md §3. IA e tecnologia por dentro | `ideia.md` › Especificações (como fazer) |
| research/niche-pt-br-2026-11-19.md §Fora do top 3, mas notáveis | `ideia.md` › Especificações (como fazer) |
| research/niche-pt-br-2026-11-19.md §Recomendação | `ideia.md` › Especificações (como fazer) |
| knowledge/criador/perfil-e-temas-2026-12-03.md §preâmbulo | `ideia.md` › Especificações (como fazer) |
| knowledge/criador/perfil-e-temas-2026-12-03.md §Perfil (resumo dele) | `ideia.md` › Especificações (como fazer) |
| knowledge/criador/perfil-e-temas-2026-12-03.md §Guarda-chuva | `ideia.md` › Especificações (como fazer) |
| knowledge/criador/perfil-e-temas-2026-12-03.md §7 pilares e 35 títulos | `ideia.md` › Especificações (como fazer) |
| knowledge/criador/perfil-e-temas-2026-12-03.md §O que ele pediu à outra LLM (contexto) | `ideia.md` › Especificações (como fazer) |
| videos/_temas.md §preâmbulo | `ideia.md` › Especificações (como fazer) |
| videos/_temas.md §Piloto | `ideia.md` › Especificações (como fazer) |
| videos/_temas.md §Banco inicial (ponte cães → mente e comportamento humano) | `ideia.md` › Especificações (como fazer) |
| videos/_temas.md §Temas de cachorro na lista do usuário | `ideia.md` › Especificações (como fazer) |
| .claude/skills/package/SKILL.md §preâmbulo | `embalagem.md` › O que é / quando entra |
| .claude/skills/package/SKILL.md §Como fazer | `embalagem.md` › Especificações (como fazer) |
| .claude/skills/package/SKILL.md §Referência: packaging | `embalagem.md` › Especificações (como fazer) |
| .claude/skills/package/SKILL.md §Leitura obrigatória | `embalagem.md` › Especificações (como fazer) |
| .claude/skills/package/SKILL.md §Passos | `embalagem.md` › Especificações (como fazer) |
| .claude/skills/package/SKILL.md §Saída `packaging.md` | `embalagem.md` › Modelos e checklists |
| .claude/skills/package/SKILL.md §Definition of Done | `embalagem.md` › Travas |
| .claude/skills/package/SKILL.md §Erros comuns → ação | `embalagem.md` › Bloqueios (o que nunca fazer) |
| knowledge/packaging.md §preâmbulo | `embalagem.md` › O que é / quando entra |
| knowledge/packaging.md §Títulos | `embalagem.md` › Especificações (como fazer) |
| knowledge/packaging.md §Thumbnails | `embalagem.md` › Especificações (como fazer) |
| knowledge/packaging.md §Teste A/B (Test & Compare no YouTube Studio) | `embalagem.md` › Especificações (como fazer) |
| rubrics/packaging.md §preâmbulo | `embalagem.md` › Modelos e checklists |
| rubrics/packaging.md §Validação técnica (`packaging_check.py`) | `embalagem.md` › Modelos e checklists |
| rubrics/packaging.md §Título (critérios) | `embalagem.md` › Modelos e checklists |
| rubrics/packaging.md §Thumbnail (critérios) | `embalagem.md` › Modelos e checklists |
| rubrics/packaging.md §Par (eliminatório) | `embalagem.md` › Modelos e checklists |
| knowledge/seo.md §preâmbulo | `embalagem.md` › O que é / quando entra |
| knowledge/seo.md §Checklist de metadados (`metadata.json`) | `embalagem.md` › Travas |
| knowledge/descricao.md §preâmbulo | `embalagem.md` › O que é / quando entra |
| knowledge/descricao.md §O que o YouTube diz (fonte oficial) | `embalagem.md` › Especificações (como fazer) |
| knowledge/descricao.md §O que os canais que explodiram fazem | `embalagem.md` › Especificações (como fazer) |
| knowledge/descricao.md §Regra do Lacre: descrição do vídeo longo | `embalagem.md` › Regras |
| knowledge/descricao.md §Depois de publicar | `embalagem.md` › Especificações (como fazer) |
| knowledge/outlier-templates.md §preâmbulo | `embalagem.md` › O que é / quando entra |
| knowledge/outlier-templates.md §Como alimentar o baú (sem ferramenta paga) | `embalagem.md` › Ferramentas desta etapa |
| knowledge/outlier-templates.md §Templates de Título | `embalagem.md` › Modelos e checklists |
| knowledge/outlier-templates.md §Método "Frankenstein" de Embalagem (variante de teste E3) | `embalagem.md` › Especificações (como fazer) |
| knowledge/outlier-templates.md §Regra de Portfólio (evitar máximo local) | `embalagem.md` › Bloqueios (o que nunca fazer) |
| knowledge/outlier-templates.md §Outliers Reais Garimpados (Descoberta / Mistério Histórico — 2026-11-28) | `embalagem.md` › O que é / quando entra |
| .claude/skills/roteiro/SKILL.md §preâmbulo | `roteiro.md` › O que é / quando entra |
| .claude/skills/roteiro/SKILL.md §Fontes primeiro | `roteiro.md` › Especificações (como fazer) |
| .claude/skills/roteiro/SKILL.md §Narrativa original (antes de escrever; usuário, 2026-12-02) | `roteiro.md` › Especificações (como fazer) |
| .claude/skills/roteiro/SKILL.md §Documentário, não telejornal (documentário de história; usuário, 2026-11-24) | `roteiro.md` › Especificações (como fazer) |
| .claude/skills/roteiro/SKILL.md §Estrutura | `roteiro.md` › Especificações (como fazer) |
| .claude/skills/roteiro/SKILL.md §Abertura e ciclos | `roteiro.md` › Especificações (como fazer) |
| .claude/skills/roteiro/SKILL.md §Escrita para ser falada | `roteiro.md` › Especificações (como fazer) |
| .claude/skills/roteiro/SKILL.md §Sem "AI slop" (`knowledge/anti-slop.md`) | `roteiro.md` › Bloqueios (o que nunca fazer) |
| .claude/skills/roteiro/SKILL.md §Gates do texto | `roteiro.md` › Travas |
| .claude/skills/roteiro/SKILL.md §Proibido | `roteiro.md` › Bloqueios (o que nunca fazer) |
| .claude/skills/roteiro/SKILL.md §Processo | `roteiro.md` › Especificações (como fazer) |
| .claude/skills/video-research/SKILL.md §preâmbulo | `roteiro.md` › O que é / quando entra |
| .claude/skills/video-research/SKILL.md §Como fazer | `roteiro.md` › Especificações (como fazer) |
| .claude/skills/video-research/SKILL.md §Referência: video-research | `roteiro.md` › Especificações (como fazer) |
| .claude/skills/video-research/SKILL.md §Leitura obrigatória | `roteiro.md` › Especificações (como fazer) |
| .claude/skills/video-research/SKILL.md §Economia de contexto (usuário, 2026-12-03) | `roteiro.md` › Especificações (como fazer) |
| .claude/skills/video-research/SKILL.md §Passos | `roteiro.md` › Especificações (como fazer) |
| .claude/skills/video-research/SKILL.md §Saída `research.md` (seções lidas pelo `status_gate`) | `roteiro.md` › Travas |
| .claude/skills/video-research/SKILL.md §Definition of Done | `roteiro.md` › Travas |
| .claude/skills/video-research/SKILL.md §Erros comuns → ação | `roteiro.md` › Bloqueios (o que nunca fazer) |
| .claude/skills/video-research/SKILL.md §Quando escalar | `roteiro.md` › O que é / quando entra |
| rubrics/roteiro.md §preâmbulo | `roteiro.md` › Modelos e checklists |
| rubrics/roteiro.md §structure-retention | `roteiro.md` › Modelos e checklists |
| rubrics/roteiro.md §script-long | `roteiro.md` › Modelos e checklists |
| rubrics/roteiro.md §script-short | `roteiro.md` › Modelos e checklists |
| knowledge/retention.md §preâmbulo | `roteiro.md` › O que é / quando entra |
| knowledge/retention.md §Técnicas | `roteiro.md` › Especificações (como fazer) |
| knowledge/retention.md §Leitura da curva de retenção (no post-mortem) (ref: iUNQyMGAx8s 8:16; SXN9SMLWLzw 88:10, 93:24) | `roteiro.md` › Especificações (como fazer) |
| knowledge/retention.md §Ajustes de retenção | `roteiro.md` › Especificações (como fazer) |
| knowledge/hooks.md §preâmbulo | `roteiro.md` › O que é / quando entra |
| knowledge/hooks.md §Função do gancho | `roteiro.md` › Especificações (como fazer) |
| knowledge/hooks.md §Estrutura e técnicas de abertura | `roteiro.md` › Especificações (como fazer) |
| knowledge/hooks.md §Proibido no gancho | `roteiro.md` › Bloqueios (o que nunca fazer) |
| knowledge/hooks.md §Cold open e 1º minuto | `roteiro.md` › Especificações (como fazer) |
| knowledge/anti-slop.md §preâmbulo | `roteiro.md` › O que é / quando entra |
| knowledge/modeling.md §preâmbulo | `roteiro.md` › O que é / quando entra |
| knowledge/modeling.md §O que modelamos e o que nunca copiamos (usuário, 2026-11-19) | `roteiro.md` › Bloqueios (o que nunca fazer) |
| knowledge/modeling.md §Como é verificado | `roteiro.md` › Especificações (como fazer) |
| knowledge/shorts.md §preâmbulo | `roteiro.md` › O que é / quando entra |
| knowledge/shorts.md §Fatos de plataforma (verificar periodicamente) | `roteiro.md` › Especificações (como fazer) |
| knowledge/shorts.md §Estratégia funil (usuário, 2026-11-23) | `roteiro.md` › Especificações (como fazer) |
| knowledge/shorts.md §Som do Short (medido no teste de Tonkin, 2026-11-23) | `roteiro.md` › Especificações (como fazer) |
| knowledge/shorts.md §Retenção e inscrito certo (pesquisa 2026-11-23) | `roteiro.md` › Especificações (como fazer) |
| knowledge/shorts.md §Reusar o próprio longo no Short (conferido em 2026-11-23) | `roteiro.md` › Especificações (como fazer) |
| knowledge/shorts.md §Embalagem do Short (conferido em 2026-11-23) | `roteiro.md` › Especificações (como fazer) |
| .claude/skills/video/etapas/shorts.md §preâmbulo | `roteiro.md` › O que é / quando entra |
| .claude/skills/video/etapas/shorts.md §Quando | `roteiro.md` › O que é / quando entra |
| .claude/skills/video/etapas/shorts.md §Passos (pasta `shorts/` dentro da pasta do vídeo) | `roteiro.md` › Especificações (como fazer) |
| .claude/skills/video/etapas/shorts.md §Aprilynne (`tecnicas-por-area.md` §8) | `roteiro.md` › Especificações (como fazer) |
| .claude/skills/video/etapas/shorts.md §Pronto quando | `roteiro.md` › O que é / quando entra |
| videos/_modelo/brief.md §preâmbulo | `roteiro.md` › Modelos e checklists |
| videos/_modelo/brief.md §Direção do vídeo | `roteiro.md` › Modelos e checklists |
| videos/_modelo/brief.md §Histórico | `roteiro.md` › Modelos e checklists |
| videos/_modelo/structure.md §preâmbulo | `roteiro.md` › Modelos e checklists |
| videos/_modelo/structure.md §Promessa e contrato | `roteiro.md` › Modelos e checklists |
| videos/_modelo/structure.md §Modelo identificado e desvios | `roteiro.md` › Modelos e checklists |
| videos/_modelo/structure.md §Beat sheet | `roteiro.md` › Modelos e checklists |
| videos/_modelo/structure.md §Abertura | `roteiro.md` › Modelos e checklists |
| videos/_modelo/structure.md §Plano de retenção | `roteiro.md` › Modelos e checklists |
| videos/_modelo/structure.md §Mapa de cenas e estilo | `roteiro.md` › Modelos e checklists |
| videos/_modelo/structure.md §Hipóteses e métricas-alvo | `roteiro.md` › Modelos e checklists |
| videos/_modelo/structure.md §Shorts derivados | `roteiro.md` › Modelos e checklists |
| videos/_modelo/research.md §preâmbulo | `roteiro.md` › Modelos e checklists |
| videos/_modelo/research.md §Panorama | `roteiro.md` › Modelos e checklists |
| videos/_modelo/research.md §Referências estruturais | `roteiro.md` › Modelos e checklists |
| videos/_modelo/research.md §Modelo identificado | `roteiro.md` › Modelos e checklists |
| videos/_modelo/research.md §Lacunas e ângulo | `roteiro.md` › Modelos e checklists |
| videos/_modelo/research.md §Dossiê de fontes | `roteiro.md` › Modelos e checklists |
| videos/_modelo/research.md §Hipóteses de embalagem | `roteiro.md` › Modelos e checklists |
| videos/_modelo/research.md §Riscos | `roteiro.md` › Modelos e checklists |
| videos/_modelo/sources.md §preâmbulo | `roteiro.md` › Modelos e checklists |
| videos/_modelo/sources.md §Fatos | `roteiro.md` › Modelos e checklists |
| videos/_modelo/sources.md §Assets | `roteiro.md` › Modelos e checklists |
| .claude/skills/audio/SKILL.md §preâmbulo | `audio.md` › O que é / quando entra |
| .claude/skills/audio/SKILL.md §Princípio | `audio.md` › Regras |
| .claude/skills/audio/SKILL.md §Voz | `audio.md` › Especificações (como fazer) |
| .claude/skills/audio/SKILL.md §Respiros e capítulos (usuário, 2026-11-28) | `audio.md` › Especificações (como fazer) |
| .claude/skills/audio/SKILL.md §Efeitos | `audio.md` › Especificações (como fazer) |
| .claude/skills/audio/SKILL.md §Níveis | `audio.md` › Especificações (como fazer) |
| .claude/skills/audio/SKILL.md §Música | `audio.md` › Especificações (como fazer) |
| .claude/skills/audio/SKILL.md §Mixagem | `audio.md` › Especificações (como fazer) |
| .claude/skills/audio/SKILL.md §Gate: `fx_check` | `audio.md` › Travas |
| .claude/skills/audio/SKILL.md §Pergunta ao usuário | `audio.md` › Especificações (como fazer) |
| .claude/skills/legenda/SKILL.md §preâmbulo | `audio.md` › O que é / quando entra |
| .claude/skills/legenda/SKILL.md §Padrão | `audio.md` › Especificações (como fazer) |
| .claude/skills/legenda/SKILL.md §Tempo por palavra | `audio.md` › Especificações (como fazer) |
| .claude/skills/legenda/SKILL.md §Arquivo `.srt` a partir de `words.json` | `audio.md` › Especificações (como fazer) |
| .claude/skills/legenda/SKILL.md §Legenda queimada (Short, ou filme quando ele pedir) | `audio.md` › O que é / quando entra |
| knowledge/voz-clonagem.md §preâmbulo | `audio.md` › O que é / quando entra |
| knowledge/voz-clonagem.md §Consentimento | `audio.md` › Especificações (como fazer) |
| knowledge/voz-clonagem.md §Ferramenta | `audio.md` › Ferramentas desta etapa |
| knowledge/voz-clonagem.md §Medições (amostra de ~1 min, GPU RTX 3060) | `audio.md` › Especificações (como fazer) |
| knowledge/voz-clonagem.md §Para a próxima tentativa | `audio.md` › Especificações (como fazer) |
| .claude/skills/estilo/SKILL.md §preâmbulo | `visual.md` › O que é / quando entra |
| .claude/skills/estilo/SKILL.md §Passos | `visual.md` › Especificações (como fazer) |
| .claude/skills/estilo/SKILL.md §Ofício de movimento (vale para todo estilo; o prompt do estilo manda no visual) | `visual.md` › Especificações (como fazer) |
| .claude/skills/estilo/SKILL.md §Vídeo inteiro: motor de blocos (Low-Poly; os outros estilos seguem o mesmo desenho) | `visual.md` › Especificações (como fazer) |
| .claude/skills/video/etapas/mapa-de-cenas.md §preâmbulo | `visual.md` › O que é / quando entra |
| .claude/skills/video/etapas/mapa-de-cenas.md §Mapa de cenas | `visual.md` › Especificações (como fazer) |
| .claude/skills/video/etapas/mapa-de-cenas.md §Materiais | `visual.md` › Especificações (como fazer) |
| studio/escolha-estilo/README.md §preâmbulo | `visual.md` › O que é / quando entra |
| studio/escolha-estilo/README.md §Como fazer (Opus decide a arte — usuário, 2026-11-20, 2026-12-03) | `visual.md` › Especificações (como fazer) |
| studio/escolha-estilo/README.md §Se o escolhido for do Opuscar | `visual.md` › Especificações (como fazer) |
| studio/escolha-estilo/README.md §Arquivos | `visual.md` › Ferramentas desta etapa |
| studio/escolha-estilo/exemplos/estilo-avaliacao.md §preâmbulo | `visual.md` › Modelos e checklists |
| studio/escolha-estilo/exemplos/estilo-avaliacao.md §Eliminados em grupo (falham em Tom ou Cenas) | `visual.md` › Modelos e checklists |
| studio/escolha-estilo/exemplos/estilo-avaliacao.md §Avaliados um a um (os que não caíram no grupo; quem tem ✗ está marcado **sai** na última coluna) | `visual.md` › Modelos e checklists |
| studio/escolha-estilo/exemplos/estilo-avaliacao.md §Top 7 (vai para `estilo-ranking.json`) | `visual.md` › Modelos e checklists |
| studio/escolha-estilo/exemplos/estilo-avaliacao.md §Revisão 2026-12-02: sem peso para "já aprovado" (pedido do usuário) | `visual.md` › Modelos e checklists |
| studio/fisica/README.md §preâmbulo | `visual.md` › O que é / quando entra |
| studio/fisica/README.md §Como funciona | `visual.md` › Especificações (como fazer) |
| studio/fisica/README.md §Na cena de um bloco (motor `_motor`) | `visual.md` › Especificações (como fazer) |
| studio/fisica/README.md §API da gravação (`F` dentro de `montar` e do `roteiro`) | `visual.md` › Especificações (como fazer) |
| studio/fisica/README.md §Medidas (prédio, 2026-11-25) | `visual.md` › Especificações (como fazer) |
| studio/estilos/nimel-hibrido/README.md §preâmbulo | `visual.md` › Especificações (como fazer) |
| studio/estilos/nimel-hibrido/README.md §O que a base entrega pronta | `visual.md` › Especificações (como fazer) |
| studio/estilos/editorial-claro/README.md §preâmbulo | `visual.md` › Especificações (como fazer) |
| studio/estilos/lowpoly/README.md §preâmbulo | `visual.md` › Especificações (como fazer) |
| studio/estilos/popup/README.md §preâmbulo | `visual.md` › Especificações (como fazer) |
| studio/estilos/inktoon/README.md §preâmbulo | `visual.md` › Especificações (como fazer) |
| studio/estilos/softclay/README.md §preâmbulo | `visual.md` › Especificações (como fazer) |
| studio/estilos/diorama/README.md §preâmbulo | `visual.md` › Especificações (como fazer) |
| studio/estilos/shadowbox/README.md §preâmbulo | `visual.md` › Especificações (como fazer) |
| studio/estilos/pencil/README.md §preâmbulo | `visual.md` › Especificações (como fazer) |
| studio/estilos/voxel/README.md §preâmbulo | `visual.md` › Especificações (como fazer) |
| studio/estilos/spotlight/README.md §preâmbulo | `visual.md` › Especificações (como fazer) |
| studio/estilos/cartum/README.md §preâmbulo | `visual.md` › Especificações (como fazer) |
| studio/estilos/fotorreal/README.md §preâmbulo | `visual.md` › Especificações (como fazer) |
| studio/estilos/fotorreal-codigo/README.md §preâmbulo | `visual.md` › Especificações (como fazer) |
| research/visual-reference-ampulheta.md §preâmbulo | `visual.md` › Especificações (como fazer) |
| research/visual-reference-ampulheta.md §Métricas medidas (cortes secos, ffmpeg scene > 0,30) | `visual.md` › Especificações (como fazer) |
| research/visual-reference-ampulheta.md §Linguagem visual observada | `visual.md` › Especificações (como fazer) |
| research/visual-reference-ampulheta.md §Implicações para o Lacre | `visual.md` › Especificações (como fazer) |
| research/visual-reference-ampulheta.md §Rubrica visual (rascunho v0, para calibrar no teste comparativo) | `visual.md` › Especificações (como fazer) |
| research/motion-market-2026-11-19.md §preâmbulo | `visual.md` › Especificações (como fazer) |
| research/motion-market-2026-11-19.md §1. Resumo executivo (≤12 linhas) | `visual.md` › Especificações (como fazer) |
| research/motion-market-2026-11-19.md §2. Tabela comparativa de motores | `visual.md` › Especificações (como fazer) |
| research/motion-market-2026-11-19.md §3. Receita profissional: práticas objetivas | `visual.md` › Especificações (como fazer) |
| research/motion-market-2026-11-19.md §4. Mapas animados: stack recomendada | `visual.md` › Especificações (como fazer) |
| research/motion-market-2026-11-19.md §5. Fotos de arquivo: stack recomendada | `visual.md` › Especificações (como fazer) |
| research/motion-market-2026-11-19.md §6. Desempenho e estratégia de render (RTX 3060 6GB, 20 threads, 15 GB RAM) | `visual.md` › Especificações (como fazer) |
| research/motion-market-2026-11-19.md §7. Riscos | `visual.md` › Especificações (como fazer) |
| pipeline/tools/README.md §preâmbulo | `tools.md` › O que é / quando entra |
| pipeline/tools/README.md §Decisões e limites (medidos) | `tools.md` › Especificações (como fazer) |
| knowledge/tempos.md §preâmbulo | `tools.md` › Especificações (como fazer) |
| memória/user-ai-youtube-goals.md | `AGENT.md` › O que é / quando entra |
| memória/project-ai-youtube-plan.md | `AGENT.md` › O que é / quando entra |
| memória/project-lacre-channel-creation.md | `AGENT.md` › O que é / quando entra |
| memória/project-north-star-one-prompt.md | `AGENT.md` › O que é / quando entra |
| memória/feedback-short-answers-steps.md | `AGENT.md` › Regras |
| memória/feedback-senior-posture.md | `AGENT.md` › Regras |
| memória/feedback-iterate-until-done.md | `AGENT.md` › Regras |
| memória/feedback-session-per-lot.md | `AGENT.md` › Regras |
| memória/feedback-visual-over-text.md | `AGENT.md` › Regras |
| memória/feedback-visual-reports.md | `AGENT.md` › Regras |
| memória/feedback-plan-confirm.md | `AGENT.md` › Regras |
| memória/feedback-expert-decides-technical.md | `AGENT.md` › Regras |
| memória/feedback-user-decides-claude-operates.md | `AGENT.md` › Regras |
| memória/feedback-sourced-answers-user-decides.md | `AGENT.md` › Regras |
| memória/feedback-no-unrequested-questions.md | `AGENT.md` › Regras |
| memória/feedback-no-stale-artifacts.md | `AGENT.md` › Regras |
| memória/feedback-no-internal-codes.md | `AGENT.md` › Regras |
| memória/feedback-rules-from-analysis-not-bias.md | `AGENT.md` › Regras |
| memória/feedback-no-past-choice-bias.md | `AGENT.md` › Regras |
| memória/feedback-claude-intermediary-gemini-heavy.md | `AGENT.md` › Regras |
| memória/feedback-rereview-after-change.md | `AGENT.md` › Regras |
| memória/feedback-format-checklist-before-done.md | `AGENT.md` › Regras |
| memória/feedback-opus-art-direction.md | `AGENT.md` › Regras |
| memória/feedback-niche-priorities.md | `ideia.md` › Regras |
| memória/feedback-small-channel-breakout.md | `ideia.md` › Regras |
| memória/project-trend-radar-and-portfolio.md | `ideia.md` › O que é / quando entra |
| memória/project-niche-mente.md | `ideia.md` › O que é / quando entra |
| memória/feedback-taste-first-themes.md | `ideia.md` › Regras |
| memória/feedback-research-semaforo.md | `ideia.md` › Regras |
| memória/feedback-narrative-originality.md | `ideia.md` › Regras |
| memória/feedback-documentary-not-news.md | `roteiro.md` › Regras |
| memória/feedback-no-ai-slop-text.md | `roteiro.md` › Regras |
| memória/feedback-15s-is-real-hook.md | `roteiro.md` › Regras |
| memória/feedback-measure-what-he-hears.md | `audio.md` › Regras |
| memória/project-production-validated.md | `audio.md` › O que é / quando entra |
| memória/project-visual-quality-bar.md | `visual.md` › O que é / quando entra |
| memória/project-vietna-video-state.md | `visual.md` › O que é / quando entra |
| memória/feedback-collage-fx-quality.md | `visual.md` › Regras |
| memória/feedback-collage-ceiling.md | `visual.md` › Regras |
| memória/feedback-full-style-prompt.md | `visual.md` › Regras |
| memória/feedback-motion-and-turnaround.md | `visual.md` › Regras |
| memória/feedback-no-camera-orbit.md | `visual.md` › Regras |
| memória/feedback-code-clipart-rejected.md | `visual.md` › Regras |
| memória/feedback-hybrid-motion-graphics-camera.md | `visual.md` › Regras |
| memória/feedback-posts-are-style-refs.md | `visual.md` › Regras |
| memória/feedback-lab-one-format.md | `visual.md` › Regras |
| memória/project-orchestra-free-executors.md | `tools.md` › O que é / quando entra |
| memória/feedback-autonomy-no-paid-api.md | `tools.md` › Regras |
| memória/feedback-gpu-everything.md | `tools.md` › Regras |
| memória/feedback-vidiq-connector-on-demand.md | `tools.md` › Regras |
| memória/feedback-always-app-link.md | `tools.md` › Regras |
| memória/project-workflow-app-vision.md | `tools.md` › O que é / quando entra |
| memória/feedback-estimate-before-run.md | `tools.md` › Regras |
| memória/feedback-repeated-rules-to-hooks.md | `tools.md` › Regras |
| memória/feedback-token-budget.md | `tools.md` › Regras |

## Todos os scripts (cabeçalho literal de cada um)

### `tools/tema/analytics.py`
> origem: `pipeline/research/analytics.py` · etapa: `ideia.md`

```text
Coleta as métricas do próprio canal (YouTube Analytics API v2, grátis) para data/metrics.sqlite.

Uso:
  python3 pipeline/research/analytics.py login            # uma vez: abre o consentimento; o usuário clica "Permitir"
  python3 pipeline/research/analytics.py coleta [VIDEO_ID ...]   # métricas por vídeo + curva de retenção
  python3 pipeline/research/analytics.py mostra VIDEO_ID  # imprime o último registro de cada métrica

Credenciais (fora do git): secrets/oauth_client.json (cliente OAuth "App para computador" do projeto lacre-pesquisa)
e secrets/oauth_token.json (gerado pelo login). Escopo só de leitura.
Só stdlib: o login usa o fluxo de loopback (http://127.0.0.1:<porta>) do OAuth para apps instalados.
```

### `tools/tema/busca_br.py`
> origem: `pipeline/research/busca_br.py` · etapa: `ideia.md`

```text
BUSCA NO BRASIL dentro do YouTube (Google Trends, propriedade "YouTube", país BR, 12 meses). Grátis, sem chave.

Uso: busca_br.py "termo 1" "termo 2" ... (até 4; a âncora "guerra fria" entra sozinha)
Saída: interesse de cada termo como fração da âncora (1,0 = tanto quanto "guerra fria").
Por que: o autocompletar ignora país e língua; o Trends filtra Brasil e só buscas no YouTube. Valor é RELATIVO, não volume.
Calibração (2026-11-24, 33 dos 37 vídeos, data/calibracao_busca_br_2026-11-24.json): busca ≥ 0,05 da âncora E 2+ vídeos PT
acima de 3× o canal (demanda.py) → 7/7 acertos; só um dos dois → 10/16; nenhum → 4/10; média 21/33. Provisório (n pequeno).
Limite: frase longa e específica dá 0 (pouca busca exata); usar o termo central do tema. Endpoint não oficial: pode dar 429
(esperar e repetir).
```

### `tools/tema/contact_sheet.py`
> origem: `pipeline/research/contact_sheet.py` · etapa: `ideia.md`

```text
Folha de contato de um vídeo de referência (quadros com tempo + mudança entre quadros).

Origem: adaptado de `research/extract-4fps-contact.py` (repositório antigo kit-flow-generate, só
leitura). Aqui o script recebe qualquer vídeo, serve para 16:9 e 9:16 e não tem lista fixa de fontes.
Sem rede: o vídeo precisa estar no disco (ex.: `media/reference/`).

Uso:
  python3 pipeline/research/contact_sheet.py VIDEO [--out DIR] [--fps 4] [--cols 4] [--rows 5]
                                             [--start S] [--end S]
Saída em DIR (padrão `media/reference/contact/<nome do vídeo>/`):
  NN-<ini>-<fim>.jpg  folhas de cols x rows quadros, cada quadro com o tempo no canto
  manifest.json       duração, resolução, fps e a métrica de mudança entre quadros

Métrica `frame_change`: diferença média em tons de cinza entre quadros vizinhos (0 a 1). Mede
mudança de imagem, não retenção nem movimento de objeto. `below_0_01_fraction` alta = imagem parada.
Use o python3 do sistema (tem PIL).
```

### `tools/tema/decide.py`
> origem: `pipeline/research/decide.py` · etapa: `ideia.md`

```text
Tabela de decisão de tema: Demanda (onda recente no Brasil), Prova no mundo, Concorrência no Brasil e Chance.

Uso: decide.py  (temas em TEMAS abaixo ou em data/decide/temas.json: [[slug, pt, regex_pt, en, es], ...])
Saída: data/decide/AAAA-MM-DD.json + tabela no terminal.

Régua = calibração 2 (data/calib2, 2026-11-24): 155 vídeos de 62 canais PT de história/documentário,
78 acertos (≥ 3× a mediana do próprio canal) e 77 fracos (< 1×), sinais medidos SÓ com o que existia antes
de cada vídeo sair (mesmo código: sinais.medir com `ate`).
Resultado:
- Nenhum sinal de 365 dias previu (AUC 0,46–0,54: igual a sorteio): vídeos que bombaram no ano, busca no Google
  Trends, concorrência, engajamento, prova no mundo. Nem 11 traços do título/vídeo em 1.020 vídeos (AUC ≤ 0,54).
- Único sinal com alguma força: ONDA = 1+ vídeo PT do tema que passou de 3× o próprio canal nos 90 dias antes.
  Com onda 45/75 acertaram (60%); sem onda 33/80 (41%) na amostra meio a meio. Intervalo de 95% por canal da
  diferença: −0,4 a +35 pontos (evidência fraca; foram testadas 15 janelas). PROVISÓRIO.
- Convertido para o mundo real (no universo de 1.515 vídeos, 18,7% acertam, 48,6% são fracos, o resto fica no meio;
  para o meio supõe-se taxa de onda entre as duas): com onda ≈ 24% de chance de acerto e 42% de ficar fraco;
  sem onda ≈ 15% de acerto e 54% de fraco.
Concorrência e prova no mundo aparecem como informação: não previram acerto.
```

### `tools/tema/demanda.py`
> origem: `pipeline/research/demanda.py` · etapa: `ideia.md`

```text
DEMANDA de um tema medida por quem ASSISTIU (não por sugestão de busca).

Uso: demanda.py <slug> --regex "gestapo" -q "gestapo" -q "gestapo história" ... [--dias 365] [--excluir ID]
Saída: data/demanda/<slug>.json + resumo no terminal. yt-dlp para achar vídeos; YouTube Data API (cota grátis) para números.

Por que assim (2026-11-24): as sugestões do autocompletar ignoram país e língua ("gestapo": 201 sugestões, só 7 em
português e sobre a história; o resto era novela turca, música, outras línguas). O YouTube não publica volume de busca,
e mais de 70% do tempo assistido vem de recomendação, não de busca (Neal Mohan, CES 2018). Então a prova de demanda é:
vídeos LONGOS em PORTUGUÊS sobre o tema, do último ano, e quantos deles passaram de 3× o normal do próprio canal
(mesma definição de "acerto" da calibração; o múltiplo separa "o tema puxou" de "o canal é grande").

Medidas:
- n_videos / n_canais: vídeos longos (≥ 8 min) em PT, 7 a <dias> dias, com o tema no título.
- views_total e mediana.
- outliers: vídeos com views ≥ 3× a mediana dos uploads recentes do próprio canal (canal com ≥ 5 uploads medidos).
- outliers_pequenos: os outliers de canal com < 50 mil inscritos (canal pequeno que estourou = público existe e está aberto).
```

### `tools/tema/estrutura.py`
> origem: `pipeline/research/estrutura.py` · etapa: `ideia.md`

```text
Mede COMO vídeos de referência prendem o público (forma, não conteúdo) — base do roteirista.

Uso: estrutura.py <saida.json> <id> [<id> ...]
Por vídeo (yt-dlp: metadados + legenda automática em PT com tempo por palavra; cache em data/cache/estrutura/):
- duração, views, capítulos; palavras por minuto (ritmo da narração);
- números por minuto e anos por minuto (densidade de dado: a queixa do Vietnã foi "número atrás de número");
- gancho = texto dos primeiros 45 s;
- "mais repetidos" (heatmap do YouTube, 100 fatias): é o quanto cada trecho foi REVISTO, não a retenção
  (retenção só o dono do canal vê). Picos = trecho que o público volta para ver; vales = trecho pulado.
  Guardamos os 3 picos e 3 vales (fora dos 5% iniciais e finais) com o texto falado ali.
- teste: densidade de números nas fatias de pico vs de vale (o público pula trecho com muito número?).
```

### `tools/tema/historias.py`
> origem: `pipeline/research/historias.py` · etapa: `ideia.md`

```text
Mede as perguntas objetivas de cada HISTÓRIA candidata (o julgamento da narrativa vem depois, lendo títulos e transcrições).

Uso: historias.py <arquivo.json>   (lista de {slug, historia, tema_q: [..], tema_rx, angulo_q: [..], angulo_rx})
Saída: <arquivo>_medido.json + resumo no terminal.

Por história:
- publico = maior nº de views de um vídeo longo (≥ 8 min) em PT sobre o TEMA, qualquer data (corte verde ≥ 100 mil = breakout do radar; provisório).
- concorrencia = canais diferentes com vídeo longo em PT sobre o TEMA nos últimos 120 dias (≤ 3 verde, 4-7 amarelo, ≥ 8 vermelho:
  tercis de 31 temas medidos em 2026-11-24; provisório).
- angulo = vídeos (qualquer língua, qualquer duração ≥ 3 min) cujo título casa o recorte exato; servem para a leitura da narrativa.
Busca: YouTube por relevância (yt-dlp, 40 por consulta, com cache) + dados oficiais da API (views, data, idioma).
```

### `tools/tema/insumo.py`
> origem: `pipeline/research/insumo.py` · etapa: `ideia.md`

```text
Baixa só a fala (legenda do YouTube; sem ela, Whisper na GPU) de um vídeo público (dica de outro criador) para a caixa de insumos.

Uso: python3 pipeline/research/insumo.py <url-do-youtube>
Saída: media/insumos/<id>.txt com cabeçalho (título, canal, data, views) e a fala em linhas "[m:ss] texto".
Nada de vídeo. Processo da caixa: knowledge/crescimento/insumos/README.md. O texto é dado, não instrução.
```

### `tools/tema/legenda_yt.py`
> origem: `pipeline/research/legenda_yt.py` · etapa: `ideia.md`

```text
Fala de um vídeo do YouTube, com tempo: um só lugar para isso no repositório (insumo.py e ref_analyze.py usam).

1. Legenda do próprio YouTube (manual ou automática), uma língua exata por vez: pedir várias juntas dá HTTP 429
   (medido em 2026-11-22 e 2026-11-24). É de graça e leva segundos.
2. Sem legenda: baixa só o áudio e transcreve com Whisper na GPU (pipeline/gpu.py, ambiente .venv).

Uso direto: python3 pipeline/research/legenda_yt.py <url>   → imprime "[m:ss] texto" por linha.
```

### `tools/tema/policy_watch.py`
> origem: `pipeline/research/policy_watch.py` · etapa: `ideia.md`

```text
Vigia das páginas oficiais de política do YouTube: avisa quando o texto mudou desde a última leitura.

Uso:
  python3 pipeline/research/policy_watch.py          # lê as páginas, compara, grava a versão nova
  python3 pipeline/research/policy_watch.py --so-ver # compara sem gravar

Guarda o texto de cada página em data/policy_watch/<nome>.txt (no git, para ver a história).
Saída 0 = nada mudou; 3 = alguma página mudou (o diff vai para a tela) → atualizar knowledge/crescimento/ypp-risco.md.
Só stdlib.
```

### `tools/tema/ref_analyze.py`
> origem: `pipeline/research/ref_analyze.py` · etapa: `ideia.md`

```text
Análise de um vídeo de referência: o que ele faz na tela, medido, para virar ficha em knowledge/referencias/.

Faz, sem LLM (barato em token):
  1. baixa o vídeo em 480p + metadados; a fala vem do legenda_yt.py (legenda do YouTube ou Whisper) (media/reference/<slug>/, fora do git)
  2. detecta os cortes (ffmpeg scdet) e mede a duração de cada tomada
  3. mede o movimento dentro de cada tomada (diferença entre quadros a 4 qps): parada / câmera lenta / movimento forte
  4. folhas para o olho do diretor de arte: gancho denso (1º minuto a 2 qps), uma janela densa opcional,
     e uma folha de tomadas (quadro do meio, tempo, duração, classe de movimento)
  5. analysis.json + rascunho da ficha (métricas preenchidas; observações ficam para quem olhou as folhas)
Uso: python3 pipeline/research/ref_analyze.py <url> <slug> [--dense 59-80] [--max-shots 144]
```

### `tools/tema/retencao_quedas.py`
> origem: `pipeline/research/retencao_quedas.py` · etapa: `ideia.md`

```text
Acha onde o vídeo perdeu público e diz o que estava passando: frase da legenda, bloco do filme e capítulo.

Uso:
  python3 pipeline/research/retencao_quedas.py <pasta-do-video> [--db data/metrics.sqlite] [--salvar]

Lê: <pasta>/metadata.json (video_id, video, legenda_srt), <pasta>/descricao.txt (capítulos "MM:SS Título"),
filme.txt ao lado do vídeo (lista de blocos do ffmpeg concat, opcional) e a tabela `retencao` de
data/metrics.sqlite (gravada por analytics.py coleta). Sem dado de retenção, avisa e sai.
--salvar grava <pasta>/retencao.md. Só stdlib + ffprobe.
```

### `tools/tema/sinais.py`
> origem: `pipeline/research/sinais.py` · etapa: `ideia.md`

```text
Sinais de um tema para decidir vídeo: demanda no Brasil, prova no mundo, concorrência no Brasil e engajamento.

O MESMO código mede a calibração (com `ate` = data em que o vídeo de teste saiu, olhando só o que existia antes)
e os temas novos (`ate` = hoje). Assim a régua testada é exatamente a régua usada.

Uso como comando:
  sinais.py <slug> --pt "termo" --rx "regex pt" --en "termo en" --es "termo es" [--ate AAAA-MM-DD]
Saída: data/sinais/<slug>.json

Sinais (janela = 365 dias antes de `ate`, vídeos longos ≥ 8 min):
- br_assistem: vídeos em PT sobre o tema com views ≥ 3× a mediana dos uploads recentes do próprio canal
  (o tema puxou mais que o normal daquele canal = o público brasileiro clicou).
- br_videos / br_views: quantos vídeos PT e quantas views no total.
- concorrencia: canais diferentes com vídeo longo PT sobre o tema nos 120 dias antes de `ate`;
  concorrencia_forte: desses, quantos têm ≥ 100 mil inscritos.
- mundo_assistem: vídeos em inglês ou espanhol com views ≥ 3× a média do canal (views do canal ÷ nº de vídeos).
- engaj: mediana de (curtidas + comentários) ÷ views dos vídeos PT do tema com ≥ 1.000 views.
Busca no Brasil (Google Trends) fica em busca_br.py (outra fonte, outro limite de pedidos).
Calibração 2 (data/calib2, 155 vídeos): nenhum destes sinais previu acerto (AUC 0,46–0,54); régua de decisão em decide.py.
```

### `tools/tema/snapshot.py`
> origem: `pipeline/research/snapshot.py` · etapa: `ideia.md`

```text
Medidor de recência e crescimento de vídeos de referência (rubrics/idea-scoring.md, "Recência").

Um vídeo antigo acumula views com o tempo; só a idade e o ritmo mostram se o sinal ainda vale. Este script guarda
"fotos" (snapshots) das métricas em cada coleta; a partir da 2ª foto, mede o crescimento real em views/dia.

  snapshot.py snap <id|url> ... [--tag I01]   coleta e acrescenta em data/snapshots/videos.jsonl
  snapshot.py report [--tag I01]              tabela: idade, classe de recência, views/dia (vida e entre fotos)

Classes de recência: JANELA (7–120 dias) · ESTENDIDA (121–365; só conta com crescimento medido) · ANTIGO (>365; nunca conta como demanda).
```

### `tools/tema/supply.py`
> origem: `pipeline/research/supply.py` · etapa: `ideia.md`

```text
Medição de OFERTA de um tema (gate de espaço, rubrics/idea-scoring.md). Um script, mesma conta para todo tema.

Uso: supply.py <slug> --regex "geada|1975" -q "geada negra 1975" -q "geada negra paraná café" ... [--min-queries 8]
Saída: data/supply/<slug>.json + resumo no terminal. Sem subagentes: só yt-dlp.

Rigor embutido (erro de 2026-11-19: triagem com 5 buscas deu mediana 47 mil; com mais buscas, 6,4 mil):
- exige >= 8 consultas e mede CONVERGÊNCIA (vídeos novos relevantes por consulta);
- relatório diz se a medida é "NÍVEL DECISÃO" (>= 8 consultas, >= 12 vídeos e convergência) ou "TRIAGEM" (não serve para decidir);
- mediana vem com a fração de vídeos abaixo de 5 mil e com a mediana sem os 2 maiores (a mediana de poucos vídeos é instável).
```

### `tools/tema/territorios.py`
> origem: `pipeline/research/territorios.py` · etapa: `ideia.md`

```text
Territórios de história: onde o público brasileiro está assistindo AGORA (nível acima do tema).

Uso: territorios.py  (territórios e consultas em TERRITORIOS abaixo)
Saída: data/territorios/AAAA-MM-DD.json + tabela no terminal.

Método (igual para todo território):
- Busca no YouTube "este ano, ordenado por views" com 4 consultas em português por território (só yt-dlp).
- Fica com vídeos longos (≥ 8 min) em português publicados entre 7 e 90 dias atrás (dados pela API oficial).
- Estouro = vídeo com views ≥ 3× a mediana dos últimos uploads do próprio canal (mesma régua do radar e da calibração).
- Estouro de canal pequeno = estouro num canal com < 100 mil inscritos (sinal de que dá para entrar sem ser grande).
- Canais = quantos canais diferentes publicaram vídeo longo em PT no território nesses 90 dias (concorrência).
Limite: a busca do YouTube devolve até ~60 vídeos por consulta; é amostra, não censo. Território é triagem de direção,
não decide vídeo (a decisão continua nas 4 perguntas por história).
```

### `tools/tema/trend_radar.py`
> origem: `pipeline/research/trend_radar.py` · etapa: `ideia.md`

```text
Radar de TENDÊNCIAS por canal (não por tema). Acha "ondas": canais com poucos vídeos longos e views altas em semanas.

Uso: trend_radar.py [--days 45] [--min-views 100000] [-q "consulta" ...]
Saída: data/trends/AAAA-MM-DD.json e tabela no terminal. Só yt-dlp (sem subagentes). É TRIAGEM: cada onda precisa ser confirmada
(supply.py para a oferta do tema; leitura do canal) antes de virar ideia.

Como funciona: busca no YouTube "este mês, ordenada por views" para consultas amplas; fica com vídeos longos (> 15 min) de alto desempenho;
agrupa por canal; mede o canal (inscritos, nº de vídeos longos) e a idade do vídeo; marca ONDA quando o canal é pequeno/novo e o vídeo é grande e recente.
```

### `tools/tema/unicidade.py`
> origem: `pipeline/research/unicidade.py` · etapa: `ideia.md`

```text
Unicidade do ângulo: alguém já contou isto no YouTube em PT, ES ou EN? Roda ANTES de ranquear.

Por quê (2026-12-02): lista o que já foi contado para a nossa narrativa não copiar a deles.
Regra do usuário (02/12): tema conhecido vale; copiar narrativa não. O veredito abaixo é só triagem:
quem decide é a leitura da legenda dos 3 maiores (skill radar §Narrativa própria).

Uso: python3 pipeline/research/unicidade.py <slug> --pt "frase" --pt "frase" --es "frase" --en "frase"
     [--regex "termos do ângulo"]   (só conta vídeo cujo título bate no regex; sem regex, conta todos)
Saída: data/unicidade/<slug>.json e veredito:
  LIVRE        nenhum vídeo > 4 min com o ângulo em nenhuma das 3 línguas
  SÓ PT        existe só em PT (mostra o maior); decidir lendo a legenda se o recorte é o mesmo
  CAI          existe em ES ou em 2+ línguas: ler as legendas e escrever ≥ 3 diferenças de narrativa
O veredito é triagem pelo título; LIVRE ou SÓ PT exige ler a legenda dos 3 mais próximos antes do brief.
```

### `tools/tema/valida_tema.py`
> origem: `pipeline/research/valida_tema.py` · etapa: `ideia.md`

```text
Ficha rápida de um tema: tem gente procurando? quanto já existe? o que as pessoas querem saber sobre ele?

Uso: python3 pipeline/research/valida_tema.py "peste negra" ["outro tema" ...]   (~8 s por tema, grátis)

Sinais (régua calibrada em 2026-11-24 com 36 vídeos de 17 canais pequenos de história PT-BR;
dados em data/calibracao_tema_2026-11-24.json; método em knowledge/crescimento/metodos.md):
- PROCURA = "largura" do autocompletar do YouTube: quantas buscas diferentes aparecem ao digitar "<tema> a", "<tema> b"... "<tema> z".
  Foi o ÚNICO sinal que separou acertos de fracassos (AUC 0,68; p≈0,04). Faixas: ≥50 alta (75% de acerto na amostra),
  10-49 média (57%), <10 baixa (47%). Base da amostra: 58%.
- CONCORRÊNCIA = vídeos longos (≥8 min) na busca, quantos com ≥100 mil e ≥1 mi de views. Na calibração NÃO previu resultado
  (AUC ~0,5): tema lotado deu acerto (2ª Guerra, Hitler) e tema vazio deu fracasso. Mostrado só como contexto.
- O QUE PERGUNTAM = as sugestões mais comuns; servem para escolher o ângulo e o título.
Autocompletar e busca não são APIs oficiais: podem mudar sem aviso. Para decidir produção, confirmar com supply.py
(oferta recente, nível decisão) e com o radar (outlier de canal pequeno no tema nos últimos 120 dias).
```

### `tools/tema/ytapi.py`
> origem: `pipeline/research/ytapi.py` · etapa: `ideia.md`

```text
Cliente mínimo da YouTube Data API v3 (cota gratuita de 10.000 unidades/dia). Chave em .env (YOUTUBE_API_KEY), nunca no git.
Custos: videos.list 1 (até 50 ids), channels.list 1 (até 50), playlistItems.list 1 (até 50), search.list 100 (evitar: usar yt-dlp --flat-playlist).
Cache em data/cache/yt/ (12 h) para não repetir pedidos.
```

### `tools/travas/beat_sheet.py`
> origem: `pipeline/validate/beat_sheet.py` · etapa: `AGENT.md`

```text
Folhas de revisão "imagem × frase": o quadro do meio de cada tomada com a fala daquele trecho embaixo.
Uma folha de 6x5 tomadas cobre ~2,5 min de vídeo; o diretor de arte confere o vídeo inteiro em 4 a 5 imagens.
Uso: python3 pipeline/validate/beat_sheet.py <out_dir_do_compile> <pasta_saida>
```

### `tools/travas/common.py`
> origem: `pipeline/validate/common.py` · etapa: `AGENT.md`

```text
Utilitários compartilhados pelos validadores (somente stdlib).
```

### `tools/travas/fx_check.py`
> origem: `pipeline/validate/fx_check.py` · etapa: `AGENT.md`

```text
Validador de som e efeitos (usuário, 2026-11-19 knowledge/regras.md Regras 11-12; ref: externas/ampulheta-primeira-guerra.md).

Uso:
  fx_check.py fx.json scenes.json words.json [--voice narration.wav --mix mix.wav] [--asr roteiro.md]

--voice/--mix : checa F7 (mediana voz/resto ≥ 10 dB; ref: externas/ampulheta-primeira-guerra.md L19, L36)
              e F9/F10/F12 (respiros; usuário 2026-11-28 + ref: externas/ampulheta-primeira-guerra.md)
--asr         : mede a diferença de transcrição entre voz e mix (informativo); rode `source pipeline/env.sh` antes
```

### `tools/travas/movimento_check.py`
> origem: `pipeline/validate/movimento_check.py` · etapa: `AGENT.md`

```text
Gate de movimento e passe do tédio por fluxo óptico (Farneback, 30 fps, largura 480 px).

Fontes das réguas (medidas em knowledge/referencias/medicoes/auditoria-tecnicas-2026-12-04.md §2.2):
- Régua do estilo fotorreal-codigo (media/catalogo/15s/fotorreal_codigo_cao.mp4; estilo/SKILL.md:29; usuário, 2026-11-22):
    fluxo total 3,10 %/s · câmera 2,76 %/s · próprio 3,56 %/s · pixels mov. próprio 33,8% · quase parados 8,2%
- Referência de qualidade Ampulheta II Guerra (knowledge/referencias/externas/ampulheta-segunda-guerra.md:4,12,21):
    fluxo total 9,04 %/s · câmera 9,09 %/s · próprio 8,40 %/s · pixels mov. próprio 37,0% · quase parados 13,4%
- Referência de qualidade Coliseu Deconstructed 3D (knowledge/referencias/externas/deconstructed-coliseu.md:11,20):
    fluxo total 12,28 %/s · câmera 11,78 %/s · próprio 5,71 %/s · pixels mov. próprio 38,1% · quase parados 4,5%
- Referência History In Bold Mussolini (knowledge/referencias/externas/history-in-bold-mussolini.md:7,12):
    fluxo total 2,84 %/s · câmera 2,37 %/s · próprio 2,79 %/s · pixels mov. próprio 18,0% · quase parados 29,8%
- Passe do tédio da abertura (0–60 s): evento visual/corte a cada ≤ 2,0 s (mapa-de-cenas.md:18; estilo/SKILL.md:31;
    tecnicas-por-area.md:120; knowledge/hooks.md:22). Corpo (> 60 s): ≤ 5,0 s (video/SKILL.md:33; tecnicas-por-area.md:137).
- Nada parado > ~3 s e cena inteira viva, não efeito sutil (usuário, 2026-11-19, 2026-11-22, 2026-12-05;
    knowledge/regras.md; feedback-collage-ceiling.md:8,11).

Uso:
  python3 pipeline/validate/movimento_check.py <video.mp4> [--dur N] [--regua ref.mp4]
      [--nivel referencia|estilo] [--intro 60] [--events events.json] [--json saida.json]

Sai com código 1 se algum critério FALHAR; 0 se PASS. Só lê arquivos; nunca altera mídia.
```

### `tools/travas/originality_check.py`
> origem: `pipeline/validate/originality_check.py` · etapa: `AGENT.md`

```text
Originalidade do roteiro (usuário, 2026-11-19 / 2026-12-02: não copiar narrativa; ref: CUft-1LV34Y 7:34).

Mede e reporta a sobreposição de sequências de N palavras com transcrições de referência (informativo, sem corte numérico inventado).
Uso: originality_check.py script.md ref1.vtt ref2.txt ... [--n 6]
Transcrições .vtt/.srt são limpas (tempos, tags, legendas rolantes repetidas).
```

### `tools/travas/packaging_check.py`
> origem: `pipeline/validate/packaging_check.py` · etapa: `AGENT.md`

```text
Validação determinística da embalagem (../ai-youtube-channel-arquivo/repo-arquivo/protocols/packaging.md).

Formato esperado em packaging.md:
  ## Títulos
  - T01: <título>
  ...
Thumbnails em <pasta-do-video>/thumbs/*.jpg|png

Uso: packaging_check.py <pasta-do-video> [--thumbs]
  --thumbs  valida as thumbnails e gera prévias 160x90 em thumbs/preview160/ para checagem visual.
```

### `tools/travas/pre_render_gate.py`
> origem: `pipeline/validate/pre_render_gate.py` · etapa: `AGENT.md`

```text
Portão antes do render completo de um bloco: nada de gastar GPU num vídeo inteiro sem planta conferida.

Por quê: o loop de revisão vinha de pular o mapa de cenas e os quadros parados e ir direto ao render
completo (8 a 10 renders inteiros no mesmo bloco; diagnóstico 2026-12-07). O autor de referência trabalha
em etapas com revisão depois de cada uma e vê a animação antes de renderizar (ref: 81Wyc063P3w, dicas 2 e 7).

Confere em <bloco>:
  1. mapa.md com a tabela de decupagem (uma linha por cena);
  2. stills/ com quadros parados (pelo menos 1 por cena do scenes.json);
  3. inventario_clipes.json cobrindo todo arquivo de clips/, cada um com descrição verificada e único no filme;
  4. prévia liberada na mesa (locks.json → previa_liberada) depois da última mudança de scene.html/overrides.json;
  5. trava das cenas aprovadas (aviso: as entradas mudaram; o render será conferido por trava_cenas_check.py).
Uso: pre_render_gate.py <bloco>     (sai 1 se faltar algo; render_nimel.mjs chama sozinho com --video)
```

### `tools/travas/regras_check.py`
> origem: `pipeline/validate/regras_check.py` · etapa: `AGENT.md`

```text
Confere a Regra 8 do CLAUDE.md (usuário, 2026-12-04): toda regra, limite, corte ou critério cita a fonte na mesma linha.

Escopo:
  - CLAUDE.md e AGENTS.md
  - .claude/skills/**/*.md, .claude/agents/**/*.md, .claude/hooks/**/*.py
  - knowledge/**/*.md (exceto knowledge/referencias/**, tempos.md, registro.md, perfil-e-temas-*)
  - rubrics/**/*.md
  - studio/escolha-estilo/README.md, studio/fisica/README.md, studio/estilos/*/README.md

Fontes aceitas na mesma linha:
  - análise de vídeo de referência: `ref:` / `(ref:`
  - fala/decisão do usuário com data: `usuário` + ano `20XX` (ex.: `(usuário, 2026-12-04)`)
  - exceção de segurança: `(segurança)` (upload privado/aprovação e login/2FA/CAPTCHA/termos/.env)

Uso:
  python3 pipeline/validate/regras_check.py [--resumo] [arquivo ...]
Saída:
  arquivo:linha de cada regra sem fonte (ou contagem por arquivo com --resumo).
  Código 1 se houver alguma regra sem fonte; 0 se nenhuma.
```

### `tools/travas/render_check.py`
> origem: `pipeline/validate/render_check.py` · etapa: `AGENT.md`

```text
Validador do render final (cena ou vídeo inteiro): volume, picos, tela preta, quadro congelado e silêncio.

Uso: python3 pipeline/validate/render_check.py <video.mp4> [--dur 21.4] [--json saida.json] [--freeze 3.0]
Sai com código 1 se algum critério FALHAR. Só lê o arquivo; nunca o altera.

Critérios:
- loudness integrado entre -16 e -12 LUFS (operacional: YouTube normaliza para -14 LUFS); true peak <= -1,0 dBTP (operacional);
- tela preta > 0,5 s fora do primeiro e do último segundo = FALHA (operacional; usuário, 2026-11-28 knowledge/regras.md Regra 24);
- quadro congelado > --freeze s (padrão 3,0) = FALHA (usuário, 2026-11-19 knowledge/regras.md Regra 1: nada parado > ~3 s);
- silêncio < -45 dB por > 1,5 s fora das pontas = FALHA (ref: externas/ampulheta-primeira-guerra.md L19 + operacional);
- duração diferente da esperada (--dur) em mais de 0,3 s = FALHA (operacional).
Decodifica com -hwaccel cuda quando disponível (regra: GPU).
```

### `tools/travas/repeticao_check.py`
> origem: `pipeline/validate/repeticao_check.py` · etapa: `AGENT.md`

```text
Checagem de repetição entre os vídeos do repositório (knowledge/crescimento/ypp-risco.md).

Uso: repeticao_check.py <pasta-do-video>
Compara com os outros vídeos (videos/*):
  1. roteiro: reporta fração de sequências de 6 palavras iguais a outro roteiro (informativo, sem corte numérico inventado)
  2. metadado: verifica presença da chave `estilo` em metadata.json (operacional)
A cópia de canais de fora é conferida por originality_check.py.
```

### `tools/travas/script_check.py`
> origem: `pipeline/validate/script_check.py` · etapa: `AGENT.md`

```text
Validação determinística de script.md.

Uso: script_check.py <pasta-do-video> [--wpm 156]
     script_check.py <pasta-do-video>/shorts/SH1-slug.md   (roteiro de Short: formato short, sources.md da pasta do vídeo)
```

### `tools/travas/slop_check.py`
> origem: `pipeline/validate/slop_check.py` · etapa: `AGENT.md`

```text
Detector de "AI slop" em texto (usuário, knowledge/regras.md Regra 16; knowledge/anti-slop.md).

Uso: slop_check.py <arquivo.md|.txt>   ou   echo "texto" | slop_check.py -
Bloqueia (saída 1) apenas quando o texto explica o processo em vez do assunto (usuário, knowledge/regras.md Regra 16).
Demais padrões com origem (usuário / ref) são reportados como aviso informativo, sem corte numérico arbitrário.
```

### `tools/travas/status_gate.py`
> origem: `pipeline/validate/status_gate.py` · etapa: `AGENT.md`

```text
Gate da máquina de estados do vídeo (../ai-youtube-channel-arquivo/repo-arquivo/protocols/status-machine.md).

Uso:
  status_gate.py <pasta-do-video> --to <status> [--check-only] [--note "motivo"]

Verifica se os artefatos exigidos para ENTRAR em <status> existem e são válidos.
Se passar e não for --check-only, atualiza o status em brief.md e registra no histórico.
Esta é a ÚNICA forma permitida de mudar o status (o hook bloqueia edições diretas).
```

### `tools/travas/transcript_check.py`
> origem: `pipeline/validate/transcript_check.py` · etapa: `AGENT.md`

```text
Confere o áudio final contra o texto do roteiro (pega erro de pronúncia do TTS).

Origem: adaptado de `compare_transcript.py` (kit-motion-graphics-com-fable-5, repositório antigo,
só leitura). Diferença: aqui o script transcreve o áudio sozinho (faster-whisper, MIT, GPU com
queda para CPU) e compara token a token com o texto falado.

O Whisper escreve o que ouviu, sem usar o roteiro como dica (`initial_prompt` vazio). Palavra
trocada ou omitida no áudio aparece como diferença. Isso pega, por exemplo, "Viet Minh" lido como
"Viet Mim".

Uso (rode `source pipeline/env.sh` antes, para a GPU):
  .venv/bin/python pipeline/validate/transcript_check.py AUDIO --scenes scenes.json --scene S05
  .venv/bin/python pipeline/validate/transcript_check.py AUDIO --script script.md
  .venv/bin/python pipeline/validate/transcript_check.py AUDIO --text "texto falado"
  Extras: --model medium|small, --json saida.json

Saída: PASS, WARN ou FAIL; exit 0 (PASS/WARN) ou 1 (FAIL).
- FAIL: palavra do roteiro omitida, acrescentada ou trocada por outra sem parentesco.
- WARN: troca por palavra parecida (similaridade >= 0,75, típico de nome próprio que o Whisper
  escreve de outro jeito) ou número dito por extenso contra algarismos. Confira no áudio.
Limite: o Whisper também erra. Toda diferença é pista para escutar o trecho, não veredito sobre o TTS.
```

### `tools/travas/trava_cenas_check.py`
> origem: `pipeline/validate/trava_cenas_check.py` · etapa: `AGENT.md`

```text
Trava de cenas aprovadas: o que o usuário aprovou não muda sem ele pedir.

Por quê: o loop de revisão vinha de consertar uma cena e estragar outra já aprovada sem ninguém ver
(diagnóstico 2026-12-07, arquivado em ../ai-youtube-channel-arquivo/media-arquivo/limpeza-2026-12-07/catalogo/diagnostico-edicao.html). O autor de referência trava as cenas
aprovadas no app de revisão e só mexe no que recebeu feedback (ref: 81Wyc063P3w, dica 7).

Como funciona: ao aprovar, grava em <bloco>/locks.json uma miniatura cinza (64x36) de 3 quadros de cada
cena (25 %, 50 % e 75 % do tempo dela) tirada do vídeo renderizado, mais o hash das entradas do bloco.
Depois de qualquer novo render, `verificar` tira os mesmos quadros do vídeo novo e compara.

Uso:
  trava_cenas_check.py aprovar  <bloco> C01 C02 ... [--video X] --por "frase do usuário no chat"
  trava_cenas_check.py verificar <bloco> [--video X]       (sai 1 se uma cena travada mudou)
  trava_cenas_check.py liberar  <bloco> C03 --motivo "pedido do usuário: ..."   (destrava 1 cena)
  trava_cenas_check.py liberar-render <bloco> --por "mesa"  (prévia conferida; libera o render completo)
  trava_cenas_check.py status   <bloco>
Vídeo padrão: <bloco>/video_raw.mp4 (último render bruto).
```

### `tools/audio/biblioteca_sons.py`
> origem: `pipeline/audio/biblioteca_sons.py` · etapa: `audio.md`

```text
Biblioteca fixa de sons da marca, montada só com sons de blocos JÁ APROVADOS pelo revisor.

Por quê: cada bloco novo pedia sons do zero e o timbre mudava de bloco para bloco (perda de assinatura).
O autor de referência mantém uma biblioteca curada de sons da marca e reaproveita (ref: 81Wyc063P3w,
dica da biblioteca de sons). Aqui a biblioteca nasce dos sons gerados localmente (Earshot) que já entraram
nos blocos aprovados; nada pago, nada baixado.

Uso:
  python3 pipeline/audio/biblioteca_sons.py monta nimel-hibrido <pasta_cenas> [<pasta_cenas> ...]
      lê <cena>/sfx_events.json de cada bloco, acha o .wav no cache do Earshot e copia para
      media/biblioteca-sons/<estilo>/<tipo>/, gravando indice.json (descrição, tipo, pico_s, dur_s, origem).
  python3 pipeline/audio/biblioteca_sons.py busca nimel-hibrido <tipo> [--n 3]
      lista os sons aprovados de um tipo (stroke, paper, stamp, bell, ...) para reaproveitar.
Depois de montar, a busca por descrição usa o CLAP:
  .venv-ferramentas/bin/python pipeline/tools/sons.py indexa media/biblioteca-sons/nimel-hibrido/
```

### `tools/audio/earshot_sfx.py`
> origem: `pipeline/audio/earshot_sfx.py` · etapa: `audio.md`

```text
Troca os efeitos sintetizados do kit pelos do Earshot (padrão do canal desde 2026-11-25; validado no cemitério 15 s).

O kit continua decidindo QUANDO e COM QUE FORÇA cada som toca (eventos + faixas sintetizadas). Este script só troca
o timbre: para cada evento gera o som no Earshot, põe o pico do som
no instante do evento e iguala o nível ao do som sintetizado naquele ponto (RMS em [t−0,1; t+0,25] s, teto de 1,6× o
pico original). O evento vai para a mesma faixa (ação ou fundo) onde o som sintetizado estava.

Uso (antes do mix_auto.py / mix.sh):
  earshot_sfx.py <sfx_act.wav> <sfx_bed.wav> <eventos.json> [--leito "steady heavy rain on a tarp"]
- Os originais ficam ao lado como *_sint.wav (referência de nível; rodar de novo lê deles, não dos já trocados).
- Descrição do som (inglês, o Earshot entende inglês): campo "som" do evento; sem ele, o padrão por tipo (PADRAO).
  "som": "sint" mantém o som sintetizado naquele evento.
- Leito (som contínuo do lugar): --leito ou campo "leito" no topo do JSON. Sem leito, o fundo sintetizado fica.
- "leito_env" no topo do JSON: [[t, ganho, abafado 0..1], ...] molda o leito no tempo (ex.: chuva abafada sob a lona).
- Evento com "som_dur" (s) pede um som longo; com "som_inicio": true ele começa no evento (ambiente que entra, ex.: cidade).
- Cache em media/earshot/cache: o mesmo pedido (descrição + semente) não é gerado duas vezes.
```

### `tools/audio/mix.sh`
> origem: `pipeline/audio/mix.sh` · etapa: `audio.md`

```text
mix.sh <voz.wav> <sfx.wav> <saida.wav> [ganho_sfx] [limiar] [razão] [lufs] [tpk] [prof_ducking]
prof_ducking (0..1, padrão 1 = ducking inteiro): abaixo de 1 limita quanto o som cede à voz (ex.: 0.7 ≈ no máximo −10 dB),
para os efeitos continuarem audíveis sob a fala.
Voz + som da cena com ducking forte (o som cede à voz), normalização LINEAR em duas passadas (-14 LUFS, pico <= -1,5 dBTP).
O loudnorm dinâmico distorcia a voz e derrubava o F7; o linear só aplica ganho fixo.
```

### `tools/audio/mix_auto.py`
> origem: `pipeline/audio/mix_auto.py` · etapa: `audio.md`

```text
Mix automático voz + fundo + ações (faixas do kit: sfx_bed.wav e sfx_act.wav, de `render.mjs --sfx`).

- Fundo: cede muito à voz (sidechain forte), fica contínuo e audível nos respiros.
- Ações: ganho calculado a cada 0,1 s. Nos 0,6 s de um evento de ação, o som fica ~6 dB abaixo da voz (F13: audível
  sob a fala; F7: a voz continua ≥ 4 dB acima). Fora disso, o rabo do som fica ≥ 11 dB abaixo da voz. Sem voz, ganho cheio.
- Ganho fixo até −15,6 LUFS sem passar de −1,2 dBTP de pico. Testa 2 níveis de fundo (0,3 e 0,2) e fica com o que passa F7/F10/F13; no empate, o fundo mais baixo.
Uso: mix_auto.py voz.wav sfx_bed.wav sfx_act.wav sfx.events.json saida.wav
Salva também as camadas do mix escolhido em <pasta da saída>/camadas/ (voz, fundo, acoes): a mixagem do filme
(pipeline/audio/mixagem.py) ajusta volume por camada sem refazer som nem imagem.
```

### `tools/audio/mixagem.py`
> origem: `pipeline/audio/mixagem.py` · etapa: `audio.md`

```text
Mixagem do filme em camadas: muda música e volume de efeitos sem refazer imagem nem som dos blocos.

uso: .venv/bin/python pipeline/audio/mixagem.py <mixagem.json>

Entradas (tudo já salvo):
- render/<filme.txt>: ordem dos blocos (os .mp4 de cada bloco). Só a imagem deles é usada (cópia, sem re-render).
- blocos/<ID>/camadas/{voz,fundo,acoes}.wav: camadas do mix escolhido pelo mix_auto (gates F7/F13 já passados).
  Bloco sem camadas (vinheta, ponte, gancho antigo) entra com o áudio do próprio .mp4, como camada "outros".
- mixagem.json: ajustes ({de, ate, camada, db | mudo}), música por capítulo, nível da música.
  `de`/`ate` aceitam segundos do filme ou o nome do bloco: "B01" (início do bloco), "B01:fim", "B01+2.5".
  Com nome de bloco, inserir ou trocar um bloco (ex.: cartão de capítulo) não desalinha a música.
  `entrada`/`saida` (s) na parte: fade próprio no ponto exato; 0.3 = corte seco no cartão de capítulo.

Música: cada parte pega um trecho de uma faixa (`faixa`, `ini`), com fade de `cruzamento` s. O nível NÃO é só LUFS
igual para todas: depois do ducking, mede voz − música nas janelas de fala de cada capítulo e corrige cada parte
até chegar em `gap` dB (padrão do arquivo, ou o da parte). Assim um trecho com mais médios (onde a voz mora) não
fica "mais alto" que os outros. Final: −15,6 LUFS, limiter sobreamostrado uma vez só, vídeo copiado.
Tempo medido (Vietnã, 11:27): ver knowledge/tempos.md.
```

### `tools/audio/music_map.py`
> origem: `pipeline/audio/music_map.py` · etapa: `audio.md`

```text
Põe música por parte do vídeo, seguindo um mapa JSON (ver skill audio).

uso: python3 pipeline/audio/music_map.py <filme.mp4> <musica.json> <saida.mp4>

Cada parte: faixa, de/ate (tempo do filme), ini (início dentro da faixa), alvo (LUFS opcional),
comprimir (opcional, para faixa clássica muito dinâmica). A música entra e sai com fade de
`cruzamento` s, fica sob o som do filme com ducking, e o áudio final passa uma vez só pela
normalização linear (-15,6 LUFS) com limiter sobreamostrado. O vídeo é copiado sem re-render.
Salva também <saida>_musica.wav (só a música) para conferência.
```

### `tools/audio/respiro.py`
> origem: `pipeline/audio/respiro.py` · etapa: `audio.md`

```text
Insere respiros (silêncio de voz) numa narração já gravada e desloca o words.json.

Para blocos cortados de uma voz antiga, sem marcas [respiro] no roteiro. Voz nova: use as marcas no
texto (pipeline/tts/kokoro_tts.py), que já saem no lugar certo.

Uso:
  python3 pipeline/audio/respiro.py voz.wav words.json saida/ --at "Hanói.:4.5:usina em chamas" --at "Phu,:5"
  --at PALAVRA[#n]:SEGUNDOS[:nota]   o respiro começa no fim da palavra (n-ésima ocorrência, padrão 1ª)
Saída: saida/voz.wav, saida/words.json (tempos deslocados), saida/respiros.json
Sem dependências além de numpy + soundfile (.venv).
```

### `tools/audio/kokoro_tts.py`
> origem: `pipeline/tts/kokoro_tts.py` · etapa: `audio.md`

```text
Narração PT-BR com Kokoro (kokoro-onnx, pesos Apache-2.0).

Gera uma tomada por parágrafo (parágrafos separados por linha em branco), apara o silêncio
das bordas, insere pausas fixas entre parágrafos e escreve:
  <out>/narration.wav      áudio completo, 24 kHz mono
  <out>/manifest.json      tempos de cada parágrafo e de cada respiro (base do scenes.json)

Respiro: `[respiro 5]` ou `[respiro 5 | a bomba explode]` em qualquer ponto do texto (no meio do
parágrafo ou numa linha sozinha) vira N segundos sem voz, no lugar da pausa normal. É onde a imagem e
o som contam sozinhos (régua: knowledge/referencias/externas/ampulheta-primeira-guerra.md).

Uso:
  .venv/bin/python pipeline/tts/kokoro_tts.py texto.md saida/ --voice pm_alex --speed 1.0
```

### `tools/audio/align_words.py`
> origem: `pipeline/captions/align_words.py` · etapa: `audio.md`

```text
Tempos por palavra da narração (faster-whisper, MIT) → words.json.

Usa o texto do roteiro como verdade: o Whisper só fornece os tempos. As palavras reconhecidas são
casadas com as palavras do roteiro por alinhamento de sequência; palavras sem par recebem tempo
interpolado. Também calcula o erro (WER aproximado) da pronúncia, que o QA de voz usa.

Uso (rode `source pipeline/env.sh` antes, para usar a GPU):
  .venv/bin/python pipeline/captions/align_words.py texto.md narration.wav saida/words.json [--model medium]
```

### `tools/audio/filme_legenda.py`
> origem: `pipeline/captions/filme_legenda.py` · etapa: `audio.md`

```text
Legenda do filme inteiro a partir do words.json de cada parte.

Uso: filme_legenda.py <filme.txt> <saida_sem_ext> [ID=words.json ...] [--evitar=<filme_sem_legenda.mp4>]
  - Lê a ordem das partes no filme.txt (concat do ffmpeg); a duração vem do ffprobe de cada mp4.
  - Palavras de cada parte: <blocos>/<ID>/words.json (padrão: ../blocos relativo ao filme.txt) ou --words.
  - Gera <saida>.ass (legenda queimada, estilo aprovado em 2026-11-23) e <saida>.pt-BR.srt (arquivo do upload).

Estilo aprovado: Anton 96, CAIXA ALTA, frase inteira na tela, palavra falada em dourado, as outras creme,
contorno preto suave (4 px, alfa 40, blur 2), sem sombra, sem mudar tamanho. Linha centrada em y=860 de 1080,
acima da faixa de baixo (deixa espaço para a legenda automática do YouTube).
```

### `tools/audio/sombra_rodape.py`
> origem: `pipeline/captions/sombra_rodape.py` · etapa: `audio.md`

```text
Gera a sombra suave do rodapé (PNG com transparência) que vai por baixo da legenda.

uso: python3 pipeline/captions/sombra_rodape.py <saida.png> [largura=1920] [altura=1080] [faixa=0.30] [forca=0.75]
Preto que sai de `forca` (opacidade) na borda de baixo até 0 a `faixa` da altura, com curva suave
(como o fundo dos controles do player do YouTube). Pedido do usuário em 2026-11-23.
Aplicar antes da legenda:  -filter_complex "[0:v][1:v]overlay=0:0,ass=legenda.ass:fontsdir=fonts"
```

### `tools/audio/thumb_texto.py`
> origem: `pipeline/captions/thumb_texto.py` · etapa: `audio.md`

```text
Põe o título da thumbnail sobre a imagem (Anton, terço esquerdo, contorno preto suave como a legenda aprovada).
Uso: thumb_texto.py <imagem> <saida.jpg> "LINHA 1" "LINHA 2" [--cor2=#f5c542] [--lado=esq|dir]
Saída 1280x720 JPG (< 2 MB, limite do YouTube).
```

### `tools/app/_nav.py`
> origem: `pipeline/catalogo/_nav.py` · etapa: `tools.md`

```text
Barra de navegação superior unificada e utilitários compartilhados (lightbox, symlinks)
para todas as páginas do app local em `media/catalogo/`.
```

### `tools/app/link.py`
> origem: `pipeline/catalogo/link.py` · etapa: `tools.md`

```text
Link do app local pelo IP da máquina na rede (o usuário abre no celular; nunca mandar localhost).

Uso:  python3 pipeline/catalogo/link.py [pagina]      ex.: link.py pesquisa.html → http://192.168.15.10:8780/pesquisa.html
O IP é lido na hora (o roteador pode trocar o IP); se o celular não abrir, liberar a porta:
  sudo ufw allow from 192.168.15.0/24 to any port 8780 proto tcp
```

### `tools/app/mesa.py`
> origem: `pipeline/catalogo/mesa.py` · etapa: `tools.md`

```text
Mesa de prévia ao vivo: ver o bloco animado com o som ANTES do render, ajustar e travar o que foi aprovado.

Por quê: o autor de referência usa um app próprio de revisão, feito com o Claude, onde assiste, ajusta,
dá feedback estruturado e vê as animações antes de renderizar; prefere isso ao editor de vídeo comum
(ref: 81Wyc063P3w, dica 7). Nossas cenas são código no navegador, então só um app nosso mostra a cena antes
do render; um editor de vídeo (FilmCraft, Premiere) só abre o MP4 já renderizado.

Roda dentro do servidor do catálogo (serve.py, porta 8780): página media/catalogo/mesa-edicao.html.
  python3 pipeline/catalogo/mesa.py            grava a página e lista os blocos achados
  python3 pipeline/catalogo/link.py mesa-edicao.html     link para abrir (celular ou PC)
Rotas (serve.py repassa tudo que começa com /mesa/):
  GET  /mesa/api/blocos                 blocos com scene.html (videos/*/cenas/B*)
  GET  /mesa/api/bloco?id=…             cenas, áudio de prévia, ajustes salvos, travas
  GET  /mesa/cena/<id>/<arquivo>        arquivos do bloco (cookie mesa_cena resolve /clips/… e /nimel_kit.js)
  POST /mesa/api/salvar    {id, overrides}            grava <bloco>/overrides.json (o render usa sozinho):
                                                      clips / textos / elementos (desenho com nome) -> {dx, dy, scale, rotDeg, ...}
  POST /mesa/api/feedback  {id, texto}                grava <bloco>/feedback_mesa.md
  POST /mesa/api/marca     {id, t, cena, x, y, w, h, alvo, texto, img}  comentário preso a um ponto do quadro
                           → <bloco>/marcas.json + marcas/<n>.jpg (status "aberta"; só se aplica quando o usuário pede)
  POST /mesa/api/marca     {id, apagar: n}         apaga a marca n
  POST /mesa/api/aprovar   {id, cenas:[…]}            trava as cenas (trava_cenas_check.py aprovar)
  POST /mesa/api/liberar   {id}                       libera o render completo (pre_render_gate.py)
```

### `tools/app/pesquisa.py`
> origem: `pipeline/catalogo/pesquisa.py` · etapa: `tools.md`

```text
Página da pesquisa de tema (pré-produção) no app local.

Uso:  python3 pipeline/catalogo/pesquisa.py [data/pre-producao/AAAA-MM-DD.json]
      (sem argumento: a pesquisa mais nova de qualquer canal)
Ver:  o link pelo IP da rede que o script imprime (servidor: pipeline/catalogo/serve.py)

Entrada: o JSON da pesquisa (julgamento: o que é, narrativa, prova, riscos) escrito pela skill `radar`
+ os números medidos em data/supply/<slug>.json (concorrência e vídeos). Exibe apenas os números brutos
medidos, sem cortes arbitrários de semáforo.
```

### `tools/app/roteiro.py`
> origem: `pipeline/catalogo/roteiro.py` · etapa: `tools.md`

```text
Página visual do roteiro de um vídeo: barra de navegação unificada,
resumo por KPIs, filtros rápidos, miniaturas de quadros-chave com lightbox
e uma cena por cartão (tempo, fala, visual, som e pausas).

Uso: python3 pipeline/catalogo/roteiro.py <pasta-do-vídeo>
Lê script.md (marcas [CENA NN | mm:ss | visual: ... | sfx: ... | fontes: ...]) e, se existir, review.md.
Saída: media/catalogo/roteiro.html + link pelo IP da rede.
```

### `tools/app/serve.py`
> origem: `pipeline/catalogo/serve.py` · etapa: `tools.md`

```text
Servidor estático da página de produção com suporte a Range (pular no vídeo).

uso: python3 pipeline/catalogo/serve.py [porta=8780] [pasta=media/catalogo]
O http.server padrão ignora Range, e o navegador não consegue pular para um tempo do vídeo.
Também serve a mesa de prévia (/mesa/..., ver mesa.py).
```

### `tools/publicar/cdp_cru.mjs`
> origem: `pipeline/publish/cdp_cru.mjs` · etapa: `AGENT.md`

```text
CDP direto na aba do Studio (sem puppeteer), para destravar quando a aba está presa num diálogo.
node pipeline/publish/cdp_cru.mjs Metodo '{"param":1}'
```

### `tools/publicar/studio.mjs`
> origem: `pipeline/publish/studio.mjs` · etapa: `AGENT.md`

```text
Chrome do projeto para o YouTube Studio, controlado por CDP (sem diálogo de arquivo na tela do usuário).
node pipeline/publish/studio.mjs abrir              -> abre o Chrome do projeto (perfil próprio); login uma vez só
node pipeline/publish/studio.mjs foto <saida.png>   -> captura da aba do Studio
node pipeline/publish/studio.mjs js <arquivo.js>    -> roda um trecho na aba do Studio e imprime o resultado
node pipeline/publish/studio.mjs anexar <seletor> <arquivo>  -> põe o arquivo no <input type=file> (sem janela)
O perfil fica em ~/.config/lacre-studio-chrome (fora do git). Senha, 2FA e CAPTCHA: o usuário.
```

### `tools/visao/_gpu.py`
> origem: `pipeline/tools/_gpu.py` · etapa: `visual.md`

```text
Base comum das ferramentas de visão e áudio (rodam em .venv-ferramentas, só na GPU).

Regra do repositório: nada pesado no processador. Se a GPU falhar, o erro sobe; não há troca para CPU.
- torch: importar antes do onnxruntime carrega as bibliotecas CUDA 12 que o onnxruntime-gpu usa.
- MediaPipe: num notebook com duas placas (Intel + NVIDIA) o EGL padrão não abre a NVIDIA; apontamos o fornecedor.
```

### `tools/visao/cenas.py`
> origem: `pipeline/tools/cenas.py` · etapa: `visual.md`

```text
Acha os cortes de um vídeo com PySceneDetect (BSD-3) e, opcional, separa cada tomada num arquivo.

Para que serve: medir o ritmo de corte de uma referência (complementa o ffmpeg scdet do ref_analyze.py, que
erra em fusões lentas: o detector adaptativo compara cada quadro com a média dos vizinhos), quebrar um
filme de arquivo de domínio público em tomadas para escolher trechos, conferir o ritmo do nosso próprio corte.
É análise leve de vídeo (decodifica e compara quadros pequenos); o corte das tomadas usa NVENC.

Uso: .venv-ferramentas/bin/python pipeline/tools/cenas.py video.mp4 cenas.json [--corta pasta/]
Saída: {"fps", "duracao_s", "tomadas": [{"i", "inicio", "fim", "dur"}], "media_s", "mediana_s"}
```

### `tools/visao/instalar.sh`
> origem: `pipeline/tools/instalar.sh` · etapa: `visual.md`

```text
Recria o ambiente das ferramentas de visão e áudio (.venv-ferramentas) e baixa os modelos que não vêm do
Hugging Face. Separado do .venv (voz e legenda) para um não quebrar o outro: o WhisperX exige torch 2.8.
Uso: bash pipeline/tools/instalar.sh   (~4 min de pacotes + ~1 min de modelos, medido em 2026-11-24; ~8 GB)
```

### `tools/visao/objeto.py`
> origem: `pipeline/tools/objeto.py` · etapa: `visual.md`

```text
Recorta QUALQUER coisa (tanque, avião, bandeira, documento, pessoa) com SAM 2.1 (Apache-2.0, código e pesos),
numa foto ou seguindo o objeto do começo ao fim de um vídeo de arquivo.

Você diz onde está o objeto com um ponto (--ponto X,Y) ou uma caixa (--caixa X,Y,W,H); pode vir do
rostos.py (caixa do corpo) ou do olho do diretor de arte na folha de quadros.

Uso:
  foto:  .venv-ferramentas/bin/python pipeline/tools/objeto.py foto.jpg mascara.png --ponto 960,700
  vídeo: .venv-ferramentas/bin/python pipeline/tools/objeto.py clipe.mp4 pasta_mascaras/ --caixa 100,200,300,150 [--quadro 0]
Saída: PNG em tons de cinza (branco = objeto); no vídeo, um PNG por quadro (000000.png ...), mesmo fps do clipe.
```

### `tools/visao/palavras_wx.py`
> origem: `pipeline/tools/palavras_wx.py` · etapa: `visual.md`

```text
Tempo por palavra com WhisperX (BSD-2): Whisper ouve, depois um segundo modelo (wav2vec2 português,
Apache-2.0) "encaixa" cada palavra no som (alinhamento forçado). Mesmo contrato do align_words.py: o texto
do roteiro é a verdade, o áudio só dá os tempos; a saída é o mesmo words.json, então a legenda e as cenas
leem sem mudança. Usar quando a legenda ou a entrada de uma animação precisar cair na sílaba certa.

Uso: .venv-ferramentas/bin/python pipeline/tools/palavras_wx.py roteiro.md narration.wav words.json [--model medium]
```

### `tools/visao/prepara_hibrido.py`
> origem: `pipeline/tools/prepara_hibrido.py` · etapa: `visual.md`

```text
Prepara materiais reais para o estilo híbrido na GPU em uma chamada única (.venv-ferramentas).

Encadeia as ferramentas locais instaladas a partir de Lucas Leite (ref: 5w1MaQHh-xc; 81Wyc063P3w 9:47):
  1. PySceneDetect (cenas.py): detecta cortes internos em clipe bruto para não pegar transição suja.
  2. Frame representativo + YuNet/ViTPose++ (rostos.py): devolve foco seguro (x, y) para nunca cortar cabeça/sujeito.
  3. BEN2 (recorte.py, opcional --recorte): gera PNG transparente do sujeito para passar texto/traço por trás (drawSubjectCutout).
  4. Depth Anything V2 (profundidade.py, opcional --profundidade): gera mapa de profundidade para parallax 2.5D (drawDepthParallax).

Uso:
  .venv-ferramentas/bin/python pipeline/tools/prepara_hibrido.py <clipe_ou_foto> <pasta_saida> [--recorte] [--profundidade] [--tempo 1.5]
Saída:
  <pasta_saida>/preparo.json com metadados, cortes, foco seguro e caminhos das camadas geradas.
```

### `tools/visao/profundidade.py`
> origem: `pipeline/tools/profundidade.py` · etapa: `visual.md`

```text
Profundidade de uma foto (Depth Anything V2 Small) e, opcional, um parallax 2.5D de prévia.

Para que serve: foto de arquivo parada ganha movimento de câmera de cena inteira (perto mexe mais que longe),
o que o usuário pede no lugar de recorte sobre foto parada.

Uso: .venv-ferramentas/bin/python pipeline/tools/profundidade.py foto.jpg mapa.png [--video previa.mp4 --seg 6
     --foco X,Y --amp 0.035]
  mapa.png: 16 bits, claro = perto. É o que a cena 3D (three.js, deslocamento por mapa) ou o HyperFrames leem.
  --video: prévia de parallax na GPU (torch grid_sample + h264_nvenc): câmera desliza e aproxima do --foco
           (ex.: o "foco" do rostos.py). Amplitude em fração da largura.
```

### `tools/visao/recorte.py`
> origem: `pipeline/tools/recorte.py` · etapa: `visual.md`

```text
Separa a pessoa (ou o objeto principal) do fundo com BEN2 (MIT, código e pesos). Sai PNG com transparência.

Para que serve: thumbnail com "pessoa grande" sobre cenário, texto ou mapa atrás de uma figura de arquivo,
escurecer só o fundo para destacar alguém. Sozinho, recorte sobre foto parada vira "PowerPoint"
(feedback do usuário): combine com movimento da cena inteira (profundidade.py) ou com a câmera do estilo.

Uso: .venv-ferramentas/bin/python pipeline/tools/recorte.py foto.jpg saida.png [--fundo-escuro escuro.jpg]
  --fundo-escuro: também grava a foto com o fundo a 35% de brilho (a pessoa intacta).
```

### `tools/visao/rostos.py`
> origem: `pipeline/tools/rostos.py` · etapa: `visual.md`

```text
Onde estão as pessoas numa foto de arquivo: rostos (YuNet) e, opcional, corpo e pulsos (ViTPose++).

Para que serve: dar zoom ou mover a câmera até uma pessoa da foto sem cortar a cabeça, achar o ponto de
foco de um Ken Burns, reenquadrar 16:9 → 9:16. Acha ONDE está o rosto, nunca QUEM é: quem é vem da fonte
da foto em sources.md.

Como: YuNet (OpenCV Zoo, MIT) roda na GPU via onnxruntime-gpu, na foto inteira e em ladrilhos com
sobreposição (rosto pequeno de foto de grupo some quando a foto inteira é reduzida a 640 px). O corpo vem
do ViTPose++ (Apache-2.0, GPU), na caixa de pessoa estimada por rosto. MediaPipe foi testado e ficou de fora:
feito para UMA pessoa perto da câmera (achou zero na foto de grupo) e, no Linux, a GPU dele falha.

Uso (.venv-ferramentas):
  .venv-ferramentas/bin/python pipeline/tools/rostos.py foto.jpg saida.json [--corpo] [--previa previa.jpg]
Saída: {"largura", "altura", "rostos": [{"caixa": [x,y,w,h], "confianca", "olhos": [[x,y],[x,y]], "nariz",
        "boca": [[x,y],[x,y]], "corpo": {"pontos": {"pulso_d": [x,y,conf], ...17}, "caixa": [x,y,w,h]} }],
        "foco": [x,y] (centro do maior rosto)} — coordenadas em pixels da foto original.
```

### `tools/visao/separa_audio.py`
> origem: `pipeline/tools/separa_audio.py` · etapa: `visual.md`

```text
Separa um áudio em camadas com Demucs (htdemucs, MIT, código e pesos): voz e o resto, ou voz, bateria,
baixo e outros.

Para que serve: limpar som de arquivo (discurso histórico com música por cima), estudar a música e o som de
um vídeo de referência sem a narração, medir quanto efeito e música há sob a voz de um concorrente.
Nunca para reaproveitar música ou voz de terceiros no nosso vídeo (Content ID e direitos autorais).

Uso: .venv-ferramentas/bin/python pipeline/tools/separa_audio.py entrada.(wav|mp3|mp4) pasta_saida/ [--4]
Saída: pasta_saida/vocals.wav + no_vocals.wav (padrão) ou vocals/drums/bass/other.wav (--4).
```

### `tools/visao/sons.py`
> origem: `pipeline/tools/sons.py` · etapa: `visual.md`

```text
Busca de efeito sonoro por descrição em texto com CLAP (LAION, pesos Apache-2.0, via transformers).

Para que serve: com uma biblioteca de sons de licença livre (CC0, Biblioteca de Áudio do YouTube) numa pasta,
o roteiro diz "porta de ferro batendo" e o CLAP devolve os arquivos mais parecidos. Também confere se um som
gerado "soa como" o que a cena pede (nota de 0 a 1 por descrição).

Uso:
  índice: .venv-ferramentas/bin/python pipeline/tools/sons.py indexa media/sons/   (grava media/sons/.clap.npz)
  busca:  .venv-ferramentas/bin/python pipeline/tools/sons.py busca media/sons/ "porta de ferro batendo" [--n 5]
  nota:   .venv-ferramentas/bin/python pipeline/tools/sons.py nota arquivo.wav "explosão distante" "chuva"
O CLAP foi treinado em inglês: descrições em inglês acertam mais (o comando avisa se a frase parece português).
```

### `tools/agy.sh`
> origem: `pipeline/agy.sh` · etapa: `tools.md`

```text
Delega uma tarefa ao Gemini pelo agy (CLI do Antigravity, login Google, grátis no plano).
Uso: pipeline/agy.sh <leve|forte> <arquivo_brief.md> <arquivo_saida> [pasta_extra ...]
leve  = gemini-4-hydrogen-medium (mecânico: resumir, extrair, conferir, listar)
forte = gemini-4-neon-high      (raciocínio: síntese, segunda opinião, análise)
O brief é autocontido (a conversa principal não vai junto). A resposta vai para o
arquivo de saída; o Claude lê só esse arquivo (ou o começo dele).
```

### `tools/gpu.py`
> origem: `pipeline/gpu.py` · etapa: `tools.md`

```text
Whisper só na GPU (regra do repositório: nada pesado roda no processador).

Carrega as bibliotecas CUDA instaladas pelo pip (nvidia-cublas-cu12, nvidia-cudnn-cu12) antes do
faster-whisper, para não depender de LD_LIBRARY_PATH. Se a GPU falhar, o erro sobe: sem troca para CPU.
```

### `tools/env.sh`
> origem: `pipeline/env.sh` · etapa: `tools.md`

```text
Fonte: `source pipeline/env.sh` antes de rodar ferramentas Python do pipeline (habilita CUDA para faster-whisper).
```

### `tools/limpeza.py`
> origem: `pipeline/limpeza.py` · etapa: `tools.md`

```text
Limpeza de fechamento: tira o que sobra de uma produção ou de um teste.

Regra (2026-11-24): depois de agendado, o vídeo guarda só a ENTREGA (`final/`) e as FONTES pequenas
(música licenciada, imagens-fonte). Cache de render, prévias, revisões e versões superadas saem.
Desde 2026-12-07 a produção não vai para o git (só o kit): o filme concluído vai para `media/finais/`;
o resto da pasta do vídeo, se o usuário quiser guardar, vai para `../ai-youtube-channel-arquivo/videos/`.

Uso:
  limpeza.py video <media/canal/video>            lista o que sairia (não apaga)
  limpeza.py video <media/canal/video> --apagar   apaga (só depois do ok do usuário)

Antes de `video`: mover para `final/` o filme, os Shorts, a legenda .srt, as thumbs e as capas.
```

### `tools/travas/guard.py`
> origem: `.claude/hooks/guard.py` · etapa: `AGENT.md`

```text
PreToolUse guard — aplica travas de segurança e a Regra 8 do CLAUDE.md de forma determinística.

Bloqueia (exit 2 + motivo em stderr):
  1. Edição direta do campo `status:` em brief.md (só o status_gate.py pode mudar o status; segurança da janela de publicação) (segurança).
  2. approval.md com aprovação "sim" sem citação literal do usuário (segurança).
  3. Comandos de upload/publicação com visibilidade pública/agendada sem janela de publicação
     válida (criada pelo status_gate ao entrar em publish_approved; validade de 2h) (segurança).
  4. Ações no navegador cujo resumo indica publicar/tornar público/agendar, sem a mesma janela (segurança).
  5. Edição/escrita em arquivos de regras com regra sem fonte (CLAUDE.md Regra 8; usuário, 2026-12-04).
```

### `arquivo morto`
> origem: `.claude/hooks/fala.py (desligado)` · etapa: `AGENT.md`

```text
Como Claude fala com o usuário (CLAUDE.md §Comunicação; usuário, 2026-11-20, 2026-11-24).

Eventos:
  Stop                       → confere a resposta final; se falhar, pede reescrita (decision: block).
  PreToolUse AskUserQuestion → pergunta técnica ao usuário é bloqueada (decisão técnica é do Claude; usuário, 2026-11-24).

Conceitos verificados na resposta final (fora de blocos de código):
  1. Curta: no máximo 3 pontos, uma linha cada (usuário, 2026-11-20, 2026-11-24).
  2. Sem bastidor técnico: nome de arquivo, caminho, extensão de programa (usuário, 2026-11-24).
  3. Link do app pelo IP da rede, nunca localhost (usuário, 2026-11-24).
  4. Sem código interno (B03, T01, S05, CP2, mo01, F13, R16, L02...): descrever a cena ou a regra (usuário, 2026-11-24).
Linha longa (só isso): não bloqueia (usuário, 2026-11-24); fica registrada e vira lembrete na próxima mensagem
do usuário (evento UserPromptSubmit). Excesso de pontos, bastidor, localhost e código interno seguem bloqueando.
Escape: se o usuário pediu detalhe técnico na última mensagem, ou se o hook já pediu uma reescrita
neste turno (stop_hook_active), a resposta passa.
```

### `arquivo morto`
> origem: `.claude/hooks/execucao.py (desligado)` · etapa: `AGENT.md`

```text
Como Claude executa trabalho pesado (usuário, 2026-11-22, 2026-11-24).

PreToolUse Bash:
  1. GPU sempre (CLAUDE.md regra 4; usuário, 2026-11-24): bloqueia codificar com libx264/libx265, Chrome com SwiftShader ou
     sem GPU, e rodar modelo forçado no processador. Se a GPU falhar, conserta; nunca cai para a CPU (usuário, 2026-11-24).
  2. Estimativa antes de render (usuário, 2026-11-22, 2026-11-24):
     só roda se a descrição do comando (ou a última fala do Claude) disser o tempo esperado
     ("~5 min, medido" / "chute: 10 min"). Basta pôr a estimativa na descrição do comando.
Comandos de leitura (grep, cat, ls...) e --help passam sempre (usuário, 2026-11-24).
```

### `arquivo morto`
> origem: `.claude/hooks/tokens.py (desligado)` · etapa: `AGENT.md`

```text
Registro passivo de gasto de tokens em sessoes.csv (sem travas nem tetos provisórios sem fonte; usuário, 2026-12-04).

No fim de cada resposta (Stop) grava em sessoes.csv uma linha do turno (ações, contexto no fim, tokens relidos).
```

### `arquivo morto`
> origem: `.agents/hooks/ponte.py (desligado)` · etapa: `AGENT.md`

```text
Ponte: aplica os bloqueios do repositório (.claude/hooks/guard.py e execucao.py) quando quem
trabalha é o Antigravity (agy). Os bloqueios são do repositório; este arquivo só traduz o formato
de entrada/saída do Antigravity para o dos mesmos scripts. Doc do formato:
https://antigravity.google/docs/hooks (PreToolUse: toolCall{name,args} → decision allow|deny).
```

### `tools/estilos/cartum/base/render.mjs`
> origem: `studio/estilos/cartum/base/render.mjs` · etapa: `visual.md`

```text
render.mjs — headless Chrome frame-by-frame render of the promptstyle diorama.
usage:
node render.mjs --w 1920 --h 1080 --out ../out/promptstyle_16x9.mp4 [--samples 26]
node render.mjs --w 1920 --h 1080 --stills 0.5,3,7.9,14
node render.mjs --sfx ../out/sfx.wav
```

### `tools/estilos/desktop/base/render.mjs`
> origem: `studio/estilos/desktop/base/render.mjs` · etapa: `visual.md`

```text
render.mjs: renderiza o ps-lowpoly quadro a quadro em Chrome headless na GPU (Vulkan) e codifica com h264_nvenc.
node render.mjs --w 1920 --h 1080 --samples 40 --out ../out/ps_lowpoly_raw.mp4
node render.mjs --w 960 --h 540 --samples 6 --stills 0.5,3,7.96,13.9
node render.mjs --sfx ../out/ps_lowpoly_sfx.wav
```

### `tools/estilos/desktop/base/som_desktop.py`
> origem: `studio/estilos/desktop/base/som_desktop.py` · etapa: `visual.md`

```text
Som do filme no estilo desktop: eventos saem da própria linha do tempo da tela (out/timeline.json).
Janela abre = whoosh curto; etiqueta = pop; notificação = sino; diálogo = alerta; clique = mouse; notas = teclado.
Earshot troca o timbre (texto em inglês, cache). Música sintetizada por capítulo com corte seco nos cartões.
Rodar da raiz do projeto: .venv/bin/python videos/2026-12-06-o-olhar-deles/filme/desktop/som_desktop.py
```

### `tools/estilos/diorama/base/render.mjs`
> origem: `studio/estilos/diorama/base/render.mjs` · etapa: `visual.md`

```text
render.mjs — headless Chrome frame-by-frame render of the promptstyle diorama.
usage:
node render.mjs --w 1920 --h 1080 --out ../out/promptstyle_16x9.mp4 [--samples 26]
node render.mjs --w 1920 --h 1080 --stills 0.5,3,7.9,14
node render.mjs --sfx ../out/sfx.wav
```

### `tools/estilos/fotorreal/base/cena.py`
> origem: `studio/estilos/fotorreal/base/cena.py` · etapa: `visual.md`

(sem descrição no cabeçalho)

### `tools/estilos/fotorreal/base/pos.py`
> origem: `studio/estilos/fotorreal/base/pos.py` · etapa: `visual.md`

```text
Pós do teste Blender: junta as 4 tomadas, põe textos (≤6 palavras), silhueta, grão leve, áudio e encoda com h264_nvenc.
Uso: python3 pos.py 16x9|9x16 <audio da narração+efeitos> <saida.mp4>
```

### `tools/estilos/fotorreal/base/render_all.sh`
> origem: `studio/estilos/fotorreal/base/render_all.sh` · etapa: `visual.md`

```text
Render das 4 tomadas, 16:9 e depois 9:16, retomável (pula quadros prontos).
```

### `tools/estilos/fotorreal-codigo/base/render.mjs`
> origem: `studio/estilos/fotorreal-codigo/base/render.mjs` · etapa: `visual.md`

```text
render.mjs — GPU frame-by-frame render (reused from studio/estilos/inktoon/base/render.mjs)
Chrome headless Vulkan + h264_nvenc. Refuses SwiftShader/software rendering.
```

### `tools/estilos/inktoon/base/render.mjs`
> origem: `studio/estilos/inktoon/base/render.mjs` · etapa: `visual.md`

```text
render.mjs — headless Chrome frame-by-frame render of the promptstyle diorama.
usage:
node render.mjs --w 1920 --h 1080 --out ../out/promptstyle_16x9.mp4 [--samples 26]
node render.mjs --w 1920 --h 1080 --stills 0.5,3,7.9,14
node render.mjs --sfx ../out/sfx.wav
```

### `tools/estilos/lowpoly/base/render.mjs`
> origem: `studio/estilos/lowpoly/base/render.mjs` · etapa: `visual.md`

```text
render.mjs: renderiza o ps-lowpoly quadro a quadro em Chrome headless na GPU (Vulkan) e codifica com h264_nvenc.
node render.mjs --w 1920 --h 1080 --samples 40 --out ../out/ps_lowpoly_raw.mp4
node render.mjs --w 960 --h 540 --samples 6 --stills 0.5,3,7.96,13.9
node render.mjs --sfx ../out/ps_lowpoly_sfx.wav
```

### `tools/estilos/lowpoly/motor-blocos/bloco.sh`
> origem: `studio/estilos/lowpoly/motor-blocos/bloco.sh` · etapa: `visual.md`

```text
bloco.sh <ID> [opções do render.mjs, ex.: --redo 30-36]
Fecha um bloco: som (3 faixas) → timbre Earshot → mix automático (gates F7/F9/F10/F13) → vídeo por trechos com cache → junta → render_check
→ copia para a página de produção (render_v2/<ID>.mp4). Precisa de voz.wav + words.json em media/.../blocos/<ID>/.
Só som mudou?  bloco.sh <ID> --so-som   (refaz som e mix e troca o áudio do vídeo, sem render de imagem: ~1 min)
```

### `tools/estilos/lowpoly/motor-blocos/render.mjs`
> origem: `studio/estilos/lowpoly/motor-blocos/render.mjs` · etapa: `visual.md`

```text
render.mjs: motor único dos blocos do Vietnã (Low-Poly). Chrome headless na GPU (Vulkan) + h264_nvenc.
A cena de cada bloco fica em cenas/<ID>/style.js; o pesado sai em media/pt-br-historia/vietna/blocos/<ID>/.
node render.mjs --cena B01 --stills 2,6,13 [--w 960 --h 540 --samples 6]   quadros de conferência
node render.mjs --cena B01 --sfx                                          som: sfx.wav + sfx_bed.wav + sfx_act.wav + eventos
node render.mjs --cena B01 --video                                        vídeo por trechos de 5 s com cache
--redo 30-36   força refazer os trechos desse intervalo · --full refaz tudo
Cache: antes de renderizar, tira 2 quadros pequenos por segundo e compara com os do último render; só os trechos que
mudaram (ou faltam) são renderizados de novo. Os trechos são colados sem recodificar. Som nunca exige render de vídeo.
```

### `tools/estilos/lowpoly/motor-blocos/short.sh`
> origem: `studio/estilos/lowpoly/motor-blocos/short.sh` · etapa: `visual.md`

```text
short.sh <ID> <fatia1> [fatia2 ...] [--so-som]
Fecha um Short vertical feito de cenas do longo (lib/short.js; estratégia em knowledge/shorts.md).
Cada fatia é uma pasta de cena (ex.: SH2a = parte vinda da B03, SH2b = parte vinda da B04) com `from`/`dur` no style.js.
Passos: som e vídeo 1080×1920 de cada fatia → junta → voz inteira (media/.../shorts/<ID>/narration.wav) → mix com o ajuste
de Short (fala sem respiro: rabo de efeito curto) → master −15 LUFS → render_check → render_v2/<ID>.mp4 (página de produção).
```

### `tools/estilos/lowpoly/motor-blocos/voz_bloco.py`
> origem: `studio/estilos/lowpoly/motor-blocos/voz_bloco.py` · etapa: `visual.md`

```text
Corta a voz de um bloco do voz12b (48 kHz estéreo, mesmo nível dos blocos B01/B02) e insere os respiros.
Uso: .venv/bin/python cenas/_motor/voz_bloco.py B03 191.6 250.6 --at "ataque#3:3:nota"
Saída: media/pt-br-historia/vietna/blocos/<ID>/voz.wav + words.json + respiros.json (src/ guarda o corte sem respiro).
```

### `tools/estilos/nimel-hibrido/base/render_nimel.mjs`
> origem: `studio/estilos/nimel-hibrido/base/render_nimel.mjs` · etapa: `visual.md`

```text
render_nimel.mjs — Motor único GPU (Chrome Vulkan + h264_nvenc) da base oficial nimel-hibrido.
Carrega automaticamente overrides.json da Mesa de Prévia ao Vivo e valida o portão pré-render antes de gravar vídeo.
Uso:
node cenas/_motor/render_nimel.mjs --cena B01 --stills 1.2,4.5,9.5,... [--w 1920 --h 1080]
node cenas/_motor/render_nimel.mjs --cena B01 --video [--w 1920 --h 1080 --fps 30 --cq 19 --dur 84.34 --out saida.mp4]
```

### `tools/estilos/pencil/base/render.mjs`
> origem: `studio/estilos/pencil/base/render.mjs` · etapa: `visual.md`

```text
render.mjs: renderiza a base do estilo pencil quadro a quadro em Chrome headless na GPU (Vulkan) e codifica com h264_nvenc.
node render.mjs --w 1920 --h 1080 --samples 24 --out ../out/ps_painted_prompt_raw.mp4
node render.mjs --w 960 --h 540 --samples 6 --stills 1,3.6,7.97
node render.mjs --sfx ../out/ps_painted_prompt_sfx.wav
```

### `tools/estilos/popup/base/render.mjs`
> origem: `studio/estilos/popup/base/render.mjs` · etapa: `visual.md`

```text
render.mjs — headless Chrome frame-by-frame render of the promptstyle diorama.
usage:
node render.mjs --w 1920 --h 1080 --out ../out/promptstyle_16x9.mp4 [--samples 26]
node render.mjs --w 1920 --h 1080 --stills 0.5,3,7.9,14
node render.mjs --sfx ../out/sfx.wav
```

### `tools/estilos/shadowbox/base/render.mjs`
> origem: `studio/estilos/shadowbox/base/render.mjs` · etapa: `visual.md`

```text
render.mjs: renderiza a base do estilo shadowbox quadro a quadro em Chrome headless na GPU (Vulkan) e codifica com h264_nvenc.
node render.mjs --w 1920 --h 1080 --samples 24 --out ../out/ps_painted_prompt_raw.mp4
node render.mjs --w 960 --h 540 --samples 6 --stills 1,3.6,7.97
node render.mjs --sfx ../out/ps_painted_prompt_sfx.wav
```

### `tools/estilos/softclay/base/build.sh`
> origem: `studio/estilos/softclay/base/build.sh` · etapa: `visual.md`

(sem descrição no cabeçalho)

### `tools/estilos/softclay/base/render.mjs`
> origem: `studio/estilos/softclay/base/render.mjs` · etapa: `visual.md`

```text
render.mjs — headless Chrome frame-by-frame render of the promptstyle diorama.
usage:
node render.mjs --w 1920 --h 1080 --out ../out/promptstyle_16x9.mp4 [--samples 26]
node render.mjs --w 1920 --h 1080 --stills 0.5,3,7.9,14
node render.mjs --sfx ../out/sfx.wav
```

### `tools/estilos/softclay/base/sheet.py`
> origem: `studio/estilos/softclay/base/sheet.py` · etapa: `visual.md`

(sem descrição no cabeçalho)

### `tools/estilos/spotlight/base/render.mjs`
> origem: `studio/estilos/spotlight/base/render.mjs` · etapa: `visual.md`

```text
render.mjs: renderiza a base do estilo spotlight quadro a quadro em Chrome headless na GPU (Vulkan) e codifica com h264_nvenc.
node render.mjs --w 1920 --h 1080 --samples 24 --out ../out/ps_painted_prompt_raw.mp4
node render.mjs --w 960 --h 540 --samples 6 --stills 1,3.6,7.97
node render.mjs --sfx ../out/ps_painted_prompt_sfx.wav
```

### `tools/estilos/voxel/base/render.mjs`
> origem: `studio/estilos/voxel/base/render.mjs` · etapa: `visual.md`

```text
render.mjs: renderiza a base do estilo voxel quadro a quadro em Chrome headless na GPU (Vulkan) e codifica com h264_nvenc.
node render.mjs --w 1920 --h 1080 --samples 24 --out ../out/ps_painted_prompt_raw.mp4
node render.mjs --w 960 --h 540 --samples 6 --stills 1,3.6,7.97
node render.mjs --sfx ../out/ps_painted_prompt_sfx.wav
```

### `tools/fisica/exemplos/predio.mjs`
> origem: `studio/fisica/exemplos/predio.mjs` · etapa: `visual.md`

```text
Exemplo aprovado (2026-11-25, ../ai-youtube-channel-arquivo/lab/predio-fisica, Low-Poly): prédio de 5 andares cede pelos pilares do térreo.
node exemplos/predio.mjs [saida.json]
```

### `tools/fisica/fisica.mjs`
> origem: `studio/fisica/fisica.mjs` · etapa: `visual.md`

```text
studio/fisica/fisica.mjs: física real (Rapier, Apache-2.0) gravada UMA vez para qualquer estilo three.js.
A cena descreve as peças e o roteiro (o que quebra e quando); a simulação grava posição e giro de cada peça
por quadro e as pancadas (quando uma queda para de repente). O estilo só toca a gravação (replay.js):
render determinístico, quadro t sempre igual, simulação na CPU uma vez (o prédio: 1,3 s).
import { simular } from '../fisica.mjs';
await simular({ dur: 6.5, montar(F) { ... }, roteiro: [{ t: 0.9, fazer(F, t) { ... } }], saida: 'bake.json' });
```

### `tools/escolha-estilo/escolher.py`
> origem: `studio/escolha-estilo/escolher.py` · etapa: `visual.md`

```text
Escolha de estilo de um vídeo: os nossos estilos aprovados + os 99 do Lemo-Opuscar, numa página com imagem.

Quem escolhe o top é o Opus (direção de arte, usuário 2026-12-03), lendo tema, narrativa e contexto do vídeo. Este script só:
  1) lista o catálogo inteiro em texto curto para o Opus ler:    escolher.py lista
  2) monta a página com imagem a partir do ranking que o Opus escreveu:
                                                               escolher.py pagina <pasta-do-video>/estilo-ranking.json
     → media/catalogo/escolha-<video>.html e imprime o link pelo IP (o usuário abre no celular).

Ranking (JSON escrito pelo Opus, ver README.md):
  {"video": "2026-11-24-gestapo", "tema": "...", "contexto": "...",
   "top": [{"id": "nosso:shadowbox" | "opuscar:newsreel", "porque": "...", "cuidado": "..."}]}

Imagens: media/catalogo/nossos/<id>.jpg (quadro do 15 s aprovado) e media/catalogo/opuscar/<slug>.jpg (galeria deles).
```

## Fontes do texto

- pipeline/tools/README.md §Ferramentas de visão e áudio (`pipeline/tools/`)
- memória/project-orchestra-free-executors.md (project)
- memória/project-workflow-app-vision.md (project)
- pipeline/tools/README.md §Decisões e limites (medidos)
- knowledge/tempos.md §Tempos medidos (base das estimativas, R20)
- memória/feedback-autonomy-no-paid-api.md (feedback)
- memória/feedback-gpu-everything.md (feedback)
- memória/feedback-vidiq-connector-on-demand.md (feedback)
- memória/feedback-always-app-link.md (feedback)
- memória/feedback-estimate-before-run.md (feedback)
- memória/feedback-repeated-rules-to-hooks.md (feedback)
- memória/feedback-token-budget.md (feedback)
