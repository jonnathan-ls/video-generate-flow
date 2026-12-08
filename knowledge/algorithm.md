# Como o YouTube distribui vídeos (modelo mental operacional)

> Status: base operacional. Nossos próprios dados (`knowledge/regras.md` e `knowledge/experimentos.md`) têm precedência (ref: Izmx3UVjNIc 0:59).

## O princípio
O sistema de recomendação não "promove canais": ele tenta prever **o que cada espectador vai assistir e ficar satisfeito**. Um vídeo ganha distribuição quando, para as pessoas a quem é mostrado, ele gera clique **e** tempo assistido **e** satisfação, de forma melhor que as alternativas.

## Superfícies de tráfego
| Superfície | O que pesa | Implicação |
|---|---|---|
| Início (home) | CTR + retenção + satisfação para aquele perfil | Embalagem forte, tema de interesse amplo dentro do nicho (ref: mOFJLBV0LbM 0:42, 3:50; EBMhiweVN2E 3:57) |
| Sugeridos (ao lado / depois de outro vídeo) | Relação com o vídeo atual, sessão continuada | Temas adjacentes a vídeos populares do nicho; telas finais (ref: SXN9SMLWLzw 115:20; EBMhiweVN2E 8:26) |
| Pesquisa | Relevância ao termo + desempenho | Título com termo buscado; útil para vídeos perenes (ref: CUft-1LV34Y 7:10, 9:02; SXN9SMLWLzw 40:11) |
| Feed de Shorts | % que assiste vs. desliza, replays, engajamento | Mesmo tema do longo, com vídeo relacionado (ref: Izmx3UVjNIc 5:32; usuário, 2026-11-23) |

## Sinais que controlamos
1. **CTR de impressões**: título + thumbnail. É relativo ao contexto: o CTR cai naturalmente quando o vídeo é mostrado a públicos mais frios. CTR caindo enquanto as impressões sobem pode ser bom sinal (ref: IHDJkJpYC90; 0TolBiTrUg4 26:51).
2. **Retenção**: % média assistida e a forma da curva. Os primeiros 30 s são o maior ponto de perda (ref: 5wvmDSMH9AM 14:05; TOHQXdCAo5k 9:22).
3. **Satisfação**: pesquisas, likes/dislikes, "não recomendar", retorno do espectador (ref: EBMhiweVN2E 8:26).
4. **Sessão**: o espectador continua no YouTube depois? Telas finais e playlists ajudam (ref: EBMhiweVN2E 8:26; SXN9SMLWLzw 115:20).

## Implicações para canal novo
- Os primeiros vídeos são testados com amostras pequenas. É normal ter poucas views; o que importa é a **tendência relativa** entre os nossos vídeos (ref: SXN9SMLWLzw 5:13; cF0wTWOQE1s 6:16).
- Constância cria mais oportunidades de teste; ela não é "recompensada" por si só (ref: oGjHGcmHin4 10:39; SXN9SMLWLzw 3:54).
- Um vídeo pode "pegar" semanas depois (tráfego de sugeridos ou pesquisa). Não apague vídeos fracos (ref: SXN9SMLWLzw 119:42).
- Mudar de nicho drasticamente confunde o público semente. Varie o ângulo, não o nicho (ref: ZGN_bxJXnmM 5:45; EBMhiweVN2E 12:11; BSx1r5kj_OE 13:46).
