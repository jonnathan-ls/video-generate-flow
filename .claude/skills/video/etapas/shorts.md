# Etapa: Shorts (obrigatória em todo longo)

Por quê: o vídeo do cemitério fechou sem Shorts porque o fluxo não tinha esta etapa (2026-11-30). Shorts formam público para o longo (usuário, 2026-11-23; `knowledge/shorts.md`). O vídeo **não fecha** (etapa Fechamento) sem os 3 Shorts enviados e ligados ao longo.

Mesma régua do longo: roteiro com estrutura, fonte em toda frase, revisão independente, aprovação do usuário e gates. Short não é "versão curta"; é um roteiro próprio.

## Quando
- Começa quando o filme longo foi aprovado pelo usuário (etapa Revisão do usuário). Pode começar antes, se o roteiro do longo já estiver aprovado.
- O Short-trailer sai **antes** do longo; os outros 2, depois (usuário, 2026-11-23). Se o longo já saiu, os 3 saem depois, espaçados.

## Passos (pasta `shorts/` dentro da pasta do vídeo)
**Leia antes:** `packaging.md` (título e thumb do longo, para que o Short honre a mesma promessa/público e exiba a thumb final na chamada — ref: Izmx3UVjNIc 5:32; 5zu8s38ZwtQ 0:47), seção "Público" do `brief.md` (persona — ref: iUNQyMGAx8s 11:57), `research.md` (lacunas e comentários), `structure.md`, `script.md`, `sources.md` e o estilo/`1ª parte` aprovada do longo (mesma identidade visual — ref: 1S0mNJ9Mskc 5:14; PIjeg7mAF4g 23:53; usuário, 2026-12-05).
1. **Escolher 3 momentos** a partir de `structure.md` §Shorts derivados e do `script.md`. Cada um é uma história diferente, com gancho próprio (regra anti-inautêntico: nunca mesmo gancho, mesmas cenas na mesma ordem ou mesma frase, fora a chamada final; usuário, 2026-11-23).
2. **Originalidade:** buscar cada ângulo no YouTube (Shorts, `type=video`, `videoDuration=short`, via `pipeline/research/ytapi.py call("search", ...)`). Ângulo que já tem Short com a mesma narrativa: trocar o ângulo ou a entrada (usuário, 2026-12-02). Registrar o que achou em `shorts.md` (coluna "Já existe").
3. **Roteiro** `SH<n>-<slug>.md`, 30–50 s, ≤ 130 palavras narradas (usuário, 2026-11-23):
   - Mini beat sheet: gancho imediato no quadro 0 (cena concreta entendível sem som nos 0–5 s, ritmo visual intenso ≤ 2 s — ref: eRWyf-oDdCI 4:32; TOHQXdCAo5k 9:22; 5zu8s38ZwtQ 0:47) → pagamento → pergunta que o longo responde (usuário, 2026-11-23) → chamada curta falada ("… está no vídeo completo") com a thumb final do longo na tela (ref: knowledge/shorts.md; o4yf_v6vBDA 13:15). Aparar toda fração ociosa ou momento sem graça (ref: PIjeg7mAF4g 5:01; 5wvmDSMH9AM 15:19).
   - Marcações `[CENA NN | mm:ss | visual: ... | fontes: Fn]` curtas, com a frase que dispara cada ação visual (mesmo formato do longo).
   - Todo fato com `Fn` de `../sources.md`. Fato novo: entra primeiro em `sources.md` com URL, data e trecho.
   - Tom de documentário (passado, sem voz de repórter — usuário, 2026-11-24); estimativa sempre com "podem ser"/"cerca de".
4. **Gate de texto:** `python3 pipeline/validate/script_check.py shorts/SH<n>-<slug>.md` (palavras, slop, frases proibidas, fontes — usuário, 2026-11-23, 2026-11-24).
5. **Revisão independente:** `reviewer` faz fact-check de cada frase contra `sources.md` e dá a rubrica `script-short` (`rubrics/roteiro.md`) em `shorts/review.md` (usuário, 2026-12-02). Pendência aberta = não segue.
6. **Aprovação do usuário:** página do app com os 3 roteiros (gancho, quadro 0 descrito, texto, de onde vem cada fato); `approval.md` do vídeo ganha `APROVADO_SHORTS: sim` + citação literal.
7. **Produção** (`producer`, um Short por vez na GPU): cenas do longo reenquadradas na vertical (`cenas/_motor/lib/short.js` `shortCut`, `render.mjs --w 1080 --h 1920`); voz (skill `audio` §Voz); mix do Short (`knowledge/shorts.md` §Som); legenda queimada (skill `legenda`); montagem `cenas/_motor/short.sh <ID> <fatias>`.
8. **Gates:** `render_check.py` e `fx_check` em cada Short; quadros de conferência `shorts/quadros_SH<n>.jpg`.
9. **Embalagem:** título curto e curioso pela cena concreta (ref: cF0wTWOQE1s 0:35, 4:39; eRWyf-oDdCI 2:47) + capa 1080×1920 cujo texto complementa o título sem repeti-lo (`shorts/embalagem.md`; ref: 0TolBiTrUg4 17:04).
10. **Upload privado** (skill `publicar` §Short): capa própria, sem `.srt`, **vídeo relacionado = o longo**. Agendamento só com aprovação (segurança).

## Aprilynne (`tecnicas-por-area.md` §8)
- **Shorts × longos:** a revisão mensal (skill `canal` §5) compara a CTR dos longos com e sem Shorts recentes; se os Shorts derrubarem a CTR, o ritmo de 3 por longo é revisto com o usuário (ref: Izmx3UVjNIc 2:40, 4:04, 5:32). Hoje 7 dos 9 inscritos vieram de Shorts, então seguem.
- **Short de reativação:** longo parado no checkpoint de 28 dias ganha 1 Short novo, com o longo como vídeo relacionado (mesma régua desta etapa) (ref: SXN9SMLWLzw 120:53).

## Pronto quando
`shorts/shorts.md` tem os 3 Shorts com: quando sai, gancho, pagamento, pergunta que puxa o longo, cenas, fontes, nota da rubrica, link do privado e vídeo relacionado ligado.
