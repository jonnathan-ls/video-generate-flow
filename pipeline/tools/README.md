# Ferramentas de visão e áudio (`pipeline/tools/`)

Origem: vídeo "7 ferramentas grátis que fazem o Claude Code editar muito melhor" (Lucas Leite, 2026-11-23,
transcrição em `media/insumos/5w1MaQHh-xc.txt`). Adaptadas ao nosso canal: documentário sem rosto, com fotos e
filmes de arquivo públicos e cenas 3D. Todas locais, grátis, licença comercial (`knowledge/licenses.md`), **só GPU**.

Ambiente próprio: `.venv-ferramentas` (torch 2.8 + CUDA 12.8). Recriar: `bash pipeline/tools/instalar.sh`.
Rodar: `.venv-ferramentas/bin/python pipeline/tools/<ferramenta>.py ...` (cada arquivo explica o uso no topo).
Modelos fora do Hugging Face ficam em `media/modelos/` (fora do git).

| Ferramenta | Comando | Para que serve no canal | Tempo medido (2026-11-24, RTX 3060 6 GB, inclui carregar o modelo) |
|---|---|---|---|
| YuNet + ViTPose++ | `rostos.py foto.jpg saida.json [--corpo] [--previa p.jpg]` | Onde está cada rosto e corpo (ombros, pulsos) numa foto de arquivo: zoom e câmera até a pessoa certa, reenquadrar 16:9 → 9:16 | 26 s (foto de 20 rostos, com corpo) |
| BEN2 | `recorte.py foto.jpg saida.png [--fundo-escuro e.jpg]` | Pessoa sem fundo: thumbnail, texto atrás da figura, escurecer só o fundo. Melhor com 1–3 pessoas; em multidão a borda de baixo borra | 20 s |
| Depth Anything V2 **Small** | `profundidade.py foto.jpg mapa.png [--video p.mp4 --foco X,Y]` | Foto parada vira cena 2.5D (perto mexe mais que longe). O mapa alimenta a cena 3D/HyperFrames; `--video` faz a prévia | 24 s (mapa + prévia de 6 s) |
| SAM 2.1 small | `objeto.py foto.jpg m.png --ponto X,Y` · `objeto.py clipe.mp4 pasta/ --caixa X,Y,W,H` | Recorta qualquer coisa (tanque, bandeira, documento) e segue no vídeo de arquivo | 16 s (foto); vídeo não medido |
| WhisperX | `palavras_wx.py roteiro.md narration.wav words.json` | Tempo por palavra com alinhamento forçado; mesmo `words.json` do `align_words.py` | 93 s para 59 s de áudio |
| CLAP | `sons.py indexa pasta/` · `sons.py busca pasta/ "metal door slam"` · `sons.py nota a.wav "explosion"` | Achar efeito sonoro por descrição numa biblioteca nossa (descrição em inglês acerta mais) | 25 s (índice de 6 sons + busca) |
| Demucs | `separa_audio.py entrada pasta/ [--4]` | Separar voz e música: limpar som de arquivo, estudar a trilha de uma referência. Nunca reaproveitar música de terceiros | 13 s para 30 s de áudio |
| PySceneDetect | `cenas.py video.mp4 cenas.json [--corta pasta/]` | Cortes e ritmo de uma referência; quebrar filme de arquivo em tomadas | 7 s para um vídeo de 10,5 min |

Já usadas antes deste lote: **FFmpeg** (montagem, NVENC), **HyperFrames** e **Remotion** (skill `claude-video`,
placas e vinhetas por código).

## Decisões e limites (medidos)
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
- **CLAP** (teste com 6 sons de licença livre: voz, música, bipe, ruído grave, aplausos, locomotiva): a busca por
  texto achou o arquivo certo em 4 de 6. Acerta som com cara própria (voz, bipe, aplausos, trem); erra som
  abstrato ("ruído grave" deu o bipe; "música" deu os aplausos, embora a nota do arquivo de música aponte "music").
  Serve para **filtrar** uma biblioteca grande, não para escolher sozinho: ouvir os 5 primeiros.
- Quase todo o tempo é carregar o modelo (~10-15 s); várias fotos numa chamada só ficam bem mais rápidas.
- Recorte sobre foto parada sozinho = "PowerPoint" (feedback do usuário): use com movimento de cena inteira.
