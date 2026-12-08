# Baú de Templates de Outliers (Cross-Nicho)

> Origem: vídeo de referência `kpCOGP-U6jA` (ref: kpCOGP-U6jA; usuário, 2026-11-28 — em validação no experimento `E3` em `knowledge/experimentos.md`).
> Regra de modelagem (`knowledge/modeling.md`): extrair **apenas a estrutura**, nunca copiar palavras (usuário, 2026-11-19, 2026-12-02). Todo fato ou promessa precisa ser verdadeiro e cumprido no roteiro (ref: SXN9SMLWLzw 49:32; 5wvmDSMH9AM 3:46).

## Como alimentar o baú (sem ferramenta paga)
1. **Critérios de seleção de outlier (variante E3):** vídeo com `≥ 3×` a mediana dos 5 vídeos anteriores e 5 posteriores do próprio canal (ou `views > inscritos` em canal pequeno), `≥ 100 mil` views e publicado nos últimos `3–6 meses` (máx. 1–2 anos) (ref: kpCOGP-U6jA; BSx1r5kj_OE 6:35, 6:43). *(Nota: para recência no radar do canal vale a janela do usuário `7–120 d` em `rubrics/idea-scoring.md` e `> 14 d` em `BSx1r5kj_OE 5:06`.)*
2. **Garimpo cross-nicho em inglês e lista "Model Ten":** manter uma lista fixa de ~10 canais de outros nichos com formato parecido ("Model Ten") para extrair estruturas de vídeos outliers (ref: SXN9SMLWLzw 31:04), além do garimpo em nichos vizinhos (documentário, ciência, arqueologia, arquitetura, psicologia, mistérios reais) via `yt-dlp` ou feed de pesquisa (ref: kpCOGP-U6jA; usuário, 2026-11-28, E3).
3. **Formato de 3 linhas (extração):** (ref: kpCOGP-U6jA; cF0wTWOQE1s 1:31)
   - **Original:** título traduzido + fonte (canal / múltiplo / data).
   - **Template:** substituir elementos específicos por variáveis `[X]`, `[Y]`, `[Z]`.
   - **Aplicação ao canal:** testar no tema do vídeo atual e filtrar por `rubrics/packaging.md`.

## Templates de Título
Extrair templates diretamente de outliers reais garimpados pelo formato de 3 linhas acima (ref: kpCOGP-U6jA; cF0wTWOQE1s 1:31; SXN9SMLWLzw 31:04).

## Método "Frankenstein" de Embalagem (variante de teste E3)
Ao criar os 3 conceitos de thumbnail em `package` (ref: kpCOGP-U6jA; usuário, 2026-11-28, experimento E3):
1. **Camada Design (layout visual):** escolher a composição/enquadramento de 1 outlier visual validado (respeitando a regra do canal: imagem gerada no **Google Flow**, nunca quadro do vídeo por código — usuário, 2026-11-25; canto inferior direito livre para o tempo do vídeo).
2. **Camada Copy (texto curto):** escolher o padrão de texto (até 5 palavras — ref: 0TolBiTrUg4 17:04, 17:09; SXN9SMLWLzw 43:45) de **outro** outlier, complementando o título sem repeti-lo.
3. **Combinação no vídeo:** título (template A) + design de thumb (outlier B) + copy de thumb (outlier C) + estrutura narrativa validada (`research.md`).

## Regra de Portfólio (evitar máximo local)
- **Variante E3:** 70–80% dos vídeos usando estruturas/templates validados e 20–30% de risco criativo marcados em `experiments.md` (ref: kpCOGP-U6jA; usuário, 2026-11-28).
- **Referência Aprilynne:** 1 vídeo experimental a cada 5–6 vídeos comprovados (ref: 6YiBI17oICI 13:35).

## Outliers Reais Garimpados (Descoberta / Mistério Histórico — 2026-11-28)
Dados coletados via `yt-dlp` em `media/insumos/outliers-cemiterio/outliers.json` (múltiplo = views ÷ mediana recente do canal):
| Outlier real | Canal | Views | Múltiplo | Padrão extraído (título / thumb / gancho) |
|---|---|---|---|---|
| *The Discovery of King Richard III* (`zouFjgkE_4Y`) | Primal Space (3D faceless) | 7,21M | **3,14×** | Estacionamento à noite + fenda no asfalto revelando o subsolo + 3 palavras; abertura 48 s sem vinheta (escala → 1 pergunta → pista no estacionamento → promessa 3D) |
| *We Filmed Archeologists Opening A Hidden Burial Chamber* (`tn7ybEP6fSU`) | National Geographic | 4,40M | **15,52×** | Profundidade física na 1ª frase ("100 ft beneath...") + tensão de risco vs. descoberta imediata |
| *Uncovering the Secrets of New York City* (`MzB1WOJUenY`) | National Geographic | 4,96M | **17,49×** | Contraste cidade moderna vs. segredo oculto embaixo + revelação em camadas ("imagine se pudéssemos tirar o chão/água") |
| *The Forgotten City in the Middle of Brazil! (Fordlândia)* (`LCn0gAydBaw`) | Evandro-etc-br | 757k | **38,83×** | Lugar icônico + 2 palavras gigantes no topo (*CIDADE FANTASMA*); abertura de contraste ("sonho virou pesadelo") |
| *Very Sad! The Most Amazing Forgotten Cemetery* (`0kvMHeylGyI`) | Sidestep | 1,63M | **96,19×** | Palavra-ímã emocional ("cemitério esquecido") + descoberta em campo |
| *Cemitério de escravos* (`SwSZfnCH1NE`) | Cesgranrio | 240k | **748,7×** | Demanda comprovada em PT-BR no tema exato (Pretos Novos/RJ), mas sem arco investigativo nem estética 3D |
