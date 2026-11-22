# Produção rápida do vídeo inteiro (molde + câmera contínua)

Caminho padrão desde 2026-11-22. Meta: do roteiro aprovado ao vídeo completo em ~1 h, e cada ajuste em ~20 min.
O caminho antigo (cena feita à mão, revisão por cena) está em `scene-production.md` e serve só para momentos especiais.

## Portão antes de tudo
Sem estilo **candidato** em `knowledge/referencias/estilos.md` e sem amostra-âncora de 30–60 s aprovada pelo usuário (nota ≥ 7, lado a lado com uma referência de `knowledge/referencias/externas/`), não comece. Ver `knowledge/referencias/README.md`.

## Entrada
Roteiro aprovado em parágrafos (`script_*.md`). Cada parágrafo vira uma cena. Gancho: os primeiros 15 s mostram o conflito central e uma promessa de pagamento ("vamos ler no fim").

## Passos
1. **Voz:** `.venv/bin/python pipeline/tts/kokoro_tts.py <roteiro> <voz_dir> --voice pm_santa --speed 0.88` e depois `pipeline/captions/align_words.py` (tempo por palavra).
2. **Direção de arte (Opus):** `beats_*.txt`, com uma linha por tomada de 3 a 5 s: `cue | fundo | câmera | atores | efeitos | texto`. O formato está no topo de `pipeline/assembly/film_compile.py`.
   - Antes de pedir imagem nova, reaproveite fundos e recortes já existentes em `studio/remotion/public/<pasta>/`.
   - Prefira atores que deslizam (veículo, barco, avião, tropa na água). Evite pessoa andando de perto.
   - Efeito e número entram na palavra (`@palavra`).
3. **Imagens novas:** um pedido ao Flow Agent por lote de até 10 (`orchestra/tools/flow_call.py flow_agent_images`), 16:9 e 0 crédito. Recortes vão sobre verde e passam por `pipeline/assembly/chroma_cut.py`.
4. **Compilar:** `python3 pipeline/assembly/film_compile.py beats.txt <voz_dir> <out_dir> --pub <pasta>`. O script avisa se faltar cue, fundo ou recorte.
5. **Amostra antes do todo:** renderize 3 cenas (começo, meio, fim) e olhe uma folha de quadros.
6. **Render:** `bash pipeline/assembly/film_render.sh <out_dir>` (GPU, 2 em paralelo, mixagem e junção em `filme.mp4`).
7. **Conferência:** `render_check.py` no `filme.mp4`. O usuário assiste e marca os ajustes pelo tempo; corrija só as linhas de `beats` daquelas cenas e renderize de novo só essas cenas.

## Pronto (DoD)
`filme.mp4` com voz inteira, nenhuma tela parada acima de 3 s, `render_check` PASS e o usuário viu.
