# Aprendizados do canal

Um lugar só para o que o canal aprendeu. - **Caderno:** pedidos do usuário que podem valer para outros vídeos, ainda **não** viraram regra.
- **Regras:** princípios gerais já adotados. Cada uma vale para qualquer vídeo; o caso que a originou fica no histórico.
- **Métricas:** regras que saem de dado de vídeo publicado (post-mortem, skill `canal` §4).

## Caderno
Formato: `- [ ] <etapa> · <o que ele pediu> · <AAAA-MM-DD>`. Anotar não muda regra. Em "aplica os aprendizados": proponha onde cada linha entra; ele escolhe; marque `[x] → <onde entrou>` ou `[-] (descartado)`.
Método adaptado do fluxo de edição de Lucas Leite (github.com/LeiteZ/fluxo-de-edicao, MIT).
- [ ] embalagem · mostrar 3 variações de capa lado a lado (padrão teste A/B), visual limpo sem bloco de texto explicativo na página · 2026-12-06
- [ ] embalagem · não deixar traço fino/círculo desalinhado na capa; usar visão do repositório para posicionar ou manter imagem limpa · 2026-12-06
- [ ] embalagem · manter o mesmo impacto e consistência de fonte nas 3 variações do teste A/B, cada variação baseada em template de outlier real · 2026-12-06
- [ ] roteiro · questionário de assinatura do criador antes do roteiro focado em sentimento, percepção cotidiana e vivência (sem perguntas técnicas — usuário, 2026-12-06) · 2026-12-06
- [x] estilo/animação · mostrar traço e texto sendo desenhados/escritos progressivamente na tela (sem desenhar ícone de caneta/pincel, apenas o traço e o texto surgindo como escritos ao vivo, mantendo fonte/espessura/traço robustos) + sons sutis de escrita e rabisco (usuário, 2026-12-07) · 2026-12-07 → `studio/estilos/nimel-hibrido/prompt.md` + `Regras`
- [x] estilo/câmera · reduzir pela metade a velocidade do papel de fundo e também a velocidade das partículas flutuantes (mesma leveza visual, movimento bem mais sereno, nunca corrido — usuário, 2026-12-07) · 2026-12-07 → `studio/estilos/nimel-hibrido/base/nimel_kit.js` + `Regras`
- [x] estilo/enquadramento · aumentar um pouco o destaque dos quadros de vídeo 16:9 e variar molduras no estilo de caderno/sketch sem perder a uniformidade das margens de 84 px (usuário, 2026-12-07) · 2026-12-07 → `studio/estilos/nimel-hibrido/base/nimel_kit.js` + `Regras`
- [x] curadoria/revisor · endurecer a checagem cena-a-cena com análise visual contra a frase literal para barrar divergência de ambiente, ex.: parque ao ar livre quando a fala descreve festa dentro de casa (usuário, 2026-12-07) · 2026-12-07 → `pipeline/validate/pre_render_gate.py` + `Regras`


## Regras
- **Desenho e escrita progressivos sem ícone de ferramenta:** traço e texto nascem ao vivo na tela com espessura firme, sem ícone de caneta ou pincel, acompanhados por som sutil da biblioteca da marca apenas nos destaques principais (usuário, 2026-12-07; ref: 81Wyc063P3w 12:28).
- **Movimento contínuo sereno e transições que se transformam:** papel e partículas derivam devagar sem correria, nenhum elemento fica 100% congelado esperando a fala acabar e cartões ou quadros laterais se transformam suavemente na próxima composição em vez de sumir em corte seco (usuário, 2026-12-07; ref: 81Wyc063P3w 6:40, 7:26).
- **Quadros reais com camadas, foco seguro e molduras variadas no grid:** vídeos reais únicos em 16:9 ou 4:3 dentro das margens fixas de 84 px, alternando 3 molduras de caderno e aplicando ferramentas locais de foco, recorte de sujeito/objeto ou profundidade 2.5D quando a cena pedir interação com o desenho (usuário, 2026-12-07; ref: 81Wyc063P3w 9:47; 5w1MaQHh-xc 3:50, 5:13, 6:43).
- **Cenas aprovadas ficam travadas contra regressão:** toda cena marcada como aprovada na Mesa de Prévia ao Vivo fica bloqueada em `locks.json` e nenhuma revisão seguinte pode alterar seus quadros (usuário, 2026-12-07; ref: 81Wyc063P3w 1:25, 12:11).

## Métricas (de vídeo publicado)
| ID | Regra | Tipo | Evidência (vídeos + métrica, com fonte) | Confiança | Status (hipótese/obrigatória/revogada) | Data |
|---|---|---|---|---|---|---|

## Travas invioláveis de produção (usuário, 2026-12-07)
1. **ZERO imagem estática / slide / PowerPoint:** todo elemento desenhado precisa ser animado ao vivo em código com dinamismo a cada 2–3 s, nunca substituído por `.jpg` parado (usuário, 2026-12-07).
2. **ZERO repetição de qualquer ativo:** nenhum vídeo, desenho ou prancha pode aparecer mais de uma vez no vídeo inteiro (usuário, 2026-12-07).
3. **ZERO elemento não pedido na tela:** nunca colocar cabeçalho com nome do canal, "caderno de ciência", tópico ou minutagem no topo do vídeo (usuário, 2026-12-07).
4. **Música por bloco/emoção:** seguir `.agents/skills/audio/SKILL.md` §Música e trocar de música/clima a cada bloco/virada narrativa, nunca 1 loop único contínuo (usuário, 2026-12-07; ref: PIjeg7mAF4g 19:07; iUNQyMGAx8s 0:42).
5. **Conferência visual obrigatória de cada clipe:** todo clipe de vídeo precisa ser verificado visualmente contra a frase exata antes do render e entrar em moldura 16:9/4:3 sem zoom excessivo (usuário, 2026-12-07).
6. **Grid limpo e uniforme:** margens iguais nos 4 lados (`84 px`) e fundo texturizado sutil sem poluição (usuário, 2026-12-07).
