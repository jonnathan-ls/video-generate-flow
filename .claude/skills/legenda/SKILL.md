---
name: legenda
description: Gera tempo por palavra e legendas (arquivo .srt para o upload, ou legenda queimada quando pedida). Use depois da voz pronta.
---
# Legenda

## Padrão
- **Vídeo longo:** só o arquivo `.srt` no upload, **sem legenda queimada e sem sombra** (decisão do usuário 2026-11-23, filme final do Vietnã). Queimar só se ele pedir.
- **Short vertical:** legenda queimada, curta e no tempo da palavra.

## Tempo por palavra
```bash
source pipeline/env.sh
.venv/bin/python pipeline/captions/align_words.py <roteiro.md> <narration.wav> <words.json>
```
O alinhamento parte do **texto do roteiro**, não da transcrição: nome próprio e número saem certos. Roda na GPU; tempo em `knowledge/tempos.md`.
Confira: `.venv/bin/python pipeline/validate/transcript_check.py` (narração = roteiro) quando houver dúvida.
Alternativa com alinhamento forçado (WhisperX, GPU), mesmo `words.json`: `.venv-ferramentas/bin/python pipeline/tools/palavras_wx.py <roteiro.md> <narration.wav> <words.json>`. Difere do padrão em mediana 0,04 s (Short 2 do Vietnã, 2026-11-24); ainda sem prova de que acerta mais: só troca o padrão com um teste de sincronia aprovado pelo usuário (`pipeline/tools/README.md`).

## Arquivo `.srt` a partir de `words.json`
- Blocos de até **42 caracteres por linha, 2 linhas**, 1 a 6 s cada.
- Quebre em pausa (vírgula, ponto, pausa > 0,35 s entre palavras), nunca no meio de nome composto ("Duong Van Minh").
- Início do bloco = início da 1ª palavra; fim = fim da última + 0,2 s, sem encostar no próximo.
- Texto igual ao roteiro (com acento e pontuação). Número como o roteiro escreveu.
- Grave como `<pasta-do-vídeo>/legenda.pt-BR.srt` (UTF-8).

## Legenda queimada (Short, ou filme quando ele pedir)
```bash
python3 pipeline/captions/filme_legenda.py <render>/filme.txt <render>/legenda [ID=words.json ...] --evitar=<render>/filme.mp4
python3 pipeline/captions/sombra_rodape.py sombra_rodape.png   # uma vez por resolução
ffmpeg -i filme.mp4 -i sombra_rodape.png -filter_complex "[0:v][1:v]overlay=0:0,ass=legenda.ass:fontsdir=fonts" -c:v h264_nvenc -preset p5 -cq 19 -c:a copy -movflags +faststart filme_legendado.mp4
```
Gera `legenda.ass` e `legenda.pt-BR.srt` juntos. Medido: 72 s de queima para 11:27 (GPU). `fonts/anton.ttf` ao lado.
- **Estilo aprovado pelo usuário:** Anton 96, caixa alta, frase inteira na tela (até 7 palavras / 34 caracteres), palavra falada em dourado `#f5c542`, as outras creme `#f6f1e6`, **contorno preto suave** (4 px, alfa 40, blur 2), sem sombra, sem mudar tamanho, sem relevo. Centro em y=860 de 1080. Recusados: contorno fino vermelho, sombra, palavra que cresce.
- **Sombra do rodapé (pedido do usuário 2026-11-23):** preto suave nos 38% de baixo, 60% de opacidade na borda indo a 0 no topo da faixa (como o fundo dos controles do player do YouTube). Vai por baixo da legenda e **só existe com legenda queimada** (sem legenda o usuário achou que não fica bom). Nada de vinheta pesada.
- **Placa ou texto embaixo:** `--evitar` mede a densidade de bordas na faixa de baixo; se a mediana durante a frase > 0,02 e o topo estiver livre, a frase sobe para y=190. Conferir as frases que subiram numa folha de quadros.
- A frase nunca atravessa a troca de bloco; zero sobreposição (o script imprime a contagem).
- Short no Low-Poly: `LP.makeOverlay(words, labels)`.
