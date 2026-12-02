---
name: package
description: Gera títulos e thumbnails (embalagem) para um vídeo selecionado e pede a escolha do usuário.
argument-hint: "<canal>/<id-do-video>"
---

## Como fazer
Siga a referência abaixo para `channels/$ARGUMENTS/`. Gate: `python3 pipeline/validate/status_gate.py channels/$ARGUMENTS --to packaged` após registrar a escolha do usuário.

## Referência: packaging
**Status:** `researched` → `packaged` · **Usuário:** escolhe título e thumbnail

## Leitura obrigatória
`research.md` (hipóteses de embalagem), `knowledge/packaging.md`, `knowledge/outlier-templates.md` (baú cross-nicho, experimento E3), `rubrics/packaging.md`, `learnings.md` (regras e caderno).

**Thumbnail proibida:** rosto realista de pessoa real feito por IA, foto de vítima, sangue. Texto até 4 palavras, complementando o título.

## Passos
1. Escrever a **promessa central** em 1 frase: "Depois de assistir, você vai <saber/ver/entender> <X>".
2. Escrever o **desejo/emoção** dominante: curiosidade, medo de perder, ganho, surpresa, indignação, admiração.
3. Gerar **15 títulos** usando pelo menos 5 estruturas diferentes de `knowledge/packaging.md` **e pelo menos 3 variantes derivadas de templates cross-nicho em `knowledge/outlier-templates.md`** (experimento E3). Cada título deve ter ≤ 60 caracteres (ideal 40–55) e entregar o assunto nas primeiras 4–5 palavras.
   **Régua dos estouros (2026-12-01, `knowledge/referencias/estouros/diagnostico.md` e `knowledge/referencias/aprilynne/principios.md` §2):** (a) **âncora histórica inequívoca** (época, guerra, figura ou lugar conhecido) — palavra solta de noticiário ("EUA", "Brasil", "estacionamento") manda o vídeo para Sugeridos fora do nicho (Vietnã: 98% das impressões em Sugeridos, CTR 1,2%; 4 de 5 vídeos hospedeiros fora de história); (b) **duas partes** "âncora: virada" (52% dos 113 estouros); (c) **um número ou contraste factual** que esteja no `sources.md` (33% usam número) — a maior estaca do roteiro vai para o título, não fica de fora; (d) desperta curiosidade, medo ou contraste, não descreve; (e) ao menos 3 dos 15 com 1 palavra em CAIXA ALTA (49% dos estouros usam; 70% do top 20; o validador barra mais de 1 e a Aprilynne desaconselha título todo em maiúsculas) para o teste A/B.
   **Acréscimos (Aprilynne, `knowledge/referencias/aprilynne/tecnicas-por-area.md` §2, 2026-12-02):** (f) ao menos 2 dos 15 em **contraste de opostos** (Ti3); (g) palavras de impacto tiradas dos títulos de história que estouraram (proibido, secreto, último…), usadas como banco, não como enfeite (Ti5); (h) canal pequeno precisa mostrar por que confiar: título ou thumb carrega uma **prova verificável** (documento, data, número do `sources.md`) (Ti8).
4. Rodar `python3 pipeline/validate/packaging_check.py <pasta>`, que barra comprimento, caixa alta excessiva, palavras proibidas e **título ≥ 70% parecido com um título de referência do `research.md`**. Do título de referência só se aproveita o **padrão** (estrutura e tamanho), nunca as palavras (`knowledge/modeling.md`).
5. Pontuar todos os títulos com a rubrica. Selecionar os 3 melhores.
6. Criar **3 conceitos de thumbnail** (Aprilynne §3: cada um num arquétipo psicológico diferente e com uma pergunta própria, independente do título; no máximo 3 elementos; passa nos 4 testes: barra lateral de sugeridos, feed, olhada de 2 s e TV — 86% do nosso tempo assistido é na TV), cada um com: elemento focal único, emoção, até 4 palavras de texto que **complementam** o título (nunca repetem), cores de contraste com a paleta, composição (regra dos terços / foco à direita para não colidir com o timestamp). Incluir pelo menos 1 variante no **método Frankenstein em 2 camadas** (`knowledge/outlier-templates.md`: design/composição de um outlier visual + copy curta de outro outlier, respeitando as regras do canal).
   **Antes e dentro dos conceitos (Aprilynne §3, `tecnicas-por-area.md`, 2026-12-02):**
   - Primeiro **10–15 esboços em texto**, cada um com a referência e o **mecanismo** dela (que pergunta e que emoção causa); só então os 3 conceitos (Th12).
   - Cada conceito declara a sua **para-rolagem** (perigo, número grande, rosto 3D com emoção, cor viva), 1–2 no máximo, dentro do limite de 3 elementos (Th3), e **um apoio familiar** que o brasileiro reconhece (bandeira, uniforme, lugar famoso) (Th4).
   - **Prova real com fonte** como elemento quando couber: manchete, telegrama, frase do processo (Th14).
   - **Caminho do olhar** escrito: 1º foco → 2º → texto; se não fecha em 3 passos, simplificar (Th6).
   - **3 contrastes** entre foco e fundo: luminosidade, saturação e matiz (Th8).
   - **Teste do nicho:** montar a thumb entre 8 thumbs reais de história do momento; ela precisa se destacar (Th9).
7. **Só depois do vídeo pronto** (na embalagem, antes do vídeo, só o título é escolhido; os conceitos ficam em texto). Gerar a imagem base **sempre no Google Flow**, nunca a partir de quadro renderizado do vídeo; código só compõe o texto. Formato em 1280x720. Pessoa de foto de arquivo: `pipeline/tools/recorte.py` (BEN2) tira o fundo e `rostos.py` dá a posição do rosto para o enquadramento (`pipeline/tools/README.md`). Validar a legibilidade reduzindo para 160x90 (`packaging_check.py --thumbs`).
8. Montar o **par título + thumbnail**: thumbnail e título devem contar a história juntos; testar a frase "vejo a thumb + leio o título → entendo o que ganho e fico curioso?".
9. Apresentar ao usuário: 3 títulos finalistas + 3 thumbnails (imagens), com a recomendação de par. Registrar a escolha em `packaging.md` (`ESCOLHA_USUARIO:`). Os 2 outros conceitos ficam como variantes para o *Test & Compare*.

## Saída `packaging.md`
Promessa, emoção, 15 títulos com nota, 3 finalistas, 3 conceitos (descrição + caminho das imagens), escolha do usuário, variantes A/B.

Formato obrigatório (lido pelo validador):
```
## Títulos
- T01: <título>        ← um por linha, numerado T01..T15
...
ESCOLHA_USUARIO: "<título escolhido> + <thumb escolhida>"
```
Thumbnails ficam em `<pasta-do-vídeo>/thumbs/` (A.jpg, B.jpg, C.jpg). Valide com `packaging_check.py <pasta> --thumbs`.

## Definition of Done
- [ ] 15 títulos, ≥ 5 estruturas, todos aprovados no `packaging_check.py`.
- [ ] Nota dos finalistas ≥ mínima da rubrica.
- [ ] 3 thumbnails em 1280x720, < 2 MB, legíveis em 160x90.
- [ ] `ESCOLHA_USUARIO:` preenchida a partir do chat.

## Erros comuns → ação
| Erro | Ação |
|---|---|
| Título clickbait que o vídeo não cumpre | Reescrever: a promessa precisa ser entregue no roteiro (o reviewer confere) |
| Texto da thumb repete o título | Trocar por um complemento (número, reação, pergunta) |
| Thumb poluída | Reduzir a 1 foco + no máximo 2 apoios |
| Pessoa real gerada por IA de forma realista | Evitar; se indispensável, aplicar R14 |
