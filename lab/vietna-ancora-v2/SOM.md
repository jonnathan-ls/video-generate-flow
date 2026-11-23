# Som do Low-Poly (lib/sound.js) — síntese WebAudio, licença própria, sem amostras

**Sons com nome** — `k.play(nome, t, {gain, pan, ...})`:
- Marcação e papel: `plim` (marcador sobe), `shimmer`, `typewriter({lines,line})`, `cash`, `mic`, `sonar`
- Bandeira e gente: `flagRaise({dur})` (corda + pano), `flap`, `crowd({dur,n,from,to})` (vozes formantes), `shouts`, `applause({dur,rate})`, `march({dur,every,n,stomp})`
- Mar: `waves({dur,every})`, `splash`, `hull`, `horn({dur,f})`, `engine({dur,f})`
- Guerra: `bomb({dist})`, `barrage({n,every,dist})`, `cannon({dist})`, `searchlight({dur})`
- Veículos com trajetória: `heli`, `prop` (avião a hélice), `jet`, `car({stop})` — todos aceitam `track`
- Natureza: `birds({dur,n})`, `wind({dur})`; carro/porta: `door`

**Veículo que passa** (volume pela distância, pan pelo lado, doppler no cruzamento com a câmera):
```js
const pts = trk(window.__obj.huey, 2.7, 9.45);   // amostra [t, dist, x] a cada 0,05 s via __obj.api.update(t)
k.play('heli', 2.7, { dur: 6.75, track: k.track(pts), gain: 1.2 });
```
Sem objeto medido: `k.play('prop', t0, {dur, track: k.pass(tCruzamento, {near, speed, side})})`.
Para achar o instante de passagem: `node probe.mjs` (distância mínima de cada objeto exposto em `window.__obj`).

**Regras dos blocos:** todo objeto que aparece ou se move toca no frame em que acontece; `ev(t, tipo, desc)` só com
`'word:…'` quando o som segue a palavra (senão o F6 cobra ±0,3 s). Kit em modo voz: nivelador (−30 dB, 6:1) + corte de
−13 dB em 1,1 kHz para abrir espaço para a voz.
**Mix:** `mix.sh voz_lim.wav sfx.wav mix.wav 0.5 0.002 16` → efeitos audíveis sob a voz e F7 aprovado.
