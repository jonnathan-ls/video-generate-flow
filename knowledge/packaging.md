# Embalagem: títulos e thumbnails

> Regra-mãe: **a ideia e a embalagem nascem juntas.** Se não há um título + thumbnail irresistíveis e honestos, a ideia está fraca — troque a ideia, não o roteiro.

## Estruturas de título (usar ≥ 5 por vídeo)
| # | Estrutura | Exemplo de forma |
|---|---|---|
| 1 | Pergunta com lacuna | "Por que X faz Y?" |
| 2 | Número + ganho/estaca | "7 erros que fazem você perder X" |
| 3 | Contraste/inversão | "X não é o que você pensa" |
| 4 | História/personagem | "Como um <pessoa> transformou X em Y" |
| 5 | Superlativo verificável | "O maior X da história" |
| 6 | Explicação definitiva | "X explicado em N minutos" |
| 7 | Consequência | "O que acontece se X" |
| 8 | Segredo/bastidor (precisa ser verdadeiro) | "O motivo real de X" |
| 9 | Desafio/experimento | "Testei X por 30 dias" (só se fizermos de fato) |
| 10 | Tempo/urgência real | "X vai mudar em 2027" (com fonte) |

### Regras de título
- O assunto aparece nas primeiras 4–5 palavras (truncamento no mobile).
- ≤ 60 caracteres; ideal entre 40 e 55.
- Uma ideia só. Nada de dois-pontos com duas promessas.
- Palavras concretas > abstratas ("R$ 1.000" > "dinheiro").
- Honestidade: o roteiro precisa cumprir a promessa. A frustração derruba a satisfação e o canal.

## Thumbnails
- **1 foco** (objeto, cena, rosto ilustrado, gráfico), ocupando ≥ 40% da área.
- **Texto ≤ 4 palavras**, que complementa o título (número, reação, pergunta). Fonte grossa, contorno ou sombra.
- **Contraste**: cores saturadas contra fundo simples; testar em fundo claro e escuro.
- **Canto inferior direito livre** (timestamp do player).
- **Legível em 160x90** (tamanho da lista no mobile).
- **Curiosidade visual**: algo incompleto, inesperado, antes/depois, seta/círculo com moderação.
- Consistência de marca (paleta e estilo) ajuda o reconhecimento, mas nunca às custas da clareza.

### O que os breakouts do nicho mostram (pesquisa de 2026-11-23)
Folha: `knowledge/referencias/thumbs/breakouts-2026-11-23.jpg`. São 22 vídeos que mais estouraram (5 a 917× a mediana do canal) em 12 canais de história PT-BR, mais os 5 maiores vídeos de "Guerra do Vietnã" na busca. Dados: yt-dlp, 2026-11-23 (`.tsv` ao lado).
1. **Uma pessoa grande** ocupa ⅓ a ½ do quadro: líder, soldado ou vítima, com expressão séria ou tensa, sem careta. Aparece em ~17 de 22. O vidIQ achou rosto em 69% de 500 breakouts, 80% no top 50 ([vidIQ, jun/2026](https://vidiq.com/research/youtube-thumbnail-study/)).
2. **O maior estouro foi com líderes reais lado a lado:** "Ditadura Militar", 916×, com Castelo Branco e Costa e Silva; "De que lado ele estava?", 383×. Usamos a versão estilizada (low-poly), nunca rosto realista de pessoa real feito por IA (regra do canal; skill `package`).
3. **Texto de 1 a 4 palavras** em fonte grossa condensada, caixa alta, com **uma palavra em amarelo** e o resto em branco. Pode ser pergunta ("DE QUE LADO ELE ESTAVA?") ou nome + ano. O vidIQ diz que a maioria usa até 3 palavras.
4. **Cena dramática e saturada atrás:** fogo, onda, multidão, mapa vermelho. Assunto claro e fundo mais escuro; evitar o vermelho, o branco e o preto da interface do YouTube como cor dominante (vidIQ).
5. **Estilo próprio funciona:** o Ampulheta (vídeo feito por código) usa thumbs no mesmo traço chapado do vídeo e fez 1,6 mi. A thumb **não precisa** imitar foto realista; precisa de pessoa grande, contraste e texto curto.
6. **Erros vistos nos fracos:** objeto sem gente em ambiente escuro, cena genérica sem foco e texto longo (5+ palavras).
**Regra do canal:** imagem da thumb gerada no **Google Flow** (nunca quadro do vídeo feito por código; decisão do usuário, 2026-11-25), feita **depois do vídeo pronto** + pessoa grande (⅓+) do lado direito + 1 a 4 palavras no lado esquerdo com uma palavra amarela + fundo dramático. Sempre fiel ao vídeo: a pergunta pode provocar, mas não pode prometer o que o vídeo não mostra.

## Teste A/B (Test & Compare no YouTube Studio)
- O Studio permite testar até 3 thumbnails (e, conforme a disponibilidade na conta, títulos) por vídeo. O vencedor é escolhido por tempo de exibição, não só por CTR. Verifique no Studio o que está disponível na conta antes de planejar.
- Sempre suba as 3 variantes do `packaging.md` quando o recurso estiver disponível.
- Registre o vencedor e o padrão em `experiments.md`.
