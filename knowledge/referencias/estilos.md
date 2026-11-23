# Catálogo de estilos

O veredito é sempre do usuário. Vídeos em `media/catalogo/<frente>/` (página: `python3 pipeline/catalogo/galeria.py`, servida pela configuração `catalogo` do navegador do app, porta 8780).

**Frentes**
- **15 s:** a mesma narração (queda de Saigon, `lab/bakeoff-saigon/BRIEF.md`) em todos os estilos. Serve para comparar estilos entre si.
- **60 s:** amostra-âncora num trecho de vídeo real. Confirma que o estilo aguenta duração e narrativa antes da produção completa.

**Estados:** **aprovado** (pode ir para a âncora ou produção), **retestar** (reprovado, mas vale uma nova rodada de melhoria), **reprovado** (não usar sem motivo novo).

| Estilo | Técnica | 15 s | 60 s | Estado |
|---|---|---|---|---|
| Low-Poly | three.js, câmera viajando por cena 3D, tudo animado | `ps_lowpoly` | `lowpoly_vietna_gancho` (v2, âncora 60 s): prompt inteiro + base 15 s; nota 9 na imagem; som sintetizado por objeto (`lab/vietna-ancora-v2/SOM.md`) | aprovado (15 s e 60 s) |
| Paper Pop-Up | three.js, prompt style | `ps_popup` | — | aprovado (15 s) |
| Ink and Toon | three.js com traço de tinta | `ps_inktoon` | — | aprovado (15 s) |
| Soft Clay | three.js, prompt style | `ps_softclay` | — | aprovado (15 s) |
| Diorama | cena em camadas + câmera | `diorama` | — | aprovado (15 s); dá para melhorar |
| claude-video: Porto | HTML + GSAP | `cv_porto` | — | retestar |
| Código 3D | three.js genérico | `codigo3d` | — | retestar |
| claude-video: Documento | HTML + GSAP | `cv_documento` | — | retestar |
| Colagem (Flow + recortes) | Remotion | `colagem`; vídeo inteiro `media/pt-br-historia/vietna/film12b/` | — | reprovado ("PowerPoint") |
| Kit director-de-collage, pedido direto, Risografia, Sessão na mesa | vários | `dirco`, `direto`, `claudevideo`, `cv_mesa` | — | reprovado |

## Como foram feitos (importa para decidir o fluxo)
Nenhum aprovado passou pelo protocolo completo de produção. Os de 15 s saíram de um brief de 26 linhas (narração, 4 batidas no tempo da palavra, 7 regras) mais o prompt do estilo. A âncora de 60 s saiu de uma tabela de câmera de 15 linhas (`lab/lowpoly-ancora/direcao.md`) mais os gates `fx_check` e `render_check`.

## Como usar
- Vídeo novo: escolha um estilo **aprovado**, faça a âncora de 60 s (ver `README.md`) e só então produza.
- Estilo novo ou rodada de "retestar": use a mesma narração de 15 s para comparar, coloque o vídeo em `media/catalogo/15s/`, acrescente a linha em `pipeline/catalogo/galeria.py` e o veredito aqui.
