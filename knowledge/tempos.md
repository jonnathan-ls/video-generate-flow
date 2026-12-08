# Tempos medidos (base das estimativas, R20)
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
| Instalar as ferramentas de visão e áudio (`pipeline/tools/instalar.sh`, ~8 GB) | 3 min 53 s de pacotes + ~1 min de modelos | 2026-11-24 |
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
