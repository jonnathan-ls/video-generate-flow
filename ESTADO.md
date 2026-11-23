# Estado para retomar (2026-11-23)

Leia `CLAUDE.md`. Histórico antigo (protocolos, colagem, orchestra, motor `studio/lowpoly`) está em `_arquivo/`: não usar.

## Vídeo do Vietnã (Low-Poly): produção completa renderizada
- Filme montado: `media/pt-br-historia/vietna/render_v2/filme.mp4` = gancho (`GAN`, 15 s) + ponte `PNT` + **vinheta `VIN` (7,5 s, logo do Lacre)** + âncora `ANC` + `B01`…`B08` = 11:27. Cada parte também está solta em `render_v2/` e na página http://localhost:8780/producao.html (na rede local: http://192.168.15.10:8780/producao.html, depois de `sudo ufw allow from 192.168.15.0/24 to any port 8780 proto tcp`).
- Nota do usuário: vídeo 9, áudio 9. Áudio corrigido sem refazer imagem (2026-11-23): plims 166 → 54, sons contínuos cortam na troca de lugar, fundo 0,5 → 0,2/0,3 com EQ nos efeitos. F13 ainda acusa ações baixas em vários blocos (já acusava antes; o ouvido do usuário manda).
- **Próximo passo: publicação** (seção abaixo).
- Código: `channels/pt-br-historia/videos/2026-11-19-guerra-do-vietna/cenas/<ID>/style.js` sobre o kit `cenas/_motor/lib/lowpoly.js`. Voz, palavras, som e vídeo pesados em `media/pt-br-historia/vietna/blocos/<ID>/` (fora do git).

## Como ajustar sem refazer tudo
- Imagem errada num trecho: editar `style.js` e `bash cenas/_motor/bloco.sh <ID> --redo 30-36` (refaz só os pedaços de 5 s que cobrem 30–36 s; o resto vem do cache). ~5 min por minuto de vídeo (medido: B06 297 s, B08 348 s); um trecho ~1 min.
- Só som: `bash cenas/_motor/bloco.sh <ID> --so-som` (~1,5 min, medido).
- Voz: `cenas/_motor/voz_bloco.py <ID> a b --at "palavra#n:dur:nota"` (corta a voz do bloco e insere respiros).
- Remontar o filme: concat sem recodificar (todos h264 1920×1080 30 fps, AAC 48 kHz estéreo); lista em `render_v2/filme.txt`: `ffmpeg -f concat -safe 0 -i filme.txt -c:v copy -af "aresample=192000,alimiter=limit=0.76:level=disabled:attack=1:release=50,aresample=48000" -c:a aac -b:a 256k -movflags +faststart filme.mp4` (vídeo copiado; o áudio numa passada só com limiter sobreamostrado, senão o AAC sobe o pico para −0,8 dBTP). ~20 s, medido. `GAN.mp4` = gancho com áudio em 48 kHz estéreo.

## Regras aprendidas no motor (estão nas skills `estilo-lowpoly` e `audio`)
- Respiro em `RESP` `{s0: at−0,6, s1: at+3,0, d, at}`; troca de lugar ~1,9 s depois de `at`. Respiros mantêm a fala ≤ 45 s (F9). Toda ação visível soa (F13).
- Variáveis de `sound()` no topo do módulo; `personGeo` escala 4–4,6 em close; `carGeo()` é Object3D; placas leem de +z.

## Publicação (próximo lote)
Claude prepara, sem clicar em nada público:
1. Fact-check do `script_12min.md` contra `sources.md` (skill `review`); placas novas (B05–B08, PNT) seguem o roteiro.
2. Legenda `.srt` do filme inteiro (skill `legenda`, das palavras de cada bloco com o deslocamento de cada parte).
3. `metadata.json`: título T01 + thumbnail A (`packaging.md`), descrição com fontes, capítulos (00:00 + um por bloco), tags, idioma PT-BR, categoria Educação, "não é para crianças". Conteúdo sintético: maquete low-poly não é realista → **não marcar**; registrar em `decisions.md`.
4. Padrões do canal no Studio (uma vez): marca d'água `marca-dagua-150.png`, playlists de `brand.md`, padrões de upload (categoria, idioma, licença).
O usuário: login/2FA no Studio; depois Claude sobe **privado** (skill `publicar`), manda o link; o usuário diz "publica" ou "agenda <dia/hora>" → `approval.md` → agenda.
Acompanhamento: checkpoints 24 h, 72 h, 7 d, 28 d (skill `postmortem`, agente `analyst`, `data/metrics.sqlite`); Test & Compare com thumbs B e C.

## Outras pendências
- Cartão de capítulo (item do fluxo, não feito).
- Limpeza: `lab/vietna-ancora-v2`, `lab/vietna-blocos`, `lab/vietna-lowpoly` são histórico de teste (a produção está em `cenas/`).
