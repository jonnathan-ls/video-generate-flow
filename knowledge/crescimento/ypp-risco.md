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
1. ✱ Roteiro não repete trechos de outro vídeo do canal (exceto a vinheta e o fecho fixos) (YouTube Help answer/1311392).
2. Pesquisa própria com fontes (`sources.md`), ganho de informação real e perspectiva humana do criador (2–3 reações rápidas antes do roteiro) (ref: SXN9SMLWLzw 49:32; Ao_wI27-U6s 13:34, 13:41; usuário, 2026-12-02, 2026-12-06).
3. **Variar estrutura narrativa entre vídeos:** não repetir sempre os mesmos blocos na mesma ordem, duração e fecho (evita parecer template em detecção de escala — ref: Ao_wI27-U6s 2:44, 10:46, 11:06; YouTube Help answer/1311392).
4. Visual sincronizado ao texto e feito para este tema (não um banco de cenas trocando só a legenda) (usuário, 2026-11-19, 2026-11-28; YouTube Help answer/1311392).
5. Narração com intenção (pausas, ênfase); nada de "ler artigo" (YouTube Help answer/1311392).
6. Nenhum trecho de terceiros como peça central e guardar provas do processo (fontes, roteiro, código de cenas) para eventual recurso (YouTube Help answer/1311392; ref: Ao_wI27-U6s 13:02).

## Checklist do canal (revisão mensal, skill `canal` §5)
1. Os 3 vídeos mais vistos e os 3 mais novos passariam na revisão humana? (é isso que o revisor abre; YouTube Help answer/1311392, answer/72851).
2. **Grade variada:** formatos de thumbnail e padrões de título variam entre vídeos (não repetir o mesmo molde na maioria dos uploads nem clonar o próprio vídeo mais visto como fórmula fixa — ref: Ao_wI27-U6s 6:50, 12:01, 12:22, 12:43).
3. Descrição "Sobre" do canal detalhada e autoral, explicando o diferencial real (ref: Ao_wI27-U6s 12:29; YouTube Help answer/1311392).
4. Postou algo nos últimos 6 meses (regra oficial de inatividade YPP; YouTube Help answer/72851).
