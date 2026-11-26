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
| Quadro parado Fotorreal 1920×1080 por amostras (Blender OptiX + denoiser, cena do cemitério, com carga ~4 s) | 8 spp 4,2 s · 16 spp 4,6 s · 32 spp 7,0 s · 48 spp 10,0 s · 128 spp 17,6 s · 16 spp em 960×540 1,9 s; 16 e 48 quase iguais parados; tremido em movimento não medido | 2026-11-25, lab/cemiterio-quadro1/fotorreal/spp |
| Low-Poly 15 s 1920×1080, 40 amostras (three.js, GPU), chuva + cidade + espelho d'água | render 2,6 min (2 renders: 160 s e 157 s); estimativa era chute de 5–15 min; mix com 2 gates ~20 s | 2026-11-25, cemitério 15 s |
| Quadros parados Low-Poly 1920×1080, 32 amostras (three.js, GPU), 6 quadros para thumbs | 7 s no total (0,7–1,6 s/quadro); estimativa era ~1 min | 2026-11-25, thumbs do cemitério |
| Earshot: instalação / gerar sons | instalação ~30 s; 19 sons 45,3 s · 12 sons 16,6 s · 2 sons 2,7 s | 2026-11-25, lab/earshot-teste |
| Earshot no fluxo (troca de timbre do bloco) | 20 sons 43,2 s na 1ª vez · 0,1–0,3 s do cache | 2026-11-25, cemitério 15 s (cópia) |
| Física Rapier: instalação / simulação do prédio (389 peças, 6,5 s, 240 passos/s) | instalação 2 s; simulação 1,3 s (CPU, só uma vez) | 2026-11-25, lab/predio-fisica |
| Low-Poly 6 s 1920×1080, 40 amostras, 389 peças com física (three.js, GPU) | render 40 s; estimativa era 25 s (escala do 60 s medido); 6 quadros de teste 960×540 ~3 s | 2026-11-25, lab/predio-fisica |
