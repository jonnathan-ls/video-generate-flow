# Estilo fotorreal-codigo (Fotorreal em código — three.js GPU, aprovado em 2026-12-04)
- **Prompt:** `prompt.md`, inteiro, sem resumo. É a direção visual e de som do estilo (adaptado de `studio/estilos/fotorreal/prompt.md` para three.js na GPU).
- **Base:** `base/` é o código e os assets promovidos do teste `../ai-youtube-channel-arquivo/lab/fotorreal-codigo/` (8 s em 78,5 s, 0,327 s/quadro na RTX 3060) e aprimorados com iluminação indireta/GI por GPU, materiais orgânicos de pele/pelagem e bokeh limpo. Toda produção começa copiando esta base (nunca do `lab/` — usuário, 2026-11-20).
- **Aprovação do usuário (2026-12-04, literal):**
  > "vamos seguir nesse estilo inteiro ... pra mim tá bom ... prossigamos com ela, incluindo o aprimoramento das técnicas, qualidade total no fluxo ... Pode prosseguir normal com o fluxo."
  - Decisão anterior do usuário sobre pelo (usuário, 2026-12-04): *"não precisa ser tão fotorrealista, por exemplo, a questão de pelo"* (sem pelo fio a fio; usar textura de pelagem, micro-normal procedural de pelo curto e *sheen* / translucidez aproximada).
- **Régua:** `media/catalogo/15s/fotorreal_codigo_cao.mp4` (comparada visualmente à régua `media/catalogo/15s/blender_fotorreal.mp4` na luz, bokeh e realismo, mantendo render rápido na GPU).
- **Som faz parte do estilo:** `lib/sound.js` gera ambiente, respiração, pulsos e ações sincronizados com o tempo por palavra (`events.json` + Earshot quando aplicável).
- **Render:** GPU obrigatória — Chrome headless com `--use-angle=vulkan` (recusa SwiftShader) + `h264_nvenc` (nunca `libx264`; usuário, 2026-11-24). Ver topo de `base/render.mjs` e `knowledge/tempos.md`.
