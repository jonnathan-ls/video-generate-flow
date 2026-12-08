// sound.js: a small synthesized sound kit for the style explainers. Plain Web Audio, no audio files.
// Voiceover mode: SOUND.kit(ctx, { voiceover: true }) drops beds and music, plays anything marked minor
// (play(..., { minor: true }), tone/noise { minor: true }, or scheduled inside k.withMinor(() => ...)) at about 60%
// volume instead of full, and sits all effects a little lower, so the narration stays on top while the piece still
// sounds alive. In the full mix, minor sounds play at full volume. Scores can read k.vo to branch further.
// A style adds   explainerSound(k) { k.bed('room', 0, D); k.play('pop', 1.25); ... }   and the same
// call schedules into a live AudioContext (the player) or an OfflineAudioContext (the video render).
// Times are seconds on the explainer's own clock. Randomness is seeded, so every render is identical.
(function () {
  'use strict';
  const SOUND = (window.SOUND = {});
  const TINY = 1e-4;

  // seeded random in [0,1), keyed by any string
  function rand(key) {
    let h = 2166136261;
    for (let i = 0; i < key.length; i++) { h ^= key.charCodeAt(i); h = Math.imul(h, 16777619); }
    let a = h >>> 0 || 1;
    return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }

  // note names to Hz: 'A4' = 440, 'C#5', 'Eb3'
  const STEP = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  function hz(n) {
    if (typeof n === 'number') return n;
    const m = /^([A-G])([#b]?)(-?\d)$/.exec(n);
    const semis = STEP[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + (Number(m[3]) - 4) * 12 - 9;
    return 440 * Math.pow(2, semis / 12);
  }
  SOUND.hz = hz;

  SOUND.kit = function (ctx, opts) {
    const o = opts || {};
    const VO = !!o.voiceover;
    const MINOR = 0.6; // voiceover-mode volume for minor sounds
    let inMinor = false;
    const gainOf = (p, d) => (p.gain == null ? d : p.gain) * (VO && (p.minor || inMinor) ? MINOR : 1);
    const T0 = (o.start || 0) - 0; // explainer time that maps to ctx time `base`
    const base = ctx.currentTime + (o.delay || 0);
    // Start times snap to the sample grid (+ a quarter sample): in Chrome a source started a hair off the grid can
    // spike to about twice its set level.
    const SR = ctx.sampleRate;
    const at = (t) => (Math.round((base + (t - T0)) * SR) + 0.25) / SR;

    // ---- buses: sfx, amb, music -> compressor -> master; one shared reverb send
    const master = ctx.createGain(); master.gain.value = o.master == null ? (VO ? 2.2 : 0.9) : o.master;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16; comp.knee.value = 8; comp.ratio.value = 3; comp.attack.value = 0.004; comp.release.value = 0.18;
    // modo narração: nivela os efeitos (o fraco sobe, o forte desce) para cada som ficar audível sob a voz sem estourar
    if (VO) { comp.threshold.value = -30; comp.knee.value = 6; comp.ratio.value = 6; comp.attack.value = 0.003; comp.release.value = 0.25; }
    // modo narração: corte largo no meio (−13 dB em 1,1 kHz, ~2 oitavas) abre espaço para a voz; graves e agudos dos efeitos
    // ficam inteiros, então o som pode ir mais alto sem tapar a fala (fx_check F7 mede só 200–4000 Hz). opts.carve = dB (0 desliga)
    const carveDb = o.carve == null ? (VO ? -13 : 0) : o.carve;
    if (carveDb) { const eq = ctx.createBiquadFilter(); eq.type = 'peaking'; eq.frequency.value = 1100; eq.Q.value = 0.6; eq.gain.value = carveDb; comp.connect(eq); eq.connect(master); } else comp.connect(master);
    master.connect(o.dest || ctx.destination);
    const bus = {};
    for (const [name, g] of Object.entries({ sfx: VO ? 0.7 : 0.85, amb: 0.5, music: 0.45 })) { bus[name] = ctx.createGain(); bus[name].gain.value = g; bus[name].connect(comp); }

    // generated room reverb: decaying stereo noise, darker toward the tail
    const verb = ctx.createConvolver();
    {
      const secs = 1.6, n = Math.floor(secs * ctx.sampleRate), ir = ctx.createBuffer(2, n, ctx.sampleRate);
      for (let c = 0; c < 2; c++) {
        const r = rand('verb' + c), d = ir.getChannelData(c); let lp = 0;
        for (let i = 0; i < n; i++) { const u = i / n; lp += (0.6 - 0.45 * u) * ((r() * 2 - 1) - lp); d[i] = lp * Math.pow(1 - u, 3); }
      }
      verb.buffer = ir;
    }
    const verbIn = ctx.createGain(); verbIn.gain.value = 0.9; verbIn.connect(verb); verb.connect(comp);

    // seeded noise buffers: white, pink-ish and brown
    const noiseBuf = {};
    {
      const n = Math.floor(2.5 * ctx.sampleRate);
      for (const kind of ['white', 'pink', 'brown']) {
        const b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0), r = rand('noise-' + kind);
        let p0 = 0, p1 = 0, p2 = 0, br = 0;
        for (let i = 0; i < n; i++) {
          const w = r() * 2 - 1;
          if (kind === 'white') d[i] = w;
          else if (kind === 'pink') { p0 = 0.997 * p0 + 0.029 * w; p1 = 0.985 * p1 + 0.032 * w; p2 = 0.95 * p2 + 0.048 * w; d[i] = (p0 + p1 + p2 + w * 0.05) * 2.2; }
          else { br = (br + 0.02 * w) / 1.02; d[i] = br * 3.2; }
        }
        noiseBuf[kind] = b;
      }
    }

    // ---- automation helpers
    // a value or [[dt, value], ...] from the voice start; ramps are exponential (frequencies)
    function sweep(param, v, t) {
      if (!Array.isArray(v)) { param.setValueAtTime(v, t); return; }
      param.setValueAtTime(v[0][1], t + v[0][0]);
      for (let i = 1; i < v.length; i++) param.exponentialRampToValueAtTime(Math.max(v[i][1], 1), t + v[i][0]);
    }
    // amplitude: linear attack to `gain`, optional hold, exponential release to silence by `dur`
    function shape(param, t, gain, dur, a, hold) {
      a = Math.min(a == null ? 0.004 : a, dur * 0.9);
      hold = Math.min(hold || 0, dur - a);
      param.setValueAtTime(0, t);
      param.linearRampToValueAtTime(gain, t + a);
      if (hold > 0) param.setValueAtTime(gain, t + a + hold);
      param.exponentialRampToValueAtTime(TINY, t + dur);
      param.setValueAtTime(0, t + dur + 0.001);
    }
    function out(node, p) {
      const pan = ctx.createStereoPanner(); pan.pan.value = Math.max(-1, Math.min(1, p.pan || 0));
      node.connect(pan); pan.connect(bus[p.bus || 'sfx']);
      if (p.verb) { const s = ctx.createGain(); s.gain.value = p.verb; pan.connect(s); s.connect(verbIn); }
    }
    function filterNode(p, t) {
      if (!p.filter) return null;
      const f = ctx.createBiquadFilter(); f.type = p.filter; f.Q.value = p.q == null ? 1 : p.q;
      sweep(f.frequency, p.f == null ? 1000 : p.f, t);
      return f;
    }

    // Live playback from the middle of a piece: a long sound (a bed, a pad) that began before that point has a start
    // time in the past, which Web Audio refuses. Pick it up now, at its held level, for the time it has left.
    function late(t, dur, p) {
      if (t >= ctx.currentTime) return null;   // never true in an offline render, so rendered sound is unchanged
      const now = ctx.currentTime + 0.01;
      const cut = now - t, left = dur - cut;
      if (left < 0.08) return { skip: true };
      const a = Math.min(0.05, left / 2);
      return { t: now, dur: left, p: Object.assign({}, p, { a, hold: Math.max(0, Math.min(left - a - 0.02, (p.a == null ? 0.004 : p.a) + (p.hold || 0) - cut)) }) };
    }

    // ---- primitives
    // tone(t, { f, type, dur, gain, a, hold, pan, verb, bus, filter, f2 (filter freq), q, detune })
    function tone(time, p) {
      let t = at(time), dur = p.dur || 0.2;
      if (t + dur < ctx.currentTime || (time < T0 - 0.001 && dur < 1.5)) return;
      const lt = late(t, dur, p); if (lt) { if (lt.skip) return; t = lt.t; dur = lt.dur; p = lt.p; }
      const osc = ctx.createOscillator(); osc.type = p.type || 'sine';
      sweep(osc.frequency, Array.isArray(p.f) ? p.f.map(([d, v]) => [d, hz(v)]) : hz(p.f || 440), t);
      if (p.detune) osc.detune.value = p.detune;
      const g = ctx.createGain(); shape(g.gain, t, gainOf(p, 0.3), dur, p.a, p.hold);
      let node = osc;
      if (p.filter) { const f = ctx.createBiquadFilter(); f.type = p.filter; f.Q.value = p.q == null ? 0.8 : p.q; sweep(f.frequency, p.f2 || 2000, t); osc.connect(f); node = f; }
      node.connect(g); out(g, p);
      osc.start(t); osc.stop(t + dur + 0.02);
    }
    // noise(t, { dur, color, filter, f, q, gain, a, hold, pan, verb, bus, rate })
    function noise(time, p) {
      let t = at(time), dur = p.dur || 0.2;
      if (t + dur < ctx.currentTime || (time < T0 - 0.001 && dur < 1.5)) return;
      const lt = late(t, dur, p); if (lt) { if (lt.skip) return; t = lt.t; dur = lt.dur; p = lt.p; }
      const src = ctx.createBufferSource(); src.buffer = noiseBuf[p.color || 'white']; src.loop = true;
      if (p.rate) src.playbackRate.value = p.rate;
      const g = ctx.createGain(); shape(g.gain, t, gainOf(p, 0.3), dur, p.a, p.hold);
      const f = filterNode(p, t);
      if (f) { src.connect(f); f.connect(g); } else src.connect(g);
      out(g, p);
      const off = rand('off' + time + (p.f || ''))() * 2;
      src.start(t, off); src.stop(t + dur + 0.02);
    }

    // ---- named sounds. play(name, t, opts): opts.gain scales the whole sound, opts.pan places it.
    const S = {
      // UI / motion graphics
      pop: (t, o) => { tone(t, { f: [[0, o.f || 620], [0.07, (o.f || 620) * 0.45]], dur: 0.1, gain: 0.32 * o.g, pan: o.pan }); noise(t, { dur: 0.012, filter: 'highpass', f: 3000, gain: 0.12 * o.g, pan: o.pan }); },
      tick: (t, o) => noise(t, { dur: 0.018, filter: 'bandpass', f: o.f || 4200, q: 2.5, gain: 0.3 * o.g, pan: o.pan }),
      click: (t, o) => { tone(t, { f: o.f || 1900, type: 'square', dur: 0.02, gain: 0.08 * o.g, filter: 'lowpass', f2: 3000, pan: o.pan }); noise(t, { dur: 0.01, filter: 'highpass', f: 2500, gain: 0.15 * o.g, pan: o.pan }); },
      tock: (t, o) => { tone(t, { f: o.f || 820, dur: 0.07, gain: 0.25 * o.g, pan: o.pan }); noise(t, { dur: 0.05, filter: 'bandpass', f: o.f || 820, q: 9, gain: 0.35 * o.g, pan: o.pan }); },
      blip: (t, o) => tone(t, { f: o.f || 'E6', type: o.type || 'square', dur: o.dur || 0.07, gain: 0.07 * o.g, a: 0.002, hold: (o.dur || 0.07) * 0.6, pan: o.pan }),
      whoosh: (t, o) => { const d = o.dur || 0.45; noise(t, { dur: d, color: 'pink', filter: 'bandpass', f: [[0, 350], [d * 0.55, o.top || 2600], [d, 700]], q: 0.9, gain: 0.32 * o.g, a: d * 0.5, pan: o.pan, verb: 0.15 }); },
      swish: (t, o) => { const d = o.dur || 0.18; noise(t, { dur: d, filter: 'highpass', f: [[0, 1800], [d, 5200]], q: 0.7, gain: 0.22 * o.g, a: d * 0.35, pan: o.pan }); },
      riser: (t, o) => { const d = o.dur || 0.8; noise(t, { dur: d, color: 'pink', filter: 'bandpass', f: [[0, 300], [d, 4000]], q: 1.2, gain: 0.25 * o.g, a: d * 0.95, pan: o.pan, verb: 0.2 }); tone(t, { f: [[0, 180], [d, 720]], type: 'triangle', dur: d, gain: 0.06 * o.g, a: d * 0.9 }); },
      thud: (t, o) => { tone(t, { f: [[0, o.f || 130], [0.16, 42]], dur: 0.26, gain: 0.55 * o.g, pan: o.pan }); noise(t, { dur: 0.09, color: 'brown', filter: 'lowpass', f: 500, gain: 0.35 * o.g, pan: o.pan }); },
      impact: (t, o) => { S.thud(t, o); noise(t, { dur: 0.7, color: 'pink', filter: 'lowpass', f: [[0, 2400], [0.6, 300]], gain: 0.3 * o.g, verb: 0.35, pan: o.pan }); },
      stamp: (t, o) => { S.thud(t, { ...o, f: 160 }); noise(t, { dur: 0.05, filter: 'bandpass', f: 1300, q: 1.2, gain: 0.4 * o.g, pan: o.pan }); noise(t + 0.004, { dur: 0.012, filter: 'highpass', f: 3500, gain: 0.25 * o.g, pan: o.pan }); },
      ding: (t, o) => { const f = hz(o.f || 'E6'); tone(t, { f, dur: 1.3, gain: 0.2 * o.g, verb: 0.3, pan: o.pan }); tone(t, { f: f * 2.76, dur: 0.5, gain: 0.05 * o.g, verb: 0.3, pan: o.pan }); },
      success: (t, o) => { S.ding(t, { ...o, f: o.f || 'C6' }); S.ding(t + 0.09, { ...o, f: hz(o.f || 'C6') * 1.5, g: o.g * 0.9 }); },
      error: (t, o) => { tone(t, { f: o.f || 'A3', type: 'square', dur: 0.13, gain: 0.09 * o.g, hold: 0.08, filter: 'lowpass', f2: 1400, pan: o.pan }); tone(t + 0.15, { f: hz(o.f || 'A3') * 0.8, type: 'square', dur: 0.22, gain: 0.09 * o.g, hold: 0.14, filter: 'lowpass', f2: 1200, pan: o.pan }); },
      buzz: (t, o) => { const d = o.dur || 0.3; tone(t, { f: o.f || 110, type: 'sawtooth', dur: d, gain: 0.12 * o.g, hold: d * 0.7, filter: 'lowpass', f2: 900, pan: o.pan }); tone(t, { f: (o.f || 110) * 1.01, type: 'sawtooth', dur: d, gain: 0.1 * o.g, hold: d * 0.7, filter: 'lowpass', f2: 900, pan: o.pan }); },
      sparkle: (t, o) => { const r = rand('sparkle' + t), notes = ['C6', 'D6', 'E6', 'G6', 'A6', 'C7']; for (let i = 0; i < (o.n || 6); i++) { const ti = t + i * 0.04 + r() * 0.01, f = hz(notes[Math.floor(r() * notes.length)]), pan = r() * 1.2 - 0.6; tone(ti, { f, dur: 0.6, gain: 0.04 * o.g, a: 0.002, verb: 0.35, pan }); tone(ti, { f: f * 2.76, dur: 0.2, gain: 0.012 * o.g, a: 0.002, pan }); } },
      glitch: (t, o) => { const r = rand('glitch' + t); for (let i = 0; i < 7; i++) tone(t + i * 0.022, { f: 200 + r() * 1800, type: 'square', dur: 0.02, gain: 0.07 * o.g, a: 0.001, hold: 0.015, pan: r() * 1.4 - 0.7 }); noise(t, { dur: 0.16, filter: 'bandpass', f: 2500, q: 0.6, gain: 0.12 * o.g }); },
      shutter: (t, o) => { S.click(t, o); noise(t + 0.06, { dur: 0.04, filter: 'bandpass', f: 2200, q: 1, gain: 0.2 * o.g, pan: o.pan }); },
      count: (t, o) => S.tick(t, { ...o, f: o.f || 5200, g: o.g * 0.7 }),

      // hand-made media
      // stroke: a pen/marker/chalk/pencil stroke over `dur` seconds. material sets the surface sound.
      stroke: (t, o) => {
        const d = o.dur || 0.4, m = o.material || 'marker', r = rand('stroke' + m + t);
        const M = {
          marker: { f: 2900, q: 2.2, g: 0.16, grain: 0.05 },
          chalk: { f: 1700, q: 0.6, g: 0.22, grain: 0.028 },
          pencil: { f: 4600, q: 0.8, g: 0.16, grain: 0.04, filter: 'highpass' },
          pen: { f: 4200, q: 1.6, g: 0.08, grain: 0.06 },
          brush: { f: 900, q: 0.5, g: 0.1, grain: 0.09, color: 'pink' },
          sharpie: { f: 2400, q: 1.4, g: 0.2, grain: 0.045 },
        }[m];
        for (let x = 0; x < d; x += M.grain * (0.7 + r() * 0.6)) {
          const gd = M.grain * (0.8 + r() * 0.9);
          noise(t + x, { dur: gd, color: M.color, filter: M.filter || 'bandpass', f: M.f * (0.8 + r() * 0.4), q: M.q, gain: M.g * o.g * (0.6 + r() * 0.5), a: gd * 0.3, pan: (o.pan || 0) + (r() - 0.5) * 0.2 });
        }
      },
      // paper: picking up / slapping down / turning a sheet
      paper: (t, o) => { const d = o.dur || 0.35, r = rand('paper' + t); for (let x = 0; x < d; x += 0.025 + r() * 0.03) noise(t + x, { dur: 0.05, filter: 'bandpass', f: 1200 + r() * 2600, q: 0.9, gain: 0.12 * o.g * (1 - x / d * 0.5), pan: o.pan }); },
      slap: (t, o) => { noise(t, { dur: 0.07, filter: 'highpass', f: 900, gain: 0.45 * o.g, a: 0.001, pan: o.pan }); tone(t, { f: [[0, 180], [0.06, 70]], dur: 0.1, gain: 0.25 * o.g, pan: o.pan }); },
      tape: (t, o) => { noise(t, { dur: o.dur || 0.5, filter: 'bandpass', f: [[0, 900], [o.dur || 0.5, 2200]], q: 1.8, gain: 0.18 * o.g, a: 0.02, pan: o.pan }); },
      press: (t, o) => { S.thud(t, { ...o, f: 95, g: o.g * 0.9 }); noise(t + 0.01, { dur: 0.25, color: 'brown', filter: 'lowpass', f: 700, gain: 0.25 * o.g, pan: o.pan }); },
      roller: (t, o) => { const d = o.dur || 0.6; noise(t, { dur: d, color: 'brown', filter: 'bandpass', f: 380, q: 1.5, gain: 0.3 * o.g, a: 0.05, hold: d * 0.6, pan: o.pan }); for (let x = 0; x < d; x += 0.07) S.tock(t + x, { f: 300, g: o.g * 0.15, pan: o.pan }); },
      erase: (t, o) => { const d = o.dur || 0.6, r = rand('erase' + t); for (let x = 0; x < d; x += 0.06 + r() * 0.04) noise(t + x, { dur: 0.08, color: 'pink', filter: 'bandpass', f: 700 + r() * 500, q: 0.8, gain: 0.22 * o.g, a: 0.03, pan: (r() - 0.5) * 0.5 }); },

      // machines and screens
      key: (t, o) => { const r = rand('key' + t); noise(t, { dur: 0.025, filter: 'bandpass', f: 2600 + r() * 1200, q: 2, gain: 0.25 * o.g, a: 0.001, pan: o.pan }); tone(t, { f: 160 + r() * 40, dur: 0.04, gain: 0.12 * o.g, pan: o.pan }); },
      typing: (t, o) => { const r = rand('typing' + t), n = o.n || 8, rate = o.rate || 0.09; for (let i = 0; i < n; i++) S.key(t + i * rate * (0.75 + r() * 0.5), { g: o.g * (0.7 + r() * 0.4), pan: o.pan }); },
      typebar: (t, o) => { S.key(t, o); noise(t + 0.008, { dur: 0.03, filter: 'bandpass', f: 1100, q: 4, gain: 0.35 * o.g, pan: o.pan }); },
      bell: (t, o) => S.ding(t, { ...o, f: o.f || 'A6' }),
      boot: (t, o) => { tone(t, { f: [[0, 80], [0.35, 1600]], type: 'sine', dur: 0.5, gain: 0.08 * o.g, a: 0.3 }); S.blip(t + 0.45, { ...o, f: 'C6', dur: 0.12 }); },
      crtOn: (t, o) => { noise(t, { dur: 0.25, filter: 'highpass', f: 2000, gain: 0.2 * o.g, a: 0.001 }); tone(t, { f: 15700, dur: 1.5, gain: 0.02 * o.g, a: 0.1, hold: 1 }); S.thud(t, { ...o, f: 90, g: o.g * 0.5 }); },
      neon: (t, o) => { const d = o.dur || 0.25, r = rand('neon' + t); for (let x = 0; x < d; x += 0.035 + r() * 0.04) tone(t + x, { f: 120, type: 'sawtooth', dur: 0.03, gain: 0.3 * o.g * (0.5 + r() * 0.5), filter: 'bandpass', f2: 1200, q: 1.2, pan: o.pan }); },
      // chip (8-bit console) sounds: raw square/triangle, no filtering
      coin: (t, o) => { tone(t, { f: 'B5', type: 'square', dur: 0.07, gain: 0.07 * o.g, a: 0.001, hold: 0.06 }); tone(t + 0.07, { f: 'E6', type: 'square', dur: 0.3, gain: 0.07 * o.g, a: 0.001, hold: 0.1 }); },
      jump: (t, o) => tone(t, { f: [[0, 260], [0.16, 820]], type: 'square', dur: 0.18, gain: 0.07 * o.g, a: 0.001, hold: 0.12 }),
      hurt: (t, o) => { tone(t, { f: [[0, 600], [0.25, 90]], type: 'square', dur: 0.28, gain: 0.08 * o.g, a: 0.001, hold: 0.2 }); noise(t, { dur: 0.2, filter: 'lowpass', f: 1800, gain: 0.15 * o.g, rate: 0.25 }); },
      powerup: (t, o) => ['C5', 'E5', 'G5', 'C6', 'E6', 'G6', 'C7'].forEach((n, i) => tone(t + i * 0.045, { f: n, type: 'square', dur: 0.06, gain: 0.06 * o.g, a: 0.001, hold: 0.05 })),
      select: (t, o) => { S.blip(t, { ...o, f: 'A5', dur: 0.04 }); S.blip(t + 0.05, { ...o, f: 'E6', dur: 0.05 }); },
      text: (t, o) => { const n = o.n || 10, rate = o.rate || 0.05; for (let i = 0; i < n; i++) tone(t + i * rate, { f: i % 2 ? 'C6' : 'G5', type: 'square', dur: 0.025, gain: 0.04 * o.g, a: 0.001, hold: 0.015 }); },
    };

    // ================================================================ biblioteca do mundo (Vietnã e blocos seguintes)
    // Coisas que se movem: passe opts.track = k.track([[t, dist, x], ...]) (medido na cena: dist em unidades da cena,
    // x = -1 esquerda .. 1 direita) ou deixe a função montar uma passagem: k.pass(tc, { near, speed, side }).
    // O volume cai com a distância, o pan segue a tela e a altura (doppler) muda com a velocidade de aproximação.
    const clampP = (x) => Math.max(-1, Math.min(1, x || 0));
    function lin(param, pts) { // pts: [[tempo da peça, valor], ...] em rampas lineares
      param.setValueAtTime(pts[0][1], at(pts[0][0]));
      for (let i = 1; i < pts.length; i++) param.linearRampToValueAtTime(pts[i][1], at(pts[i][0]));
    }
    function track(pts) { // [[t, dist, x]] -> fn(t) -> { d, x }
      return (t) => {
        if (t <= pts[0][0]) return { d: pts[0][1], x: pts[0][2] };
        for (let i = 1; i < pts.length; i++) if (t <= pts[i][0]) { const a = pts[i - 1], b = pts[i], u = (t - a[0]) / (b[0] - a[0]); return { d: a[1] + (b[1] - a[1]) * u, x: a[2] + (b[2] - a[2]) * u }; }
        const l = pts[pts.length - 1]; return { d: l[1], x: l[2] };
      };
    }
    function pass(tc, p) { // passagem reta: mais perto no instante tc
      p = p || {}; const near = p.near || 4, v = p.speed || 12, side = p.side || 0;
      return (t) => { const s = v * (t - tc), d = Math.hypot(near, s); return { d, x: clampP(side + (s / d) * (p.sweep == null ? 0.9 : p.sweep)) }; };
    }
    // movimento -> volume, pan, doppler. ref = distância de volume cheio; c = "velocidade do som" exagerada para ouvir o doppler
    function motionOf(tr, ref, c) {
      return (t) => { const a = tr(t), b = tr(t + 0.04), vr = (b.d - a.d) / 0.04; return { g: Math.min(1, Math.pow(ref / Math.max(a.d, 0.01), 1.15)), pan: clampP(a.x), dop: Math.max(0.6, Math.min(1.5, c / (c + vr))), d: a.d }; };
    }
    // cadeia ganho + pan automatizados pela trajetória; devolve o nó de entrada
    function moverOut(t0, t1, mo, p, extra) {
      const g = ctx.createGain(), pan = ctx.createStereoPanner(), fade = Math.min(0.35, (t1 - t0) / 4), G = p.g;
      const gp = [], pp = [];
      for (let t = t0; t <= t1 + 1e-6; t += 0.04) { const m = mo(t), e = Math.min(1, (t - t0) / fade, (t1 - t) / fade); gp.push([t, G * m.g * Math.max(0, e)]); pp.push([t, m.pan]); }
      lin(g.gain, gp); lin(pan.pan, pp);
      g.connect(pan); pan.connect(bus.sfx);
      if (p.verb !== 0) { const s = ctx.createGain(); s.gain.value = p.verb || 0.12; pan.connect(s); s.connect(verbIn); }
      if (extra) extra(g);
      return g;
    }
    function dopOsc(t0, t1, mo, f, type) { const o = ctx.createOscillator(); o.type = type || 'sine'; const pts = []; for (let t = t0; t <= t1 + 1e-6; t += 0.04) pts.push([t, f * mo(t).dop]); lin(o.frequency, pts); o.start(at(t0)); o.stop(at(t1) + 0.05); return o; }
    function noiseSrc(t0, t1, color, rate) { const s = ctx.createBufferSource(); s.buffer = noiseBuf[color || 'white']; s.loop = true; if (rate) s.playbackRate.value = rate; s.start(at(t0), rand('ns' + t0 + color)() * 2); s.stop(at(t1) + 0.05); return s; }
    function biq(type, f, q) { const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q == null ? 0.8 : q; return b; }
    const span = (t, o, d) => { const dur = o.dur || d; return [t, t + dur, o.track || pass(o.tc == null ? t + dur / 2 : o.tc, o)]; };

    // vozes: oscilador "glote" + dois formantes (vogal) com sílabas; usado na multidão e nos gritos
    const VOW = [[800, 1200], [500, 1900], [320, 2300], [520, 900], [380, 850], [650, 1650]];
    function voice(t, dur, p) {
      const r = rand('voice' + t + (p.seed || 0)), t1 = t + dur;
      const o = ctx.createOscillator(); o.type = 'sawtooth';
      const f1 = biq('bandpass', 700, 6), f2 = biq('bandpass', 1500, 9), g = ctx.createGain(), pan = ctx.createStereoPanner(), mix = ctx.createGain();
      pan.pan.value = clampP(p.pan); mix.gain.value = 1;
      o.connect(f1); o.connect(f2); f1.connect(mix); f2.connect(mix); mix.connect(g); g.connect(pan); pan.connect(bus[p.bus || 'sfx']);
      if (p.verb) { const s = ctx.createGain(); s.gain.value = p.verb; pan.connect(s); s.connect(verbIn); }
      const fp = [[t, p.f0]], a1 = [[t, 700]], a2 = [[t, 1500]], gp = [[t, 0]];
      for (let x = t + 0.02; x < t1 - 0.05;) {
        const sl = (p.syl || 0.2) * (0.6 + r() * 0.8), v = VOW[Math.floor(r() * VOW.length)], lv = p.gain * (0.55 + r() * 0.45) * (p.env ? p.env(x) : 1);
        fp.push([x, p.f0 * (0.85 + r() * 0.35)]); a1.push([x + sl * 0.3, v[0]]); a2.push([x + sl * 0.3, v[1]]);
        gp.push([x + sl * 0.25, lv]); gp.push([x + sl * 0.8, lv * 0.35]); if (r() < 0.25) gp.push([x + sl, 0.0]);
        x += sl + (r() < 0.2 ? 0.15 + r() * 0.3 : 0);
      }
      gp.push([t1, 0]); fp.push([t1, p.f0]);
      lin(o.frequency, fp); lin(f1.frequency, a1); lin(f2.frequency, a2); lin(g.gain, gp);
      o.start(at(t)); o.stop(at(t1) + 0.05);
    }

    Object.assign(S, {
      // marcador/placa/bandeirinha subindo: "plim" curto e brilhante
      plim: (t, o) => { const f = hz(o.f || 'E6'); tone(t, { f: [[0, f * 0.97], [0.03, f]], dur: 0.45, gain: 0.2 * o.g, a: 0.002, verb: 0.25, pan: o.pan }); tone(t + 0.035, { f: f * 1.5, dur: 0.35, gain: 0.12 * o.g, a: 0.002, verb: 0.25, pan: o.pan }); tone(t, { f: f * 4.1, dur: 0.08, gain: 0.04 * o.g, a: 0.001, pan: o.pan }); noise(t, { dur: 0.015, filter: 'highpass', f: 5000, gain: 0.08 * o.g, pan: o.pan }); },
      // brilho: algo acende ou brilha
      shimmer: (t, o) => { const d = o.dur || 1.2, r = rand('shim' + t), notes = ['E6', 'B6', 'E7', 'G#6', 'C#7']; for (let i = 0; i < 7; i++) { const ti = t + r() * d * 0.4, f = hz(notes[i % notes.length]) * (1 + (r() - 0.5) * 0.01); tone(ti, { f, dur: d * (0.5 + r() * 0.5), gain: 0.03 * o.g, a: 0.05 + r() * 0.15, verb: 0.5, pan: clampP((o.pan || 0) + (r() - 0.5) * 0.8) }); } noise(t, { dur: d, filter: 'highpass', f: [[0, 5000], [d, 9000]], gain: 0.05 * o.g, a: d * 0.3, pan: o.pan }); },
      // pano batendo ao vento
      flap: (t, o) => { const d = o.dur || 2, r = rand('flap' + t); for (let x = 0; x < d; x += (o.every || 0.2) * (0.6 + r() * 0.8)) { const ga = o.g * (0.6 + r() * 0.5); noise(t + x, { dur: 0.07 + r() * 0.06, color: 'pink', filter: 'bandpass', f: 500 + r() * 600, q: 0.8, a: 0.003, gain: 0.22 * ga, pan: clampP((o.pan || 0) + (r() - 0.5) * 0.2) }); if (r() < 0.4) noise(t + x + 0.01, { dur: 0.025, filter: 'highpass', f: 2200, a: 0.001, gain: 0.12 * ga, pan: o.pan }); } },
      // bandeira subindo: roldana rangendo + corda + pano batendo (continua o.after s depois de chegar ao topo)
      flagRaise: (t, o) => { const d = o.dur || 1.5, r = rand('raise' + t); for (let x = 0; x < d; x += 0.38 + r() * 0.12) { tone(t + x, { f: [[0, 1500 + r() * 300], [0.07, 2100 + r() * 400]], type: 'triangle', dur: 0.09, gain: 0.022 * o.g, a: 0.005, pan: o.pan }); noise(t + x + 0.02, { dur: 0.12, filter: 'bandpass', f: 3200, q: 1.5, gain: 0.035 * o.g, a: 0.02, pan: o.pan }); } S.tock(t + d, { f: 900, g: o.g * 0.5, pan: o.pan }); S.flap(t + 0.3, { dur: d - 0.3 + (o.after == null ? 2 : o.after), g: o.g, pan: o.pan }); },
      // multidão: murmúrio de muitas vozes; o.from/o.to = volume no começo/fim (cresce), o.n vozes
      crowd: (t, o) => { const d = o.dur || 6, n = o.n || 18, r = rand('crowd' + t), g0 = o.from == null ? 1 : o.from, g1 = o.to == null ? 1 : o.to, env = (x) => g0 + (g1 - g0) * Math.min(1, Math.max(0, (x - t) / d)); for (let i = 0; i < n; i++) voice(t + r() * 0.6, d - 0.6, { f0: (r() < 0.5 ? 105 : 190) * (0.85 + r() * 0.35), pan: (r() * 2 - 1) * 0.85, gain: 0.05 * o.g, env, syl: 0.17, seed: i, verb: 0.2 }); noise(t, { dur: d, color: 'pink', filter: 'bandpass', f: 600, q: 0.7, a: Math.min(2, d / 3), hold: d * 0.5, gain: 0.1 * o.g * Math.max(g0, g1), verb: 0.2 }); },
      // gritos curtos de multidão ("ê!", "hei!")
      shouts: (t, o) => { const d = o.dur || 3, r = rand('shout' + t); for (let x = 0; x < d; x += (o.every || 0.35) * (0.5 + r())) voice(t + x, 0.35 + r() * 0.3, { f0: 230 + r() * 140, pan: (r() * 2 - 1) * 0.8, gain: 0.12 * o.g, syl: 0.28, seed: x, verb: 0.3 }); },
      // aplauso: muitas palmas, densidade crescente
      applause: (t, o) => { const d = o.dur || 3, r = rand('clap' + t), n = Math.round(d * (o.rate || 90)); for (let i = 0; i < n; i++) { const u = r(), x = t + u * d, ga = Math.min(1, u * d / 0.8); noise(x, { dur: 0.02 + r() * 0.015, filter: 'bandpass', f: 1000 + r() * 1800, q: 1.1, a: 0.001, gain: (0.09 + r() * 0.08) * o.g * ga, pan: (r() * 2 - 1) * 0.85 }); } noise(t, { dur: d, color: 'pink', filter: 'bandpass', f: 1800, q: 0.5, a: 0.8, hold: d - 1.4, gain: 0.08 * o.g }); },
      // mar: ondas crescendo e quebrando, espuma chiando
      waves: (t, o) => { const d = o.dur || 8, ev = o.every || 2.2, r = rand('waves' + t); for (let x = 0; x < d - 1.5; x += ev * (0.75 + r() * 0.5)) { const pn = clampP((o.pan || 0) + (r() - 0.5) * 1.2), ga = o.g * (0.7 + r() * 0.4); noise(t + x, { dur: 1.4, color: 'pink', filter: 'lowpass', f: [[0, 250], [1.2, 1100]], a: 1.2, gain: 0.2 * ga, pan: pn, bus: 'amb' }); noise(t + x + 1.15, { dur: 0.9, color: 'pink', filter: 'lowpass', f: [[0, 4500], [0.8, 900]], a: 0.03, gain: 0.32 * ga, pan: pn, verb: 0.15 }); noise(t + x + 1.3, { dur: 2.0, filter: 'highpass', f: [[0, 2500], [2, 5500]], a: 0.1, gain: 0.09 * ga, pan: pn, bus: 'amb' }); } },
      // respingo / coluna d'água
      splash: (t, o) => { const r = rand('splash' + t); noise(t, { dur: 0.5, color: 'pink', filter: 'bandpass', f: [[0, 2500], [0.5, 900]], q: 0.6, a: 0.005, gain: 0.35 * o.g, pan: o.pan, verb: 0.2 }); for (let i = 0; i < 14; i++) noise(t + 0.15 + r() * 0.9, { dur: 0.02, filter: 'bandpass', f: 1500 + r() * 2500, q: 3, a: 0.001, gain: 0.07 * o.g * r(), pan: clampP((o.pan || 0) + (r() - 0.5) * 0.4) }); },
      // água batendo no casco
      hull: (t, o) => { const d = o.dur || 4, r = rand('hull' + t); for (let x = 0; x < d; x += 0.7 + r() * 0.6) { noise(t + x, { dur: 0.35, color: 'brown', filter: 'lowpass', f: 380, a: 0.02, gain: 0.35 * o.g, pan: o.pan }); noise(t + x + 0.05, { dur: 0.3, color: 'pink', filter: 'bandpass', f: 900, q: 0.8, a: 0.03, gain: 0.08 * o.g, pan: o.pan }); } },
      // explosão de bomba: estouro + grave + destroços. o.dist 0 (perto) .. 1 (longe)
      bomb: (t, o) => { const ds = o.dist == null ? 0.3 : o.dist, top = 9000 - 7500 * ds, r = rand('bomb' + t); noise(t, { dur: 0.12, filter: 'lowpass', f: top, a: 0.001, gain: 0.45 * o.g * (1 - 0.6 * ds), pan: o.pan }); tone(t, { f: [[0, 75], [0.9, 26]], dur: 1.4, gain: 0.5 * o.g, a: 0.005, pan: o.pan }); noise(t, { dur: 2.6, color: 'brown', filter: 'lowpass', f: [[0, 900 - 500 * ds], [2.4, 110]], a: 0.01, gain: 0.7 * o.g, verb: 0.35, pan: o.pan }); if (ds < 0.85) for (let i = 0; i < 22; i++) { const x = 0.25 + Math.pow(r(), 1.6) * 1.6; noise(t + x, { dur: 0.03, filter: 'bandpass', f: 1200 + r() * 3000, q: 2, a: 0.001, gain: 0.1 * o.g * (1 - ds) * (1 - x / 2), pan: clampP((o.pan || 0) + (r() - 0.5) * 0.5) }); } },
      // bombardeio distante em sequência
      barrage: (t, o) => { const n = o.n || 5, r = rand('barr' + t); let x = 0; for (let i = 0; i < n; i++) { S.bomb(t + x, { g: o.g * (0.6 + r() * 0.4), dist: o.dist == null ? 0.85 : o.dist, pan: clampP((o.pan || 0) + (r() - 0.5) * 0.6) }); x += (o.every || 0.45) * (0.6 + r() * 0.8); } },
      // tiro de canhão: estalo seco + corpo grave + eco
      cannon: (t, o) => { const ds = o.dist || 0; noise(t, { dur: 0.25, filter: 'lowpass', f: [[0, 8000 - 4000 * ds], [0.2, 600]], a: 0.001, gain: 0.5 * o.g, pan: o.pan }); tone(t, { f: [[0, 110], [0.35, 36]], dur: 0.6, gain: 0.45 * o.g, a: 0.002, pan: o.pan }); noise(t, { dur: 1.4, color: 'brown', filter: 'lowpass', f: 300, a: 0.003, gain: 0.55 * o.g, verb: 0.5, pan: o.pan }); [0.42, 0.95].forEach((e, i) => noise(t + e, { dur: 0.8, color: 'brown', filter: 'lowpass', f: 420 - i * 150, a: 0.03, gain: (0.18 - i * 0.07) * o.g, verb: 0.6, pan: clampP(-(o.pan || 0) * 0.6) })); },
      // helicóptero: rotor "tchop" pulsado + turbina, com doppler e volume pela distância
      heli: (t, o) => { const [t0, t1, tr] = span(t, o, 6), mo = motionOf(tr, o.ref || 7, o.c || 70), rate = o.rate || 10.5;
        for (let x = t0; x < t1;) { const m = mo(x), e = Math.min(1, (x - t0) / 0.6, (t1 - x) / 0.6), ga = o.g * m.g * e, bright = Math.min(1, m.g * 1.4);
          if (ga > 0.003) { tone(x, { f: [[0, 85 * m.dop], [0.05, 42 * m.dop]], dur: 0.075, gain: 0.32 * ga, a: 0.003, pan: m.pan }); noise(x, { dur: 0.06, color: 'pink', filter: 'bandpass', f: 380 + 900 * bright, q: 0.9, a: 0.003, gain: 0.3 * ga, pan: m.pan }); }
          x += 1 / (rate * m.dop); }
        const w = moverOut(t0, t1, mo, { g: o.g * 0.05, verb: 0.05 }); const s1 = dopOsc(t0, t1, mo, 1650), s2 = dopOsc(t0, t1, mo, 3300, 'triangle'); s1.connect(w); const h = ctx.createGain(); h.gain.value = 0.4; s2.connect(h); h.connect(w);
        const nz = noiseSrc(t0, t1, 'pink'), bp = biq('bandpass', 2200, 0.6), wn = moverOut(t0, t1, mo, { g: o.g * 0.12, verb: 0 }); nz.connect(bp); bp.connect(wn); },
      // avião de hélice: motor ronco + zumbido da hélice + vento, doppler
      prop: (t, o) => { const [t0, t1, tr] = span(t, o, 5), mo = motionOf(tr, o.ref || 8, o.c || 45), w = moverOut(t0, t1, mo, { g: o.g * 0.2, verb: 0.1 });
        const lp = biq('lowpass', 1400, 0.7); [[96, 'sawtooth', 0.5], [48, 'sawtooth', 0.6], [192, 'square', 0.12]].forEach(([f, ty, gg]) => { const ga = ctx.createGain(); ga.gain.value = gg; dopOsc(t0, t1, mo, f, ty).connect(ga); ga.connect(lp); });
        const am = ctx.createGain(); am.gain.value = 0.6; const lfo = dopOsc(t0, t1, mo, 28); const lg = ctx.createGain(); lg.gain.value = 0.4; lfo.connect(lg); lg.connect(am.gain); lp.connect(am); am.connect(w);
        const nz = noiseSrc(t0, t1, 'pink'), bp = biq('bandpass', 800, 0.6), wn = moverOut(t0, t1, mo, { g: o.g * 0.35, verb: 0 }); nz.connect(bp); bp.connect(wn); },
      // jato: rasgo de ar + assobio da turbina, doppler forte
      jet: (t, o) => { const [t0, t1, tr] = span(t, o, 4), mo = motionOf(tr, o.ref || 6, o.c || 30), w = moverOut(t0, t1, mo, { g: o.g * 0.5, verb: 0.15 });
        const nz = noiseSrc(t0, t1, 'pink'), bp = biq('bandpass', 1400, 0.4); nz.connect(bp); bp.connect(w); const pts = []; for (let x = t0; x <= t1; x += 0.04) pts.push([x, 900 + 2600 * mo(x).g * mo(x).dop]); lin(bp.frequency, pts);
        const wh = moverOut(t0, t1, mo, { g: o.g * 0.04, verb: 0 }); dopOsc(t0, t1, mo, 3800).connect(wh); const br = moverOut(t0, t1, mo, { g: o.g * 0.4, verb: 0 }), b2 = noiseSrc(t0, t1, 'brown'), lp = biq('lowpass', 260); b2.connect(lp); lp.connect(br); },
      // carro: motor (giro sobe e desce), pneus, freio ao parar em o.stop (s depois de t), motor desliga
      car: (t, o) => { const d = o.dur || 3, st = o.stop == null ? d : o.stop, t1 = t + d, mo = o.track ? motionOf(o.track, o.ref || 5, 200) : () => ({ g: 1, pan: o.pan || 0, dop: 1 }), w = moverOut(t, t1, mo, { g: o.g * 0.3, verb: 0.05 });
        const e = ctx.createOscillator(); e.type = 'sawtooth'; lin(e.frequency, [[t, 38], [t + st * 0.4, 62], [t + st * 0.75, 50], [t + st, 30], [t1, 28]]); const lp = biq('lowpass', 500, 1.2); e.connect(lp); lp.connect(w); e.start(at(t)); e.stop(at(t1) + 0.05);
        const tz = noiseSrc(t, t1, 'brown'), tl = biq('lowpass', 600), tg = ctx.createGain(); lin(tg.gain, [[t, 0], [t + 0.4, 1.1], [t + st - 0.2, 0.9], [t + st, 0], [t1, 0]]); tz.connect(tl); tl.connect(tg); tg.connect(w);
        if (st < d) { tone(t + st - 0.35, { f: [[0, 2300], [0.3, 1900]], type: 'triangle', dur: 0.35, gain: 0.04 * o.g, a: 0.05, pan: o.pan }); S.thud(t + st + 0.5, { f: 70, g: o.g * 0.25, pan: o.pan }); } },
      door: (t, o) => { S.click(t - 0.12, { g: o.g * 0.6, pan: o.pan }); S.slap(t, o); S.thud(t, { f: 120, g: o.g * 0.6, pan: o.pan }); },
      // passos de tropa em cadência: o.every (passo), o.n soldados (espalha o golpe), o.stomp = batida final
      march: (t, o) => { const d = o.dur || 3, ev = o.every || 0.5, n = o.n || 12, r = rand('march' + t), spread = Math.min(4, 1 + Math.floor(n / 5));
        for (let x = 0; x < d; x += ev) { for (let k = 0; k < spread; k++) { const j = x + (r() - 0.5) * 0.035, ga = o.g * (k ? 0.55 : 1); tone(t + j, { f: [[0, 120], [0.08, 55]], dur: 0.12, gain: 0.32 * ga, pan: o.pan }); noise(t + j, { dur: 0.08, filter: 'bandpass', f: 1500 + r() * 800, q: 0.9, a: 0.002, gain: 0.2 * ga, pan: clampP((o.pan || 0) + (r() - 0.5) * 0.3) }); } if (r() < 0.5) noise(t + x + 0.06, { dur: 0.05, filter: 'highpass', f: 5000, gain: 0.05 * o.g, pan: o.pan }); }
        if (o.stomp) { S.thud(t + d, { f: 95, g: o.g * 1.2, pan: o.pan }); noise(t + d, { dur: 0.18, filter: 'bandpass', f: 1300, q: 0.7, gain: 0.35 * o.g, pan: o.pan }); } },
      // máquina de escrever: o.lines linhas de o.line s; tecla + haste batendo, sino no fim da linha, retorno do carro
      typewriter: (t, o) => { const L = o.lines || 3, ln = o.line || 0.4, r = rand('tw' + t); for (let l = 0; l < L; l++) { const t0 = t + l * ln, te = t0 + ln - 0.12; for (let x = t0; x < te; x += 0.05 + r() * 0.03) { S.typebar(x, { g: o.g * (0.75 + r() * 0.3), pan: o.pan }); tone(x + 0.012, { f: 95, dur: 0.05, gain: 0.12 * o.g, pan: o.pan }); } S.ding(te - 0.03, { f: 'A6', g: o.g * 0.5, pan: o.pan }); noise(te + 0.02, { dur: 0.09, filter: 'bandpass', f: [[0, 900], [0.09, 2600]], q: 1.4, gain: 0.25 * o.g, pan: o.pan }); S.tock(te + 0.1, { f: 380, g: o.g * 0.5, pan: o.pan }); } },
      // cédulas: maço batendo e folheando
      cash: (t, o) => { S.paper(t, { g: o.g * 0.9, dur: 0.16, pan: o.pan }); S.tick(t + 0.05, { f: 3800, g: o.g * 0.6, pan: o.pan }); S.slap(t + 0.12, { g: o.g * 0.25, pan: o.pan }); },
      // pássaros: trinados e assobios, o.n cantos em o.dur s
      birds: (t, o) => { const d = o.dur || 4, n = o.n || 5, r = rand('birds' + t); for (let i = 0; i < n; i++) { const x = t + r() * d, f = 2600 + r() * 2200, pn = (r() * 2 - 1) * 0.8, kind = r(); if (kind < 0.4) { for (let j = 0; j < 4 + Math.floor(r() * 5); j++) tone(x + j * 0.055, { f: [[0, f], [0.03, f * 1.25], [0.05, f * 0.95]], dur: 0.05, gain: 0.05 * o.g, a: 0.003, pan: pn, verb: 0.2 }); } else if (kind < 0.75) { tone(x, { f: [[0, f * 0.7], [0.18, f * 1.15]], dur: 0.2, gain: 0.05 * o.g, a: 0.02, pan: pn, verb: 0.25 }); tone(x + 0.26, { f: [[0, f * 1.1], [0.2, f * 0.75]], dur: 0.22, gain: 0.045 * o.g, a: 0.02, pan: pn, verb: 0.25 }); } else { for (let j = 0; j < 3; j++) tone(x + j * 0.11, { f: [[0, f * 1.2], [0.06, f * 0.8]], dur: 0.07, gain: 0.045 * o.g, a: 0.004, pan: pn, verb: 0.2 }); } } },
      // vento nas árvores: rajadas + folhas
      wind: (t, o) => { const d = o.dur || 6, r = rand('wind' + t); noise(t, { dur: d, color: 'pink', filter: 'bandpass', f: 700, q: 0.5, a: Math.min(1.5, d / 3), hold: d * 0.5, gain: 0.1 * o.g, bus: 'amb' }); for (let x = 0; x < d - 1; x += 1.6 + r() * 1.4) { const gd = 1.8 + r() * 1.2; noise(t + x, { dur: gd, color: 'pink', filter: 'bandpass', f: [[0, 600], [gd * 0.5, 1500 + r() * 800], [gd, 700]], q: 0.6, a: gd * 0.45, gain: 0.14 * o.g, pan: (r() - 0.5) * 1.2, bus: 'amb' }); for (let k = 0; k < 10; k++) noise(t + x + gd * (0.2 + r() * 0.6), { dur: 0.03, filter: 'highpass', f: 3500, a: 0.004, gain: 0.05 * o.g * r(), pan: (r() - 0.5) * 1.4, bus: 'amb' }); } },
      // apito de navio
      horn: (t, o) => { const d = o.dur || 1.8, f = o.f || 98; [1, 1.5, 2.02].forEach((m, i) => tone(t, { f: f * m, type: 'sawtooth', dur: d, a: 0.08, hold: d - 0.5, gain: [0.09, 0.06, 0.03][i] * o.g, filter: 'lowpass', f2: 1100, verb: 0.5, pan: o.pan })); },
      // motor grande (navio, barcaça) contínuo
      engine: (t, o) => { const d = o.dur || 6, f = o.f || 44; tone(t, { f, type: 'sawtooth', dur: d, a: Math.min(1, d / 4), hold: d * 0.6, gain: 0.09 * o.g, filter: 'lowpass', f2: 260, pan: o.pan }); noise(t, { dur: d, color: 'brown', filter: 'bandpass', f: f * 2.3, q: 1.2, a: Math.min(1, d / 4), hold: d * 0.6, gain: 0.3 * o.g, pan: o.pan }); for (let x = 0; x < d; x += 1 / (f / 4)) noise(t + x, { dur: 0.03, color: 'brown', filter: 'lowpass', f: 300, gain: 0.05 * o.g * Math.min(1, x / 0.8, (d - x) / 0.8), pan: o.pan }); },
      // holofote: relé batendo + arco elétrico zumbindo
      searchlight: (t, o) => { const d = o.dur || 5; S.stamp(t, { g: o.g * 0.6, pan: o.pan }); tone(t + 0.05, { f: 100, type: 'sawtooth', dur: d, a: 0.3, hold: d - 0.8, gain: 0.025 * o.g, filter: 'bandpass', f2: 1200, q: 1.5, pan: o.pan }); noise(t + 0.05, { dur: d, filter: 'highpass', f: 6000, a: 0.2, hold: d - 0.6, gain: 0.025 * o.g, pan: o.pan }); S.shimmer(t + 0.05, { g: o.g * 0.7, dur: 1.0, pan: o.pan }); },
      sonar: (t, o) => { tone(t, { f: 1450, dur: 1.5, a: 0.005, gain: 0.1 * o.g, verb: 0.9, pan: o.pan }); tone(t, { f: 2900, dur: 0.4, a: 0.005, gain: 0.02 * o.g, verb: 0.9, pan: o.pan }); },
      mic: (t, o) => { S.click(t, o); noise(t + 0.01, { dur: 0.25, color: 'brown', filter: 'lowpass', f: 200, gain: 0.25 * o.g }); tone(t + 0.05, { f: [[0, 2200], [0.6, 2350]], dur: 0.7, gain: 0.012 * o.g, a: 0.2 }); },
    });

    function play(name, t, opts) {
      const fn = S[name];
      if (!fn) throw new Error('unknown sound: ' + name);
      const o2 = Object.assign({}, opts); o2.g = o2.gain == null ? 1 : o2.gain;
      if (opts && opts.minor) withMinor(() => fn(t, o2)); else fn(t, o2);
    }

    // everything scheduled inside fn counts as minor (quieter in voiceover mode)
    function withMinor(fn) { const was = inMinor; inMinor = true; try { fn(); } finally { inMinor = was; } }

    // ---- beds: continuous sound under a stretch of time. bed(name, t0, t1, opts)
    function bed(name, t0, t1, p) {
      if (VO) return;
      p = p || {}; const g = p.gain == null ? 1 : p.gain, d = t1 - t0, fade = Math.min(0.4, d / 4);
      const long = (q) => Object.assign({ dur: d, a: fade, hold: d - fade * 2, bus: 'amb' }, q);
      if (name === 'room') noise(t0, long({ color: 'brown', filter: 'lowpass', f: 320, gain: 0.12 * g }));
      else if (name === 'hiss') noise(t0, long({ color: 'pink', filter: 'highpass', f: 5000, gain: 0.02 * g }));
      else if (name === 'hum') { tone(t0, long({ f: 60, gain: 0.05 * g })); tone(t0, long({ f: 120, gain: 0.025 * g })); tone(t0, long({ f: 180, type: 'triangle', gain: 0.012 * g })); }
      else if (name === 'rain') { noise(t0, long({ color: 'pink', filter: 'bandpass', f: 2500, q: 0.4, gain: 0.08 * g })); const r = rand('rain'); for (let x = 0; x < d; x += 0.04 + r() * 0.08) noise(t0 + x, { dur: 0.01, filter: 'highpass', f: 4000, gain: 0.04 * g * r(), bus: 'amb', pan: r() * 1.6 - 0.8 }); }
      else if (name === 'projector') { noise(t0, long({ color: 'pink', filter: 'highpass', f: 3000, gain: 0.03 * g })); for (let x = 0; x < d; x += 1 / 24) S.tock(t0 + x, { f: 700, g: 0.04 * g, pan: 0.3 }); }
      else if (name === 'vinyl') { noise(t0, long({ color: 'pink', filter: 'bandpass', f: 1500, q: 0.5, gain: 0.025 * g })); const r = rand('vinyl'); for (let x = 0; x < d; x += 0.08 + r() * 0.4) noise(t0 + x, { dur: 0.006, filter: 'highpass', f: 2500, gain: 0.08 * g * r(), bus: 'amb' }); }
      else throw new Error('unknown bed: ' + name);
    }

    // ---- music: optional light beds that sit under the effects. music(name, t0, t1, { bpm, chords, gain })
    // chords: list of note arrays, one per bar, cycled. e.g. [['C4','E4','G4','B4'], ['A3','C4','E4','G4']]
    function music(name, t0, t1, p) {
      if (VO) return;
      p = p || {}; const g = p.gain == null ? 1 : p.gain, bpm = p.bpm || 100, beat = 60 / bpm, bar = beat * 4;
      const chords = p.chords || [['C4', 'E4', 'G4', 'B4'], ['A3', 'C4', 'E4', 'G4'], ['F3', 'A3', 'C4', 'E4'], ['G3', 'B3', 'D4', 'F4']];
      let i = 0;
      for (let t = t0; t < t1 - 0.05; t += bar, i++) {
        const ch = chords[i % chords.length], len = Math.min(bar, t1 - t);
        if (name === 'pad' || name === 'pulse') ch.forEach((n, k) => { tone(t, { f: n, type: 'triangle', dur: len + 0.3, gain: 0.035 * g, a: 0.25, hold: len - 0.3, bus: 'music', filter: 'lowpass', f2: 1400, pan: (k - 1.5) * 0.25, verb: 0.25 }); tone(t, { f: hz(n) * 1.004, type: 'sine', dur: len + 0.3, gain: 0.03 * g, a: 0.3, hold: len - 0.3, bus: 'music' }); });
        if (name === 'pulse') for (let b = 0; b < 4 && t + b * beat < t1 - 0.05; b++) {
          const tb = t + b * beat;
          tone(tb, { f: [[0, 110], [0.1, 50]], dur: 0.18, gain: (b % 2 ? 0.16 : 0.26) * g, bus: 'music' });
          noise(tb + beat / 2, { dur: 0.04, filter: 'highpass', f: 7000, gain: 0.05 * g, bus: 'music' });
          tone(tb + beat / 2, { f: hz(ch[0]) / 2, type: 'triangle', dur: beat * 0.45, gain: 0.08 * g, bus: 'music' });
        }
        if (name === 'chip') for (let s = 0; s < 8 && t + s * beat / 2 < t1 - 0.05; s++) {
          const ts = t + s * beat / 2;
          tone(ts, { f: hz(ch[0]) / 2, type: 'triangle', dur: beat * 0.45, gain: 0.12 * g, a: 0.001, hold: beat * 0.35, bus: 'music' });
          tone(ts, { f: ch[[0, 1, 2, 3, 2, 1, 2, 3][s]], type: 'square', dur: beat * 0.4, gain: 0.03 * g, a: 0.001, hold: beat * 0.25, bus: 'music' });
        }
      }
    }

    // faixas (opts.stem): 'bed' = fundo contínuo (cede muito à voz), 'act' = ações (cedem pouco e se ouvem sob a fala).
    // Fundo: sons de ambiente pelo nome, ou qualquer som com dur ≥ 3 s (passos, bandeira batendo, fogo: tapete contínuo
    // que cobriria a fala). Ação = som curto (impacto, apito, placa). opts.bed / opts.act forçam a faixa.
    const BEDS = new Set(['waves', 'hull', 'wind', 'birds', 'engine', 'crowd', 'applause']);
    // o.act (lista de tempos dos eventos de ação da cena): som curto que não começa até 0,6 s depois de um evento marcado
    // vai para o fundo. Assim uma série (canhões, caixotes, estalos) não vira tapete na faixa de ação.
    // veículo/máquina longo (helicóptero, avião, tanque, carro) que começa num evento marcado da cena é ação, não fundo:
    // no fundo ele cedia 16:1 à voz e sumia (nota do usuário, 2026-11-23). Ambiência pura (mar, vento, pássaros, multidão) segue fundo.
    const AMB = new Set(['waves', 'wind', 'birds', 'crowd', 'applause']);
    const noEvento = (t) => !!(o.act && o.act.some((a) => t >= a - 0.08 && t <= a + 0.6));
    const isBed = (name, p, t) => (p && p.act ? false : p && p.bed ? true
      : (!(name && AMB.has(name)) && noEvento(t)) ? false
      : (name && BEDS.has(name)) || !!(p && (p.dur || 0) >= 3) || (o.act ? !noEvento(t) : false));
    const keep = (b) => !o.stem || (o.stem === 'bed') === b;
    const now = {
      play: (n, t, p) => { if (keep(isBed(n, p, t))) play(n, t, p); },
      tone: (t, p) => { if (keep(isBed(null, p, t))) tone(t, p); },
      noise: (t, p) => { if (keep(isBed(null, p, t))) noise(t, p); },
    };
    // densidade (notas do usuário, 2026-11-23). 1ª versão cortava som a som e matou cadeias (dominós, bombardeio):
    // "o problema não era a quantidade, eram efeitos além do contexto da cena". Regra atual:
    // 1. Gesto = sons a < 0,12 s um do outro, mais a CADEIA: o mesmo som repetido até 0,8 s depois do último som do gesto
    //    (dominós, rajada, série de bombas) fica inteiro.
    // 2. Impacto (HIGH) fica sempre. Gesto comum só sai se começar a menos de DENS.gap s (1,0) de outro que ficou
    //    ou dentro de uma cadeia que ainda está tocando (empilhar em cima da ação principal).
    // 3. Sopro/vento de transição (LOW) só entra onde não há outro gesto a DENS.lowFree s (2,5), e no máximo 1 a cada DENS.gapLow s (8).
    // Fundo contínuo (BEDS ou dur ≥ 3 s) não entra na conta. Determinístico: as 3 faixas saem iguais.
    const DENS = Object.assign({ gap: 1.0, lowFree: 2.5, gapLow: 8 }, o.dens === true ? {} : o.dens || {});
    const HIGH = new Set(['bomb', 'shot', 'boom', 'cannon', 'impact', 'collapse', 'splash', 'explosion', 'thud', 'stomp', 'door', 'bell', 'horn', 'shouts']);
    const LOW = new Set(['whoosh', 'swish', 'sweep', 'riser', 'shimmer']);
    const Q = [];
    const longo = (n, p) => (p && p.bed) || (n && BEDS.has(n)) || !!(p && (p.dur || 0) >= 3);
    const fila = (f, n, t, p) => { p = Object.assign({}, p, { minor: !!(p && p.minor) || inMinor }); if (longo(n, p)) now[f](...(f === 'play' ? [n, t, p] : [t, p])); else Q.push({ f, n, t, p }); };
    const flush = () => {
      Q.sort((a, b) => a.t - b.t);
      const gs = [];
      for (const c of Q) {
        const g = gs[gs.length - 1];
        const junto = g && (c.t - g.fim < 0.12 || (c.n && g.ns.has(c.n) && c.t - g.fim <= 0.8));
        if (junto) { g.c.push(c); g.fim = c.t; if (c.n) g.ns.add(c.n); } else gs.push({ t: c.t, fim: c.t, c: [c], ns: new Set(c.n ? [c.n] : []) });
      }
      gs.forEach((g) => { const ns = [...g.ns]; g.hi = ns.some((n) => HIGH.has(n)); g.lo = ns.length > 0 && ns.every((n) => LOW.has(n)); });
      const ok = new Set();
      let last = -99, fimCadeia = -99;
      for (const g of gs) {
        if (g.lo) continue;
        if (!g.hi && (g.t - last < DENS.gap || g.t < fimCadeia)) continue;
        ok.add(g); last = g.t; if (g.fim - g.t > 0.3) fimCadeia = Math.max(fimCadeia, g.fim + 0.3);
      }
      const firmes = gs.filter((g) => ok.has(g));
      let lastLow = -99;
      for (const g of gs) {
        if (!g.lo || g.t - lastLow < DENS.gapLow) continue;
        if (firmes.some((h) => h.t < g.t + DENS.lowFree && h.fim > g.t - DENS.lowFree)) continue;
        ok.add(g); lastLow = g.t;
      }
      const kept = [];
      for (const g of gs) { if (!ok.has(g)) continue; kept.push(g.t); for (const c of g.c) now[c.f](...(c.f === 'play' ? [c.n, c.t, c.p] : [c.t, c.p])); }
      return { gestos: gs.length, ficaram: kept.length, kept, spans: gs.filter((g) => ok.has(g)).map((g) => [g.t, g.fim]), fora: gs.filter((g) => !ok.has(g)).map((g) => [g.t, g.fim]) };
    };
    return {
      play: (n, t, p) => (o.dens ? fila('play', n, t, p) : now.play(n, t, p)),
      tone: (t, p) => (o.dens ? fila('tone', null, t, p) : now.tone(t, p)),
      noise: (t, p) => (o.dens ? fila('noise', null, t, p) : now.noise(t, p)),
      flush,
      bed, music, withMinor, hz, track, pass, vo: VO, sounds: Object.keys(S),
    };
  };

  // Live playback for a player: SOUND.live(scoreFn, fromT, { voiceover, master }) starts the score from explainer time
  // fromT right now and returns stop(). Call stop() on pause or seek, and SOUND.live again on play.
  SOUND.live = function (fn, fromT, opts) {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    fn(SOUND.kit(ctx, Object.assign({}, opts, { start: fromT || 0, delay: 0.03 })));
    return () => { try { ctx.close(); } catch (e) {} };
  };

  // Render a style's explainerSound into an OfflineAudioContext; returns interleaved float stereo.
  SOUND.renderOffline = async function (fn, duration, sampleRate, kitOpts) {
    const sr = sampleRate || 48000, len = Math.ceil(duration * sr);
    const ctx = new OfflineAudioContext(2, len, sr);
    const kit = SOUND.kit(ctx, kitOpts || {});
    fn(kit);
    const dens = kitOpts && kitOpts.dens ? kit.flush() : null;
    const buf = await ctx.startRendering();
    const L = buf.getChannelData(0), R = buf.getChannelData(1), inter = new Float32Array(len * 2);
    let peak = 0;
    for (let i = 0; i < len; i++) { inter[2 * i] = L[i]; inter[2 * i + 1] = R[i]; peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i])); }
    return { inter, peak, frames: len, sr, dens };
  };
})();
