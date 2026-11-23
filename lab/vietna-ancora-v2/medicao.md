# Medição — âncora 60 s Low-Poly v2 (2026-11-22)

| Etapa | Tempo real | Obs. |
|---|---|---|
| Quadros de teste (9–18 quadros, 640×360/960×540, 2–6 amostras) | 4–5 s por rodada | 3 rodadas (1 inicial + 2 correções) |
| Som (renderSound, 59,5 s, 60 eventos) | 30 s | |
| Render final 1920×1080, 30 fps, 32 amostras, Vulkan + h264_nvenc | **2,5 min** (150 s, 1785 quadros) | chute era 8–12 min; real igual ao Low-Poly simples |
| Mix + mux + gates | < 1 min | |

**Volume dos efeitos** (`out/anc_sfx.wav`, volumedetect): média **−25,0 dB**, pico −6,3 dB (régua: −35,0 / −7,8).

**Mix:** a voz passa antes por `alimiter` (teto −9,6 dBFS) → `mix.sh voz_lim sfx mix 0.15` (−15,6 LUFS).
Motivo: sem o limitador, os picos da voz forçavam o loudnorm a ir para o modo dinâmico, que muda o ganho da voz;
o F7 lê essa mudança como "fundo" e reprova (mesmo com efeitos em zero). Com o limitador: F7 mediana 28 dB, 0,9% das janelas.

**Gates:** render_check PASS (−15,7 LUFS, −1,3 dBTP, 59,50 s). fx_check: F6/F7 ok; restam só limites de quantidade
(F4: explosões/tiros a 0,5–0,7 s; F5: 'ambient' 7× em 10 s), tratados como aviso.

Correções nas rodadas: mesa/folha estavam abaixo do piso do palácio (sala toda vermelha) → mesa a 0,42;
mar da noite estava claro (reflexo do ambiente e luzes fortes dos sinalizadores e canhões) → mar escurecido e luzes reduzidas;
placa de 1965 cobria o navio → movida para baixo, à esquerda; árvore na frente da tropa; placa de Hanói perto demais da câmera.

`render.mjs`: `--to` agora vale 59,5 por padrão, exporta `window.__events` para `<sfx>.events.json`, puppeteer vem de `studio/estilos/`.
