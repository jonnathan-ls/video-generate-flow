# QA lote 2 (S07–S11), 2026-11-22

## Gates determinísticos: PASS nas 5 cenas
shot_check (incluindo a física por faixa), scene_gates (som F1–F11, volume, imagem congelada) e render_check.
Transcrição: S08 "1º" foi ouvido como "1" (grafia do ASR); S11 "World Press Photo" foi lido "foto" pelo TTS (pendente).

## Física por visão (Antigravity, voto adaptativo): 29 min (estimado 5 min, R20)
- S09 e S10: PASS.
- S07 t3: a coluna "flutua sobre a trincheira".
- S08 t4: o sampan encosta na margem e passa por cima da coluna.
- S08 (ciclo-riquixá) e S11 (multidão): sem resposta válida.

## Revisão com nota (Antigravity, gemini-3.8-flash-high), ciclo 2: o lote não atinge a meta
| Cena | Média | Defeito central |
|---|---|---|
| S07 | 2,80 | marcha desliza (2 poses a 4 fps parecem congeladas em quadros de 0,1 s); coluna sobre a trincheira; contraste de rótulos |
| S08 | 2,89 | pernas paradas (lavrador, búfalo, coluna); pedal do riquixá parado |
| S09 | 3,20 | emendas verticais das fatias (`slices`) cortando os oficiais |
| S10 | erro | resposta sem JSON |
| S11 | 5,00 | revisor leniente: não conta como aprovação |

**Diagnóstico (R8):** o defeito que se repete é a **animação de caminhada da colagem**. Com 1 imagem (fatias + inclinação) ou com 2 poses do Flow (cores inconsistentes entre poses), o andar não convence o revisor. No L1 só passou com 3 poses consistentes, feitas uma a uma. Dois ciclos esgotados: escalado ao usuário.
