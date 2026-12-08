# Estilo Editorial Claro (híbrido; estilo fixo do canal Nimel, definido em 2026-12-06)
- **Prompt:** `prompt.md`, inteiro, sem resumo. É a direção visual e de som do estilo (usuário, 2026-12-06).
- **Origem:** documento estratégico do canal Nimel (usuário, 2026-12-06). Estética de revista científica moderna e documentário editorial (Vox / Kinfolk), longe do padrão dark com neon.
- **Paleta fixa:** fundo off-white quente `#F5F3EF` (papel matte, grid sutil), texto e traços grafite `#1C1C1E`, acento mel/caramelo `#C88A4B` (usuário, 2026-12-06).
- **Dois mundos sob a mesma paleta, alternando de forma contínua (usuário, 2026-12-06):**
  1. **Cenas naturalistas (real ou IA gratuita):** luz natural de janela, luz diurna limpa ou fim de tarde, ambientes minimalistas, tons neutros, estética de filme 35 mm. Sustentam emoção, ritmo e respiro visual. Luz lateral e planos variados vêm da análise de filmagem solo (ref: R2_V8Fe5-_A 4:36, 4:51, 1:51, 3:00).
  2. **Blocos gráficos e científicos (código na GPU):** dados minimalistas, anatomia comparada em traço fino, wireframes de neurociência, radares, linhas do tempo, plantas baixas de rotina, cartelas tipográficas e divisórias de capítulo sobre o off-white.
- **Material das cenas naturalistas:** clipe real de licença livre, quadro do Google Flow com profundidade 2.5D (`pipeline/tools/profundidade.py`) ou foto de arquivo; sem API paga (regra 3 do `CLAUDE.md`; usuário, 2026-11-20).
- **Render:** código dos blocos gráficos na GPU, Chrome com Vulkan e `h264_nvenc` (regra 4 do `CLAUDE.md`; usuário, 2026-11-24).
- **Thumbnails:** limpas e cinematográficas, olhar ou elemento central em luz natural, espaço negativo, 2 a 4 palavras nas cores da marca (usuário, 2026-12-06; ref: omTkOkjWYyQ 8:20).
- **Base:** `base/` ainda não existe. Ela nasce da 1ª parte real do piloto "O Olhar Deles" e, aprovada pelo usuário, vira a base do estilo (fluxo da skill `estilo`; usuário, 2026-12-05).
- **Régua:** a 1ª parte aprovada do piloto será a régua visual e sonora dos demais blocos (usuário, 2026-12-05).
