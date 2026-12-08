Você é analista de crescimento de canais de documentário histórico em PT-BR no YouTube. Responda em português, sem inventar nada: todo número ou afirmação cita o arquivo (e o [m:ss] quando for transcrição).

## Material (leia os arquivos)
1. Lista de 113 vídeos de canais pequenos (<100 mil inscritos) que estouraram (views ≥ 3× a mediana do próprio canal), nicho história PT-BR, nov/2026: `knowledge/referencias/estouros_pequenos_2026-11-24.tsv` (colunas: id, território, inscritos, views, multiplicador, minutos, canal, título).
2. Os primeiros 4 minutos falados dos 20 maiores estouros: `knowledge/referencias/estouros/transcricoes/*.txt`.
3. Nossos 2 vídeos longos (canal com 9 inscritos, 2 vídeos):
   - Vietnã: título "Vietnã: o dia em que os EUA pediram soldados ao Brasil"; roteiro `../ai-youtube-channel-arquivo/videos/2026-11-19-guerra-do-vietna/script.md`; métricas reais do Studio em `.../postmortem.md` e `.../metrics.md`.
   - Cemitério: título "O estacionamento que escondeu um cemitério em Salvador"; roteiro `../ai-youtube-channel-arquivo/videos/2026-11-24-cemiterio-salvador/script.md`; embalagem em `.../packaging.md` (o vídeo saiu em 29/11, sem métricas ainda; 54 views públicas em 01/12).

## Tarefa
Por que nossos vídeos não estouram e os desses canais pequenos sim? Compare em 4 eixos:
A. **Tema e tamanho da demanda** (assunto amplo e conhecido vs. micro-história; conte quantos dos 113 são "história completa / figura famosa / evento enorme" vs. caso pequeno pouco conhecido).
B. **Título** (padrões de palavras, CAIXA ALTA, promessa, curiosidade; duração típica dos estouros: mediana e faixa da coluna minutos).
C. **Primeiros 60 s do roteiro** (o que os estouros dizem nos primeiros 30–60 s vs. o que os nossos dizem; cite trechos curtos).
D. **Tráfego**: nossas impressões vieram 98% de Sugeridos com CTR 1,2% (postmortem). O que isso indica, à luz de A e B?

## Saída (no máximo 700 palavras)
- 3 a 5 hipóteses, ordenadas pela força da evidência. Cada uma: afirmação em uma linha · evidência com números e arquivo · o que mudar no nosso processo (concreto, aplicável a qualquer tema futuro, não a um vídeo só).
- Uma linha final: o que NÃO dá para concluir com esses dados (amostra, viés).
