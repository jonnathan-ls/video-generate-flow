# Risco de monetização (YPP): o que derruba um canal com IA

Lido nas páginas oficiais em 2026-11-23. Gate automático (repete o próprio canal?): `python3 pipeline/validate/repeticao_check.py <pasta-do-video>`. Cópia de canal de fora: `originality_check.py`.
Vigia mensal do texto oficial: `python3 pipeline/research/policy_watch.py` (avisa se mudou).

## O que diz o YouTube (fonte, data)
| Regra | O que é | Fonte |
|---|---|---|
| **Conteúdo inautêntico** (nome desde 2025-07-15, antes "repetitivo") | vídeo que parece feito com modelo, ou que cansa quem assiste vários em sequência. Proibido: slideshow ou texto rolando com pouca narrativa; histórias no mesmo molde; IA a partir de modelos genéricos que dá impressão de produção em massa, sem visão própria do criador | [answer/1311392](https://support.google.com/youtube/answer/1311392?hl=en) |
| O que **é permitido** | mesma abertura e mesmo fecho, se o miolo de cada vídeo for diferente; série com personagens fixos, se cada vídeo tem história e foco próprios; usar IA para editar roteiro ou fazer visual de fundo, se o resultado mostra visão criativa | idem |
| **Conteúdo reutilizado** | material de terceiros sem comentário, mudança ou valor educativo relevante. Não conta: ler texto de site ou notícia, compilação, clipe sem narrativa. Vale mesmo com permissão do autor | idem |
| **Como revisam** | revisor humano olha: tema principal, vídeos mais vistos, mais novos, os que somam mais tempo de exibição, título/thumb/descrição e o "Sobre". A revisão se repete enquanto o canal monetiza | idem; [answer/72851](https://support.google.com/youtube/answer/72851?hl=en) |
| **Punição** | desliga a monetização do **canal inteiro**, retém receita por até 90 dias, pode encerrar a conta. Candidatura recusada: recurso em 21 dias, ou nova tentativa após 30 dias (90 dias da segunda vez). Criar outro canal para contornar pode encerrar todos | idem |
| **Inatividade** | 6 meses sem vídeo nem post → pode perder a monetização | answer/72851 |
| **Mudança marcada** | novos termos do YPP a partir de 2027-02-01; aceitar no Studio até 2027-01-31 | answer/72851 |
| Esclarecimento de jul/2026 | três tipos de inautêntico: genérico/repetitivo; perturbador ou chocante; persona de IA em tema sensível (cobertura de imprensa, não li o texto oficial novo) | [TechCrunch](https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/) |

## Checklist por vídeo (o gate cobre os itens com ✱)
1. ✱ Roteiro não repete trechos de outro vídeo do canal (exceto a vinheta e o fecho fixos).
2. ✱ Abertura diferente: a 1ª frase não segue o mesmo molde do vídeo anterior.
3. ✱ Título não usa a mesma fórmula dos últimos 3 vídeos.
4. Pesquisa própria com fontes (`sources.md`) e um ponto de vista que só este vídeo tem (a pergunta central).
5. Visual sincronizado ao texto e feito para este tema (não um banco de cenas trocando só a legenda).
6. Narração com intenção (pausas, ênfase); nada de "ler artigo".
7. Nenhum trecho de terceiros como peça central.

## Checklist do canal (revisão mensal, skill `canal` §5)
1. ✱ Estilo visual: nenhum estilo em mais de 3 vídeos seguidos sem variação de formato.
2. ✱ Ritmo: avisar se o canal publicar mais de 1 vídeo longo por dia (sinal de produção em massa).
3. Os 3 vídeos mais vistos e os 3 mais novos passariam na revisão humana? (é isso que o revisor abre).
4. "Sobre" e descrições dizem como o vídeo é feito (pesquisa, fontes), sem frase de aviso de IA.
5. Postou algo nos últimos 30 dias.
