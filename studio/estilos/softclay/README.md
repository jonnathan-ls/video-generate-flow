# Estilo softclay (aprovado)
- **Prompt:** `prompt.md`, inteiro, sem resumo. É a direção visual e de som do estilo.
- **Base:** `base/` é o código do vídeo de 15 s aprovado (Saigon). Toda produção começa copiando esta base, e não de outro motor.
- **Régua:** `media/catalogo/15s/ps_softclay.mp4`. Nada novo vai adiante sem ser comparado lado a lado com ela.
- **Som faz parte do estilo:** a base gera os efeitos (`lib/sound.js`). Cada ação visível tem som (motor, rotor, passos, mar, vento, bandeira, impacto), e o som não fica abaixo do da régua.
- **Render:** ver o topo de `base/render.mjs` (GPU: chrome-headless-shell com Vulkan e h264_nvenc).
