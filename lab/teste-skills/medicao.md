# Medição — teste das skills (Low-Poly 15 s de Saigon, 2026-11-22)

Entrada: `lab/bakeoff-saigon/` (narracao.wav, palavras.json, BRIEF.md). Cena: `studio/lowpoly/scenes/PSK.js`. Direção: `direcao.md`.
Saída: `media/catalogo/15s/ps_lowpoly_skill.mp4` (no catálogo como "Low-Poly (skill)").

| Item | Valor |
|---|---|
| Início do teste | 20:39:05 |
| Render final + mix | 34 s (estimativa da skill: ~37 s) |
| Fim (gates ok) | 20:44:28 → ~5,5 min do teste a partir da cena escrita* |
| Rodadas de quadros | 2 de 2 |
| Linhas de instrução lidas | 168 (CLAUDE.md 41 + estilo-lowpoly 51 + audio 50 + BRIEF 26) + código do motor |
| Limite de 5 h | 68% no início da sessão · 75% antes do teste · 80% no fim |
| render_check | PASS (−15,8 LUFS, pico −1,1 dBTP, 15,00 s) |
| fx_check | PASS (11 eventos, 1 pesado, 1 whoosh; voz 19,4 dB acima do resto) |

*A direção e a primeira versão da cena foram escritas na mesma sessão da reestruturação; o custo total do teste foi ~12 pontos do limite de 5 h (68→80, incluindo o fechamento).

Pontos fracos vistos nos quadros: queda dos fuzis pequena demais no quadro; bandeira do palácio pouco visível; painel do portão caído aparece escuro no canto (9,5 s).
Veredito: do usuário (nota ≥ 7 para valer como prova de que a skill basta).
