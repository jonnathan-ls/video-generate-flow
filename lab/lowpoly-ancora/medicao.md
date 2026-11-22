# Medição: amostra-âncora low-poly de 60 s (2026-11-22)

Feito pelo Opus direto (direção e código), sem executor grátis: a cena reaproveita o motor `studio/lowpoly/` (`scenes/ANC.js`, ~330 linhas).

| Etapa | Início | Fim | Duração |
|---|---|---|---|
| Leitura do contexto e do motor | 19:07 | 19:08 | ~1,5 min |
| Direção (`direcao.md`) | 19:08 | 19:09 | ~1 min |
| Código da cena + quadros de teste (2 rodadas de stills, ~4 s cada) | 19:09 | 19:14:40 | ~5,5 min |
| Render 1 (1080p, 30 qps, 32 amostras, GPU Vulkan + NVENC, com mixagem) | 19:14:44 | 19:18:02 | 3 min 18 s (191 s de quadros) |
| Gates (fx_check, render_check) + folha a 2 qps + correções | 19:18 | 19:19:29 | ~1,5 min |
| Render 2 | 19:19:29 | 19:22:56 | 3 min 27 s (198 s de quadros) |
| Gates + folha do ciclo 2, saída e cópia leve | 19:23 | 19:24 | ~1 min |
| **Total** | 19:07 | 19:24 | **~17 min** |

Mixagem: embutida no render (som gerado por código em 1,9 s; `mix.sh` com ducking e loudnorm linear).

Tokens e limite (`get_usage`):
- Início: limite de 5 h em 39%; semanal 18%; contexto da sessão 81 mil tokens.
- Fim: limite de 5 h em 49%; semanal 20%; contexto 217 mil tokens.
- Gasto: ~10 pontos do limite de 5 h e ~2 do semanal (o limite é da conta: inclui o que outras sessões gastaram no mesmo intervalo).

Projeção (chute, a medir): 10 min de vídeo ≈ 10 amostras desta, só que sem leitura de contexto: ~2 h de trabalho do Opus + ~35 min de render, ~60–80 pontos do limite de 5 h. Não cabe numa janela só; com peças reaproveitadas (mar, cidade, multidão, mesa) o custo cai.

Gates finais: fx_check PASS (F7: voz 26 dB acima do resto), render_check PASS (-15,7 LUFS, -1,2 dBTP, sem tela preta, sem congelado), movimento 100% "forte" (ref_analyze).
