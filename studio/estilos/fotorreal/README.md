# Estilo fotorreal (Fotorreal no Blender, aprovado)
- **Prompt:** `prompt.md`, inteiro, sem resumo.
- **Base:** `base/` é o código do vídeo de 15 s aprovado (Saigon): `cena.py` monta e renderiza cada tomada no Blender (Cycles na GPU), `pos.py` faz a pós, `render_all.sh` roda tudo e anota o tempo de cada tomada.
- **Régua:** `media/catalogo/15s/blender_fotorreal.mp4`.
- **Texturas e céus:** escaneados CC0, licença em `knowledge/licenses.md`. Sem pessoas.
- **Render:** lento (minutos por tomada): estimar pelo `tempos_render` do lab e por `knowledge/tempos.md` antes de rodar.
