# Estilo voxel (Voxel, aprovado)
- **Prompt:** `prompt.md`, inteiro, sem resumo. É a direção visual e de som do estilo.
- **Base:** `base/` é o código do vídeo de 15 s aprovado (Titanic: Rostron e a luz verde, foto de domínio público em base/assets; pede quadro cheio, sem sobra de fundo vazio). Toda produção começa copiando esta base, e não de outro motor.
- **Régua:** `media/catalogo/15s/titanic_voxel.mp4`. Nada novo vai adiante sem ser comparado lado a lado com ela.
- **Som faz parte do estilo:** a base gera os efeitos (`lib/sound.js`). Cada ação visível tem som, e o som não fica abaixo do da régua.
- **Render:** ver o topo de `base/render.mjs` (GPU: chrome-headless-shell com Vulkan e h264_nvenc).
