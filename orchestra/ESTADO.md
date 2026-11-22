# Estado para retomar (2026-11-22, fim da tarde)

Leia este arquivo, `CLAUDE.md` e `protocols/film-production.md`. Nada mais por padrão.

## Mudança de rumo (decisão do usuário, 2026-11-22)
- Em 3 dias só 1 dos 10 lotes ficou pronto. O caminho de cena feita à mão com revisão por cena foi trocado pelo **molde do vídeo inteiro** (`protocols/film-production.md`): roteiro → voz → `beats_*.txt` (uma linha por tomada, escrita pelo Opus) → `film_compile.py` → `film_render.sh` → `filme.mp4`.
- Vídeo do Vietnã cortado para ~9,5 min: `script_12min.md` (gancho: pedido de tropas + promessa do documento + "o ataque que nunca aconteceu").
- Padrão visual novo (R18): câmera sempre andando, transição deslizando, recortes que deslizam; nada de pessoa andando de perto.
- `mistakes.md` virou lista de princípios gerais; o histórico detalhado está em `channels/pt-br-historia/_historico/`.

## Arquivos do vídeo curto
- Roteiro `channels/pt-br-historia/videos/2026-11-19-guerra-do-vietna/script_12min.md`; tomadas `beats_12min.txt`.
- Voz `media/pt-br-historia/vietna/voz12/` (narration.wav, manifest.json, words.json).
- Saída v2 (ambiente vivo, dissolução, capítulos, voz 0,84 com pausa 1,3 s): `media/pt-br-historia/vietna/film12b/` (`filme.mp4`, 10 min 30 s). Voz em `voz12b/`. Revisão por folhas: `pipeline/validate/beat_sheet.py`.
- Imagens novas do Flow: pedidos em `lab/flow12/`; instaladas como `studio/remotion/public/vietna/m_*.jpg` (fundos) e `c_*.png` (recortes).

## Tempos medidos (2026-11-22)
- Voz Kokoro, 9,4 min de áudio: 127 s. Alinhamento por palavra (CPU): 215 s.
- Render de 2 cenas (~30 s de vídeo) na GPU com mixagem: 23–32 s.
- Flow Agent: lote de 15 imagens em 175 s. O lote de 16 falhou na etapa de associar imagem à cena; dividido em 2×8.

## Pendências antes de publicar
- R13: termos comerciais do Flow. Fontes do roteiro curto: todas as frases vêm do roteiro aprovado (`sources.md`), mas o fact-check do texto cortado ainda não foi refeito.
- Thumbnail e título já aprovados (packaging.md).

## 2026-11-22 (noite): colagem encerrada, referências e próximo teste
- Molde da colagem v1 (nota 5) e v2 ("PowerPoint") reprovados → teto registrado em `mistakes.md` 7e–7g. Não iterar mais (R8).
- Referências: `knowledge/referencias/` (catálogo de estilos, 3 fichas externas, R23 amostra-âncora). Ferramenta: `pipeline/research/ref_analyze.py`.
- **Próximo:** amostra-âncora de 60 s em **low-poly com voo 3D** (estilo do Coliseu/Deconstructed) sobre o gancho do Vietnã: parágrafos 0–3 de `script_12min.md`, voz `media/pt-br-historia/vietna/voz12b/` (0–59,0 s). Medir tempo e tokens.
