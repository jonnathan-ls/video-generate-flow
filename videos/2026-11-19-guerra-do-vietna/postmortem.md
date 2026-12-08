# Post-mortem v0 (Checkpoint ~5 dias) — Guerra do Vietnã (`4pRRuWLEJVQ`)

- **Data:** 2026-11-29 (5 dias e 6 horas após publicação em 24/11 09:00).
- **Status:** preliminar (v1 em 7d = `2026-12-01`; final em 28d = `2026-12-22`).
- **Atenção estatística:** 1º vídeo do canal, amostra pequena (`92` views no longo, `2.161` impressões). Todas as conclusões abaixo são **hipóteses** até confirmação em ≥ 2 vídeos (`canal` §4).
- **Dados completos:** `metrics.md` (fonte: YouTube Studio, leitura direta 2026-11-29).

---

## 1. Comparação com as hipóteses de `structure.md`
| Métrica | Previsão (`structure.md`) | Real (5 dias) | Leitura |
|---|---|---|---|
| CTR | `4% a 6%` (< 3% = falha) | **`1,4%`** (geral) · **`11,1%`** Navegação · **`18,8%`** Pesquisa · **`1,2%`** Sugeridos | **Abaixo no agregado**, mas explicado por `98,3%` das impressões terem ido para Sugeridos frios/desalinhados |
| Retenção aos 30 s | `65% a 75%` | **`72,9%`** (em `0:29`) | **Dentro da meta** — abertura em Saigon segurou bem até 0:29 |
| % média assistida (AVP) | `35% a 42%` | **`42,4%`** (`4:59` de `11:47`) | **No teto/acima da meta** (vídeo final ficou em `11:47`, não `22 min`) |
| Inscritos / 1.000 views | `3 a 5` | `+2` em `92` views (~`21,7`/1.000) | Positivo, mas amostra pequena demais para cravar taxa |

---

## 2. Diagnóstico pela árvore (`canal` §4)

### Passo 1 e 2 — Impressões (`2.161`) e CTR (`1,4%`)
- O YouTube testou o vídeo (`2.161` impressões), porém **`2.125` (`98,3%`) vieram de Vídeos Sugeridos**, e 4 dos 5 vídeos hospedeiros no topo eram **fora do nicho de documentário histórico** (política sensacionalista, filme dublado, vlog de viagem, lendas em espanhol).
- Onde o vídeo encontrou público com intenção ou contexto certo, converteu muito bem: **Pesquisa `18,8%` CTR (`6:00` AVD)** e **Navegação `11,1%` CTR**.
- **Decisão:** **NÃO** trocar thumbnail nem título agora — o **Testar e comparar** (3 variantes) ainda está rodando (`9 dias e 5 horas` restantes). Esperar o teste encerrar e acompanhar se o algoritmo calibra o público com o 2º vídeo longo.

### Passo 3 e 4 — Curva de Retenção (onde perdeu e onde segurou)
- **Intro (0:00–0:29):** `72,9%` ainda assistindo (ótimo).
- **Queda #1 (`0:29 → 1:04`, `-17,0 pp`: `72,9% → 55,9%`):** maior perda do vídeo. Cruzando com `legenda.pt-BR.srt`:
  1. Há **`8,6 s` sem fala (`0:20,9 → 0:29,5`)** na transição/vinheta (`VIN.mp4`) logo após a cena de Saigon.
  2. Em `0:59–1:03`, o roteiro diz literalmente ***"Vamos lê-lo no fim deste vídeo. Para entender a resposta, é preciso saber como essa guerra começou"*** — empurrando explicitamente a promessa do título (*"o que o Brasil respondeu aos EUA?"*) para o final e voltando para 1945. Parte do público interpreta como enrolação e sai ali.
- **Platô #1 (`1:04 → 3:13`, `-1,7 pp` em 2 min 09 s: `55,9% → 54,2% → 54,2%`):** retenção praticamente reta! O re-hook do ataque de Tonkin (`1:08`) seguido de narrativa enxuta com números concretos (500 mil, 15 mil, 78%, Dien Bien Phu, Genebra, 685→16 mil) segurou quase 100% de quem passou do 1º minuto.
- **Queda #2 (`6:33 → 7:44`, `-8,5 pp`: `42,4% → 33,9%`):** segunda maior perda, no miolo (~55–65% do vídeo). Na legenda há duas pausas longas seguidas (`3,7 s` em `6:42` após *"Guarde esse número"* e `5,5 s` em `7:26` no cartão de capítulo `CP3.mp4` *"Os Estados Unidos perdem o apoio em casa"*), somadas à troca abrupta de frente (Gallup → Le Duan → Tet → Cronkite) sem micro-gancho amarrando o bloco.
- **Platô #2 + Fecho (`8:48 → 11:04`, `30,5% → 30,5% → 28,8%`):** quem chegou ao último terço ficou até o payoff do documento brasileiro (`10:14–11:46`). A entrega final funcionou.

### Passo 5 — Dispositivos e Tela Final
- **`86,0%` do tempo de exibição do longo foi na TV** (covisualização `1,47`). Documentário low-poly tem consumo forte de sala/TV — reforça priorizar legibilidade grande, ritmo limpo e áudio confortável.
- **Telas finais: `0` exibidas / `0` cliques.** Como o 2º vídeo longo (*Cemitério em Salvador*) já foi publicado em 29/11, vale adicionar tela final no Vietnã apontando para ele (aumenta tempo de sessão do canal).

### Passo 6 — Shorts (`E2` parcial)
- **3.092 views (`1.614` intencionais), `+7` inscritos (78% dos inscritos do canal!), `102` likes (`100%` positivos), e `5` views diretas no longo com `6:56` de duração média (59% do vídeo — a melhor retenção de todas as origens).**
- **Público casual subiu de `0%` (SH1) → `15%` (SH2) → `26%` (SH3):** os Shorts começaram a criar retorno recorrente no feed.
- **Contraste útil entre os 3 Shorts:**
  - `SH2` (Tonkin, `1:00`) teve o melhor gancho (**`65,5%` ficaram**, acima da meta de 60% — quadro 0 forte: navio à noite com holofote + premissa intrigante), mas perdeu retenção no corpo (`47%`, `38,8%` aos 30 s).
  - `SH1` (Pedido ao Brasil, `0:49`) perdeu no quadro 0 (`54,7%` ficaram), mas teve **retenção excelente no corpo (`74%`, `0:36` de `0:49`)**.
  - **Síntese para próximos Shorts:** combinar abertura visual/frase imediata no padrão SH2 (≥ 65% ficam) com corpo curto de ~45–50 s no ritmo do SH1 (≥ 70% assistidos).

---

## 3. Lições (hipóteses para testar nos próximos vídeos)
1. **Sem vinheta longa no 1º minuto e sem "adiar" explicitamente a promessa:** eliminar pausas/vinhetas > 2 s no início e nunca dizer *"vamos ver a resposta no fim do vídeo"* — em vez disso, entregar uma pista concreta da resposta já no 1º minuto e abrir a pergunta do *porquê* (`0:29–1:04` perdeu `-17,0 pp`).
2. **Cortar pausas mortas no miolo e amarrar cartões de capítulo com re-hook:** pausas de 4–6 s + cartão sem tensão antes (como em `6:42` e `7:26`, `-8,5 pp`) drenam retenção na zona de fadiga (55–65%). Cartão curto (`1,5–2,5 s`) com pergunta aberta antes.
3. **Shorts derivados funcionam como motor de descoberta e tráfego quente para o longo:** trouxeram `7` de `9` inscritos e as views de maior retenção do longo (`6:56`). Nos próximos, mirar `45–50 s` combinando quadro 0 de alto impacto (SH2) + corpo enxuto (SH1).

---

## 4. Próximas ações
- [ ] **Ação imediata (usuário aprova / faz no Studio):** adicionar **Tela Final** no vídeo do Vietnã (`4pRRuWLEJVQ`) apontando para o novo vídeo longo (*Cemitério em Salvador*).
- [ ] **Aguardar** o fim do Teste A/B de miniaturas (~9 dias) sem mexer na embalagem.
- [ ] **Checkpoint 7d (`2026-12-01`):** atualizar `metrics.md` e fechar `postmortem.md` v1 (e conferir se Momentos-chave liberaram ao passar de 100 views).
- [ ] **Checkpoint 28d (`2026-12-22`):** fechar post-mortem final e promover/revogar hipóteses em `learnings.md`.
