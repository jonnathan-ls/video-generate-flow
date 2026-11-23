# Vídeo do Vietnã inteiro em Low-Poly: medição e passagem entre sessões

## Sessão 1 (2026-11-22, 21:20–21:30): leitura e decisões
- Limite de 5 h: 18% no fim (janela renova 02:00 de 23/11, horário local). Contexto: 84% só com a leitura (o kit `low-poly.md` tem 115 KB, ~30 mil tokens). **Lição:** a sessão que lê o kit inteiro deve fazer no máximo 1–2 blocos; leia o kit primeiro e quase nada além disso (ANC.js por partes, só o que precisar).

### Apurado (não refazer)
- **Voz do clipe de Saigon (`lab/bakeoff-saigon/narracao.wav`) é `pm_santa`**, mesma do roteiro: timbre medido (distância espectral 0,58 contra pm_santa; 2,84 contra pm_alex; tom mediano 137 Hz contra 136 Hz do voz12b). Diferença: ritmo ~velocidade 1,0 (15,0 s) contra 0,84 do roteiro. **Decisão: manter o clipe de 15 s como está.**
- `voz12b/` cobre o roteiro inteiro (parágrafos 0–35, 616 s, pm_santa, velocidade **0,84**). Tempos por parágrafo em `voz12b/manifest.json`; palavras em `voz12b/words.json`. Não precisa gerar voz para os blocos.
- A âncora (`ancora.mp4`) tem 59,5 s e cobre voz12b 0–59,5 s (parágrafo 4 começa em 60,311).
- Ponte do gancho (voz a gerar com `pm_santa --speed 0.84` para casar com o roteiro): **"Foi assim que a guerra acabou. Mas esta história começa quase dez anos antes."** (abril de 1975 → dezembro de 1965 = 9 anos e 4 meses: "quase dez").
  - Visual da ponte (~5 s, cena nova `PNT` em `studio/lowpoly/scenes/`): telhados de Saigon do alto, câmera sobe para as nuvens enquanto um contador de ano rola de 1975 para 1965; sai na nuvem, que casa com o começo da âncora (mar).

### Plano de blocos (cortes no meio das pausas entre parágrafos, para a voz emendar)
| Bloco | Parágrafos | Voz (s, voz12b) | Conteúdo |
|---|---|---|---|
| B01 | 4–7 | 59,5–122,5 | França desembarca 1946, usina de Hanói, EUA pagam 78%, dominó, Dien Bien Phu, Genebra |
| B02 | 8–11 | 122,5–191,6 | eleições não acontecem/Diem, 685 → 16 mil assessores, Hue e o monge, golpe contra Diem |
| B03 | 12–14 | 191,6–250,6 | Tonkin, resolução 416×0 e 88×2, estudo da NSA |
| B04 | 15–18 | 250,6–314,3 | Brasil 1964 e a carta, Rolling Thunder, Da Nang, 75→125 mil, 543 mil |
| B05 | 19–22 | 314,3–382,4 | herbicidas, Gallup 24%, Le Duan, Tet |
| B06 | 23–26 | 382,4–455,8 | Cronkite, 53%, My Lai, Johnson desiste, Brasil 1968/AI-5, Nixon, Kent State |
| B07 | 27–30 | 455,8–529,0 | Documentos do Pentágono, B-52, Paris, Saigon 1975, mortos |
| B08 | 31–35 | 529,0–616,1 | o memorando, Castelo Branco, República Dominicana, café e remédios, fecho |

`previa_1.mp4` = Saigon 15 s + ponte + âncora + B01 + B02 (≈ 3,6 min).

| Bloco | Início | Fim | Tempo | Limite 5 h (antes → depois) |
|---|---|---|---|---|
| leitura | 21:20 | 21:30 | ~10 min | ? → 18% |
