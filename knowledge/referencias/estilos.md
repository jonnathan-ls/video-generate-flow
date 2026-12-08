# Catálogo de estilos

O veredito é sempre do usuário. Vídeos em `media/catalogo/<frente>/` (comparação por vídeo: `studio/escolha-estilo/escolher.py`; o catálogo antigo foi arquivado em 2026-12-07).

**Trechos de teste (bancadas).** Estilo só se compara no mesmo trecho: mesma voz, mesmo texto, mesma duração. Comparar trechos diferentes mistura assunto com estilo.
- **Vietnã 15 s:** queda de Saigon (`../ai-youtube-channel-arquivo/lab/bakeoff-saigon/BRIEF.md`). Primeira bancada.
- **Titanic 15 s:** gancho da luz verde no Carpathia (`../ai-youtube-channel-arquivo/lab/titanic-lab/`, voz e tempos em `words.json`). Bancada atual: estilo novo passa por aqui.
- **60 s:** amostra-âncora num trecho de vídeo real. Confirma que o estilo aguenta duração e narrativa antes da produção completa.

**Estados:** **aprovado** (pode ir para a âncora ou produção), **retestar** (reprovado, mas vale uma nova rodada de melhoria), **reprovado** (não usar sem motivo novo).

| Estilo | Técnica | 15 s | 60 s | Estado |
|---|---|---|---|---|
| Low-Poly | three.js, câmera viajando por cena 3D, tudo animado | `ps_lowpoly` | `lowpoly_vietna_gancho` (v2, âncora 60 s): prompt inteiro + base 15 s; nota 9 na imagem; som sintetizado por objeto (`../ai-youtube-channel-arquivo/lab/vietna-ancora-v2/SOM.md`) | aprovado (15 s e 60 s) |
| Paper Pop-Up | three.js, prompt style | `ps_popup` | — | aprovado (15 s) |
| Ink and Toon | three.js com traço de tinta | `ps_inktoon` | — | aprovado (15 s) |
| Soft Clay | three.js, prompt style | `ps_softclay` | — | aprovado (15 s) |
| Diorama | cena em camadas + câmera | `diorama` | — | aprovado (15 s); dá para melhorar |
| Fotorreal (Blender) | Blender + Cycles na GPU, texturas e céus CC0, câmera física; prompt e base em `studio/estilos/fotorreal/` | `blender_fotorreal` | — | aprovado (2026-11-24: "a qualidade ficou boa") |
| Low-Poly (Blender) | O Low-Poly aprovado refeito no Blender + Cycles; código em `../ai-youtube-channel-arquivo/lab/blender-lowpoly/lowpoly.py` | `blender_lowpoly` | 8–9 | aprovado (2026-11-24: "nota 8, 9"; ficou parecido com o de código, mas o render é ~90× mais lento) |
| claude-video: Porto | HTML + GSAP | `cv_porto` | — | retestar |
| Código 3D | three.js genérico | `codigo3d` | — | retestar |
| claude-video: Documento | HTML + GSAP | `cv_documento` | — | retestar |
| Colagem (Flow + recortes) | Remotion | `colagem`; vídeo inteiro `media/pt-br-historia/vietna/film12b/` | — | reprovado ("PowerPoint") |
| Kit director-de-collage, pedido direto, Risografia, Sessão na mesa | vários | `dirco`, `direto`, `claudevideo`, `cv_mesa` | — | reprovado |

**Bancada Titanic 15 s** (nota do usuário em 2026-11-23; todos com o prompt inteiro do kit + foto real de Rostron, domínio público)

| Estilo | Técnica | 15 s | Estado |
|---|---|---|---|
| Spotlight Stage | three.js, teatrinho de papel com holofotes (`studio/estilos/spotlight/`) | `titanic_spot` | aprovado |
| Shadow Box | three.js, caixa de papel recortado com luz atrás (`studio/estilos/shadowbox/`) | `titanic_shadowbox` | aprovado |
| Voxel | three.js, maquete de cubos (`studio/estilos/voxel/`) | `titanic_voxel` | aprovado; candidato do vídeo do Titanic, mas precisa preencher o quadro inteiro (sobra fundo vazio) |
| Voxel · quadro cheio | igual ao Voxel, sem pedestal: mar de cubos até a borda do quadro e frente em corte (`../ai-youtube-channel-arquivo/lab/titanic-lab/voxel2/`) | `titanic_voxel2` | em teste |
| Pencil Sketch | desenho a lápis animado (`studio/estilos/pencil/`) | `titanic_pencil` | aprovado |
| Nimel Híbrido | caderno naturalista vivo em código (nanquim + aquarela) + vídeos reais 16:9 com camadas, recorte e 2.5D (`studio/estilos/nimel-hibrido/`) | `nimel-parte1-v8-motor` | aprovado como estilo fixo do canal Nimel (usuário, 2026-12-06, 2026-12-07) |
| Pin Wall | three.js, parede de pinos em relevo (`../ai-youtube-channel-arquivo/lab/titanic-lab/pin/`) | `titanic_pin` | reprovado |
| Museum Gallery | three.js, sala de museu com quadros (`../ai-youtube-channel-arquivo/lab/titanic-lab/museum/`) | `titanic_museum` | reprovado |
| 3D do projeto antigo | render 3D v5 antigo, sem prompt de estilo | `titanic_3d_atual` | reprovado; fica como norte do que já existia |

## Como foram feitos (importa para decidir o fluxo)
Nenhum aprovado passou pelo protocolo completo de produção. Os de 15 s saíram de um brief de 26 linhas (narração, 4 batidas no tempo da palavra, 7 regras) mais o prompt do estilo. A âncora de 60 s saiu de uma tabela de câmera de 15 linhas (`../ai-youtube-channel-arquivo/lab/lowpoly-ancora/direcao.md`) mais os gates `fx_check` e `render_check`.

## Como usar
- Vídeo novo: escolha um estilo **aprovado**, faça a âncora de 60 s (ver `README.md`) e só então produza.
- Estilo novo ou rodada de "retestar": use a mesma narração de 15 s para comparar, coloque o vídeo em `media/catalogo/15s/`, e o veredito aqui (a página de escolha lê a pasta sozinha).
