# Licenças: o que pode e o que não pode (R13)

Antes de adotar qualquer modelo, ferramenta ou banco de assets, confira a licença **dos pesos/arquivos**, não só do código. Registre a decisão aqui.

## Aprovados (uso comercial OK — verificar a versão ao instalar)
| Item | Uso | Licença | Observação |
|---|---|---|---|
| Kokoro (82M) | TTS PT-BR/EN | Apache-2.0 | Leve, roda na GPU de 6 GB ou na CPU |
| Blender 4.5 LTS | Render fotorreal (Cycles) | GPL (o programa) | O que você cria com ele é seu, sem restrição: https://www.blender.org/about/license/ ; instalado em 2026-11-24 com SHA-256 conferido |
| Poly Haven (HDRIs e texturas) | Céus, iluminação e materiais escaneados | CC0 | Uso comercial sem crédito: https://polyhaven.com/license ; baixados em 2026-11-24 para `media/polyhaven/` |
| Chatterbox / Chatterbox Multilingual (Resemble AI) | TTS com clonagem de voz (também o ajuste V3 para português do Brasil, `ResembleAI/Chatterbox-Multilingual-pt-br`, MIT no cartão do modelo, lido em 2026-11-24) | MIT | Clonar **só a voz do próprio usuário**, com o consentimento dele registrado (`knowledge/voz-clonagem.md`, 2026-11-24) |
| Piper | TTS leve | MIT (código); vozes variam | Checar a licença de cada voz |
| faster-whisper / Whisper | Transcrição e legendas | MIT | — |
| FFmpeg | Montagem | LGPL/GPL | Uso como ferramenta é ok |
| MoviePy | Montagem Python | MIT | — |
| Motion Canvas | Motion graphics por código | MIT | — |
| Manim (Community) | Animações matemáticas e diagramas | MIT | — |
| Remotion | Vídeo por React | Licença própria | Grátis para indivíduos e empresas de até 3 pessoas: o usuário se enquadra. Rever se a operação crescer |
| Pexels / Pixabay | Fotos e vídeos stock | Licenças próprias, uso comercial livre | Sem revenda do asset puro; evitar pessoas identificáveis em contexto sensível |
| Earshot | Efeitos sonoros gerados de gravações reais | MIT (código) | Fontes CC0/domínio público; o som gerado é de uso comercial livre. Testado 2026-11-25 (lab/earshot-teste) |
| Rapier (@dimforge/rapier3d-compat) | Física real (queda, choque) gravada antes do render | Apache-2.0 | Testado 2026-11-25 (lab/predio-fisica). react-three-rapier é MIT, não usado |
| lemo-opuscar (imagens de galeria `styleboard/img/`) | Mostrar ao usuário na escolha de estilo (`studio/escolha-estilo/`) | CC BY 4.0 (imagens); código MIT; **textos STYLE.md/DEMO.md e prompts = CC BY-NC 4.0** | Verificado no LICENSE do repositório em 2026-11-25. Imagem: mostrar com crédito "Lemo-Opuscar / LemoLab, CC BY 4.0". Texto de estilo deles NÃO entra na produção (não comercial): se um estilo deles for escolhido, escrevemos o nosso prompt.md olhando o filme/imagem, sem copiar o texto |
| Biblioteca de áudio do YouTube | Música e SFX | Uso no YouTube | Algumas faixas exigem atribuição na descrição |
| Freesound (filtro CC0) | SFX | CC0 | Filtrar só CC0 para evitar atribuições/NC |
| Playfair Display, Inter, Anton (fontes) | Vinheta e placas (`cenas/_motor/vendor/`) | SIL OFL 1.1 | Baixadas de github.com/google/fonts em 2026-11-23; uso comercial e embutido em vídeo OK |
| Google Flow (plano do usuário) | Imagens e vídeos IA | Termos de Serviço do Google (30/07/2026): "Google won't claim ownership over that content"; não há proibição de uso comercial; proibido fazer o conteúdo de IA passar por humano. Fontes: https://policies.google.com/terms , https://policies.google.com/terms/generative-ai/use-policy , https://support.google.com/googleone/answer/14534406 (conferido em 2026-11-23) | Pode usar no canal monetizado. Nenhuma página concede o uso comercial de forma explícita (o Flow Music concede). Google tem licença não exclusiva de uso. Marcar IA pelo upload quando for realista |

### Adicionados pela pesquisa de motion (research/motion-market-2026-11-19.md)
| Item | Uso | Licença | Observação |
|---|---|---|---|
| HyperFrames (HeyGen) | Vídeo por HTML/CSS/GSAP | **Apache-2.0** (verificado no GitHub) | Tem plugin e skills oficiais para Claude Code |
| GSAP | Animação web | Gratuita, inclusive para uso comercial, mas **não open source** (termos da Webflow, revogáveis) | Aceitável; preferir APIs nativas do motor quando der |
| MapLibre GL | Mapas com câmera 3D | BSD-3 | Usar no lugar do Mapbox v2+, que é proprietário |
| d3-geo | Mapas editoriais | ISC | Padrão para o visual dos mapas |
| Natural Earth | Base cartográfica | Domínio público | — |
| geoBoundaries | Fronteiras atuais | CC BY 4.0 | **Exige crédito** na descrição ou no vídeo |
| Depth Anything V2 **Small** | Profundidade para parallax de fotos | Apache-2.0 (código no GitHub; pesos `depth-anything/Depth-Anything-V2-Small-hf`, conferido 2026-11-24) | Base, Large e Giant são **CC-BY-NC: proibidos**. Instalado: `pipeline/tools/profundidade.py` |
| Real-ESRGAN | Upscale/restauração | BSD-3 | — |
| DeOldify | Colorização | MIT | Projeto arquivado |
| Library of Congress ("Free to Use") e Wikimedia Commons | Fotos de arquivo | Por item | Registrar a licença de **cada** arquivo em sources.md |

### Ferramentas de visão e áudio (`pipeline/tools/`, instaladas em 2026-11-24)
Licenças conferidas em 2026-11-24 na API do GitHub (campo `license` de cada repositório) e na do Hugging Face (tag `license:` de cada peso).
| Item | Uso | Licença (código / pesos) | Observação |
|---|---|---|---|
| WhisperX (m-bain/whisperX) | Tempo por palavra com alinhamento forçado | BSD-2-Clause / pesos Whisper MIT + `jonatasgrosman/wav2vec2-large-xlsr-53-portuguese` Apache-2.0 | Diarização (pyannote) não instalada: modelos com cadastro |
| YuNet (opencv/opencv_zoo) | Detecção de rosto | Apache-2.0 (repositório) / MIT (pasta do modelo `face_detection_yunet`) | `rostos.py` |
| ViTPose++ (`usyd-community/vitpose-plus-base`) | 17 pontos do corpo | Apache-2.0 | Substitui o MediaPipe no `rostos.py --corpo` |
| MediaPipe (google-ai-edge) | Pontos de rosto, mão e corpo | Apache-2.0 / modelos `.task` do Google, Apache-2.0 | Instalado, **não usado**: GPU falha no Linux (ver `pipeline/tools/README.md`) |
| BEN2 (PramaLLC) | Recorte de fundo | MIT / MIT (`PramaLLC/BEN2`) | `recorte.py` |
| SAM 2.1 (facebookresearch/sam2) | Recorte e rastreio de objeto | Apache-2.0 / Apache-2.0 (`facebook/sam2.1-hiera-small`) | `objeto.py` |
| CLAP (LAION-AI/CLAP) | Busca de som por texto | Apache-2.0 (`laion/clap-htsat-unfused`; o `larger_clap_general` errou quase tudo no teste) | Rodado pelo `transformers`; o pacote `laion-clap` do pip vem quebrado |
| Demucs (adefossez/demucs) | Separar voz, música, bateria | MIT / MIT (htdemucs) | Nunca para reaproveitar música ou voz de terceiros |
| PySceneDetect (Breakthrough) | Detecção de cortes | BSD-3-Clause | `cenas.py` |

## Restritos (usar só com análise caso a caso)
| Item | Motivo |
|---|---|
| historical-basemaps (fronteiras históricas) | GPL-3.0, e o próprio autor diz que a precisão é limitada. Preferir redesenhar as fronteiras em GeoJSON próprio, com fonte histórica |
| DepthFlow | AGPL-3.0. Preferir um shader de parallax próprio |
| CodeFormer | Licença S-Lab, provavelmente restritiva. Evitar |
| Theatre.js studio | AGPL; desenvolvimento pausado |
| Remotion acima de 3 pessoas | Passa a exigir Company License paga |

## Proibidos
| Item | Motivo |
|---|---|
| XTTS-v2 / Coqui TTS models | Coqui Public Model License: não comercial |
| F5-TTS (pesos oficiais) | CC-BY-NC |
| MusicGen / AudioCraft (pesos) | CC-BY-NC |
| Freesound com licença NC | Não comercial |
| Qualquer asset sem licença clara | Risco de Content ID e strike |
