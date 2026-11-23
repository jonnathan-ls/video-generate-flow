# Estado para retomar (2026-11-23)

Leia `CLAUDE.md`. Histórico antigo (protocolos, colagem, orchestra, motor `studio/lowpoly`) está em `_arquivo/`: não usar.

## Vídeo do Vietnã (Low-Poly): produção completa renderizada
- Filme montado: `media/pt-br-historia/vietna/render_v2/filme.mp4` = gancho (`GAN`, 15 s) + ponte `PNT` + âncora `ANC` + `B01`…`B08`. Cada parte também está solta em `render_v2/` e na página http://localhost:8780/producao.html (na rede local: http://192.168.15.10:8780/producao.html, depois de `sudo ufw allow from 192.168.15.0/24 to any port 8780 proto tcp`).
- **Próximo passo:** o usuário assiste e marca ajustes pelo tempo (bloco + segundo). Cada ajuste se refaz só no trecho, ver abaixo; depois remontar o filme.
- Código: `channels/pt-br-historia/videos/2026-11-19-guerra-do-vietna/cenas/<ID>/style.js` sobre o kit `cenas/_motor/lib/lowpoly.js`. Voz, palavras, som e vídeo pesados em `media/pt-br-historia/vietna/blocos/<ID>/` (fora do git).

## Como ajustar sem refazer tudo
- Imagem errada num trecho: editar `style.js` e `bash cenas/_motor/bloco.sh <ID> --redo 30-36` (refaz só os pedaços de 5 s que cobrem 30–36 s; o resto vem do cache). ~5 min por minuto de vídeo (medido: B06 297 s, B08 348 s); um trecho ~1 min.
- Só som: `bash cenas/_motor/bloco.sh <ID> --so-som` (~1,5 min, medido).
- Voz: `cenas/_motor/voz_bloco.py <ID> a b --at "palavra#n:dur:nota"` (corta a voz do bloco e insere respiros).
- Remontar o filme: concat sem recodificar (todos h264 1920×1080 30 fps, AAC 48 kHz estéreo); lista em `render_v2/filme.txt`: `ffmpeg -f concat -safe 0 -i filme.txt -c:v copy -af "alimiter=limit=0.84:level=disabled:attack=1:release=50" -c:a aac -b:a 256k -movflags +faststart filme.mp4` (vídeo copiado; o áudio numa passada só, porque as emendas do AAC subiam o pico para −0,9 dBTP). ~20 s, medido. `GAN.mp4` = gancho com áudio em 48 kHz estéreo.

## Regras aprendidas no motor (estão nas skills `estilo-lowpoly` e `audio`)
- Respiro em `RESP` `{s0: at−0,6, s1: at+3,0, d, at}`; troca de lugar ~1,9 s depois de `at`. Respiros mantêm a fala ≤ 45 s (F9). Toda ação visível soa (F13).
- Variáveis de `sound()` no topo do módulo; `personGeo` escala 4–4,6 em close; `carGeo()` é Object3D; placas leem de +z.

## Pendências antes de publicar
- Nota do usuário no filme inteiro; ajustes por tempo.
- Vinheta do canal e cartão de capítulo (itens do fluxo, ainda não feitos).
- Fact-check do `script_12min.md` contra `sources.md` (não feito); textos das placas novas (B05–B08, PNT) seguem o roteiro.
- Legenda `.srt` (skill `legenda`). Thumbnail e título já aprovados (`packaging.md`). Upload privado + `approval.md`.
- Limpeza: `lab/vietna-ancora-v2`, `lab/vietna-blocos`, `lab/vietna-lowpoly` são histórico de teste (a produção está em `cenas/`).
