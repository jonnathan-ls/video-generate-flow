# lab/: laboratório (testes e experimentos)

**Regra: o laboratório nunca alimenta a produção.** O que foi aprovado já tem cópia própria em `studio/estilos/<estilo>/`
(prompt inteiro + base aprovada); a produção parte de lá, nunca daqui. Os renders de teste ficam como régua e guia.

- Vídeos e imagens que o usuário julga: `media/catalogo/` (página do catálogo; veredito em `knowledge/referencias/estilos.md`).
- Motor da produção: three.js no Chrome com GPU (e Blender + Cycles no Fotorreal). HyperFrames e Remotion não são o motor.
- Limpeza: `python3 pipeline/limpeza.py lab` lista o que está parado; apagar só com o ok do usuário.

## O que cada pasta testou e a situação (2026-11-25)
| Pasta | Teste | Situação |
|---|---|---|
| `bakeoff-saigon/` | Saigon 15 s em cada abordagem (`ps-*` = estilo do kit, `cv-*` = claude-video, colagem, código 3D) | Low-Poly, Paper Pop-Up, Ink and Toon, Soft Clay, Diorama **aprovados** (em `studio/estilos/`); Painted em teste; claude-video, colagem e pedido direto reprovados ou a retestar |
| `teste-protocolo/`, `teste-skills/` | Low-Poly 15 s por protocolo completo × por skill | aprovados; serviram para decidir "prompt inteiro + base" |
| `teste-painted/` | Painted só com prompt × com skills | em teste |
| `titanic-lab/` | Titanic 15 s: Shadow Box, Pencil, Voxel, Spotlight, Pin Wall, Museum | Shadow Box, Pencil, Voxel, Spotlight **aprovados** (em `studio/estilos/`); Pin Wall e Museum reprovados |
| `blender-lowpoly/`, `blender-saigon/` | Low-Poly e Fotorreal no Blender | Fotorreal **aprovado** (em `studio/estilos/fotorreal`); Low-Poly no Blender aprovado como comparação |
| `lowpoly-ancora/`, `vietna-lowpoly/` | Low-Poly v2: âncora de 60 s e blocos do vídeo do Vietnã | aprovado (nota 9 na imagem); blocos seguem pelo `ESTADO.md` |
| `quadros-vietna/` | uma imagem parada de cada estilo do kit na mesma cena de Saigon | em andamento; aba "Imagem · Vietnã" do catálogo |
| `claude-video-teste/` | skill claude-video num quadro do Vietnã | reprovado / retestar |
| `bakeoff-2026-11/` | primeiro teste (flat + Flow, colagem, código puro; motor; som) | histórico; colagem reprovada |
| `hyperframes-engine-test/`, `skills-hyperframes/` | comparação de motor | não usado na produção |
| `ref-fotorreal/` | referência externa do fotorreal por código | insumo do Fotorreal |
| `flow12/`, `l2gate/`, `marcha/`, `_soltos/` | lotes de imagem do Flow, poses e revisões L2 (fluxo antigo de colagem) | histórico; `_soltos/` reúne arquivos que estavam soltos na raiz |
| `pronuncia/` | pronúncia de "Vietnã" na voz | histórico |
| `visao-teste/` | gabarito de erros de imagem para o revisor visual | histórico |
| `brand-sketches-2026-11/` | esboços de logotipo do Lacre | histórico (marca escolhida) |
| `style-ideas.md`, `ESTADO-LAB.md` | ideias de estilo e estado do laboratório | referência |
