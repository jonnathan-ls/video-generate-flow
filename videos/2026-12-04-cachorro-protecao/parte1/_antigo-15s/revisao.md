# Revisão — 15 s v3 (`2026-12-04-cachorro-protecao`)

- **Arquivo revisado:** `videos/2026-12-04-cachorro-protecao/15s/15s.mp4` (`1920×1080`, 30 fps, 450 quadros, `h264_nvenc`, `15,00 s`)
- **Backups preservados:** `15s/v1-estatico.mp4` (régua visual aprovada), `15s/v2-decupado.mp4` (rodada decupada anterior)
- **Quadro-capa:** `15s/quadro.jpg` (`t = 0.80 s`, `1920×1080`, 96 amostras)
- **Decupagem mantida:** `15s/decupagem.md` (7 planos, 6 cortes secos em meio-quadro, voz e mix preservados sem alteração de duração)
- **GPU confirmada no log:** `ANGLE (NVIDIA, Vulkan 1.4.312 (NVIDIA GeForce RTX 3060 Laptop GPU), NVIDIA)` — sem SwiftShader / sem `libx264`
- **Veredito final:** **APROVADO (PASS em todos os itens após 3 rodadas de stills + conferência final)**

## Histórico de rodadas visuais (antes do render final)
- **Rodada 1 (`r1_sbs_v1_vs_p1.jpg`, `r1_sheet.jpg`):** reconstrução de `dog_rigged_nor.jpg`/`dog_rigged_rough.jpg` com bleed de 28 px nas bordas UV, reescrita da silhueta humana com dobras/capuz/mãos/cabelo, fechamento simétrico da mandíbula no centro real `rawMidZ = +0.044`, reenquadramento de P2 (OTS) e P7 (macro). **Achados:** fundo da sala escureceu demais (paredes quase pretas), `smoothstep` invertido no shader impediu o manto escuro/coroa sable de atuar, boca em P7 ainda tinha fresta de ~4 mm e íris em P4 estava avermelhada.
- **Rodada 2 (`r2_sbs_v1_vs_p1.jpg`, `r2_sheet.jpg`):** restaurado balanço de parede/luz crepuscular do v1 (sem `frontLampLight`/`eyeAmberCatch` laranjas e com halo oculto no bake de GI), corrigidos todos os `smoothstep`, fechamento em `-0.37 rad`, íris castanho-escura fiel ao v1 e ângulo 3/4 de P1/P7. **Achados:** suavização Laplaciana sem solda espacial abriu fenda na costura UV sob a garganta em P4/P7, e o spot `ownerRim` (cone largo sem limite de distância) ainda vazava laranja sobre o rosto do cão em P4.
- **Rodada 3 + conferência (`final_sbs_v1_vs_p1.jpg`, `final_sheet.jpg`, `v1_vs_v3_mp4.jpg`, `cuts_check.jpg`):** solda espacial dos vértices antes do BFS/Laplaciano (eliminou 100% do vinco no queixo e da costura aberta), `ownerRim` limitado a `distance = 3,2 m` / `angle = 0,62`, brilho especular do focinho esculpido acalmado (`roughness: 0.44`, `clearcoat: 0.0`) e P1/P7 refinados com abajur em P1 e dono inteiro em P7 até `15,00 s`. **Resultado:** aprovado para render final de 450 quadros (`96 amostras`).

## Resultado por item (`reviewer.md`)

| Item | Resultado | Evidência medida / observação |
|---|---|---|
| **1. `render_check` — loudness** | **PASS** | `-15,6 LUFS` (alvo `-14 ±2 LUFS`) |
| **2. `render_check` — true peak** | **PASS** | `-1,4 dBTP` (máx. `-1,0 dBTP`) |
| **3. `render_check` — tela preta** | **PASS** | `[]` (0 ocorrências > 0,5 s) |
| **4. `render_check` — quadro congelado** | **PASS** | `[]` (0 trechos congelados > 3,0 s) |
| **5. `render_check` — silêncio** | **PASS** | `[]` (0 trechos < −45 dB > 1,5 s) |
| **6. `render_check` — duração** | **PASS** | `15,00 s` (esperado `15,00 s`, tolerância ±0,3 s) |
| **7. `fx_check` — eventos e sincronia (F1/F6/F11)** | **PASS** | `12 eventos em 15 s` (`48/min`), 0 erros e 0 avisos |
| **8. `fx_check` — voz inteligível (F7)** | **PASS** | Mediana voz/resto `12,8 dB` em 200–4000 Hz (mín. `10 dB`; janelas `< 10 dB`: `3,1%`) |
| **9. `fx_check` — respiros (F9/F10/F12)** | **PASS** | 1 respiro (`3,26–5,04 s`), maior trecho corrido `8,2 s` (máx. `45 s`), leito contínuo sem silêncio |
| **10. Mix em alto-falante de celular (`highpass=300 Hz`)** | **PASS** | Fala nítida sobre o leito (`19,1 dB` mediana palavra/resto em 300–4000 Hz, 36 palavras) |
| **11. 0–5 s confirmam título T21 e thumb sem som** | **PASS** | `P1` (`0,00–2,25 s`) abre idêntico à T21 e ao clima do `v1-estatico.mp4` (cão nítido à esquerda, porta/parede crepuscular fria, silhueta humana desfocada com halo âmbar à direita + abajur); `P2` (`2,25–4,98 s`) sustenta em OTS limpo com foco no halo |
| **12. Passe do tédio (trechos > 5 s sem evento visual)** | **PASS** | **0 trechos > 5 s** (maior plano = `2,85 s` em P7); 7 planos, 5 escalas distintas e 6 cortes secos limpos sem fantasma de obturador (`cena/_diag/cuts_check.jpg`) |
| **13. Correção dos 6 defeitos visuais vs. `v1-estatico.mp4`** | **PASS** | (1) Manto preto nas costas, máscara facial preta, coroa sable, micro-normal de pelo, sheen/SSS, olhos refrativos escuros e focinho esculpido; (2) gradação crepuscular fria com âmbar restrito ao halo/abajur; (3) P2 OTS só na borda esquerda; (4) P7 focinho inteiro com narina legível e boca fechada até `14,3 s`; (5) dono orgânico com capuz, dobras, mãos e cabelo fora de foco; (6) vinco no queixo eliminado por solda espacial + suavização Laplaciana |
| **14. Coerência de estilo (`fotorreal-codigo`)** | **PASS** | AgX linear, LightProbe L2 + PMREM local (assado sem halo laranja), SSGI + GTAO, bokeh Vogel 96 amostras, GPU Vulkan + `h264_nvenc` |

## Relatório honesto (o que ainda ficou distante do `v1-estatico.mp4`)
- A malha do modelo animado (`dog_rigged.glb`) tem um leve relevo estrutural de pelos no anel do pescoço e menor definição geométrica fina nas pálpebras que a fotogrametria estática do `v1`, visível em pausa no superclose frontal (`P4`).
- No `P1`, como o cão animado olha para o dono à direita (3/4 perfil direito), a face aparece um pouco mais lateral do que no `v1` (onde o cão olhava quase frontal à câmera).
- No `P4`, a sombra projetada no lado direito do focinho cria forte contraste dramático que escurece parcialmente a narina direita em close frontal.
