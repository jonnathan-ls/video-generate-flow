# Estilo cartum (Cartum sobre mapa, aprovado em 2026-12-03)
- **Prompt:** `prompt.md`, inteiro, sem resumo. É a direção visual e de som do estilo.
- **Base:** `base/` é o código do 15 s aprovado (Berlim 1936: cartolas CBD × COB, carimbo NEGADO, barquinho rumo à Europa). Toda produção começa copiando esta base.
- **Régua:** `media/catalogo/15s/cartum_berlim.mp4`. Nada novo vai adiante sem ser comparado lado a lado com ela.
- **Aprovação:** revisor 9,0/10 (QA 3, `../ai-youtube-channel-arquivo/lab/cartum-mapa/logs/qa-3.md`); usuário deu nota ≥ 7 no chat em 2026-12-03 («a nota ficou acima de 7 [...] tá condizente. Esse estilo também eu gostei»).
- **Pontos fracos conhecidos (corrigir no 60 s):** boneco borra quando cai e gira ao mesmo tempo; virada rápida demais deixa letreiro ilegível (usuário, 2026-12-03); sombra de contato do lápis fraca; barquinho atravessa a silhueta do último atleta; rota alterna tracejado e linha fina.
- **Som faz parte do estilo:** `lib/sound.js` gera papel, fita, carimbo, lápis, mar e feltro por código. Cada ação visível tem som.
- **Render:** topo de `base/render.mjs` (GPU: Chrome com Vulkan e h264_nvenc). ~53 s por render de 15 s (`knowledge/tempos.md`).
