---
name: legenda
description: Gera tempo por palavra e legendas (arquivo .srt para o upload, ou legenda queimada quando pedida). Use depois da voz pronta.
---
# Legenda

## Padrão
- **Vídeo longo:** sem legenda queimada. A legenda vai como arquivo `.srt` no upload (o YouTube mostra quando o espectador liga).
- **Short vertical ou pedido do usuário:** legenda queimada, curta e no tempo da palavra.

## Tempo por palavra
```bash
source pipeline/env.sh
.venv/bin/python pipeline/captions/align_words.py <roteiro.md> <narration.wav> <words.json>
```
O alinhamento parte do **texto do roteiro**, não da transcrição: nome próprio e número saem certos. Medido: 215 s para 9,4 min de voz (CPU).
Confira: `.venv/bin/python pipeline/validate/transcript_check.py` (narração = roteiro) quando houver dúvida.

## Arquivo `.srt` a partir de `words.json`
- Blocos de até **42 caracteres por linha, 2 linhas**, 1 a 6 s cada.
- Quebre em pausa (vírgula, ponto, pausa > 0,35 s entre palavras), nunca no meio de nome composto ("Duong Van Minh").
- Início do bloco = início da 1ª palavra; fim = fim da última + 0,2 s, sem encostar no próximo.
- Texto igual ao roteiro (com acento e pontuação). Número como o roteiro escreveu.
- Grave como `<pasta-do-vídeo>/legenda.pt-BR.srt` (UTF-8).

## Legenda queimada
- No máximo 6 palavras na tela; palavra falada em destaque (cor de acento do estilo), as já ditas em branco.
- Fonte grossa e legível em celular, faixa escura semitransparente atrás, margem inferior de ~6% da altura.
- No Low-Poly: `LP.makeOverlay(words, labels)` já faz isso; com `words = []` sai só o rótulo.
- Nada de legenda por cima de número grande ou rótulo: um texto por vez na mesma região.
