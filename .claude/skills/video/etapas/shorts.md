# Etapa: Shorts (obrigatória em todo longo)

Por quê: o vídeo do cemitério fechou sem Shorts porque o fluxo não tinha esta etapa (2026-11-30). Shorts formam público para o longo (`knowledge/shorts.md` §Estratégia funil). O vídeo **não fecha** (etapa Fechamento) sem os 3 Shorts enviados e ligados ao longo.

Mesma régua do longo: roteiro com estrutura, fonte em toda frase, revisão independente, aprovação do usuário, cena própria e gates. Short não é "versão curta"; é um roteiro próprio.

## Quando
- Começa quando o filme longo foi aprovado pelo usuário (etapa Revisão do usuário). Pode começar antes, se o roteiro do longo já estiver aprovado.
- O Short-trailer sai 1–2 dias **antes** do longo; os outros 2, 1–5 dias depois (`knowledge/shorts.md` §5). Se o longo já saiu, os 3 saem depois, espaçados.

## Passos (pasta `shorts/` dentro da pasta do vídeo)
1. **Escolher 3 momentos** a partir de `structure.md` §Shorts derivados e do `script.md`. Cada um é uma história diferente, com gancho próprio (regra anti-inautêntico: nunca mesmo gancho, mesmas cenas na mesma ordem ou mesma frase, fora a chamada final).
2. **Originalidade:** buscar cada ângulo no YouTube (Shorts, `type=video`, `videoDuration=short`, via `pipeline/research/ytapi.py call("search", ...)`). Ângulo que já tem Short com a mesma narrativa: trocar o ângulo ou a entrada. Registrar o que achou em `shorts.md` (coluna "Já existe").
3. **Roteiro** `SH<n>-<slug>.md`, 30–50 s, ≤ 130 palavras narradas:
   - Mini beat sheet: gancho (0–1,5 s, o fato mais inesperado, sem contexto) → obstáculo → virada → pagamento → pergunta que o longo responde → chamada curta falada ("… está no vídeo completo") com a thumb do longo na tela.
   - Marcações `[CENA NN | mm:ss | visual: ... | fontes: Fn]` a cada ≤ 3 s, com a frase que dispara cada ação visual (mesmo formato do longo).
   - Todo fato com `Fn` de `../sources.md`. Fato novo: entra primeiro em `sources.md` com URL, data e trecho.
   - Tom de documentário (passado, sem voz de repórter); estimativa sempre com "podem ser"/"cerca de".
   - Pelo menos 1 cena **nova** por Short (marcar `[NOVA]` na cena), feita só para ele.
4. **Gate de texto:** `python3 pipeline/validate/script_check.py shorts/SH<n>-<slug>.md` (palavras, cenas ≤ 3 s, slop, frases proibidas, fontes).
5. **Revisão independente:** `reviewer` faz fact-check de cada frase contra `sources.md` e dá a rubrica `script-short` (`rubrics/roteiro.md`) em `shorts/review.md`. Pendência aberta = não segue.
6. **Aprovação do usuário:** página do app com os 3 roteiros (gancho, quadro 0 descrito, texto, de onde vem cada fato); `approval.md` do vídeo ganha `APROVADO_SHORTS: sim` + citação literal.
7. **Produção** (`producer`, um Short por vez na GPU): cena nova + cenas do longo reenquadradas na vertical (`cenas/_motor/lib/short.js` `shortCut`, `render.mjs --w 1080 --h 1920`); voz (skill `audio` §Voz); mix do Short (`knowledge/shorts.md` §Som); legenda queimada (skill `legenda`); montagem `cenas/_motor/short.sh <ID> <fatias>`.
8. **Gates:** `render_check.py` e `fx_check` em cada Short; quadros de conferência `shorts/quadros_SH<n>.jpg`. Quadro 0 forte (dado do Vietnã: o Short de quadro 0 mais visual reteve 65,5 % contra 54,7 %; `learnings.md` M4).
9. **Embalagem:** título curto e curioso + capa 1080×1920 (`shorts/embalagem.md`).
10. **Upload privado** (skill `publicar` §Short): capa própria, sem `.srt`, **vídeo relacionado = o longo**. Agendamento só com aprovação.

## Aprilynne (`tecnicas-por-area.md` §7, 2026-12-02)
- **Shorts × longos (S1):** a revisão mensal (skill `canal` §5) compara a CTR dos longos com e sem Shorts recentes; se os Shorts derrubarem a CTR, o ritmo de 3 por longo é revisto com o usuário. Hoje 7 dos 9 inscritos vieram de Shorts, então seguem.
- **Short de reativação (S2):** longo parado no checkpoint de 28 dias ganha 1 Short novo, com o longo como vídeo relacionado (mesma régua desta etapa).

## Pronto quando
`shorts/shorts.md` tem os 3 Shorts com: quando sai, gancho, pagamento, pergunta que puxa o longo, cenas (com a nova), fontes, nota da rubrica, link do privado e vídeo relacionado ligado.
