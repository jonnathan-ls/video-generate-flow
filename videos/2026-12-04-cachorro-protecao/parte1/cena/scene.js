// scene.js — Parte 1 (B01: Abertura Cold Open + 1ª Cena da Sala, 63.40 s, 37 planos)
// Video: videos/2026-12-04-cachorro-protecao/
// Style: Fotorreal em Código (studio/estilos/fotorreal-codigo/prompt.md inteiro — three.js GPU Vulkan + h264_nvenc)
// Reuses approved rigged German Shepherd (42 bones, welded jaw + dynamic yawn morph, black saddle/mask, fur micro-normal,
// Snell refractive eyes, sculpted wet rhinarium) & Poly Haven CC0 room assets from _antigo-15s.
window.__leito = 'quiet late afternoon living room tone soft distant indoor air';
window.__leitoEnv = [
  [0.0, 0.95, 0.15],
  [14.9, 1.0, 0.10],
  [15.48, 0.72, 0.40],
  [24.18, 0.85, 0.25],
  [33.85, 1.05, 0.10],
  [44.05, 0.60, 0.35],
  [44.55, 0.95, 0.08],
  [65.00, 1.0, 0.05],
];

window.STYLE = {
  id: 'fotorreal-codigo-cao-parte1',
  name: 'Fotorreal em Código — Parte 1 (Cold Open + 1ª Cena, 65.00 s, 38 Planos)',
  duration: 65.00,
  render: {
    samples: 64,
    fps: 30,
    shutter: 0.5,
    fov: 38,
    near: 0.05,
    far: 45,
    tone: 'agx',
    exposure: 1.16,
    bloom: 0.20,
    bloomThreshold: 0.94,
    bloomRadius: 1.15,
    vignette: 0.18, // <= 0.20 per C10 (feedback-collage-fx-quality.md:10)
    grain: 0.017,
    ca: 0.0014,
    saturation: 0.96,
    contrast: 1.05,
    lift: 0.006,
    shadows: true,
    ssao: 0.28,
    ssaoRadius: 0.16,
    ssaoBias: 0.022,
    ssgi: 0.68,
    ssgiRadius: 0.75,
    ssgiBounce: 0.44,
    vogelBokeh: true,
    cocPolish: 1.35,
    background: '#0a0b0e',
  },

  // ---------------------------------------------------------------- Sound Design (lib/sound.js + Earshot timbre tags + J/L cuts)
  sound(k, events, only = 'all') {
    const doBed = only === 'all' || only === 'bed';
    const doAct = only === 'all' || only === 'act';
    const log = (t, kind, reason, note, som, extra = {}) => {
      if (events) events.push(Object.assign({ t: +t.toFixed(2), kind, reason, note, som }, extra));
    };

    // ---- CONTINUOUS AMBIENT BEDS (switch per world with J/L overlaps, never silent)
    if (doBed) {
      // S01 (0.00–15.48): Twilight domestic room
      k.bed('room', 0.0, 15.55, { gain: 0.85 });
      k.noise(0.0, { dur: 15.55, color: 'brown', filter: 'lowpass', f: 145, gain: 0.11, a: 0.3, hold: 14.8, bus: 'amb' });
      k.tone(0.0, { f: 55, type: 'sine', dur: 15.55, gain: 0.055, a: 0.6, hold: 14.2, bus: 'amb' });
      for (let s = 0.6; s < 15.0; s += 1.0) {
        k.noise(s, { dur: 0.012, filter: 'bandpass', f: 2800, q: 4.5, gain: 0.028, pan: -0.45, bus: 'amb' });
      }
      // S02a (15.05–24.30): J-cut clinical laboratory hum + air
      k.bed('hum', 15.05, 24.30, { gain: 0.75 });
      k.noise(15.05, { dur: 9.25, color: 'pink', filter: 'bandpass', f: 520, q: 0.8, gain: 0.055, a: 0.45, hold: 8.3, bus: 'amb' });
      // S02b (23.80–33.95): J-cut larger neutral research hall tone
      k.bed('room', 23.80, 33.95, { gain: 0.92 });
      k.tone(24.0, { f: 65, type: 'sine', dur: 9.95, gain: 0.05, a: 0.5, hold: 8.9, bus: 'amb' });
      // S03 (33.45–44.55): J-cut deep scientific tension + MRI pulse bed
      k.noise(33.45, { dur: 11.1, color: 'brown', filter: 'lowpass', f: 190, gain: 0.14, a: 0.4, hold: 10.2, bus: 'amb' });
      k.tone(35.4, { f: 73.4, type: 'triangle', dur: 8.9, gain: 0.06, a: 0.4, hold: 7.9, filter: 'lowpass', f2: 240, bus: 'amb' });
      // S04 (44.55–65.00): Quiet late-afternoon warm room + distant wall clock (contrast after dry music cut!)
      k.bed('room', 44.55, 65.00, { gain: 0.92 });
      k.noise(44.55, { dur: 20.45, color: 'brown', filter: 'lowpass', f: 135, gain: 0.12, a: 0.35, hold: 19.6, bus: 'amb' });
      k.tone(44.55, { f: 52, type: 'sine', dur: 20.45, gain: 0.048, a: 0.5, hold: 19.4, bus: 'amb' });
      for (let s = 45.0; s < 64.7; s += 1.0) {
        k.noise(s, { dur: 0.013, filter: 'bandpass', f: 2650, q: 4.5, gain: 0.036, pan: -0.48, bus: 'amb' });
      }
    }
    log(0.0, 'ambient', 'scene:S01@0.0', 'silêncio doméstico de fim de tarde na sala', null);
    log(15.48, 'ambient', 'scene:S02@0.0', 'ambiente clínico de laboratório Wilson', null);
    log(33.85, 'ambient', 'scene:S03@0.0', 'tensão grave para estaca e relances épicos', null);
    log(44.55, 'ambient', 'scene:S04@0.0', 'sala silenciosa de fim de tarde com relógio distante', null);

    // ---- SYNCED ACTION SFX (every event anchored to words.json or scene timestamp, with Earshot prompt)
    if (doAct) {
      // CENA 01 (0–15.48 s)
      k.play('thud', 0.12, { f: 76, gain: 0.42 });
      k.play('impact', 2.80, { f: 68, gain: 0.52 });
      k.tone(2.80, { f: [[0, 74], [1.9, 52]], type: 'sine', dur: 2.0, gain: 0.16, a: 0.04, verb: 0.35 });
      // Respiro 1 entry (~3.55 s)
      k.noise(3.55, { dur: 0.85, color: 'pink', filter: 'bandpass', f: [[0, 420], [0.4, 720], [0.85, 360]], q: 1.4, gain: 0.19, a: 0.25, pan: -0.25, verb: 0.2 });
      k.noise(5.18, { dur: 0.35, color: 'brown', filter: 'bandpass', f: [[0, 320], [0.16, 560], [0.35, 260]], q: 1.2, gain: 0.20, a: 0.05, pan: -0.20 });
      k.play('tock', 5.86, { f: 520, gain: 0.32, pan: -0.55 });
      k.play('thud', 6.36, { f: 88, gain: 0.45 });
      k.play('thud', 6.62, { f: 72, gain: 0.30 });
      k.play('whoosh', 7.62, { dur: 0.58, top: 1150, gain: 0.30, pan: 0.22 });
      k.noise(10.30, { dur: 0.95, color: 'pink', filter: 'bandpass', f: [[0, 520], [0.45, 960], [0.95, 380]], q: 1.1, gain: 0.24, a: 0.20, pan: 0.35, verb: 0.25 });
      k.play('thud', 11.54, { f: 64, gain: 0.48 });
      k.noise(12.62, { dur: 0.28, color: 'pink', filter: 'bandpass', f: [[0, 900], [0.14, 1750], [0.28, 800]], q: 1.8, gain: 0.24, a: 0.04, pan: -0.32 });
      k.noise(12.96, { dur: 0.22, color: 'pink', filter: 'bandpass', f: [[0, 860], [0.11, 1650], [0.22, 760]], q: 1.8, gain: 0.18, a: 0.04, pan: -0.32 });
      // Respiro 2 entry (13.55 s) + J-cut riser into Lab (15.05 s)
      k.tone(13.55, { f: [[0, 62], [1.3, 56]], type: 'sine', dur: 1.4, gain: 0.20, a: 0.20, hold: 0.8, verb: 0.35 });
      k.play('whoosh', 15.05, { dur: 0.55, top: 1400, gain: 0.34 });

      // CENA 02a — Lab Wilson (15.48–24.18 s)
      k.play('click', 15.68, { f: 1450, gain: 0.34 });
      k.play('tock', 16.70, { f: 780, gain: 0.30, pan: 0.2 });
      k.noise(18.58, { dur: 0.38, color: 'brown', filter: 'bandpass', f: 380, q: 1.3, gain: 0.24 });
      k.play('impact', 19.32, { f: 96, gain: 0.48 });
      k.play('ding', 21.50, { f: 1320, gain: 0.34, verb: 0.25 });
      k.play('whoosh', 23.80, { dur: 0.50, top: 1100, gain: 0.32 }); // J-cut into Powell

      // CENA 02b — Sala Powell (24.18–33.85 s, incl. dramatic 1.6s respiro after "epiléptica.")
      k.play('tock', 24.52, { f: 420, gain: 0.34 });
      k.play('stamp', 25.94, { f: 110, gain: 0.52 });
      k.noise(28.26, { dur: 0.45, color: 'brown', filter: 'lowpass', f: 340, gain: 0.26 });
      k.play('whoosh', 29.86, { dur: 0.85, top: 920, gain: 0.30 });
      k.play('thud', 30.86, { f: 60, gain: 0.48 });
      // Respiro 3 entry right after "epiléptica." (32.35 s) + J-cut riser into CENA 03 (33.45 s)
      k.tone(32.35, { f: [[0, 62], [1.1, 56]], type: 'sine', dur: 1.25, gain: 0.22, a: 0.12, hold: 0.75, verb: 0.35 });
      k.tone(33.45, { f: [[0, 58], [0.55, 118]], type: 'sine', dur: 0.60, gain: 0.22, a: 0.15 });

      // CENA 03 — Stakes, Epic Flashes & Question (33.85–44.55 s)
      k.play('impact', 34.04, { f: 74, gain: 0.52 });
      k.play('thud', 35.62, { f: 120, gain: 0.48 });
      k.tone(35.70, { f: 180, type: 'triangle', dur: 1.4, gain: 0.16, a: 0.08, hold: 0.9, filter: 'lowpass', f2: 420 });
      k.play('paper', 37.65, { gain: 0.44 });
      k.play('paper', 38.04, { gain: 0.42 });
      k.play('paper', 38.45, { gain: 0.38 });
      k.play('whoosh', 39.42, { dur: 0.65, top: 1600, gain: 0.36 });
      k.play('thud', 40.82, { f: 84, gain: 0.46 });
      k.tone(42.14, { f: [[0, 72], [1.9, 148]], type: 'sine', dur: 2.0, gain: 0.24, a: 0.3, hold: 1.3 });
      k.play('impact', 43.60, { f: 64, gain: 0.50 });

      // CENA 04 — Silent Late-Afternoon Living Room + 4 Signals (44.55–65.00 s)
      k.play('whoosh', 44.55, { dur: 0.65, top: 680, gain: 0.24 });
      k.noise(47.16, { dur: 0.65, color: 'pink', filter: 'bandpass', f: 640, q: 1.0, gain: 0.16, a: 0.25 });
      k.play('click', 49.08, { f: 1650, gain: 0.24, pan: 0.35 });
      k.play('whoosh', 51.34, { dur: 0.60, top: 750, gain: 0.24 });
      k.noise(53.02, { dur: 0.55, color: 'pink', filter: 'bandpass', f: 520, q: 1.3, gain: 0.18, a: 0.18 });
      k.noise(54.84, { dur: 0.42, color: 'brown', filter: 'bandpass', f: 440, q: 1.2, gain: 0.22, a: 0.08 });
      k.play('tock', 56.30, { f: 480, gain: 0.24 });
      k.noise(57.84, { dur: 1.25, color: 'pink', filter: 'bandpass', f: [[0, 360], [0.6, 580], [1.25, 310]], q: 1.3, gain: 0.24, a: 0.30, verb: 0.2 });
      k.noise(61.14, { dur: 0.34, color: 'pink', filter: 'bandpass', f: [[0, 1100], [0.16, 1950], [0.34, 900]], q: 2.0, gain: 0.24, a: 0.04 });
      // Respiro 4 entry (63.35 s)
      k.noise(63.35, { dur: 1.15, color: 'brown', filter: 'lowpass', f: 280, gain: 0.22, a: 0.25, hold: 0.55, verb: 0.25 });
    }

    // Event manifest (strictly word-matched or scene-matched for fx_check.py & Earshot)
    log(0.12, 'thud', 'word:perigo', 'pulso grave na abertura T21', 'a low subtle cinematic sub thud');
    log(2.80, 'impact', 'word:você#1', 'ressonância grave no halo âmbar', 'a deep soft cinematic bass impact');
    log(3.55, 'whoosh', 'scene:S01@3.55', 'respiração e movimento de orelhas no respiro 1', 'soft indoor air movement and dog breathing');
    log(5.18, 'swish', 'word:largou', 'peso das patas no tapete ao virar', 'soft padded footstep shifting lightly on carpet');
    log(5.86, 'tock', 'word:porta', 'estalido sutil na porta fechada', 'a soft distant wooden door latch creak');
    log(6.36, 'thud', 'word:cravou', 'pulso duplo seco no travamento do olhar', 'a tight double heartbeat pulse');
    log(7.62, 'whoosh', 'word:corpo#1', 'passagem óptica do eixo de olhar', 'a low smooth dark cinematic whoosh');
    log(10.30, 'whoosh', 'word:hálito', 'sopro de respiração na pluma âmbar', 'a gentle human exhale breath in quiet room');
    log(11.54, 'thud', 'word:suor', 'pulso grave nas partículas de suor', 'a deep soft low frequency pulse');
    log(12.62, 'swish', 'word:nariz', 'farejo ativo no focinho úmido', 'quick gentle breath inhale through nose');
    log(13.55, 'riser', 'scene:S01@13.55', 'sustentação no respiro 2', 'sint');
    log(15.05, 'whoosh', 'scene:S01@15.05', 'J-cut transição para laboratório Wilson', 'a crisp fast cinematic transition whoosh');

    log(15.68, 'click', 'word:setecentos', 'cliques de bancada de laboratório', 'glass laboratory jar clicking on stainless steel');
    log(16.70, 'tock', 'word:testes', 'encaixe de suporte de amostra', 'metal laboratory canister click');
    log(18.58, 'slap', 'word:cães#1', 'patas do cão andando no piso do lab', 'dog walking lightly on smooth tile floor');
    log(19.32, 'impact', 'word:noventa', 'disparo da barra 93,75%', 'a clean punchy documentary data hit');
    log(21.50, 'ding', 'word:cinco', 'confirmação do resultado 93,75%', 'a soft clean glass laboratory chime');
    log(23.80, 'whoosh', 'scene:S02@8.32', 'J-cut transição para sala Powell', 'a smooth airy transition whoosh');

    log(24.52, 'tock', 'word:segundo', 'cadeira na sala de experimento Powell', 'wooden chair settling on concrete floor');
    log(25.94, 'stamp', 'word:dezenove#1', 'carimbo 19 de 19 zero treino', 'a firm documentary rubber stamp thud');
    log(28.26, 'swish', 'word:encararam', 'cão avançando até o dono', 'dog footsteps approaching steadily on floor');
    log(29.86, 'whoosh', 'word:odor', 'onda química subindo sob a cadeira', 'a low warm rising air wave whoosh');
    log(30.86, 'thud', 'word:epiléptica', 'nota grave no olhar fixo', 'a deep resonant low cinematic boom');
    log(32.35, 'riser', 'scene:S02@16.87', 'sustentação tensa no respiro após 19 de 19', 'sint');
    log(33.45, 'riser', 'scene:S02@17.97', 'J-cut riser para CENA 03', 'sint');

    log(34.04, 'impact', 'word:Ignorar', 'impacto frio no recuo do cão', 'a tense dry low cinematic impact');
    log(35.62, 'thud', 'word:riscos', 'pulso de ressonância magnética fMRI', 'an MRI scanner magnetic pulse hum');
    log(38.04, 'paper', 'word:forte', 'páginas do calendário virando rápido', 'rapid calendar paper pages flipping');
    log(39.42, 'whoosh', 'word:ligando', 'varredura no fio de pelo luminoso', 'a sleek bright airy sweep whoosh');
    log(40.82, 'thud', 'word:estresse#2', 'pico das duas ondas de cortisol', 'a deep pulsing synth bass thud');
    log(43.60, 'impact', 'word:você#2', 'corte seco na pergunta do gancho', 'a clean tight cinematic drum hit');

    log(44.55, 'whoosh', 'word:Fim', 'entrada limpa na sala de fim de tarde', 'a very soft gentle room air swell');
    log(47.16, 'swish', 'word:luz', 'ar quente no feixe de luz', 'sint');
    log(49.08, 'click', 'word:dono#2', 'toque abafado de tela de celular', 'a quiet soft thumb tap on smartphone glass');
    log(51.34, 'whoosh', 'word:dois', 'deslize rente ao tapete 2 metros', 'a very low soft floor glide air sound');
    log(53.02, 'swish', 'word:late', 'respiração nasal calma do cão', 'soft quiet slow exhale breath close up');
    log(54.84, 'swish', 'word:vira', 'roçar de pelo ao virar a cabeça', 'soft fur and collar rustle as dog turns head');
    log(56.30, 'tock', 'word:Desvia', 'pulso íntimo no desvio do olhar', 'a soft muffled wooden wall clock tick');
    log(57.84, 'swish', 'word:bocejo', 'bocejo lento e expiração do cão', 'a quiet dog sigh and slow yawn breath');
    log(61.14, 'swish', 'word:língua', 'estalo úmido da língua no focinho', 'soft subtle wet lip click sound');
    log(63.35, 'riser', 'scene:S04@18.80', 'respiração e relógio no respiro final', 'soft quiet room tone air exhale');
  },

  async build(S) {
    const { THREE, K, scene, renderer } = S;
    const { GLTFLoader, DRACOLoader, HDRLoader, LightProbeGenerator } = window.LOADERS;

    // ---------------------------------------------------------------- Loaders
    const texLoader = new THREE.TextureLoader();
    const loadTex = (url, isColor = true, repeat = [1, 1]) => new Promise((res, rej) => {
      texLoader.load(url, (t) => {
        t.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
        t.wrapS = t.wrapT = THREE.RepeatWrapping;
        t.repeat.set(repeat[0], repeat[1]);
        t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
        res(t);
      }, undefined, rej);
    });

    const gltfLoader = new GLTFLoader();
    const draco = new DRACOLoader();
    draco.setDecoderPath('./node_modules/three/examples/jsm/libs/draco/gltf/');
    gltfLoader.setDRACOLoader(draco);
    const loadGLTF = (url) => new Promise((res, rej) => gltfLoader.load(url, res, undefined, rej));
    const hdrLoader = new HDRLoader();
    const loadHDR = (url) => new Promise((res, rej) => hdrLoader.load(url, res, undefined, rej));

    // ---------------------------------------------------------------- HDRI + PBR Textures
    const hdrTex = await loadHDR('./assets/cayley_interior_2k.hdr');
    hdrTex.mapping = THREE.EquirectangularReflectionMapping;
    const pmrem = new THREE.PMREMGenerator(renderer);
    const hdriEnvRT = pmrem.fromEquirectangular(hdrTex);
    pmrem.dispose();
    hdrTex.dispose();
    scene.environment = hdriEnvRT.texture;
    scene.environmentIntensity = 0.38;
    scene.environmentRotation = new THREE.Euler(0, 2.35, 0);
    scene.fog = new THREE.FogExp2('#121214', 0.028);

    const [
      woodDiff, woodNor, woodRough, woodAo,
      rugDiff, rugNor, rugRough, rugAo,
      wallDiff, wallNor, wallRough, wallAo,
      sofaFabDiff, sofaFabNor, sofaFabRough, sofaFabAo,
      dogFurNor, dogFurRough,
    ] = await Promise.all([
      loadTex('./assets/tex/wood_floor/diff.jpg', true, [4.2, 4.2]),
      loadTex('./assets/tex/wood_floor/nor.jpg', false, [4.2, 4.2]),
      loadTex('./assets/tex/wood_floor/rough.jpg', false, [4.2, 4.2]),
      loadTex('./assets/tex/wood_floor/ao.jpg', false, [4.2, 4.2]),
      loadTex('./assets/tex/rug/diff.jpg', true, [2.8, 2.2]),
      loadTex('./assets/tex/rug/nor.jpg', false, [2.8, 2.2]),
      loadTex('./assets/tex/rug/rough.jpg', false, [2.8, 2.2]),
      loadTex('./assets/tex/rug/ao.jpg', false, [2.8, 2.2]),
      loadTex('./assets/tex/wall/diff.jpg', true, [3.0, 1.5]),
      loadTex('./assets/tex/wall/nor.jpg', false, [3.0, 1.5]),
      loadTex('./assets/tex/wall/rough.jpg', false, [3.0, 1.5]),
      loadTex('./assets/tex/wall/ao.jpg', false, [3.0, 1.5]),
      loadTex('./assets/tex/sofa_fabric/diff.jpg', true, [2.4, 2.4]),
      loadTex('./assets/tex/sofa_fabric/nor.jpg', false, [2.4, 2.4]),
      loadTex('./assets/tex/sofa_fabric/rough.jpg', false, [2.4, 2.4]),
      loadTex('./assets/tex/sofa_fabric/ao.jpg', false, [2.4, 2.4]),
      loadTex('./assets/dog_rigged_nor.jpg', false, [1, 1]),
      loadTex('./assets/dog_rigged_rough.jpg', false, [1, 1]),
    ]);
    dogFurNor.flipY = false; dogFurNor.wrapS = dogFurNor.wrapT = THREE.ClampToEdgeWrapping;
    dogFurRough.flipY = false; dogFurRough.wrapS = dogFurRough.wrapT = THREE.ClampToEdgeWrapping;

    const ensureUV2 = (geo) => {
      if (geo.attributes.uv && !geo.attributes.uv2) geo.setAttribute('uv2', geo.attributes.uv);
      return geo;
    };

    const [sofaGLTF, tableGLTF, plantGLTF, dogGLTF] = await Promise.all([
      loadGLTF('./assets/models/sofa_02/sofa_02_2k.gltf'),
      loadGLTF('./assets/models/side_table_01/side_table_01_2k.gltf'),
      loadGLTF('./assets/models/potted_plant_02/potted_plant_02_2k.gltf'),
      loadGLTF('./assets/dog_rigged.glb'),
    ]);

    const prepShadows = (root, envMult = 0.35) => {
      root.traverse((o) => {
        if (o.isMesh) {
          o.castShadow = true; o.receiveShadow = true;
          if (o.material && o.material.envMapIntensity !== undefined) o.material.envMapIntensity = envMult;
        }
      });
    };

    const softPuffTex = K.canvasTex(128, 128, (ctx, w, h) => {
      const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      g.addColorStop(0.0, 'rgba(255, 226, 168, 0.95)');
      g.addColorStop(0.32, 'rgba(255, 178, 84, 0.45)');
      g.addColorStop(0.68, 'rgba(232, 126, 38, 0.12)');
      g.addColorStop(1.0, 'rgba(180, 80, 18, 0.00)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    });

    const haloTex = K.canvasTex(512, 512, (ctx, w, h) => {
      const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      g.addColorStop(0.00, 'rgba(255, 224, 148, 1.00)');
      g.addColorStop(0.20, 'rgba(255, 182, 82, 0.72)');
      g.addColorStop(0.46, 'rgba(238, 138, 44, 0.25)');
      g.addColorStop(0.76, 'rgba(185, 92, 24, 0.05)');
      g.addColorStop(1.00, 'rgba(110, 50, 10, 0.00)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    });

    // =========================================================================
    // WORLD 1 & 6: APPROVED LIVING ROOM (Twilight Cold Open + Warm Late Afternoon CENA 04)
    // =========================================================================
    const room = new THREE.Group();
    scene.add(room);

    const floorMat = new THREE.MeshPhysicalMaterial({
      map: woodDiff, normalMap: woodNor, normalScale: new THREE.Vector2(0.95, 0.95),
      roughnessMap: woodRough, roughness: 1.0, aoMap: woodAo, aoMapIntensity: 0.95,
      color: new THREE.Color('#6a4c34'), envMapIntensity: 0.16, specularIntensity: 0.35, clearcoat: 0.0,
    });
    const floor = new THREE.Mesh(ensureUV2(new THREE.PlaneGeometry(9.6, 9.6)), floorMat);
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; room.add(floor);

    const rugMat = new THREE.MeshPhysicalMaterial({
      map: rugDiff, normalMap: rugNor, normalScale: new THREE.Vector2(1.2, 1.2),
      roughnessMap: rugRough, roughness: 0.97, aoMap: rugAo, aoMapIntensity: 0.95,
      color: new THREE.Color('#7a6e60'), envMapIntensity: 0.22,
      sheen: 0.30, sheenRoughness: 0.88, sheenColor: new THREE.Color('#a89782'),
    });
    const rug = new THREE.Mesh(ensureUV2(K.roundedBox(3.7, 0.016, 2.85, 0.007, 4)), rugMat);
    rug.position.set(0.25, 0.008, -0.25); rug.receiveShadow = true; rug.castShadow = true; room.add(rug);

    const wallMat = new THREE.MeshPhysicalMaterial({
      map: wallDiff, normalMap: wallNor, normalScale: new THREE.Vector2(0.7, 0.7),
      roughnessMap: wallRough, roughness: 0.95, aoMap: wallAo, aoMapIntensity: 0.85,
      color: new THREE.Color('#6d6864'), envMapIntensity: 0.24,
    });
    const backWall = new THREE.Mesh(ensureUV2(new THREE.BoxGeometry(9.6, 3.2, 0.15)), wallMat);
    backWall.position.set(0, 1.6, -3.15); backWall.receiveShadow = true; room.add(backWall);
    const frontWall = new THREE.Mesh(ensureUV2(new THREE.BoxGeometry(9.6, 3.2, 0.15)), wallMat);
    frontWall.position.set(0, 1.6, 3.55); frontWall.receiveShadow = true; room.add(frontWall);
    const leftWall = new THREE.Mesh(ensureUV2(new THREE.BoxGeometry(0.15, 3.2, 9.6)), wallMat);
    leftWall.position.set(-3.1, 1.6, 0.2); leftWall.receiveShadow = true; room.add(leftWall);
    const rightWall = new THREE.Mesh(ensureUV2(new THREE.BoxGeometry(0.18, 3.2, 9.6)), wallMat);
    rightWall.position.set(3.4, 1.6, 0.2); rightWall.receiveShadow = true; room.add(rightWall);
    const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 9.6), new THREE.MeshStandardMaterial({ color: '#4d4640', roughness: 0.96 }));
    ceiling.rotation.x = Math.PI / 2; ceiling.position.y = 3.15; room.add(ceiling);

    const trimMat = new THREE.MeshPhysicalMaterial({ color: '#2c1f17', roughness: 0.68, envMapIntensity: 0.25 });
    for (const [sz, pos] of [
      [[8.8, 0.11, 0.028], [0, 0.055, -3.06]],
      [[8.8, 0.11, 0.028], [0, 0.055, 3.46]],
      [[0.028, 0.11, 8.8], [-3.01, 0.055, 0.2]],
      [[0.028, 0.11, 8.8], [3.30, 0.055, 0.2]],
    ]) {
      const m = new THREE.Mesh(K.roundedBox(sz[0], sz[1], sz[2], 0.005, 3), trimMat);
      m.position.set(...pos); m.receiveShadow = true; room.add(m);
    }

    // Closed door back-left
    const doorGroup = new THREE.Group();
    doorGroup.position.set(-1.38, 0, -3.06);
    const doorWood = new THREE.MeshPhysicalMaterial({ color: '#4c3627', roughness: 0.70, normalMap: woodNor, normalScale: new THREE.Vector2(0.45, 0.45), envMapIntensity: 0.30 });
    const doorFrame = new THREE.Mesh(K.roundedBox(0.98, 2.18, 0.06, 0.008, 3), trimMat);
    doorFrame.position.set(0, 1.09, 0); doorFrame.receiveShadow = true; doorGroup.add(doorFrame);
    const doorLeaf = new THREE.Mesh(K.roundedBox(0.84, 2.08, 0.045, 0.005, 3), doorWood);
    doorLeaf.position.set(0, 1.04, 0.015); doorLeaf.receiveShadow = true; doorGroup.add(doorLeaf);
    for (const py of [0.62, 1.48]) {
      const pan = new THREE.Mesh(K.roundedBox(0.62, 0.68, 0.014, 0.004, 2), new THREE.MeshPhysicalMaterial({ color: '#3b291d', roughness: 0.76 }));
      pan.position.set(0, py, 0.036); pan.receiveShadow = true; doorGroup.add(pan);
    }
    const doorKnob = new THREE.Mesh(new THREE.SphereGeometry(0.028, 16, 12), new THREE.MeshStandardMaterial({ color: '#8a6f42', metalness: 0.55, roughness: 0.42 }));
    doorKnob.position.set(0.31, 0.98, 0.054); doorGroup.add(doorKnob);
    const doorGapMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#7ca2d4').multiplyScalar(1.45), transparent: true, opacity: 0.48 });
    const doorGap = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 0.018), doorGapMat);
    doorGap.position.set(0, 0.012, 0.043); doorGroup.add(doorGap);
    room.add(doorGroup);

    // Wall frame + wall clock (subtle animated hand!)
    const picFrame = new THREE.Mesh(K.roundedBox(0.76, 0.54, 0.028, 0.006, 3), trimMat);
    picFrame.position.set(0.18, 1.82, -3.05); picFrame.castShadow = true; picFrame.receiveShadow = true; room.add(picFrame);
    const picCanvas = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.44), new THREE.MeshStandardMaterial({ color: '#3b352f', roughness: 0.88 }));
    picCanvas.position.set(0.18, 1.82, -3.034); room.add(picCanvas);

    // Animated curtains (billowing gently in late-afternoon draft!)
    const curtainMat = new THREE.MeshPhysicalMaterial({
      color: '#d4bca2', emissive: new THREE.Color('#ffaa58'), emissiveIntensity: 0.26,
      roughness: 0.94, sheen: 0.4, sheenColor: new THREE.Color('#ffd4a0'),
    });
    const curtainFolds = [];
    for (let i = 0; i < 7; i++) {
      const fold = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.078, 2.75, 16), curtainMat);
      fold.position.set(3.26, 1.42, -0.60 + i * 0.15);
      fold.scale.set(0.6, 1.0, 1.15);
      fold.castShadow = true; fold.receiveShadow = true;
      room.add(fold);
      curtainFolds.push({ mesh: fold, baseX: 3.26, baseZ: -0.60 + i * 0.15, phase: i * 0.72 });
    }

    // Soft elliptical late-afternoon golden sunbeam on the RUG (zero hard rectangular edge on walls!)
    const sunPatchTex = K.canvasTex(512, 512, (ctx, w, h) => {
      const g = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w / 2);
      g.addColorStop(0.0, 'rgba(255, 215, 138, 0.55)');
      g.addColorStop(0.45, 'rgba(255, 198, 112, 0.25)');
      g.addColorStop(0.80, 'rgba(255, 175, 86, 0.06)');
      g.addColorStop(1.0, 'rgba(255, 160, 70, 0.00)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    });
    const sunShaftMat = new THREE.MeshBasicMaterial({
      map: sunPatchTex, color: new THREE.Color('#ffd08a').multiplyScalar(1.05),
      transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, opacity: 0.0,
    });
    const sunShaftGroup = new THREE.Group();
    const floorSunPatchMat = new THREE.MeshBasicMaterial({
      map: sunPatchTex, color: new THREE.Color('#ffcb7e').multiplyScalar(1.35),
      transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.0,
    });
    const floorSunPatch = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 1.95), floorSunPatchMat);
    floorSunPatch.rotation.x = -Math.PI / 2;
    floorSunPatch.rotation.z = -0.35;
    floorSunPatch.position.set(0.35, 0.022, -0.10);
    sunShaftGroup.add(floorSunPatch);
    room.add(sunShaftGroup);

    // 3D Floor 2-Meter Measurement Line (CENA 04 P30 — Deconstructed Coliseu spatial scale cue!)
    const rulerGroup = new THREE.Group();
    const rulerMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffbe60').multiplyScalar(1.8), transparent: true, opacity: 0.0, depthWrite: false });
    const rulerBar = new THREE.Mesh(new THREE.PlaneGeometry(2.15, 0.016), rulerMat);
    rulerBar.rotation.x = -Math.PI / 2;
    rulerBar.rotation.z = 0.72;
    rulerBar.position.set(0.36, 0.025, -0.48);
    rulerGroup.add(rulerBar);
    for (const endP of [[-0.36, 0.026, 0.14], [1.08, 0.026, -1.10]]) {
      const tick = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.018), rulerMat);
      tick.rotation.x = -Math.PI / 2; tick.rotation.z = 0.72 + Math.PI / 2;
      tick.position.set(...endP); rulerGroup.add(tick);
    }
    room.add(rulerGroup);

    // Furniture
    const sofa = sofaGLTF.scene;
    prepShadows(sofa, 0.35);
    const sofaBox0 = new THREE.Box3().setFromObject(sofa);
    sofa.position.set(1.28, -sofaBox0.min.y, -1.48);
    sofa.rotation.y = -0.58;
    room.add(sofa);

    const cushionMat = new THREE.MeshPhysicalMaterial({
      map: sofaFabDiff, normalMap: sofaFabNor, normalScale: new THREE.Vector2(0.8, 0.8),
      roughnessMap: sofaFabRough, roughness: 0.92, aoMap: sofaFabAo, aoMapIntensity: 0.85,
      color: new THREE.Color('#786c60'), envMapIntensity: 0.25, sheen: 0.3, sheenRoughness: 0.82,
    });
    const cushion = new THREE.Mesh(ensureUV2(K.roundedBox(0.34, 0.32, 0.11, 0.052, 6)), cushionMat);
    cushion.position.set(0.76, 0.56, -1.75); cushion.rotation.set(-0.22, -0.45, 0.16);
    cushion.castShadow = true; cushion.receiveShadow = true; room.add(cushion);

    const sideTable = tableGLTF.scene;
    prepShadows(sideTable, 0.35);
    const stBox = new THREE.Box3().setFromObject(sideTable);
    sideTable.position.set(2.22, -stBox.min.y, -1.12);
    room.add(sideTable);

    const lampGroup = new THREE.Group();
    lampGroup.position.set(2.22, stBox.max.y - stBox.min.y, -1.12);
    const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.082, 0.27, 24), new THREE.MeshPhysicalMaterial({ color: '#26201c', roughness: 0.42, metalness: 0.38 }));
    lampBase.position.y = 0.135; lampBase.castShadow = true; lampGroup.add(lampBase);
    const lampShadeMat = new THREE.MeshPhysicalMaterial({
      color: '#f2c995', emissive: new THREE.Color('#ff9d42'), emissiveIntensity: 1.75,
      roughness: 0.85, side: THREE.DoubleSide,
    });
    const lampShade = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.175, 0.22, 28, 1, true), lampShadeMat);
    lampShade.position.y = 0.35; lampGroup.add(lampShade);
    room.add(lampGroup);

    const plant = plantGLTF.scene;
    prepShadows(plant, 0.32);
    const plBox = new THREE.Box3().setFromObject(plant);
    plant.position.set(-2.30, -plBox.min.y, -2.15); plant.scale.setScalar(1.08);
    room.add(plant);

    // ---------------------------------------------------------------- Draped Faceless Owner Silhouette (reusable builder for Living Room & Powell Room!)
    const silMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#09090b'), normalMap: sofaFabNor, normalScale: new THREE.Vector2(1.0, 1.0),
      roughness: 0.96, metalness: 0.0, envMapIntensity: 0.05, sheen: 0.34, sheenRoughness: 0.78, sheenColor: new THREE.Color('#e69440'),
    });
    const silSkinMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#0c0a0b'), roughness: 0.86, metalness: 0.0, envMapIntensity: 0.06,
      sheen: 0.24, sheenRoughness: 0.74, sheenColor: new THREE.Color('#d8883e'),
    });

    const addPart = (parent, geo, pos, rot = [0, 0, 0], scl = [1, 1, 1], mat = silMat) => {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(...pos); m.rotation.set(...rot); m.scale.set(...scl);
      m.castShadow = true; m.receiveShadow = true; parent.add(m); return m;
    };
    const addClothFolds = (geo, amp = 0.011, freqY = 26.0, freqAng = 5.0, seed = 0.0) => {
      const pos = geo.attributes.position, v = new THREE.Vector3();
      for (let i = 0; i < pos.count; i++) {
        v.fromBufferAttribute(pos, i);
        const ang = Math.atan2(v.z, v.x), r = Math.hypot(v.x, v.z);
        if (r < 0.005) continue;
        const dr = (Math.sin(v.y * freqY + ang * freqAng + seed) * 0.55 + Math.cos(v.y * freqY * 1.65 - ang * (freqAng + 2) + seed * 1.7) * 0.30) * amp;
        const k = (r + dr) / r;
        pos.setXYZ(i, v.x * k, v.y, v.z * k);
      }
      pos.needsUpdate = true; geo.computeVertexNormals(); return geo;
    };
    const makeDrapedTube = (curve, segs, radFn, radialSegs = 16, foldAmp = 0.0055, seed = 0) => {
      const frames = curve.computeFrenetFrames(segs, false), pts = curve.getPoints(segs);
      const positions = [], uvs = [], indices = [], tmp = new THREE.Vector3();
      for (let i = 0; i <= segs; i++) {
        const u = i / segs, baseR = radFn(u), P = pts[i], N = frames.normals[i], B = frames.binormals[i];
        for (let j = 0; j <= radialSegs; j++) {
          const vAng = (j / radialSegs) * Math.PI * 2;
          const crease = (Math.sin(u * 28 + vAng * 3 + seed) * 0.6 + Math.cos(u * 46 - vAng * 2 + seed) * 0.4) * foldAmp;
          tmp.copy(P).addScaledVector(N, Math.cos(vAng) * (baseR * (1 + 0.07 * Math.cos(vAng * 2)) + crease))
            .addScaledVector(B, Math.sin(vAng) * (baseR * (1 - 0.05 * Math.cos(vAng * 2)) + crease));
          positions.push(tmp.x, tmp.y, tmp.z); uvs.push(j / radialSegs, u * 3);
        }
      }
      const stride = radialSegs + 1;
      for (let i = 0; i < segs; i++) for (let j = 0; j < radialSegs; j++) {
        const a = i * stride + j, b = (i + 1) * stride + j, c = (i + 1) * stride + j + 1, d = i * stride + j + 1;
        indices.push(a, b, d, b, c, d);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(indices); geo.computeVertexNormals(); return geo;
    };

    function buildSeatedOwner(withPhone = true) {
      const g = new THREE.Group();
      const upper = new THREE.Group();
      upper.position.set(0.01, -0.02, -0.04); upper.rotation.set(-0.11, 0.05, 0.025);
      g.add(upper);

      const torsoPts = [
        new THREE.Vector2(0.01, 0.00), new THREE.Vector2(0.225, 0.03), new THREE.Vector2(0.215, 0.12),
        new THREE.Vector2(0.198, 0.22), new THREE.Vector2(0.218, 0.34), new THREE.Vector2(0.242, 0.43),
        new THREE.Vector2(0.220, 0.49), new THREE.Vector2(0.145, 0.535), new THREE.Vector2(0.095, 0.565), new THREE.Vector2(0.068, 0.60),
      ];
      const torsoGeo = new THREE.LatheGeometry(torsoPts, 36);
      {
        const p = torsoGeo.attributes.position, v = new THREE.Vector3();
        for (let i = 0; i < p.count; i++) {
          v.fromBufferAttribute(p, i);
          const h = K.clamp(v.y / 0.60, 0, 1);
          v.x *= 1.08 + 0.08 * Math.sin(h * Math.PI);
          v.z *= 0.64 + 0.10 * Math.sin(h * Math.PI * 0.85);
          v.z += Math.sin(h * Math.PI) * -0.028 + h * h * 0.042;
          p.setXYZ(i, v.x, v.y, v.z);
        }
        p.needsUpdate = true; addClothFolds(torsoGeo, 0.010, 24.0, 4.0, 1.3);
      }
      addPart(upper, torsoGeo, [0, 0, 0]);
      const collarGeo = new THREE.TorusGeometry(0.108, 0.044, 14, 28);
      addClothFolds(collarGeo, 0.008, 30.0, 5.0, 2.7);
      addPart(upper, collarGeo, [0, 0.538, 0.014], [Math.PI / 2 + 0.16, 0.04, 0.03], [1.14, 1.06, 0.92]);
      const hoodGeo = new THREE.SphereGeometry(0.115, 20, 14);
      addClothFolds(hoodGeo, 0.009, 24.0, 4.0, 0.8);
      addPart(upper, hoodGeo, [0, 0.525, -0.072], [0.25, 0, 0.04], [1.35, 0.68, 0.72]);

      const head = new THREE.Group();
      head.position.set(-0.008, 0.682, 0.042); head.rotation.set(0.24, -0.14, 0.055);
      upper.add(head);
      addPart(head, new THREE.CylinderGeometry(0.056, 0.068, 0.11, 18), [0, -0.095, -0.015], [0.16, 0, 0], [1, 1, 1], silSkinMat);
      addPart(head, new THREE.SphereGeometry(0.106, 24, 18), [0, 0.018, -0.005], [0, 0, 0], [0.86, 1.06, 1.04], silSkinMat);
      addPart(head, new THREE.SphereGeometry(0.078, 18, 14), [0, -0.052, 0.022], [0.12, 0, 0], [0.80, 0.88, 0.90], silSkinMat);
      addPart(head, new THREE.SphereGeometry(0.026, 10, 8), [-0.092, -0.004, -0.005], [0, 0.15, 0.12], [0.42, 1.15, 0.72], silSkinMat);
      addPart(head, new THREE.SphereGeometry(0.026, 10, 8), [0.092, -0.004, -0.005], [0, -0.15, -0.12], [0.42, 1.15, 0.72], silSkinMat);
      const hairMain = new THREE.SphereGeometry(0.116, 22, 16);
      addClothFolds(hairMain, 0.007, 34.0, 6.0, 4.1);
      addPart(head, hairMain, [0.005, 0.044, -0.022], [-0.14, 0.08, -0.04], [0.95, 0.92, 1.05]);

      const sleeveRad = (u) => 0.074 * (1 - u) + 0.044 * u + 0.010 * Math.exp(-Math.pow((u - 0.52) / 0.18, 2));
      addPart(upper, makeDrapedTube(new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.225, 0.455, -0.010), new THREE.Vector3(-0.275, 0.305, 0.035),
        new THREE.Vector3(-0.235, 0.175, 0.165), new THREE.Vector3(-0.085, 0.165, 0.285),
      ]), 22, sleeveRad, 14, 0.006, 1.1), [0, 0, 0]);
      addPart(upper, makeDrapedTube(new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.220, 0.440, -0.018), new THREE.Vector3(0.265, 0.285, 0.025),
        new THREE.Vector3(0.205, 0.175, 0.175), new THREE.Vector3(0.055, 0.165, 0.280),
      ]), 22, sleeveRad, 14, 0.006, 3.7), [0, 0, 0]);

      const buildHand = (pos, rot, mirror = 1) => {
        const h = new THREE.Group(); h.position.set(...pos); h.rotation.set(...rot);
        addPart(h, new THREE.SphereGeometry(0.034, 12, 10), [0, -0.004, 0.025], [0, 0, 0], [1.05, 0.56, 1.18], silSkinMat);
        for (let f = 0; f < 4; f++) {
          const fx = (f - 1.5) * 0.015 * mirror;
          addPart(h, new THREE.CapsuleGeometry(0.007, 0.038, 5, 7), [fx, -0.012, 0.062], [1.15 + f * 0.05, 0, fx * 1.4], [1, 1, 1], silSkinMat);
        }
        upper.add(h); return h;
      };
      buildHand([-0.080, 0.162, 0.292], [0.15, 0.38, -0.15], 1);
      const handR = buildHand([0.050, 0.162, 0.288], [0.18, -0.45, 0.15], -1);

      let phoneGroup = null, phoneScreenMat = null, phoneLight = null;
      if (withPhone) {
        phoneGroup = new THREE.Group();
        phoneGroup.position.set(-0.012, 0.185, 0.335);
        phoneGroup.rotation.set(-0.62, 0.06, -0.04);
        const phoneBody = new THREE.Mesh(K.roundedBox(0.074, 0.148, 0.009, 0.004, 3), new THREE.MeshStandardMaterial({ color: '#14161a', roughness: 0.35, metalness: 0.6 }));
        phoneGroup.add(phoneBody);
        const screenTex = K.canvasTex(128, 256, (ctx, w, h) => {
          ctx.fillStyle = '#0e1726'; ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = '#3c5a88'; ctx.fillRect(12, 22, w - 24, 58);
          ctx.fillStyle = '#84b4ee'; ctx.fillRect(12, 92, w - 38, 12);
          ctx.fillStyle = '#5072a4'; ctx.fillRect(12, 112, w - 28, 10);
          ctx.fillStyle = '#2c4268'; ctx.fillRect(12, 138, w - 24, 72);
          ctx.fillStyle = '#9ac6ff'; ctx.fillRect(12, 220, w - 48, 10);
        });
        phoneScreenMat = new THREE.MeshBasicMaterial({ map: screenTex, color: new THREE.Color('#7cb2ee').multiplyScalar(1.45), transparent: true, opacity: 1.0 });
        const screenMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.066, 0.136), phoneScreenMat);
        screenMesh.position.z = -0.0052; screenMesh.rotation.y = Math.PI; // faces owner chest/face
        phoneGroup.add(screenMesh);
        // Subtle tight cool glow ONLY on fingers & sweater front (never washes out dark silhouette!)
        phoneLight = new THREE.PointLight('#74b2ff', 0.0, 0.55, 2.2);
        phoneLight.position.set(0, 0.015, -0.06);
        phoneGroup.add(phoneLight);
        upper.add(phoneGroup);
      }

      const trouserRad = (u) => 0.098 * (1 - u * 0.42);
      addPart(g, makeDrapedTube(new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.115, 0.045, 0.02), new THREE.Vector3(-0.140, 0.040, 0.25),
        new THREE.Vector3(-0.155, -0.045, 0.40), new THREE.Vector3(-0.150, -0.395, 0.445),
      ]), 22, trouserRad, 14, 0.007, 2.2), [0, 0, 0]);
      addPart(g, makeDrapedTube(new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.110, 0.045, 0.02), new THREE.Vector3(0.125, 0.042, 0.24),
        new THREE.Vector3(0.135, -0.050, 0.37), new THREE.Vector3(0.115, -0.395, 0.375),
      ]), 22, trouserRad, 14, 0.007, 5.1), [0, 0, 0]);
      addPart(g, new THREE.CapsuleGeometry(0.042, 0.13, 8, 12), [-0.155, -0.408, 0.505], [Math.PI / 2, 0.16, 0], [1, 1, 0.72]);
      addPart(g, new THREE.CapsuleGeometry(0.042, 0.13, 8, 12), [0.122, -0.408, 0.435], [Math.PI / 2, -0.14, 0], [1, 1, 0.72]);
      const lapDrape = new THREE.SphereGeometry(0.21, 20, 14);
      addClothFolds(lapDrape, 0.014, 20.0, 4.0, 0.5);
      addPart(g, lapDrape, [-0.02, 0.045, 0.11], [0.12, 0.08, -0.05], [1.22, 0.52, 1.05]);

      return { group: g, upper, head, handR, phoneGroup, phoneScreenMat, phoneLight };
    }

    const ownerObj = buildSeatedOwner(true);
    const owner = ownerObj.group;
    owner.position.set(1.28, 0.44, -1.42);
    owner.rotation.y = -0.58;
    room.add(owner);
    owner.updateMatrixWorld(true);
    const ownerChestWorld = new THREE.Vector3(0, 0.36, 0.08).applyMatrix4(owner.matrixWorld);
    const ownerMouthWorld = new THREE.Vector3(0, 0.60, 0.13).applyMatrix4(owner.matrixWorld);

    // Warm Golden-Amber Halo wrapping owner silhouette (T21)
    const haloMat1 = new THREE.MeshBasicMaterial({
      map: haloTex, color: new THREE.Color('#ffc46b').multiplyScalar(1.45),
      transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.68,
    });
    const halo1 = new THREE.Mesh(new THREE.PlaneGeometry(1.78, 1.78), haloMat1);
    halo1.position.set(1.52, 1.08, -1.78);
    room.add(halo1);

    const haloMat2 = new THREE.MeshBasicMaterial({
      map: haloTex, color: new THREE.Color('#ffa03c').multiplyScalar(0.95),
      transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.36,
    });
    const halo2 = new THREE.Mesh(new THREE.PlaneGeometry(2.85, 2.35), haloMat2);
    halo2.position.set(1.66, 1.05, -2.06);
    room.add(halo2);

    // =========================================================================
    // HERO RIGGED GERMAN SHEPHERD (42 bones + welded jaw + dynamic yawn morph + sculpted wet tongue + Snell eyes + wet rhinarium!)
    // Lives at scene root so we can smoothly teleport him into Living Room, Wilson Lab, Powell Room, and fMRI Scanner!
    // =========================================================================
    const dogRoot = new THREE.Group();
    scene.add(dogRoot);
    const dogModel = dogGLTF.scene;
    dogRoot.add(dogModel);
    dogModel.updateMatrixWorld(true);

    const bones = {};
    const restQ = {};
    let dogMesh = null;
    dogModel.traverse((o) => {
      if (o.isBone) {
        bones[o.name] = o;
        restQ[o.name] = o.quaternion.clone();
      }
      if (o.isMesh) {
        o.frustumCulled = false;
        if (o.name === 'dogfix') dogMesh = o;
        else if (o.name === 'dogfix001' || /tongue|teeth|Cube002|eye|Sphere00/i.test(o.name)) {
          o.visible = false;
        }
      }
    });

    // Spatially welded lower jaw closure + saved `aJawDelta` attribute for REAL dynamic stress yawn (`uYawn`)!
    let earLTopRaw = new THREE.Vector3(-0.380, 0.881, 0.195);
    let earRTopRaw = new THREE.Vector3(-0.353, 0.881, 0.005);
    if (dogMesh) {
      dogMesh.updateMatrixWorld(true);
      const posAttr = dogMesh.geometry.attributes.position;
      const idxAttr = dogMesh.geometry.index;
      const toM = dogMesh.matrixWorld.clone();
      const fromM = toM.clone().invert();
      const v = new THREE.Vector3();

      const vertToWeld = new Int32Array(posAttr.count);
      const weldMap = new Map();
      const weldPts = [];
      earLTopRaw.set(0, -9, 0); earRTopRaw.set(0, -9, 0);
      for (let i = 0; i < posAttr.count; i++) {
        v.fromBufferAttribute(posAttr, i).applyMatrix4(toM);
        if (v.y > 0.78 && v.x < -0.25) {
          if (v.z >= 0.047 && v.y > earLTopRaw.y) earLTopRaw.copy(v);
          if (v.z < 0.047 && v.y > earRTopRaw.y) earRTopRaw.copy(v);
        }
        const key = `${Math.round(v.x * 2000)},${Math.round(v.y * 2000)},${Math.round(v.z * 2000)}`;
        let wId = weldMap.get(key);
        if (wId === undefined) { wId = weldPts.length; weldMap.set(key, wId); weldPts.push(v.clone()); }
        vertToWeld[i] = wId;
      }

      const wCount = weldPts.length;
      const wAdjSets = Array.from({ length: wCount }, () => new Set());
      for (let i = 0; i < idxAttr.count; i += 3) {
        const a = vertToWeld[idxAttr.getX(i)], b = vertToWeld[idxAttr.getX(i + 1)], c = vertToWeld[idxAttr.getX(i + 2)];
        if (a !== b) { wAdjSets[a].add(b); wAdjSets[b].add(a); }
        if (b !== c) { wAdjSets[b].add(c); wAdjSets[c].add(b); }
        if (c !== a) { wAdjSets[c].add(a); wAdjSets[a].add(c); }
      }
      const wAdj = wAdjSets.map((s) => Array.from(s));
      const rawMidZ = 0.044;
      const ySplit = (x) => 0.625 + (x + 0.54) * 0.14;

      const jawDist = new Int16Array(wCount).fill(-1);
      const q = [];
      for (let wId = 0; wId < wCount; wId++) {
        const p = weldPts[wId];
        if (p.x < -0.500 && p.y < ySplit(p.x) - 0.002 && p.y > 0.550 && Math.abs(p.z - rawMidZ) < 0.090) {
          jawDist[wId] = 0; q.push(wId);
        }
      }
      let headI = 0;
      while (headI < q.length) {
        const u = q[headI++];
        if (jawDist[u] >= 36) continue;
        for (const nb of wAdj[u]) {
          if (jawDist[nb] >= 0) continue;
          const p = weldPts[nb];
          if (p.x < -0.395 && p.y < ySplit(p.x) + 0.002 && p.y > 0.480 && Math.abs(p.z - rawMidZ) < 0.098) {
            jawDist[nb] = jawDist[u] + 1; q.push(nb);
          }
        }
      }

      const hinge = new THREE.Vector3(-0.448, 0.632, rawMidZ);
      const qClose = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), -0.36);
      const qYawn = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), +0.62); // wide natural yawn!
      const smoothMask = new Uint8Array(wCount);
      const jawWeight = new Float32Array(wCount);
      for (let wId = 0; wId < wCount; wId++) {
        const p = weldPts[wId];
        if (jawDist[wId] >= 0) {
          const wX = K.clamp((-0.400 - p.x) / 0.105, 0, 1), wXs = wX * wX * (3 - 2 * wX);
          const wD = K.clamp((36 - jawDist[wId]) / 12, 0, 1), wDs = wD * wD * (3 - 2 * wD);
          const wY = K.clamp((p.y - 0.485) / 0.085, 0, 1), wYs = wY * wY * (3 - 2 * wY);
          const w = wXs * wDs * (0.20 + 0.80 * wYs);
          jawWeight[wId] = w;
          if (w > 0) {
            const rel = p.clone().sub(hinge);
            p.copy(hinge).add(rel.clone().lerp(rel.clone().applyQuaternion(qClose), w));
            p.y += w * K.clamp((-0.490 - p.x) / 0.065, 0, 1) * 0.007;
          }
        }
        if (p.x > -0.545 && p.x < -0.390 && p.y > 0.485 && p.y < 0.618 && Math.abs(p.z - rawMidZ) < 0.100) smoothMask[wId] = 1;
      }

      const nextW = weldPts.map((p) => p.clone());
      for (let pass = 0; pass < 8; pass++) {
        for (let wId = 0; wId < wCount; wId++) {
          if (!smoothMask[wId] || wAdj[wId].length === 0) continue;
          let sx = 0, sy = 0, sz = 0;
          const nbs = wAdj[wId];
          for (let j = 0; j < nbs.length; j++) { sx += weldPts[nbs[j]].x; sy += weldPts[nbs[j]].y; sz += weldPts[nbs[j]].z; }
          const invN = 1 / nbs.length;
          nextW[wId].set(
            weldPts[wId].x + (sx * invN - weldPts[wId].x) * 0.46,
            weldPts[wId].y + (sy * invN - weldPts[wId].y) * 0.46,
            weldPts[wId].z + (sz * invN - weldPts[wId].z) * 0.46
          );
        }
        for (let wId = 0; wId < wCount; wId++) if (smoothMask[wId]) weldPts[wId].copy(nextW[wId]);
      }

      // Compute welded open-jaw morph deltas in bind-space so uYawn opens jaw smoothly with ZERO UV tearing!
      const jawDeltas = new Float32Array(posAttr.count * 3);
      for (let i = 0; i < posAttr.count; i++) {
        const wId = vertToWeld[i];
        const closedP = weldPts[wId];
        v.copy(closedP).applyMatrix4(fromM);
        posAttr.setXYZ(i, v.x, v.y, v.z);
        const w = jawWeight[wId];
        if (w > 0.001) {
          const rel = closedP.clone().sub(hinge);
          const openP = hinge.clone().add(rel.clone().lerp(rel.clone().applyQuaternion(qYawn), w));
          const deltaBind = openP.sub(closedP);
          jawDeltas[i * 3] = deltaBind.x;
          jawDeltas[i * 3 + 1] = deltaBind.y;
          jawDeltas[i * 3 + 2] = deltaBind.z;
        }
      }
      dogMesh.geometry.setAttribute('aJawDelta', new THREE.BufferAttribute(jawDeltas, 3));
      posAttr.needsUpdate = true;
      dogMesh.geometry.computeVertexNormals();
    }

    // Bind-space landmarks
    const noseBind = new THREE.Vector3(-0.591, 0.680, -0.015);
    const eyeRBind = new THREE.Vector3(-0.453, 0.715, -0.046);
    const eyeLBind = new THREE.Vector3(-0.464, 0.716, 0.040);
    const rawCenterZ = 0.0465;
    const noseRaw = new THREE.Vector3(-0.591, 0.680, 0.0357);
    const eyeRRaw = new THREE.Vector3(-0.452, 0.715, 0.0044);
    const eyeLRaw = new THREE.Vector3(-0.464, 0.717, 0.0912);
    const earLBaseRaw = new THREE.Vector3(earLTopRaw.x, earLTopRaw.y - 0.105, earLTopRaw.z - 0.032);
    const earRBaseRaw = new THREE.Vector3(earRTopRaw.x, earRTopRaw.y - 0.105, earRTopRaw.z + 0.025);
    const browLRaw = new THREE.Vector3(-0.468, 0.742, 0.086);
    const browRRaw = new THREE.Vector3(-0.458, 0.742, 0.008);
    const chestRaw = new THREE.Vector3(-0.18, 0.44, rawCenterZ);

    // Snell-Refracted Wet Canine Eyes with dynamic gaze aversion (`gazeX`)!
    const canineEyeMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#ffffff'), roughness: 0.020, metalness: 0.0,
      clearcoat: 1.0, clearcoatRoughness: 0.010, ior: 1.42, reflectivity: 0.96, envMapIntensity: 2.8,
    });
    canineEyeMat.onBeforeCompile = (sh) => {
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vEyeObj;\nvarying vec3 vEyeViewObj;')
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          vEyeObj = normalize(position);
          vec3 camObj = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;
          vEyeViewObj = normalize(camObj - position);`);
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vEyeObj;\nvarying vec3 vEyeViewObj;')
        .replace('#include <map_fragment>', `#include <map_fragment>
          vec3 nObj = normalize(vEyeObj);
          vec3 vObj = normalize(vEyeViewObj);
          vec3 refr = refract(-vObj, nObj, 1.0 / 1.376);
          float depthT = max(0.0, (nObj.z - 0.50) / max(0.25, -refr.z));
          vec2 irisXY = nObj.xy + refr.xy * depthT * 0.65;
          float r = length(irisXY);
          float ang = atan(irisXY.y, irisXY.x);
          float fibers = 0.74 + 0.26 * sin(ang * 36.0 + r * 16.0) * cos(ang * 13.0 - r * 7.0);
          float caustic = smoothstep(0.14, 0.75, -irisXY.y) * smoothstep(0.24, 0.56, r) * (1.0 - smoothstep(0.56, 0.80, r));
          vec3 pupilCol = vec3(0.001, 0.001, 0.001);
          vec3 innerIris = vec3(0.072, 0.034, 0.012) * fibers + vec3(0.042, 0.020, 0.006) * caustic;
          vec3 outerIris = vec3(0.024, 0.011, 0.004) * fibers;
          vec3 sclera = vec3(0.56, 0.52, 0.48); // subtle sclera edge visible on whale-eye aversion!
          vec3 col = mix(pupilCol, innerIris, smoothstep(0.32, 0.44, r));
          col = mix(col, outerIris, smoothstep(0.56, 0.74, r));
          col = mix(col, sclera, smoothstep(0.78, 0.90, r));
          col *= smoothstep(0.75, 0.15, irisXY.y) * 0.45 + 0.55;
          diffuseColor.rgb = col;
        `);
    };

    const lidRimMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#0c0907'), roughness: 0.48, metalness: 0.0, sheen: 0.18, sheenRoughness: 0.72, envMapIntensity: 0.35,
    });
    const headBone = bones['ORG-spine011'];
    headBone.updateMatrixWorld(true);
    const headInv = headBone.matrixWorld.clone().invert();
    const headRotInv = new THREE.Quaternion();
    headBone.getWorldQuaternion(headRotInv).invert();

    const eyeMidAnchor = new THREE.Object3D();
    eyeMidAnchor.position.copy(eyeLBind.clone().add(eyeRBind).multiplyScalar(0.5).applyMatrix4(headInv));
    headBone.add(eyeMidAnchor);
    const noseAnchor = new THREE.Object3D();
    noseAnchor.position.copy(noseBind.clone().applyMatrix4(headInv));
    headBone.add(noseAnchor);

    const makeHeadEye = (bindPos, sideSign) => {
      const holder = new THREE.Group();
      holder.position.copy(bindPos.clone().applyMatrix4(headInv));
      const fwdDir = new THREE.Vector3(-0.96, -0.02, sideSign * 0.28).normalize();
      const lookMat = new THREE.Matrix4().lookAt(new THREE.Vector3(0, 0, 0), fwdDir.clone().negate(), new THREE.Vector3(0, 1, 0));
      const worldQ = new THREE.Quaternion().setFromRotationMatrix(lookMat);
      holder.quaternion.copy(headRotInv).multiply(worldQ);
      const eyeR = 0.0138;
      const eyeBall = new THREE.Mesh(new THREE.SphereGeometry(eyeR, 32, 24), canineEyeMat);
      eyeBall.scale.set(1.0, 1.0, 1.06);
      holder.add(eyeBall);
      const lowerLid = new THREE.Mesh(new THREE.SphereGeometry(eyeR * 1.07, 18, 12, 0, Math.PI * 2, Math.PI * 0.56, Math.PI * 0.44), lidRimMat);
      lowerLid.rotation.x = 0.58; holder.add(lowerLid);
      const upperLid = new THREE.Mesh(new THREE.SphereGeometry(eyeR * 1.08, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.52), lidRimMat);
      upperLid.rotation.x = -0.68; holder.add(upperLid);
      holder.userData = { eyeBall, upperLid };
      headBone.add(holder);
      return holder;
    };
    const eyeL = makeHeadEye(eyeLBind, +1);
    const eyeR = makeHeadEye(eyeRBind, -1);

    // Sculpted wet pink canine tongue (hidden when mouth closed; curls out during yawn P34 AND glides up to touch wet nose tip in P36!)
    const tongueHolder = new THREE.Group();
    tongueHolder.position.copy(new THREE.Vector3(-0.540, 0.642, -0.015).applyMatrix4(headInv));
    const tongueLook = new THREE.Matrix4().lookAt(new THREE.Vector3(0, 0, 0), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0));
    tongueHolder.quaternion.copy(headRotInv).multiply(new THREE.Quaternion().setFromRotationMatrix(tongueLook));
    headBone.add(tongueHolder);

    const tongueMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#c85a68'), roughness: 0.24, metalness: 0.0,
      clearcoat: 0.85, clearcoatRoughness: 0.14, sheen: 0.28, sheenColor: new THREE.Color('#ff9aa6'), envMapIntensity: 0.8,
    });
    const tongueGeo = new THREE.SphereGeometry(1, 24, 18);
    {
      const p = tongueGeo.attributes.position, v = new THREE.Vector3();
      for (let i = 0; i < p.count; i++) {
        v.fromBufferAttribute(p, i);
        // Elongated flat rounded canine tongue pointing along +Z
        const z = (v.z + 1) * 0.5 * 0.088; // 0..0.088m length
        const u = z / 0.088;
        const w = 0.022 * Math.sin(Math.pow(u, 0.65) * Math.PI * 0.92 + 0.15);
        const th = 0.0055 * (1.0 - 0.35 * u);
        // Subtle central groove & gentle upward tip curl
        const groove = -0.0018 * Math.exp(-Math.pow(v.x / 0.28, 2)) * (v.y > 0 ? 1 : 0);
        const curlY = Math.pow(u, 2.2) * 0.016;
        p.setXYZ(i, v.x * w, v.y * th + groove + curlY, z);
      }
      p.needsUpdate = true; tongueGeo.computeVertexNormals();
    }
    const tongueMesh = new THREE.Mesh(tongueGeo, tongueMat);
    tongueMesh.visible = false;
    tongueHolder.add(tongueMesh);

    // Dark mouth cavity sphere inside jaw so open yawn looks anatomically deep (never hollow!)
    const mouthCavity = new THREE.Mesh(
      new THREE.SphereGeometry(0.044, 16, 12),
      new THREE.MeshStandardMaterial({ color: '#1b080a', roughness: 0.95 })
    );
    mouthCavity.position.set(0, -0.010, -0.018);
    mouthCavity.scale.set(0.85, 0.72, 1.35);
    mouthCavity.visible = false;
    tongueHolder.add(mouthCavity);

    // Approved German Shepherd Coat Shader (+ uYawn morph + uThermalGlow for fMRI shot P22!)
    const dogAnimUniforms = {
      uTime: { value: 0 }, uBrowAlert: { value: 0.35 },
      uEarSwivelL: { value: 0.0 }, uEarSwivelR: { value: 0.0 },
      uSniff: { value: 0.0 }, uYawn: { value: 0.0 }, uThermal: { value: 0.0 },
    };
    if (dogMesh) {
      const colMap = dogMesh.material.map;
      if (colMap) { colMap.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); colMap.colorSpace = THREE.SRGBColorSpace; }
      dogMesh.updateMatrixWorld(true);
      const toBind = dogMesh.matrixWorld.clone();
      const fromBind = toBind.clone().invert();
      const dogMat = new THREE.MeshPhysicalMaterial({
        map: colMap, normalMap: dogFurNor, normalScale: new THREE.Vector2(1.28, 1.28),
        roughnessMap: dogFurRough, roughness: 0.88, metalness: 0.0, ior: 1.46, envMapIntensity: 0.36,
        sheen: 0.24, sheenRoughness: 0.80, sheenColor: new THREE.Color('#6a5b4d'),
      });
      dogMat.onBeforeCompile = (sh) => {
        Object.assign(sh.uniforms, {
          uTime: dogAnimUniforms.uTime, uBrowAlert: dogAnimUniforms.uBrowAlert,
          uEarSwivelL: dogAnimUniforms.uEarSwivelL, uEarSwivelR: dogAnimUniforms.uEarSwivelR,
          uSniff: dogAnimUniforms.uSniff, uYawn: dogAnimUniforms.uYawn, uThermal: dogAnimUniforms.uThermal,
          uToBind: { value: toBind }, uFromBind: { value: fromBind }, uCenterZ: { value: rawCenterZ },
          uNose: { value: noseRaw }, uEyeL: { value: eyeLRaw }, uEyeR: { value: eyeRRaw },
          uEarLBase: { value: earLBaseRaw }, uEarRBase: { value: earRBaseRaw },
          uEarLTop: { value: earLTopRaw }, uEarRTop: { value: earRTopRaw },
          uBrowL: { value: browLRaw }, uBrowR: { value: browRRaw }, uChest: { value: chestRaw },
        });
        sh.vertexShader = sh.vertexShader
          .replace('#include <common>', `#include <common>
            attribute vec3 aJawDelta;
            uniform float uTime, uBrowAlert, uEarSwivelL, uEarSwivelR, uSniff, uYawn, uCenterZ;
            uniform mat4 uToBind, uFromBind;
            uniform vec3 uNose, uEyeL, uEyeR, uEarLBase, uEarRBase, uEarLTop, uEarRTop, uBrowL, uBrowR, uChest;
            varying vec3 vBindPos; varying vec3 vBindNrm; varying float vEarThin;`)
          .replace('#include <begin_vertex>', `#include <begin_vertex>
            vec3 bp = (uToBind * vec4(transformed, 1.0)).xyz;
            vec3 bn = normalize(mat3(uToBind) * objectNormal);
            bp += aJawDelta * uYawn;
            vBindPos = bp; vBindNrm = bn;
            float eHL = clamp((bp.y - (uEarLBase.y - 0.008)) / 0.115, 0.0, 1.0);
            float eHR = clamp((bp.y - (uEarRBase.y - 0.008)) / 0.115, 0.0, 1.0);
            float eRadL = 1.0 - smoothstep(0.030, 0.082, length(bp.xz - uEarLBase.xz));
            float eRadR = 1.0 - smoothstep(0.030, 0.082, length(bp.xz - uEarRBase.xz));
            float maskL = eHL * eRadL * step(uCenterZ, bp.z);
            float maskR = eHR * eRadR * step(bp.z, uCenterZ);
            vEarThin = clamp((maskL + maskR) * smoothstep(0.22, 0.85, max(eHL, eHR)), 0.0, 1.0);
            if (maskL > 0.001) {
              float aL = uEarSwivelL * maskL; vec3 rel = bp - uEarLBase; float c = cos(aL), s = sin(aL);
              vec3 rot = vec3(rel.x * c + rel.z * s, rel.y, -rel.x * s + rel.z * c);
              rot.x -= maskL * max(0.0, uEarSwivelL) * 0.010; rot.y += maskL * max(0.0, uEarSwivelL) * 0.008;
              bp = uEarLBase + rot;
            }
            if (maskR > 0.001) {
              float aR = -uEarSwivelR * maskR; vec3 rel = bp - uEarRBase; float c = cos(aR), s = sin(aR);
              vec3 rot = vec3(rel.x * c + rel.z * s, rel.y, -rel.x * s + rel.z * c);
              rot.x -= maskR * max(0.0, uEarSwivelR) * 0.010; rot.y += maskR * max(0.0, uEarSwivelR) * 0.008;
              bp = uEarRBase + rot;
            }
            float chestM = 1.0 - smoothstep(0.06, 0.28, length(bp - uChest));
            bp += bn * (sin(uTime * 2.55) * 0.0065 * chestM);
            float bM = max(1.0 - smoothstep(0.008, 0.042, length(bp - uBrowL)), 1.0 - smoothstep(0.008, 0.042, length(bp - uBrowR)));
            bp.y += bM * uBrowAlert * 0.0065; bp.x -= bM * uBrowAlert * 0.0028;
            float snM = 1.0 - smoothstep(0.015, 0.065, length(bp - uNose));
            bp += bn * (uSniff * 0.0030 * snM); bp.y += uSniff * 0.0022 * snM;
            transformed = (uFromBind * vec4(bp, 1.0)).xyz;`);
        sh.fragmentShader = sh.fragmentShader
          .replace('#include <common>', `#include <common>
            uniform float uCenterZ, uThermal;
            uniform vec3 uNose, uEyeL, uEyeR, uEarLTop, uEarRTop, uBrowL, uBrowR;
            varying vec3 vBindPos; varying vec3 vBindNrm; varying float vEarThin;
            float gsdHash3(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
            float gsdNoise3(vec3 x) {
              vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
              return mix(mix(mix(gsdHash3(i+vec3(0,0,0)),gsdHash3(i+vec3(1,0,0)),f.x),mix(gsdHash3(i+vec3(0,1,0)),gsdHash3(i+vec3(1,1,0)),f.x),f.y),
                         mix(mix(gsdHash3(i+vec3(0,0,1)),gsdHash3(i+vec3(1,0,1)),f.x),mix(gsdHash3(i+vec3(0,1,1)),gsdHash3(i+vec3(1,1,1)),f.x),f.y),f.z);
            }
            float gsdFbm(vec3 p) { float v = 0.0, a = 0.5; for (int k = 0; k < 3; k++) { v += a * gsdNoise3(p); p *= 2.07; a *= 0.5; } return v; }`)
          .replace('#include <map_fragment>', `#include <map_fragment>
            float latZ = abs(vBindPos.z - uCenterZ);
            float organic = gsdFbm(vBindPos * 16.0) * 0.036;
            float furStreak = gsdNoise3(vec3(vBindPos.x * 115.0, vBindPos.y * 58.0, (vBindPos.z - uCenterZ) * 205.0));
            float guardTick = gsdNoise3(vec3(vBindPos.x * 240.0, vBindPos.y * 135.0, (vBindPos.z - uCenterZ) * 360.0));
            vec3 dN = vBindPos - uNose;
            float snoutDist = length(vec3((dN.x - 0.060) * 0.60, (dN.y + 0.008) * 1.05, dN.z * 1.02));
            float facialMask = 1.0 - smoothstep(0.058, 0.148, snoutDist + organic);
            float bridgeMask = (1.0 - smoothstep(0.016, 0.052, latZ + organic * 0.4)) * smoothstep(0.665, 0.745, vBindPos.y) * smoothstep(-0.60, -0.45, vBindPos.x) * (1.0 - smoothstep(-0.45, -0.37, vBindPos.x));
            float lipZone = (1.0 - smoothstep(0.052, 0.105, abs(vBindPos.x - (-0.535)))) * (1.0 - smoothstep(0.028, 0.060, abs(vBindPos.y - 0.625))) * (1.0 - smoothstep(0.038, 0.078, latZ));
            facialMask = clamp(max(max(facialMask, lipZone * 0.96), bridgeMask * 0.82), 0.0, 1.0);
            float eyeRing = max(1.0 - smoothstep(0.015, 0.042, length(vBindPos - uEyeL)), 1.0 - smoothstep(0.015, 0.042, length(vBindPos - uEyeR)));
            float centerBand = 1.0 - smoothstep(0.030, 0.125, latZ + organic * 0.55);
            float crownTop = smoothstep(0.708, 0.758, vBindPos.y + organic * 0.40) * (1.0 - smoothstep(-0.48, -0.26, vBindPos.x));
            float saddleMask = smoothstep(-0.36, -0.15, vBindPos.x) * (1.0 - smoothstep(0.34, 0.56, vBindPos.x)) * smoothstep(0.18 + latZ * 0.58, 0.34 + latZ * 0.40, vBindPos.y + organic * 0.65);
            float dorsalNeck = centerBand * smoothstep(0.50, 0.70, vBindPos.y) * smoothstep(-0.43, -0.26, vBindPos.x) * (1.0 - smoothstep(-0.18, -0.02, vBindPos.x));
            float dorsalBack = clamp(max(saddleMask, dorsalNeck), 0.0, 1.0);
            float earZone = smoothstep(0.750, 0.805, vBindPos.y) * (1.0 - smoothstep(-0.45, -0.24, vBindPos.x));
            float earOuter = earZone * smoothstep(-0.18, 0.34, vBindNrm.x + abs(vBindNrm.z) * 0.38);
            float earTip = earZone * smoothstep(0.810, 0.870, vBindPos.y);
            float earInner = earZone * smoothstep(0.26, 0.76, -vBindNrm.x) * (1.0 - earTip * 0.78);
            float browPips = max(1.0 - smoothstep(0.008, 0.024, length(vBindPos - (uBrowL + vec3(0.0, 0.006, 0.0)))), 1.0 - smoothstep(0.008, 0.024, length(vBindPos - (uBrowR + vec3(0.0, 0.006, 0.0)))));
            float throatRuff = (1.0 - smoothstep(0.03, 0.13, latZ)) * smoothstep(0.26, 0.58, vBindPos.y) * (1.0 - smoothstep(-0.44, -0.22, vBindPos.x)) * (1.0 - facialMask);
            vec3 baseCoat = pow(max(diffuseColor.rgb, vec3(0.001)), vec3(1.28, 1.32, 1.42));
            float collarBand = (1.0 - smoothstep(0.055, 0.135, abs(vBindPos.x - (-0.310)))) * smoothstep(0.36, 0.72, vBindPos.y);
            baseCoat = mix(baseCoat, min(baseCoat, vec3(0.11, 0.068, 0.032)), collarBand * smoothstep(0.07, 0.22, dot(baseCoat, vec3(0.299, 0.587, 0.114))) * 0.90);
            diffuseColor.rgb = baseCoat * vec3(0.76, 0.68, 0.56) * (0.76 + 0.34 * furStreak + 0.14 * guardTick);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.026, 0.022, 0.020) * (0.76 + 0.42 * furStreak), clamp(crownTop * 0.88 + centerBand * crownTop * 0.20, 0.0, 0.90));
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.005, 0.005, 0.006) * (0.78 + 0.38 * guardTick), clamp(facialMask * 0.95 + eyeRing * 0.84 + dorsalBack * 0.97 + earOuter * 0.84 + earTip * 0.86, 0.0, 0.97));
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.20, 0.105, 0.045), browPips * 0.44);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.22, 0.125, 0.056), clamp(throatRuff * 0.20 + earInner * 0.22, 0.0, 0.32));
            if (uThermal > 0.01) {
              // False-color thermal scan blend on head (cold blue rhinarium vs warm orange-magenta head!)
              float nCold = 1.0 - smoothstep(0.03, 0.13, length(vBindPos - uNose));
              vec3 tCol = mix(vec3(0.55, 0.18, 0.08), vec3(0.06, 0.45, 0.95), nCold);
              diffuseColor.rgb = mix(diffuseColor.rgb, tCol, uThermal * 0.72);
            }`)
          .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
            vec3 furGrad = vec3(
              gsdNoise3(vec3(vBindPos.x * 175.0 + 0.4, vBindPos.y * 80.0, (vBindPos.z - uCenterZ) * 280.0)) - gsdNoise3(vec3(vBindPos.x * 175.0 - 0.4, vBindPos.y * 80.0, (vBindPos.z - uCenterZ) * 280.0)),
              gsdNoise3(vec3(vBindPos.x * 175.0, vBindPos.y * 80.0 + 0.4, (vBindPos.z - uCenterZ) * 280.0)) - gsdNoise3(vec3(vBindPos.x * 175.0, vBindPos.y * 80.0 - 0.4, (vBindPos.z - uCenterZ) * 280.0)),
              gsdNoise3(vec3(vBindPos.x * 175.0, vBindPos.y * 80.0, (vBindPos.z - uCenterZ) * 280.0 + 0.4)) - gsdNoise3(vec3(vBindPos.x * 175.0, vBindPos.y * 80.0, (vBindPos.z - uCenterZ) * 280.0 - 0.4))
            );
            normal = normalize(normal + furGrad * 0.36);`)
          .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
            roughnessFactor = clamp(roughnessFactor + (gsdNoise3(vBindPos * 190.0) - 0.5) * 0.12, 0.65, 0.96);`)
          .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
            vec3 viewDirW = normalize(vViewPosition);
            float fresnelRim = pow(1.0 - clamp(dot(geometryNormal, viewDirW), 0.0, 1.0), 2.5);
            vec3 earSSS = vec3(0.42, 0.13, 0.04) * vEarThin * (0.10 + 0.34 * fresnelRim);
            float coatLum = clamp(dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114)) * 8.0, 0.15, 1.0);
            reflectedLight.indirectDiffuse += earSSS + diffuseColor.rgb * vec3(1.06, 0.72, 0.48) * (0.028 + 0.045 * fresnelRim) * coatLum;`);
      };
      dogMesh.material = dogMat; dogMesh.castShadow = true; dogMesh.receiveShadow = true;
    }

    // Sculpted wet canine rhinarium with recessed comma nostrils
    const noseMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#070708'), roughness: 0.44, metalness: 0.0, ior: 1.40, specularIntensity: 0.52, clearcoat: 0.0, envMapIntensity: 0.18,
    });
    {
      const noseGeo = new THREE.SphereGeometry(1.0, 44, 32);
      const pos = noseGeo.attributes.position, v = new THREE.Vector3();
      for (let i = 0; i < pos.count; i++) {
        v.fromBufferAttribute(pos, i);
        let x = v.x * 0.0275 * (1 + 0.16 * v.y - 0.12 * Math.max(0, -v.y));
        let y = v.y * 0.0218 * (1 - 0.10 * Math.abs(v.x));
        let z = v.z * 0.0210;
        if (v.z > 0.32) z -= (v.z - 0.32) * 0.0040;
        z -= Math.exp(-Math.pow(v.x / 0.13, 2)) * K.clamp(0.45 - v.y, 0, 1) * K.clamp(v.z, 0, 1) * 0.0034;
        const ax = Math.abs(v.x);
        const nostDepth = Math.min(1,
          Math.exp(-(Math.pow((ax - 0.46) / 0.16, 2) + Math.pow((v.y - 0.06) / 0.20, 2))) * K.clamp((v.z - 0.15) / 0.55, 0, 1) +
          Math.exp(-(Math.pow((ax - 0.68) / 0.13, 2) + Math.pow((v.y + 0.08) / 0.15, 2))) * K.clamp((v.z - 0.02) / 0.50, 0, 1) * 0.78);
        z -= nostDepth * 0.0082;
        pos.setXYZ(i, x, y, z);
      }
      pos.needsUpdate = true; noseGeo.computeVertexNormals();
      noseMat.onBeforeCompile = (sh) => {
        sh.uniforms.uSniff = dogAnimUniforms.uSniff;
        sh.uniforms.uThermal = dogAnimUniforms.uThermal;
        sh.vertexShader = sh.vertexShader
          .replace('#include <common>', '#include <common>\nuniform float uSniff;\nvarying vec3 vNoseLocal;')
          .replace('#include <begin_vertex>', `#include <begin_vertex>
            vNoseLocal = transformed;
            float wingW = smoothstep(0.007, 0.022, abs(transformed.x)) * smoothstep(-0.004, 0.014, transformed.z);
            transformed.x += sign(transformed.x) * wingW * uSniff * 0.0030;
            transformed.y += uSniff * 0.0016 * smoothstep(-0.005, 0.016, transformed.z);`);
        sh.fragmentShader = sh.fragmentShader
          .replace('#include <common>', '#include <common>\nuniform float uThermal;\nvarying vec3 vNoseLocal;')
          .replace('#include <map_fragment>', `#include <map_fragment>
            float ax = abs(vNoseLocal.x) / 0.0275, ny = vNoseLocal.y / 0.0218, nz = vNoseLocal.z / 0.0210;
            float cav = clamp(exp(-(pow((ax-0.46)/0.16,2.0)+pow((ny-0.06)/0.20,2.0)))*clamp((nz-0.06)/0.42,0.0,1.0)
                             +exp(-(pow((ax-0.68)/0.13,2.0)+pow((ny+0.08)/0.14,2.0)))*clamp((nz+0.02)/0.38,0.0,1.0)*0.88, 0.0, 1.0);
            diffuseColor.rgb = mix(vec3(0.011, 0.010, 0.010), vec3(0.0004), cav * 0.99);
            if (uThermal > 0.01) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.04, 0.55, 1.45), uThermal * 0.85);`);
      };
      const noseHolder = new THREE.Group();
      noseHolder.position.copy(new THREE.Vector3(-0.585, 0.680, -0.015).applyMatrix4(headInv));
      const noseLook = new THREE.Matrix4().lookAt(new THREE.Vector3(0, 0, 0), new THREE.Vector3(1, 0.04, 0).normalize(), new THREE.Vector3(0, 1, 0));
      noseHolder.quaternion.copy(headRotInv).multiply(new THREE.Quaternion().setFromRotationMatrix(noseLook));
      const sculptedNose = new THREE.Mesh(noseGeo, noseMat);
      sculptedNose.castShadow = true; sculptedNose.receiveShadow = true;
      noseHolder.add(sculptedNose); headBone.add(noseHolder);
    }

    // Bone helpers for head, neck, spine, tail AND real leg walking stride!
    const _parentQ = new THREE.Quaternion(), _localAxis = new THREE.Vector3(), _dq = new THREE.Quaternion();
    const _yAxis = new THREE.Vector3(0, 1, 0), _zAxis = new THREE.Vector3(0, 0, 1), _xAxis = new THREE.Vector3(1, 0, 0);
    const getBone = (n) => bones[n] || bones[n.replace(/\./g, '')];
    function rotBone(boneName, dogAxis, angle) {
      const b = getBone(boneName);
      if (!b || Math.abs(angle) < 1e-6) return;
      b.parent.updateMatrixWorld(true);
      const worldAxis = dogAxis.clone().applyQuaternion(dogRoot.quaternion).normalize();
      b.parent.getWorldQuaternion(_parentQ);
      _localAxis.copy(worldAxis).applyQuaternion(_parentQ.invert()).normalize();
      _dq.setFromAxisAngle(_localAxis, angle);
      b.quaternion.premultiply(_dq);
    }

    function poseDog({
      headYaw = 0, headPitch = 0, headRoll = 0, bodyLean = 0, tailWag = 0, tailLift = 0.15,
      earL = 0, earR = 0, brow = 0.35, sniff = 0, blink = 0,
      yawn = 0, tongueLick = 0, gazeX = 0, walkPhase = 0, walkAmp = 0, thermal = 0, t = 0,
    }) {
      for (const k in restQ) bones[k].quaternion.copy(restQ[k]);
      dogRoot.updateMatrixWorld(true);

      if (Math.abs(bodyLean) > 1e-4) {
        rotBone('ORG-spine006', _zAxis, bodyLean * 0.25);
        rotBone('ORG-spine007', _zAxis, bodyLean * 0.30);
        rotBone('ORG-spine008', _zAxis, bodyLean * 0.20);
      }
      // Real 4-leg stride cycle when walking/recoiling!
      if (walkAmp > 0.001) {
        const s1 = Math.sin(walkPhase) * walkAmp;
        const s2 = Math.sin(walkPhase + Math.PI) * walkAmp;
        const k1 = Math.max(0, Math.cos(walkPhase)) * walkAmp * 0.65;
        const k2 = Math.max(0, Math.cos(walkPhase + Math.PI)) * walkAmp * 0.65;
        rotBone('ORG-front_thighL', _zAxis, s1 * 0.45);
        rotBone('ORG-front_shinL', _zAxis, -k1 * 0.55);
        rotBone('ORG-front_thighR', _zAxis, s2 * 0.45);
        rotBone('ORG-front_shinR', _zAxis, -k2 * 0.55);
        rotBone('ORG-thighL', _zAxis, s2 * 0.40);
        rotBone('ORG-shinL', _zAxis, k2 * 0.45);
        rotBone('ORG-thighR', _zAxis, s1 * 0.40);
        rotBone('ORG-shinR', _zAxis, k1 * 0.45);
        rotBone('ORG-spine006', _xAxis, Math.sin(walkPhase) * walkAmp * 0.05);
      }

      rotBone('ORG-spine007', _yAxis, headYaw * 0.08);
      rotBone('ORG-spine008', _yAxis, headYaw * 0.14);
      rotBone('ORG-spine009', _yAxis, headYaw * 0.26);
      rotBone('ORG-spine010', _yAxis, headYaw * 0.24);
      rotBone('ORG-spine011', _yAxis, headYaw * 0.28);

      rotBone('ORG-spine009', _zAxis, headPitch * 0.32);
      rotBone('ORG-spine010', _zAxis, headPitch * 0.28);
      rotBone('ORG-spine011', _zAxis, headPitch * 0.40);
      rotBone('ORG-spine011', _xAxis, headRoll);

      rotBone('ORG-spine003', _zAxis, -tailLift * 0.45);
      rotBone('ORG-spine002', _zAxis, -tailLift * 0.35);
      rotBone('ORG-spine003', _yAxis, tailWag * 0.45);
      rotBone('ORG-spine002', _yAxis, tailWag * 0.55);
      rotBone('ORG-spine001', _yAxis, tailWag * 0.65);

      dogAnimUniforms.uTime.value = t;
      dogAnimUniforms.uEarSwivelL.value = earL;
      dogAnimUniforms.uEarSwivelR.value = earR;
      dogAnimUniforms.uBrowAlert.value = brow;
      dogAnimUniforms.uSniff.value = sniff;
      dogAnimUniforms.uYawn.value = yawn;
      dogAnimUniforms.uThermal.value = thermal;

      // Eyelids + dynamic eyeball gaze aversion!
      const lidAngle = K.lerp(-0.68, 0.20, K.clamp(blink, 0, 1));
      eyeL.userData.upperLid.rotation.x = lidAngle;
      eyeR.userData.upperLid.rotation.x = lidAngle;
      eyeL.userData.eyeBall.rotation.y = gazeX;
      eyeR.userData.eyeBall.rotation.y = gazeX;

      // Dynamic tongue for stress yawn (P35) or nose-tip lick (P37)!
      if (yawn > 0.08) {
        tongueMesh.visible = true; mouthCavity.visible = true;
        // Sit deeply & naturally INSIDE opened lower jaw curving downward
        tongueMesh.position.set(0, -0.032 * yawn, -0.044 + 0.012 * yawn);
        tongueMesh.rotation.set(0.55 * yawn, 0, 0);
        tongueMesh.scale.set(0.86, 0.85, 0.56 + 0.24 * yawn);
      } else if (tongueLick > 0.02) {
        // Arc smoothly out from parted lips UP directly onto the wet black rhinarium tip!
        tongueMesh.visible = true; mouthCavity.visible = true;
        const arc = Math.sin(tongueLick * Math.PI);
        tongueMesh.position.set(0, -0.002 + arc * 0.036, 0.004 + arc * 0.034);
        tongueMesh.rotation.set(-1.12 * arc, 0, 0);
        tongueMesh.scale.set(0.82, 0.90, 0.52 + 0.56 * arc);
      } else {
        tongueMesh.visible = false; mouthCavity.visible = false;
      }
      dogRoot.updateMatrixWorld(true);
    }

    // =========================================================================
    // WORLD 2: WILSON 2022 CLINICAL LABORATORY (Bright stainless steel + 3 scent stations + glowing 93.75% bar!)
    // =========================================================================
    const labGroup = new THREE.Group();
    labGroup.visible = false;
    scene.add(labGroup);

    const labFloorTex = K.canvasTex(512, 512, (ctx, w, h) => {
      ctx.fillStyle = '#4a5460'; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#36404c'; ctx.lineWidth = 3;
      for (let i = 0; i <= 4; i++) {
        ctx.beginPath(); ctx.moveTo(i * 128, 0); ctx.lineTo(i * 128, h); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i * 128); ctx.lineTo(w, i * 128); ctx.stroke();
      }
    }, { repeat: [5, 5] });
    const labFloor = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), new THREE.MeshPhysicalMaterial({ map: labFloorTex, roughness: 0.36, metalness: 0.10, envMapIntensity: 0.55 }));
    labFloor.rotation.x = -Math.PI / 2; labFloor.receiveShadow = true; labGroup.add(labFloor);

    const labWallMat = new THREE.MeshPhysicalMaterial({ color: '#9aa6b4', roughness: 0.78, metalness: 0.04, envMapIntensity: 0.30 });
    const labBackWall = new THREE.Mesh(new THREE.BoxGeometry(12, 3.6, 0.15), labWallMat);
    labBackWall.position.set(0, 1.8, -2.4); labBackWall.receiveShadow = true; labGroup.add(labBackWall);
    // Dark observation glass window & stainless trim on lab back wall for realistic cinema depth!
    const labWinFrame = new THREE.Mesh(K.roundedBox(4.2, 1.15, 0.05, 0.01, 2), new THREE.MeshStandardMaterial({ color: '#242c36', roughness: 0.45, metalness: 0.7 }));
    labWinFrame.position.set(0, 2.15, -2.31); labGroup.add(labWinFrame);
    const labWinGlass = new THREE.Mesh(new THREE.PlaneGeometry(4.0, 0.98), new THREE.MeshPhysicalMaterial({ color: '#141d28', roughness: 0.12, metalness: 0.15, clearcoat: 0.8 }));
    labWinGlass.position.set(0, 2.15, -2.28); labGroup.add(labWinGlass);
    const labSideL = new THREE.Mesh(new THREE.BoxGeometry(0.15, 3.6, 12), labWallMat);
    labSideL.position.set(-4.2, 1.8, 0); labGroup.add(labSideL);
    const labSideR = new THREE.Mesh(new THREE.BoxGeometry(0.15, 3.6, 12), labWallMat);
    labSideR.position.set(4.2, 1.8, 0); labGroup.add(labSideR);

    // Overhead clinical fluorescent light panels
    for (const lx of [-1.8, 0, 1.8]) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.04, 0.35), new THREE.MeshBasicMaterial({ color: new THREE.Color('#eef5ff').multiplyScalar(1.6) }));
      strip.position.set(lx, 3.1, -0.3); labGroup.add(strip);
    }

    // Stainless steel scent-lineup bench at dog muzzle height (0.38 m) + 3 numbered stations!
    const steelMat = new THREE.MeshPhysicalMaterial({ color: '#c4ccd4', roughness: 0.28, metalness: 0.85, envMapIntensity: 1.2 });
    const darkMetal = new THREE.MeshStandardMaterial({ color: '#262c34', roughness: 0.45, metalness: 0.75 });
    const glassMat = new THREE.MeshPhysicalMaterial({ color: '#e8f4ff', roughness: 0.08, metalness: 0.0, transmission: 0.65, transparent: true, opacity: 0.55, ior: 1.48 });

    const benchTop = new THREE.Mesh(K.roundedBox(3.4, 0.06, 0.68, 0.01, 3), steelMat);
    benchTop.position.set(0, 0.38, -0.85); benchTop.castShadow = true; benchTop.receiveShadow = true; labGroup.add(benchTop);
    for (const lx of [-1.52, 1.52]) for (const lz of [-1.10, -0.60]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.38, 12), darkMetal);
      leg.position.set(lx, 0.19, lz); leg.castShadow = true; labGroup.add(leg);
    }

    const stationLabels = ['01 · CALMA', '02 · ESTRESSE', '03 · CONTROLE'];
    const stationPosX = [-1.05, 0.0, 1.05];
    let station2RingMat = null;
    for (let i = 0; i < 3; i++) {
      const sx = stationPosX[i];
      const st = new THREE.Group(); st.position.set(sx, 0.41, -0.85);
      // Base plate + stainless sniff cone + glass sample vial
      const base = new THREE.Mesh(K.roundedBox(0.36, 0.03, 0.36, 0.008, 3), darkMetal);
      base.position.y = 0.015; st.add(base);
      const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.17, 24), glassMat);
      jar.position.set(0, 0.115, 0); st.add(jar);
      const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.052, 0.09, 24, 1, true), steelMat);
      cone.position.set(0, 0.24, 0); st.add(cone);
      const ringCol = i === 1 ? '#ff9d3b' : '#6aa6d8';
      const rMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(ringCol).multiplyScalar(i === 1 ? 2.1 : 0.8) });
      if (i === 1) station2RingMat = rMat;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.084, 0.006, 10, 28), rMat);
      ring.rotation.x = Math.PI / 2; ring.position.set(0, 0.285, 0); st.add(ring);

      // Crisp 3D numbered placard facing camera on bench front
      const lbl = K.textPlane(stationLabels[i], { font: '800 56px "Inter", sans-serif', color: i === 1 ? '#ffb347' : '#d8e4f0', height: 0.055 });
      lbl.position.set(0, -0.03, 0.35); st.add(lbl);
      labGroup.add(st);
    }

    // Subtle amber VOC vapor rising from station 02
    const labVapor = [];
    for (let i = 0; i < 14; i++) {
      const m = new THREE.MeshBasicMaterial({ map: softPuffTex, color: new THREE.Color('#ffaa42').multiplyScalar(1.3), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.25 });
      const p = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.14), m);
      labGroup.add(p);
      labVapor.push({ mesh: p, mat: m, phase: i * 0.45, offX: (i % 3 - 1) * 0.025 });
    }

    // Physical 3D luminous 93.75% bar wall behind bench!
    const labBarBg = new THREE.Mesh(K.roundedBox(2.8, 0.14, 0.03, 0.01, 3), new THREE.MeshStandardMaterial({ color: '#1b222c', roughness: 0.5 }));
    labBarBg.position.set(0, 1.55, -2.30); labGroup.add(labBarBg);
    const labBarFillMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffaa38').multiplyScalar(1.85) });
    const labBarFill = new THREE.Mesh(K.roundedBox(2.74, 0.095, 0.038, 0.008, 3), labBarFillMat);
    labBarFill.position.set(-1.37, 1.55, -2.28); labGroup.add(labBarFill);

    // =========================================================================
    // WORLD 3: POWELL 2021 TEST ROOM (19 Dogs Turning in Unison + Seated Owner + Under-Chair Odor Wave!)
    // =========================================================================
    const powellGroup = new THREE.Group();
    powellGroup.visible = false;
    scene.add(powellGroup);

    const pFloor = new THREE.Mesh(new THREE.PlaneGeometry(16, 16), new THREE.MeshPhysicalMaterial({ map: woodDiff, normalMap: woodNor, roughness: 0.72, color: '#6b6760', envMapIntensity: 0.25 }));
    pFloor.rotation.x = -Math.PI / 2; pFloor.receiveShadow = true; powellGroup.add(pFloor);
    const pBackWall = new THREE.Mesh(new THREE.BoxGeometry(16, 4.2, 0.15), new THREE.MeshPhysicalMaterial({ map: wallDiff, normalMap: wallNor, color: '#8c929c', roughness: 0.88 }));
    pBackWall.position.set(0, 2.1, -4.5); pBackWall.receiveShadow = true; powellGroup.add(pBackWall);
    const pBaseboard = new THREE.Mesh(K.roundedBox(16, 0.14, 0.04, 0.006, 2), trimMat);
    pBaseboard.position.set(0, 0.07, -4.40); powellGroup.add(pBaseboard);

    // Wooden chair at center + backlit owner seated on it
    const chairMat = new THREE.MeshPhysicalMaterial({ color: '#583f2a', roughness: 0.65 });
    const chairSeat = new THREE.Mesh(K.roundedBox(0.50, 0.045, 0.48, 0.008, 3), chairMat);
    chairSeat.position.set(0, 0.46, -0.40); chairSeat.castShadow = true; powellGroup.add(chairSeat);
    const chairBack = new THREE.Mesh(K.roundedBox(0.48, 0.56, 0.04, 0.008, 3), chairMat);
    chairBack.position.set(0, 0.76, -0.62); chairBack.castShadow = true; powellGroup.add(chairBack);
    for (const cx of [-0.21, 0.21]) for (const cz of [-0.60, -0.20]) {
      const cl = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.016, 0.46, 10), chairMat);
      cl.position.set(cx, 0.23, cz); cl.castShadow = true; powellGroup.add(cl);
    }
    const powellOwnerObj = buildSeatedOwner(false);
    powellOwnerObj.group.position.set(0, 0.48, -0.38);
    powellGroup.add(powellOwnerObj.group);

    // Subtle glowing amber odor emitter + delicate thin rings under chair thighs (F06!)
    const emitterPod = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.05, 16), new THREE.MeshStandardMaterial({ color: '#2b2d30', metalness: 0.7, roughness: 0.3 }));
    emitterPod.position.set(0, 0.41, -0.26); powellGroup.add(emitterPod);
    const odorRings = [];
    for (let i = 0; i < 6; i++) {
      const rm = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffaa38').multiplyScalar(1.3), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.0, side: THREE.DoubleSide });
      const rMesh = new THREE.Mesh(new THREE.RingGeometry(0.14, 0.165, 48), rm);
      rMesh.rotation.x = -Math.PI / 2;
      rMesh.position.set(0, 0.38, -0.26);
      powellGroup.add(rMesh);
      odorRings.push({ mesh: rMesh, mat: rm, phase: i / 6 });
    }

    // 18 sculpted backlit canine silhouettes (+ our 1 hero rigged German Shepherd = 19 dogs in a dramatic semi-circle!)
    const silDogMat = new THREE.MeshPhysicalMaterial({ color: '#1b1d22', roughness: 0.85, sheen: 0.32, sheenColor: new THREE.Color('#ffb868') });
    const powellDogs = [];
    for (let i = 0; i < 19; i++) {
      if (i === 9) continue; // center slot reserved for our hero rigged German Shepherd!
      const ang = K.lerp(-1.25, 1.25, i / 18); // sweeping semi-circle around owner chair
      const rad = 2.45 + (i % 2) * 0.45;
      const dg = new THREE.Group();
      const bx = Math.sin(ang) * rad, bz = -0.38 + Math.cos(ang) * rad;
      dg.position.set(bx, 0, bz);
      // Body + 4 legs + tail + articulated head pivot that turns IN UNISON toward owner!
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.42, 8, 12), silDogMat);
      body.rotation.x = Math.PI / 2; body.position.set(0, 0.42, 0); body.castShadow = true; dg.add(body);
      for (const lx of [-0.09, 0.09]) for (const lz of [-0.18, 0.18]) {
        const lg = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.022, 0.40, 8), silDogMat);
        lg.position.set(lx, 0.20, lz); lg.castShadow = true; dg.add(lg);
      }
      const tail = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.24, 6, 8), silDogMat);
      tail.position.set(0, 0.48, 0.30); tail.rotation.x = -0.6; dg.add(tail);

      const headPiv = new THREE.Group();
      headPiv.position.set(0, 0.56, -0.22);
      const skull = new THREE.Mesh(new THREE.SphereGeometry(0.095, 12, 10), silDogMat);
      headPiv.add(skull);
      const snout = new THREE.Mesh(new THREE.CapsuleGeometry(0.036, 0.08, 6, 8), silDogMat);
      snout.rotation.x = Math.PI / 2; snout.position.set(0, -0.01, -0.095); headPiv.add(snout);
      for (const ex of [-0.052, 0.052]) {
        const ear = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.10, 8), silDogMat);
        ear.position.set(ex, 0.11, 0.01); ear.rotation.z = -ex * 3.5; headPiv.add(ear);
      }
      dg.add(headPiv);
      // Base yaw points slightly outward initially, then snaps to face owner at (0, 0, -0.38)!
      const toOwnerYaw = Math.atan2(-bx, -0.38 - bz) + Math.PI;
      dg.rotation.y = toOwnerYaw;
      powellGroup.add(dg);
      powellDogs.push({ group: dg, headPiv, bx, bz, toOwnerYaw, delay: Math.abs(i - 9) * 0.06 });
    }

    // =========================================================================
    // WORLD 4A: EPIC FLASH 1 — fMRI SCANNER + GLOWING 3D CANINE BRAIN (Bálint 2020, F02!)
    // =========================================================================
    const fmriGroup = new THREE.Group();
    fmriGroup.visible = false;
    scene.add(fmriGroup);

    const mriShellMat = new THREE.MeshPhysicalMaterial({ color: '#e4eaf0', roughness: 0.24, metalness: 0.12, clearcoat: 0.45, envMapIntensity: 0.9 });
    const mriBore = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.28, 28, 48), mriShellMat);
    mriBore.position.set(0, 0.92, -0.20); mriBore.scale.set(1.0, 1.0, 2.2); fmriGroup.add(mriBore);
    const mriRingGlow = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.016, 12, 48), new THREE.MeshBasicMaterial({ color: new THREE.Color('#4ab8ff').multiplyScalar(2.4) }));
    mriRingGlow.position.set(0, 0.92, 0.42); fmriGroup.add(mriRingGlow);
    const mriBed = new THREE.Mesh(K.roundedBox(0.58, 0.08, 2.2, 0.02, 3), new THREE.MeshStandardMaterial({ color: '#2b323c', roughness: 0.55 }));
    mriBed.position.set(0, 0.48, 0.25); fmriGroup.add(mriBed);

    // Radiant warm thermal disk target in front of scanner (1.6m stimulus!)
    const heatDisk = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.025, 32), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff6e20').multiplyScalar(2.6) }));
    heatDisk.rotation.x = Math.PI / 2; heatDisk.position.set(0, 0.96, 1.65); fmriGroup.add(heatDisk);
    const heatWaves = [];
    for (let i = 0; i < 5; i++) {
      const wm = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff8430').multiplyScalar(1.8), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, opacity: 0.55 });
      const wRing = new THREE.Mesh(new THREE.RingGeometry(0.14, 0.165, 36), wm);
      wRing.position.set(0, 0.96, 1.55); fmriGroup.add(wRing);
      heatWaves.push({ mesh: wRing, mat: wm, phase: i / 5 });
    }

    // Glowing translucent 3D canine brain model floating right above/inside dog head in scanner!
    const brainGroup = new THREE.Group();
    brainGroup.position.set(0.0, 1.15, 0.35);
    const brainGlassMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#3a88cc').multiplyScalar(1.3), wireframe: true, transparent: true, opacity: 0.55 });
    const brainLeft = new THREE.Mesh(new THREE.SphereGeometry(0.115, 18, 14), brainGlassMat);
    brainLeft.position.set(-0.055, 0, 0); brainLeft.scale.set(0.82, 0.88, 1.35); brainGroup.add(brainLeft);
    const brainRight = new THREE.Mesh(new THREE.SphereGeometry(0.115, 18, 14), brainGlassMat);
    brainRight.position.set(0.055, 0, 0); brainRight.scale.set(0.82, 0.88, 1.35); brainGroup.add(brainRight);
    const cortexHotMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffaa28').multiplyScalar(3.2), transparent: true, blending: THREE.AdditiveBlending, opacity: 0.92 });
    const cortexHot = new THREE.Mesh(new THREE.SphereGeometry(0.056, 20, 16), cortexHotMat);
    cortexHot.position.set(-0.068, 0.036, 0.025); brainGroup.add(cortexHot);
    const cortexHalo = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.42), new THREE.MeshBasicMaterial({ map: haloTex, color: new THREE.Color('#ffaa32').multiplyScalar(2.0), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.85 }));
    cortexHalo.position.set(-0.068, 0.036, 0.025); brainGroup.add(cortexHalo);
    fmriGroup.add(brainGroup);

    // =========================================================================
    // WORLD 4B: EPIC FLASH 2 — 3D FLIPPING CALENDAR SUMMER -> WINTER (Sundman 2019, F18!)
    // =========================================================================
    const calGroup = new THREE.Group();
    calGroup.visible = false;
    scene.add(calGroup);

    const calTable = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), floorMat);
    calTable.rotation.x = -Math.PI / 2; calTable.receiveShadow = true; calGroup.add(calTable);
    const calStand = new THREE.Mesh(K.roundedBox(0.96, 0.72, 0.42, 0.02, 3), new THREE.MeshPhysicalMaterial({ color: '#242220', roughness: 0.55, metalness: 0.25 }));
    calStand.position.set(0, 0.36, -0.08); calStand.rotation.x = -0.18; calStand.castShadow = true; calGroup.add(calStand);
    for (let r = -3; r <= 3; r++) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.048, 0.008, 10, 20), steelMat);
      ring.position.set(r * 0.12, 0.72, 0.06); ring.rotation.y = Math.PI / 2; calGroup.add(ring);
    }

    const months = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO'];
    const calPages = [];
    for (let i = 0; i < months.length; i++) {
      const isWinter = i >= 4;
      const pTex = K.canvasTex(512, 384, (ctx, w, h) => {
        ctx.fillStyle = isWinter ? '#dfe8f2' : '#f7f1e3'; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = isWinter ? '#234a78' : '#d47428'; ctx.fillRect(0, 0, w, 92);
        ctx.fillStyle = '#ffffff'; ctx.font = '800 54px "Inter", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(months[i], w / 2, 64);
        ctx.fillStyle = isWinter ? '#2b3f58' : '#4a3a2a'; ctx.font = '700 22px "Inter", sans-serif';
        ctx.fillText(isWinter ? 'INVERNO' : 'VERÃO', w / 2, 130);
        // Clean calendar grid
        ctx.strokeStyle = isWinter ? '#a8bdd4' : '#d4c4aa'; ctx.lineWidth = 2;
        for (let c = 0; c < 7; c++) for (let rw = 0; rw < 4; rw++) {
          ctx.strokeRect(36 + c * 62, 152 + rw * 50, 54, 42);
        }
      });
      const piv = new THREE.Group();
      piv.position.set(0, 0.72, 0.085 - i * 0.004);
      const backPaperMat = new THREE.MeshStandardMaterial({ color: isWinter ? '#b6c6d8' : '#dfd4c0', roughness: 0.85 });
      const frontPageMat = new THREE.MeshStandardMaterial({ map: pTex, roughness: 0.78 });
      const pg = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.62, 0.004), [backPaperMat, backPaperMat, backPaperMat, backPaperMat, frontPageMat, backPaperMat]);
      pg.position.set(0, -0.31, 0); pg.castShadow = true; piv.add(pg);
      calGroup.add(piv);
      calPages.push(piv);
    }

    // =========================================================================
    // WORLD 4C: EPIC FLASH 3 — MACRO FUR STRAND -> DUAL SYNCHRONIZED CORTISOL 3D WAVES (F18!)
    // =========================================================================
    const cortGroup = new THREE.Group();
    cortGroup.visible = false;
    scene.add(cortGroup);

    // Subtle dark scientific grid floor + wall
    const gridTex = K.canvasTex(512, 512, (ctx, w, h) => {
      ctx.fillStyle = '#080b10'; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(110, 165, 225, 0.18)'; ctx.lineWidth = 2;
      for (let i = 0; i <= 8; i++) {
        ctx.beginPath(); ctx.moveTo(i * 64, 0); ctx.lineTo(i * 64, h); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i * 64); ctx.lineTo(w, i * 64); ctx.stroke();
      }
    }, { repeat: [6, 4] });
    const cortBackdrop = new THREE.Mesh(new THREE.PlaneGeometry(18, 9), new THREE.MeshBasicMaterial({ map: gridTex }));
    cortBackdrop.position.set(0, 1.0, -1.8); cortGroup.add(cortBackdrop);

    // Macro luminous canine hair/fur fiber with microscopic cuticle rings & glowing core particles!
    const hairPts = [];
    for (let i = 0; i <= 40; i++) {
      const u = i / 40, x = K.lerp(-4.5, 4.5, u);
      hairPts.push([x, 0.85 + Math.sin(u * 6.5) * 0.14, Math.cos(u * 4.2) * 0.18]);
    }
    const hairTex = K.canvasTex(512, 128, (ctx, w, h) => {
      ctx.fillStyle = '#5a3a18'; ctx.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x += 14) {
        ctx.fillStyle = x % 28 === 0 ? '#d89844' : '#8c5a24';
        ctx.fillRect(x, 0, 5, h);
      }
    }, { repeat: [18, 2] });
    const hairGeo = K.tube(hairPts, 0.048, { segments: 100, radial: 18 });
    const hairMat = new THREE.MeshPhysicalMaterial({
      map: hairTex, color: '#e0a24e', emissive: new THREE.Color('#ff9d2e'), emissiveIntensity: 0.72,
      roughness: 0.34, metalness: 0.15, clearcoat: 0.55,
    });
    const hairMesh = new THREE.Mesh(hairGeo, hairMat);
    cortGroup.add(hairMesh);
    // Glowing hormonal sparks pulsing along the hair strand
    const hairSparks = [];
    for (let i = 0; i < 24; i++) {
      const sp = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffd078').multiplyScalar(2.4), transparent: true, blending: THREE.AdditiveBlending }));
      cortGroup.add(sp); hairSparks.push({ mesh: sp, u: i / 24, phase: i * 1.1 });
    }

    // Dual Synchronized 3D Cortisol Oscilloscope Waves (Humano amber pulling Cachorro gold-cyan upward!)
    const makeWavePts = (offsetY, amp, lag) => {
      const pts = [];
      for (let i = 0; i <= 60; i++) {
        const u = i / 60, x = K.lerp(-4.5, 4.5, u);
        const trend = u * 0.85;
        const y = offsetY + trend + Math.sin((u * 14 - lag)) * amp + Math.cos((u * 27 - lag * 1.4)) * (amp * 0.35);
        pts.push([x, y, 0]);
      }
      return pts;
    };
    const waveHuman = new THREE.Mesh(K.tube(makeWavePts(0.55, 0.26, 0.0), 0.026, { segments: 120, radial: 12 }), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff9a2e').multiplyScalar(2.4) }));
    const waveDog = new THREE.Mesh(K.tube(makeWavePts(0.20, 0.24, 0.22), 0.024, { segments: 120, radial: 12 }), new THREE.MeshBasicMaterial({ color: new THREE.Color('#5ad8ff').multiplyScalar(2.2) }));
    cortGroup.add(waveHuman, waveDog);
    // Vertical sync connectors between human and dog cortisol waves
    const syncBars = [];
    for (let i = 0; i < 20; i++) {
      const u = (i + 0.5) / 20, x = K.lerp(-3.8, 3.8, u);
      const y1 = 0.55 + u * 0.85 + Math.sin(u * 14) * 0.26;
      const y2 = 0.20 + u * 0.85 + Math.sin(u * 14 - 0.22) * 0.24;
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, Math.abs(y1 - y2), 6), new THREE.MeshBasicMaterial({ color: '#ffd080', transparent: true, opacity: 0.45 }));
      bar.position.set(x, (y1 + y2) * 0.5, 0); cortGroup.add(bar); syncBars.push(bar);
    }

    // =========================================================================
    // LIGHTING + LIGHT PROBE (Dynamic per World!)
    // =========================================================================
    dogRoot.position.set(-0.54, 0.016, 0.34);
    dogRoot.rotation.y = -2.35;
    poseDog({ headYaw: -0.1, t: 0 });
    const dogFocusPt = new THREE.Vector3();
    eyeMidAnchor.getWorldPosition(dogFocusPt);

    const sunLight = K.sun(S, {
      pos: [5.0, 2.05, 0.95], target: [-0.40, 0.50, 0.15],
      color: '#ffc484', power: 2.55, size: 3.6, soft: 0.45, mapSize: 2048, bias: -0.0003, normalBias: 0.014,
    });
    const hemi = new THREE.HemisphereLight('#92a8c2', '#342b24', 0.46);
    scene.add(hemi);
    const coolSpot = K.spot(S, { pos: [-2.25, 2.05, 2.30], target: [-0.75, 0.85, -1.25], color: '#88acd8', power: 16.0, angle: 1.28, penumbra: 0.95, soft: 0.65, shadow: false });
    const dogKeySpot = K.spot(S, { pos: [0.95, 1.08, 1.65], target: [dogFocusPt.x, dogFocusPt.y, dogFocusPt.z], color: '#f4eadc', power: 5.4, angle: 0.62, penumbra: 0.90, soft: 0.28, mapSize: 1024, bias: -0.0003, normalBias: 0.010 });
    const ownerRim = K.spot(S, { pos: [1.72, 1.82, -2.08], target: [1.28, 0.78, -1.42], color: '#ffa23e', power: 21.0, angle: 0.62, penumbra: 0.90, soft: 0.30, mapSize: 1024, bias: -0.0004, normalBias: 0.016 });
    ownerRim.distance = 3.2; ownerRim.decay = 2.0;
    const lampLight = new THREE.PointLight('#ffa448', 3.6, 3.8, 2.0);
    lampLight.position.set(2.22, 0.98, -1.12); scene.add(lampLight);
    const roomBounce = new THREE.PointLight('#a6aab2', 2.8, 8.2, 1.55);
    roomBounce.position.set(-0.45, 1.55, -1.25); scene.add(roomBounce);
    const skyLight = K.skyLight(S, { color: '#96a2b0', power: 0.58, size: 4.4, center: [0.1, 0.3, -0.4], mapSize: 1024, dist: 12, spread: 0.85 });

    // Bake local room L2 LightProbe + PMREM without orange halo bleed!
    dogRoot.visible = false; halo1.visible = false; halo2.visible = false;
    ownerRim.intensity = 6.5; lampLight.intensity = 2.0; scene.environmentIntensity = 0.26;
    const cubeRT = new THREE.WebGLCubeRenderTarget(128, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
    const cubeCam = new THREE.CubeCamera(0.12, 20, cubeRT);
    cubeCam.position.copy(dogFocusPt); cubeCam.update(renderer, scene);
    const roomLightProbe = await LightProbeGenerator.fromCubeRenderTarget(renderer, cubeRT);
    roomLightProbe.intensity = 0.58; scene.add(roomLightProbe);
    const localPmrem = new THREE.PMREMGenerator(renderer);
    const localRoomEnvRT = localPmrem.fromCubemap(cubeRT.texture);
    localPmrem.dispose(); cubeRT.dispose();
    scene.environment = localRoomEnvRT.texture; scene.environmentIntensity = 0.44;
    dogRoot.visible = true; halo1.visible = true; halo2.visible = true;
    ownerRim.intensity = 21.0; lampLight.intensity = 4.0; hemi.intensity = 0.22;

    // ---------------------------------------------------------------- Living Room Atmospheric Particles (Dust, Gaze Axis, Breath Plume, VOC)
    const rng = K.rng('cachorro-parte1-motes');
    const moteCount = 96;
    const moteGeo = new THREE.BufferGeometry();
    const motePos = new Float32Array(moteCount * 3);
    const moteBase = [];
    for (let i = 0; i < moteCount; i++) {
      const x = rng.range(-1.8, 2.4), y = rng.range(0.25, 2.0), z = rng.range(-2.3, 1.4);
      moteBase.push([x, y, z, rng.range(0, 6.28), rng.range(0.32, 0.72)]);
      motePos[i * 3] = x; motePos[i * 3 + 1] = y; motePos[i * 3 + 2] = z;
    }
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
    const motePoints = new THREE.Points(moteGeo, new THREE.PointsMaterial({
      map: softPuffTex, color: '#ffd8a0', size: 0.024, transparent: true, opacity: 0.30,
      blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true,
    }));
    room.add(motePoints);

    // Gaze axis particles (P06: word "corpo" at 7.72 s!)
    const gazeCount = 56;
    const gazeMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffd078').multiplyScalar(2.6), transparent: true, opacity: 0.0, blending: THREE.AdditiveBlending, depthWrite: false });
    const gazeInst = new THREE.InstancedMesh(new THREE.SphereGeometry(0.0022, 8, 6), gazeMat, gazeCount);
    gazeInst.frustumCulled = false; room.add(gazeInst);
    const gazeFrac = Array.from({ length: gazeCount }, (_, i) => ({
      u: (i + 0.5) / gazeCount, ox: rng.range(-0.04, 0.04), oy: rng.range(-0.03, 0.03), phase: rng.range(0, 6.28), sz: rng.range(0.6, 1.25),
    }));

    // Breath plume wisps (EXACT word "hálito" = 10.34 s! Fixing A14!)
    const breathCount = 22;
    const breathWisps = [];
    for (let i = 0; i < breathCount; i++) {
      const mat = new THREE.MeshBasicMaterial({ map: softPuffTex, color: new THREE.Color('#ffc46e').multiplyScalar(1.35), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.0 });
      const sz = rng.range(0.18, 0.32);
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(sz, sz), mat);
      room.add(mesh);
      breathWisps.push({ mesh, mat, delay: (i / breathCount) * 1.9, spreadX: rng.range(-0.14, 0.10), spreadY: rng.range(-0.06, 0.14), spreadZ: rng.range(-0.12, 0.12), phase: rng.range(0, 6.28), baseOp: rng.range(0.09, 0.15), baseScale: rng.range(0.9, 1.45) });
    }

    // VOC sweat particles (EXACT word "suor" = 11.54 s! Fixing A14!)
    const vocCount = 200;
    const vocMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffc262').multiplyScalar(2.3), transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, depthWrite: false });
    const vocInst = new THREE.InstancedMesh(new THREE.SphereGeometry(0.0018, 8, 6), vocMat, vocCount);
    vocInst.frustumCulled = false; room.add(vocInst);
    const vocData = Array.from({ length: vocCount }, () => ({
      launch: rng.range(11.38, 13.60), dur: rng.range(1.6, 2.8),
      ox: ownerChestWorld.x + rng.range(-0.30, 0.26), oy: ownerChestWorld.y + rng.range(-0.08, 0.32), oz: ownerChestWorld.z + rng.range(-0.14, 0.22),
      arcY: rng.range(0.06, 0.26), swirlR: rng.range(0.04, 0.16), phase: rng.range(0, 6.28), freq: rng.range(1.8, 3.4), sz: rng.range(0.55, 1.15),
      endOffX: rng.range(-0.06, 0.10), endOffY: rng.range(-0.05, 0.08), endOffZ: rng.range(-0.06, 0.09),
    }));

    // =========================================================================
    // 38 HALF-FRAME CUT BOUNDARIES (FPS = 30 -> (k - 0.5) / 30: ZERO shutter ghosting, EVERY shot <= 1.93 s!)
    // =========================================================================
    const hf = (k) => (k - 0.5) / 30;
    const T = [
      0.0,       // P01 start
      hf(56),    // 1.850  P02
      hf(110),   // 3.650  P03
      hf(151),   // 5.017  P04
      hf(192),   // 6.383  P05
      hf(229),   // 7.617  P06
      hf(282),   // 9.383  P07
      hf(337),   // 11.217 P08
      hf(379),   // 12.617 P09
      hf(431),   // 14.350 P10
      hf(465),   // 15.483 P11 (World 2: Lab Wilson)
      hf(521),   // 17.350 P12
      hf(578),   // 19.250 P13
      hf(635),   // 21.150 P14
      hf(677),   // 22.550 P15
      hf(726),   // 24.183 P16 (World 3: Sala Powell)
      hf(779),   // 25.950 P17
      hf(836),   // 27.850 P18
      hf(884),   // 29.450 P19
      hf(929),   // 30.950 P20 (Powell Eye Lock)
      hf(968),   // 32.250 P21 (Respiro 3: Dramatic Powell Two-Shot Stare Hold)
      hf(1016),  // 33.850 P22 (CENA 03: Room Recoil)
      hf(1070),  // 35.650 P23 (fMRI Epic)
      hf(1124),  // 37.450 P24 (Calendar Epic)
      hf(1178),  // 39.250 P25 (Hair Fiber Epic)
      hf(1232),  // 41.050 P26 (Cortisol Waves Epic)
      hf(1283),  // 42.750 P27 (Hook Question C7)
      hf(1337),  // 44.550 P28 (CENA 04: Warm Late-Afternoon Room)
      hf(1394),  // 46.450 P29
      hf(1451),  // 48.350 P30
      hf(1508),  // 50.250 P31
      hf(1565),  // 52.150 P32
      hf(1622),  // 54.050 P33
      hf(1679),  // 55.950 P34
      hf(1730),  // 57.650 P35
      hf(1787),  // 59.550 P36
      hf(1838),  // 61.250 P37
      hf(1895),  // 63.150 P38 (Respiro 4 Pull-Back)
      65.00,     // End
    ];

    const curEyeWorld = new THREE.Vector3(), curNoseWorld = new THREE.Vector3(), curEarRWorld = new THREE.Vector3(), tmpFocus = new THREE.Vector3();
    const lerp3 = (a, b, u) => [K.lerp(a[0], b[0], u), K.lerp(a[1], b[1], u), K.lerp(a[2], b[2], u)];

    return {
      update(t) {
        // Find active shot index 0..37
        let shot = 0;
        for (let i = 0; i < T.length - 1; i++) {
          if (t >= T[i] && t < T[i + 1]) { shot = i; break; }
          if (t >= T[T.length - 1]) shot = T.length - 2;
        }
        // LINEAR continuous progress `u` (NEVER brakes to zero inside any shot!)
        const t0 = T[shot], t1 = T[shot + 1];
        const u = K.clamp((t - t0) / Math.max(0.001, t1 - t0), 0, 1);

        // Determine active world (38 shots: 0..9 cold room, 10..14 lab, 15..20 powell, 21 room recoil, 22 fmri, 23 cal, 24..25 cort, 26 hook Q, 27..37 warm room)
        const isRoomCold = shot <= 9 || shot === 21 || shot === 26;
        const isLab = shot >= 10 && shot <= 14;
        const isPowell = shot >= 15 && shot <= 20;
        const isFmri = shot === 22;
        const isCal = shot === 23;
        const isCort = shot === 24 || shot === 25;
        const isRoomWarm = shot >= 27;
        const showRoom = isRoomCold || isRoomWarm;

        room.visible = showRoom;
        labGroup.visible = isLab;
        powellGroup.visible = isPowell;
        fmriGroup.visible = isFmri;
        calGroup.visible = isCal;
        cortGroup.visible = isCort;
        dogRoot.visible = showRoom || isLab || isPowell || isFmri;

        // ---- World Lighting & Atmosphere Mood Switching (B8!)
        if (isRoomCold) {
          scene.background.set('#0a0b0e');
          scene.fog.color.set('#121216'); scene.fog.density = 0.028;
          scene.environment = localRoomEnvRT.texture; scene.environmentIntensity = 0.44;
          roomLightProbe.intensity = 0.58;
          sunLight.color.set('#ffc484'); sunLight.intensity = 2.55; sunLight.position.set(5.0, 2.05, 0.95);
          hemi.color.set('#92a8c2'); hemi.groundColor.set('#342b24'); hemi.intensity = 0.24;
          coolSpot.intensity = shot === 21 ? 22.0 : 16.0;
          dogKeySpot.intensity = 5.4;
          ownerRim.intensity = shot === 26 ? 28.0 : 21.0;
          lampLight.intensity = 3.8 + Math.sin(t * 2.1) * 0.25;
          roomBounce.intensity = 2.8;
          skyLight.intensity = 0.58;
          sunShaftMat.opacity = 0.0; floorSunPatchMat.opacity = 0.0; rulerMat.opacity = 0.0;
          halo1.visible = true; halo2.visible = true;
          ownerObj.phoneLight.intensity = shot === 21 ? 0.52 : 0.0;
          ownerObj.phoneGroup.visible = shot === 21;
        } else if (isRoomWarm) {
          // Warm Golden Late-Afternoon Living Room (CENA 04 — clean warm daylight without hard shaft edges!)
          scene.background.set('#181410');
          scene.fog.color.set('#221a12'); scene.fog.density = 0.018;
          scene.environment = localRoomEnvRT.texture; scene.environmentIntensity = 0.54;
          roomLightProbe.intensity = 0.72;
          sunLight.color.set('#ffbb66'); sunLight.intensity = 4.4; sunLight.position.set(5.2, 1.55, 0.45);
          hemi.color.set('#d8c0a2'); hemi.groundColor.set('#4c3826'); hemi.intensity = 0.42;
          coolSpot.intensity = 7.5;
          dogKeySpot.intensity = 6.2;
          ownerRim.intensity = 10.5;
          lampLight.intensity = 2.4;
          roomBounce.intensity = 3.8;
          skyLight.intensity = 0.72;
          sunShaftMat.opacity = 0.0;
          floorSunPatchMat.opacity = 0.36 + 0.04 * Math.sin(t * 1.1);
          rulerMat.opacity = shot === 30 ? K.seg(u, 0.08, 0.35, K.ease.out) * 0.95 : 0.0;
          halo1.visible = false; halo2.visible = false;
          ownerObj.phoneGroup.visible = true;
          ownerObj.phoneLight.intensity = 0.55 + Math.sin(t * 3.8) * 0.08;
        } else if (isLab) {
          // Clinical Daylight Lab (Wilson 2022) — rich steel & dark-slate tile contrast
          scene.background.set('#9eaab6');
          scene.fog.color.set('#aab6c2'); scene.fog.density = 0.016;
          scene.environment = hdriEnvRT.texture; scene.environmentIntensity = 0.85;
          roomLightProbe.intensity = 0.14;
          sunLight.color.set('#eef4ff'); sunLight.intensity = 3.4; sunLight.position.set(2.5, 5.5, 3.2);
          hemi.color.set('#dce8f6'); hemi.groundColor.set('#505a66'); hemi.intensity = 0.82;
          coolSpot.intensity = 0; dogKeySpot.intensity = 7.8; ownerRim.intensity = 0; lampLight.intensity = 0; roomBounce.intensity = 0;
          skyLight.intensity = 0.95;
        } else if (isPowell) {
          // Neutral University Behavioral Room (Powell 2021) — distinct lighting contrast per shot angle!
          const pDark = (shot === 16 || shot === 18);
          scene.background.set(pDark ? '#323842' : '#96a0ac');
          scene.fog.color.set(pDark ? '#3a404a' : '#a0aab6'); scene.fog.density = 0.020;
          scene.environment = hdriEnvRT.texture; scene.environmentIntensity = pDark ? 0.32 : 0.78;
          roomLightProbe.intensity = 0.14;
          sunLight.color.set(pDark ? '#ffcf96' : '#fff4e4'); sunLight.intensity = pDark ? 4.4 : 3.4;
          sunLight.position.set(pDark ? -2.8 : 3.2, pDark ? 3.5 : 5.2, pDark ? -2.5 : 2.8);
          hemi.color.set(pDark ? '#68788c' : '#d8e4f0'); hemi.groundColor.set('#4c4a46'); hemi.intensity = pDark ? 0.34 : 0.85;
          coolSpot.intensity = 0; dogKeySpot.intensity = pDark ? 4.5 : 8.2; ownerRim.intensity = 0; lampLight.intensity = 0; roomBounce.intensity = 0;
          skyLight.intensity = pDark ? 0.45 : 0.98;
        } else if (isFmri) {
          scene.background.set('#080e16');
          scene.fog.color.set('#0b1420'); scene.fog.density = 0.032;
          scene.environment = hdriEnvRT.texture; scene.environmentIntensity = 0.55;
          roomLightProbe.intensity = 0.10;
          sunLight.color.set('#9ac8ff'); sunLight.intensity = 2.6; sunLight.position.set(2.5, 4.2, 3.5);
          hemi.color.set('#5a88b8'); hemi.groundColor.set('#1a1820'); hemi.intensity = 0.55;
          coolSpot.intensity = 0; dogKeySpot.intensity = 5.5; ownerRim.intensity = 0; lampLight.intensity = 0; roomBounce.intensity = 0;
          skyLight.intensity = 0.5;
        } else if (isCal) {
          const wMix = K.clamp(u * 1.15, 0, 1);
          scene.background.set(new THREE.Color('#282016').lerp(new THREE.Color('#0c1726'), wMix));
          scene.fog.color.copy(scene.background); scene.fog.density = 0.025;
          scene.environment = hdriEnvRT.texture; scene.environmentIntensity = 0.65;
          roomLightProbe.intensity = 0.12;
          sunLight.color.copy(new THREE.Color('#ffb85c').lerp(new THREE.Color('#7cb8ff'), wMix));
          sunLight.intensity = 4.2; sunLight.position.set(K.lerp(4.0, -3.5, wMix), 3.6, 2.8);
          hemi.color.copy(new THREE.Color('#ffe2ba').lerp(new THREE.Color('#8ab8e8'), wMix));
          hemi.intensity = 0.70;
          coolSpot.intensity = 0; dogKeySpot.intensity = 0; ownerRim.intensity = 0; lampLight.intensity = 0; roomBounce.intensity = 0;
          skyLight.intensity = 0.65;
        } else {
          // P25 warm golden macro fur fiber vs P26 deep dark scientific oscilloscope grid (unmistakable cut!)
          const isHairShot = shot === 24;
          cortBackdrop.visible = !isHairShot;
          scene.background.set(isHairShot ? '#68441e' : '#05080f');
          scene.fog.color.set(isHairShot ? '#784e22' : '#060a12'); scene.fog.density = 0.032;
          scene.environment = hdriEnvRT.texture; scene.environmentIntensity = isHairShot ? 0.90 : 0.40;
          roomLightProbe.intensity = 0.05;
          sunLight.color.set(isHairShot ? '#ffd078' : '#80b8ff'); sunLight.intensity = isHairShot ? 5.2 : 2.2; sunLight.position.set(2, 4, 3);
          hemi.color.set(isHairShot ? '#f0b868' : '#406090'); hemi.intensity = isHairShot ? 0.95 : 0.35;
          coolSpot.intensity = 0; dogKeySpot.intensity = 0; ownerRim.intensity = 0; lampLight.intensity = 0; roomBounce.intensity = 0;
          skyLight.intensity = isHairShot ? 0.75 : 0.25;
        }

        // ---- DOG PLACEMENT & FULL LIVING CHOREOGRAPHY
        let dogP = { headYaw: 0, headPitch: 0, headRoll: 0, bodyLean: 0, tailWag: 0, tailLift: 0.2, earL: 0.2, earR: 0.2, brow: 0.4, sniff: 0, blink: 0, yawn: 0, tongueLick: 0, gazeX: 0, walkPhase: 0, walkAmp: 0, thermal: 0, t };
        if (shot !== 4 && shot !== 19 && shot !== 20 && shot !== 34 && shot !== 35) {
          dogP.blink = Math.min(1,
            Math.exp(-Math.pow((t - 1.25) / 0.065, 2)) +
            Math.exp(-Math.pow((t - 10.75) / 0.065, 2)) +
            Math.exp(-Math.pow((t - 45.80) / 0.065, 2)) +
            Math.exp(-Math.pow((t - 53.40) / 0.065, 2)));
        }

        if (showRoom) {
          dogRoot.position.set(-0.54, 0.016, 0.34);
          dogRoot.rotation.set(0, -2.35, 0);
          dogRoot.scale.setScalar(1.0);
          for (const cf of curtainFolds) {
            cf.mesh.position.x = cf.baseX + Math.sin(t * 1.45 + cf.phase) * 0.028;
            cf.mesh.rotation.z = Math.sin(t * 1.25 + cf.phase) * 0.025;
          }
          owner.position.y = 0.44 + Math.sin(t * 1.6) * 0.006;
          ownerObj.upper.rotation.x = -0.11 + Math.sin(t * 1.6) * 0.015;
          ownerObj.head.rotation.x = (isRoomWarm || shot === 21 ? 0.34 : 0.24) + Math.sin(t * 0.9) * 0.014;
          if (ownerObj.handR) ownerObj.handR.position.y = 0.162 + Math.sin(t * 4.2) * 0.005;

          const pArr = moteGeo.attributes.position.array;
          for (let i = 0; i < moteCount; i++) {
            const b = moteBase[i];
            pArr[i * 3] = b[0] + Math.sin(t * b[4] + b[3]) * 0.085;
            pArr[i * 3 + 1] = b[1] + Math.cos(t * b[4] * 0.8 + b[3]) * 0.045;
            pArr[i * 3 + 2] = b[2] + Math.sin(t * b[4] * 0.6 + b[3] * 1.7) * 0.065;
          }
          moteGeo.attributes.position.needsUpdate = true;

          const hBeat1 = Math.exp(-Math.pow((t - 2.95) / 1.1, 2));
          const hBeat2 = Math.exp(-Math.pow((t - 11.40) / 1.6, 2));
          haloMat1.opacity = 0.64 + 0.28 * hBeat1 + 0.16 * hBeat2 + Math.sin(t * 1.5) * 0.04;
          haloMat2.opacity = 0.32 + 0.15 * hBeat1 + 0.09 * hBeat2;

          if (shot === 0) {
            const uS = K.seg(t, 1.05, T[1]);
            dogP.headYaw = K.lerp(-0.92, -0.46, uS); dogP.headPitch = K.lerp(0.04, -0.05, uS);
            dogP.earL = K.lerp(0.08, 0.56, uS); dogP.earR = K.lerp(-0.10, 0.65, uS);
            dogP.brow = K.lerp(0.35, 0.72, uS); dogP.bodyLean = 0.10 * uS; dogP.tailWag = Math.sin(t * 2.4) * 0.06;
          } else if (shot === 1) {
            dogP.headYaw = K.lerp(0.65, 0.18, u); dogP.earL = K.lerp(-0.35, 0.68, u); dogP.earR = K.lerp(-0.25, 0.75, u);
            dogP.bodyLean = 0.12 * u; dogP.brow = 0.65;
          } else if (shot === 2) {
            dogRoot.position.x = K.lerp(-0.58, -0.50, u);
            dogP.walkPhase = u * Math.PI * 1.5; dogP.walkAmp = 0.38;
            dogP.headYaw = K.lerp(0.55, 0.92, u); dogP.earL = 0.65; dogP.earR = -0.35; dogP.brow = 0.72;
          } else if (shot === 3) {
            dogP.headYaw = K.lerp(1.02, -0.08, u); dogP.headRoll = 0.12 * Math.sin(u * Math.PI);
            dogP.bodyLean = K.lerp(-0.06, 0.18, u); dogP.earL = K.lerp(-0.5, 0.70, u); dogP.earR = K.lerp(-0.55, 0.72, u);
            dogP.brow = K.lerp(0.4, 0.88, u); dogP.tailLift = 0.45;
          } else if (shot === 4) {
            dogP.headYaw = K.lerp(-0.06, 0.04, u); dogP.headPitch = K.lerp(-0.02, 0.10, u);
            dogP.brow = 0.92; dogP.earL = 0.75; dogP.earR = 0.78; dogP.bodyLean = 0.22;
          } else if (shot === 5) {
            dogP.headYaw = 0.0; dogP.headPitch = K.lerp(0.06, -0.05, u); dogP.brow = 0.88; dogP.earL = 0.72; dogP.earR = 0.72;
          } else if (shot === 6) {
            dogP.headPitch = K.lerp(0.02, -0.26, u); dogP.bodyLean = K.lerp(0.16, 0.30, u);
            dogP.sniff = 0.55 * u; dogP.earL = 0.68; dogP.earR = 0.70; dogP.brow = 0.78;
          } else if (shot === 7) {
            dogP.headPitch = -0.24 - 0.06 * Math.sin(u * Math.PI); dogP.headYaw = K.lerp(-0.04, -0.18, u);
            dogP.sniff = 0.65 + 0.3 * Math.sin(t * 7); dogP.bodyLean = 0.28;
          } else if (shot === 8 || shot === 9) {
            const sp = 0.55 + 0.45 * Math.sin(t * 9.5);
            dogP.headYaw = K.lerp(-0.82, -0.96, u); dogP.headPitch = -0.10 - 0.08 * sp;
            dogP.sniff = sp; dogP.earL = 0.72; dogP.earR = 0.74; dogP.brow = 0.82;
          } else if (shot === 21) { // P22 CENA 03 Living Room Recoil
            dogRoot.position.set(K.lerp(-0.42, -0.82, u), 0.016, K.lerp(0.22, 0.54, u));
            dogP.walkPhase = -u * Math.PI * 2.4; dogP.walkAmp = 0.65;
            dogP.headYaw = K.lerp(-0.12, 0.14, u); dogP.headPitch = 0.14; dogP.bodyLean = -0.24;
            dogP.earL = -0.52; dogP.earR = -0.58; dogP.tailLift = -0.25; dogP.brow = 0.88;
          } else if (shot === 26) { // P27 Hook Question
            dogP.headYaw = K.lerp(-0.45, -0.10, u); dogP.headPitch = K.lerp(0.05, -0.06, u);
            dogP.earL = 0.78; dogP.earR = 0.78; dogP.brow = 0.90; dogP.bodyLean = 0.18;
          } else if (shot >= 27 && shot <= 31) { // P28–P32 CENA 04 Warm room
            dogP.headYaw = K.lerp(-0.20, -0.06, u); dogP.headPitch = 0.04;
            dogP.earL = -0.22; dogP.earR = -0.26; dogP.brow = 0.52; dogP.tailLift = 0.05;
          } else if (shot === 32) { // P33 SIGNAL 1: 55° head turn away!
            dogP.headYaw = K.lerp(-0.08, 0.98, K.seg(u, 0.08, 0.88));
            dogP.headPitch = K.lerp(0.02, 0.10, u); dogP.headRoll = 0.09 * u;
            dogP.earL = -0.35; dogP.earR = -0.40; dogP.brow = 0.62;
          } else if (shot === 33) { // P34 SIGNAL 2: Whale-eye gaze aversion!
            dogP.headYaw = K.lerp(-0.62, -0.45, u);
            dogP.gazeX = K.lerp(0.0, 0.56, K.seg(u, 0.06, 0.78));
            dogP.earL = -0.32; dogP.earR = -0.38; dogP.brow = 0.74;
          } else if (shot === 34) { // P35 SIGNAL 3: Slow stress yawn (wide open jaw + tucked tongue, alert wide-open eyes!)
            const yEnv = Math.sin(K.clamp(u, 0, 1) * Math.PI * 0.88);
            dogP.headYaw = K.lerp(-0.78, -0.62, u); dogP.headPitch = -0.12 * yEnv;
            dogP.yawn = yEnv; dogP.blink = 0.0;
            dogP.earL = -0.45 * yEnv; dogP.earR = -0.48 * yEnv; dogP.brow = 0.78;
          } else if (shot === 35) { // P36 Eyes wide open -> mouth closes
            dogP.headYaw = K.lerp(-0.65, -0.82, u);
            dogP.yawn = Math.max(0, 0.45 * (1 - u * 1.8));
            dogP.tongueLick = K.seg(u, 0.65, 1.0) * 0.22;
            dogP.blink = 0.0; dogP.brow = 0.76; dogP.earL = -0.25; dogP.earR = -0.28;
          } else if (shot === 36) { // P37 SIGNAL 4: Macro tongue flick across wet black nose tip!
            dogP.headYaw = K.lerp(-0.82, -0.92, u); dogP.headPitch = -0.05;
            dogP.tongueLick = K.clamp(u, 0, 1);
            dogP.yawn = Math.sin(u * Math.PI) * 0.14;
            dogP.earL = -0.28; dogP.earR = -0.30; dogP.brow = 0.68;
          } else if (shot === 37) { // P38 Respiro 4 pull-back
            dogP.headYaw = K.lerp(0.35, 0.12, u); dogP.headPitch = 0.06;
            dogP.earL = -0.30; dogP.earR = -0.32; dogP.brow = 0.65;
          }
        } else if (isLab) {
          const labDogX = shot === 10 ? -1.45 : shot === 11 ? K.lerp(-1.25, -0.32, u) : -0.34;
          const labWalk = shot === 11 ? 0.75 : 0.0;
          dogRoot.position.set(labDogX, 0.0, shot >= 12 ? -0.26 : -0.18);
          dogRoot.rotation.set(0, shot === 11 ? Math.PI : -2.18, 0);
          dogP.walkPhase = u * Math.PI * 3.6; dogP.walkAmp = labWalk;
          dogP.headYaw = shot === 11 ? 0.45 : K.lerp(0.18, 0.04, u);
          dogP.headPitch = shot >= 12 ? K.lerp(0.08, 0.24, shot === 12 ? u : 1.0) : 0.10;
          dogP.sniff = shot >= 12 ? 0.55 + 0.45 * Math.sin(t * 8.5) : 0.25;
          dogP.earL = 0.65; dogP.earR = 0.68; dogP.brow = 0.72; dogP.tailLift = 0.42; dogP.tailWag = Math.sin(t * 5) * 0.12;
          const barProg = shot < 12 ? 0.04 : shot === 12 ? K.ease.out(u) * 0.9375 : 0.9375;
          labBarFill.scale.x = Math.max(0.01, barProg);
          labBarFill.position.x = -1.37 + 1.37 * barProg;
          if (station2RingMat) station2RingMat.color.set('#ff9d3b').multiplyScalar(1.8 + 0.8 * Math.sin(t * 6));
          for (const lv of labVapor) {
            const p = (t * 0.55 + lv.phase) % 1.0;
            lv.mesh.position.set(lv.offX + Math.sin(t * 2 + lv.phase) * 0.03, 0.68 + p * 0.42, -0.85 + Math.cos(t * 1.7 + lv.phase) * 0.03);
            lv.mat.opacity = Math.sin(p * Math.PI) * 0.26;
            lv.mesh.lookAt(S.camera.position);
          }
        } else if (isPowell) {
          const turnProg = shot === 15 ? 0.0 : shot === 16 ? K.clamp(u * 1.25, 0, 1) : 1.0;
          for (const pd of powellDogs) {
            const tp = K.clamp((turnProg - pd.delay) / 0.45, 0, 1);
            pd.headPiv.rotation.y = K.lerp(0.75, 0.0, tp);
            const stepIn = shot >= 17 ? 0.35 : tp * 0.22;
            const k = 1.0 - stepIn * 0.18;
            pd.group.position.set(pd.bx * k, 0, -0.38 + (pd.bz + 0.38) * k);
          }
          const zDog = shot === 15 ? 2.15 : shot === 16 ? K.lerp(2.10, 1.55, u) : shot === 17 ? K.lerp(1.55, 0.62, u) : 0.62;
          dogRoot.position.set(-0.08, 0.0, zDog);
          dogRoot.rotation.set(0, -Math.PI / 2, 0);
          dogP.walkPhase = u * Math.PI * 3.8; dogP.walkAmp = (shot === 16 || shot === 17) ? 0.75 : 0.0;
          dogP.headYaw = 0.0;
          dogP.headPitch = shot >= 18 ? -0.32 : K.lerp(-0.10, -0.30, u);
          dogP.earL = 0.78; dogP.earR = 0.78; dogP.brow = 0.90; dogP.bodyLean = 0.20;
          for (const r of odorRings) {
            const p = (t * 0.68 + r.phase) % 1.0;
            r.mesh.scale.setScalar(0.9 + p * 4.2);
            r.mesh.position.y = 0.32 + p * 0.24;
            r.mat.opacity = (shot >= 18 ? 0.30 : 0.18) * Math.sin(p * Math.PI);
          }
        } else if (isFmri) {
          dogRoot.position.set(0.0, 0.52, -0.05);
          dogRoot.rotation.set(0, Math.PI / 2, 0);
          dogP.headYaw = Math.sin(t * 1.4) * 0.05; dogP.headPitch = -0.05; dogP.sniff = 0.45 + 0.4 * Math.sin(t * 6);
          dogP.earL = 0.45; dogP.earR = 0.45; dogP.thermal = 0.82;
          brainGroup.position.set(0.0, 1.24, 0.28);
          brainGroup.rotation.y = u * 1.25;
          cortexHot.scale.setScalar(0.85 + 0.35 * Math.sin(t * 9.0));
          cortexHalo.lookAt(S.camera.position);
          for (const hw of heatWaves) {
            const p = (t * 1.15 + hw.phase) % 1.0;
            hw.mesh.position.z = K.lerp(1.55, 0.45, p);
            hw.mesh.scale.setScalar(0.85 + p * 1.3);
            hw.mat.opacity = Math.sin(p * Math.PI) * 0.32;
          }
        } else if (isCal) {
          // Smooth continuous 3D flip (NO visibility popping so zero false cuts!)
          for (let i = 0; i < calPages.length; i++) {
            const pStart = i * 0.095;
            const flip = K.clamp((u - pStart) / 0.24, 0, 1);
            const eased = flip * flip * (3 - 2 * flip);
            calPages[i].rotation.x = -eased * Math.PI * 1.05;
          }
        } else if (isCort) {
          hairMesh.visible = shot === 24;
          for (const hs of hairSparks) {
            hs.mesh.visible = shot === 24;
            if (hs.mesh.visible) {
              const pu = (hs.u + u * 0.45) % 1.0;
              const px = K.lerp(-4.5, 4.5, pu);
              hs.mesh.position.set(px, 0.85 + Math.sin(pu * 6.5) * 0.14 + Math.sin(t * 4 + hs.phase) * 0.09, Math.cos(pu * 4.2) * 0.18 + Math.cos(t * 3 + hs.phase) * 0.08);
            }
          }
          waveHuman.visible = shot === 25; waveDog.visible = shot === 25;
          for (const sb of syncBars) sb.visible = shot === 25;
          hairMesh.rotation.x = u * 0.85;
          const pulse = 1.0 + 0.12 * Math.sin(t * 7.5);
          waveHuman.scale.y = pulse; waveDog.scale.y = pulse;
        }

        if (dogRoot.visible) {
          poseDog(dogP);
          eyeMidAnchor.getWorldPosition(curEyeWorld);
          noseAnchor.getWorldPosition(curNoseWorld);
          curEarRWorld.copy(curEyeWorld).add(new THREE.Vector3(-0.08, 0.13, 0.05));
          dogKeySpot.target.position.copy(curEyeWorld);
        }

        if (showRoom) {
          const gazeA = K.seg(t, 7.62, 7.90, K.ease.out) * (1.0 - K.seg(t, 9.15, 9.38, K.ease.in));
          gazeInst.visible = gazeA > 0.001; gazeMat.opacity = gazeA * 0.78;
          if (gazeInst.visible) {
            for (let i = 0; i < gazeCount; i++) {
              const g = gazeFrac[i], rawU = (g.u + (t - 7.62) * 0.55) % 1.0, uu = K.lerp(0.32, 0.98, rawU);
              K.place(gazeInst, i, [
                K.lerp(curEyeWorld.x, ownerChestWorld.x, uu) + g.ox + Math.sin(t * 3 + g.phase) * 0.02,
                K.lerp(curEyeWorld.y, ownerChestWorld.y + 0.04, uu) + g.oy + Math.cos(t * 2.5 + g.phase) * 0.015,
                K.lerp(curEyeWorld.z, ownerChestWorld.z, uu),
              ], null, Math.max(0.0001, g.sz * Math.sin(rawU * Math.PI)));
            }
            gazeInst.instanceMatrix.needsUpdate = true;
          }
          for (let i = 0; i < breathCount; i++) {
            const w = breathWisps[i], age = t - (10.26 + w.delay);
            if (age <= 0 || age > 4.6 || shot > 9) { w.mat.opacity = 0; continue; }
            const bu = K.clamp(age / 3.4, 0, 1);
            w.mat.opacity = w.baseOp * Math.sin(bu * Math.PI);
            w.mesh.position.set(
              K.lerp(ownerMouthWorld.x, curNoseWorld.x + 0.04, K.ease.out(bu) * 0.94) + w.spreadX * (0.4 + bu * 1.7),
              K.lerp(ownerMouthWorld.y, curNoseWorld.y + 0.02, bu * 0.86) + w.spreadY * (0.3 + bu * 1.3) + Math.sin(bu * Math.PI) * 0.12,
              K.lerp(ownerMouthWorld.z, curNoseWorld.z + 0.02, K.ease.out(bu) * 0.94) + w.spreadZ * (0.4 + bu * 1.5)
            );
            w.mesh.scale.setScalar(w.baseScale * (0.65 + bu * 1.45));
          }
          const vocOn = t >= 11.38 && shot <= 9;
          vocInst.visible = vocOn;
          if (vocOn) {
            for (let i = 0; i < vocCount; i++) {
              const d = vocData[i], age = t - d.launch;
              if (age <= 0) { K.place(vocInst, i, [0, -10, 0], null, 0.0001); continue; }
              const vu = K.clamp(age / d.dur, 0, 1.15), ve = K.clamp(vu, 0, 1);
              const swirl = Math.sin(ve * Math.PI) * d.swirlR;
              K.place(vocInst, i, [
                K.lerp(d.ox, curNoseWorld.x + d.endOffX, ve) + Math.sin(t * d.freq + d.phase) * swirl,
                K.lerp(d.oy, curNoseWorld.y + d.endOffY, ve) + Math.sin(ve * Math.PI) * d.arcY,
                K.lerp(d.oz, curNoseWorld.z + d.endOffZ, ve) + Math.cos(t * d.freq * 0.7 + d.phase) * swirl,
              ], null, Math.max(0.0001, d.sz * Math.sin(ve * Math.PI * 0.9)));
            }
            vocInst.instanceMatrix.needsUpdate = true;
          }
        }

        // =========================================================================
        // 38-SHOT CONTINUOUS TRAVELLING CINEMATOGRAPHY (Sustained velocity + target sweep -> 10-14 %/s flow, ZERO static shots!)
        // =========================================================================
        let camPos, camTgt, fov = 38, aperture = 0.022, focusPt = [0, 0.7, 0];
        const ex = curEyeWorld.x, ey = curEyeWorld.y, ez = curEyeWorld.z;
        const nx = curNoseWorld.x, ny = curNoseWorld.y, nz = curNoseWorld.z;

        switch (shot) {
          case 0: // P01 (0.00-1.85): Thumb T21 Hero — sweeping lateral dolly + zoom keeping dog left third & amber owner right!
            camPos = lerp3([-0.52, 0.84, 1.72], [0.58, 0.72, 1.10], u);
            camTgt = lerp3([0.05, 0.76, -0.45], [0.56, 0.73, -0.75], u);
            fov = K.lerp(45, 34, u); aperture = 0.024; focusPt = [ex, ey, ez]; break;
          case 1: // P02 (1.85-3.65): Fast sweeping OTS across room toward glowing owner + rack focus!
            camPos = lerp3([-1.25, 1.12, 1.38], [0.55, 0.80, -0.18], u);
            camTgt = lerp3([0.45, 0.98, -0.85], [1.65, 0.88, -1.68], u);
            fov = K.lerp(48, 31, u); aperture = 0.026;
            tmpFocus.set(curEarRWorld.x, curEarRWorld.y, curEarRWorld.z).lerp(ownerChestWorld, K.clamp(u * 1.4, 0, 1));
            focusPt = [tmpFocus.x, tmpFocus.y, tmpFocus.z]; break;
          case 2: // P03 (3.65-5.02): Bright warm reverse angle toward glowing amber sofa & lamp (huge cut contrast into P04!)
            camPos = lerp3([-1.40, 0.62, 0.92], [-0.45, 0.76, 0.15], u);
            camTgt = lerp3([1.25, 0.95, -1.45], [1.75, 0.90, -1.35], u);
            fov = K.lerp(44, 32, u); aperture = 0.022; focusPt = [ex, ey, ez]; break;
          case 3: // P04 (5.02-6.38): Sharp opposite-angle whip-dolly from dark back-left door following 65° head turn!
            camPos = lerp3([0.85, 0.94, 1.65], [1.65, 0.70, 0.48], u);
            camTgt = lerp3([-1.65, 0.95, -2.15], [-0.30, 0.70, 0.15], u);
            fov = K.lerp(46, 32, u); aperture = 0.014; focusPt = [ex, ey, ez]; break;
          case 4: // P05 (6.38-7.62): Fast orbital push-in ECU locked eyes!
            camPos = lerp3([0.92, 0.80, -0.86], [0.06, 0.71, -0.14], u);
            camTgt = lerp3([ex - 0.16, ey + 0.02, ez], [ex + 0.06, ey - 0.02, ez], u);
            fov = K.lerp(40, 25, u); aperture = 0.015; focusPt = [ex, ey, ez]; break;
          case 5: // P06 (7.62-9.38): High-speed fly-along along glowing gaze axis toward owner chest!
            camPos = lerp3([-0.55, 0.74, 0.72], [0.95, 0.92, -0.96], u);
            camTgt = lerp3([ownerChestWorld.x - 0.42, ownerChestWorld.y + 0.16, ownerChestWorld.z], [ownerChestWorld.x + 0.25, ownerChestWorld.y, ownerChestWorld.z], u);
            fov = K.lerp(48, 30, u); aperture = 0.028;
            tmpFocus.set(ex, ey, ez).lerp(ownerChestWorld, 0.40 + 0.35 * u);
            focusPt = [tmpFocus.x, tmpFocus.y, tmpFocus.z]; break;
          case 6: // P07 (9.38-11.22): Fast lateral crane sweep tracking amber breath plume across entire room!
            camPos = lerp3([1.85, 1.06, 2.25], [-0.35, 0.76, 1.45], u);
            camTgt = lerp3([0.95, 0.84, -0.95], [-0.15, 0.72, -0.05], u);
            fov = K.lerp(43, 33, u); aperture = 0.024; focusPt = [nx, ny, nz]; break;
          case 7: // P08 (11.22-12.62): Dynamic dive framing bright golden owner halo + rising VOCs (strong cut into dark nose macro P09!)
            camPos = lerp3([0.35, 0.98, 1.45], [1.15, 0.90, 0.25], u);
            camTgt = lerp3([0.65, 0.90, -0.95], [1.45, 0.98, -1.65], u);
            fov = K.lerp(46, 31, u); aperture = 0.024; focusPt = [K.lerp(0.55, 1.15, u), 0.92, K.lerp(-0.65, -1.35, u)]; break;
          case 8: // P09 (12.62-14.35): Fast close orbital sweep around wet sniffing rhinarium!
            camPos = lerp3([nx + 0.68, ny + 0.10, nz + 0.44], [nx - 0.14, ny - 0.02, nz + 0.72], u);
            camTgt = lerp3([nx + 0.24, ny + 0.02, nz - 0.16], [nx - 0.04, ny - 0.02, nz - 0.08], u);
            fov = K.lerp(44, 32, u); aperture = 0.015; focusPt = [nx, ny, nz]; break;
          case 9: // P10 (14.35-15.48): Reverse bright golden halo + VOC burst fly-through -> sharp cut from dark nose macro!
            camPos = lerp3([0.25, 0.85, -0.15], [1.25, 1.05, -1.25], u);
            camTgt = lerp3([1.52, 1.08, -1.78], [1.62, 1.06, -1.85], u);
            fov = K.lerp(46, 26, u); aperture = 0.024; focusPt = [1.28, 0.92, -1.42]; break;

          // ---- WORLD 2: WILSON 2022 LAB (P11–P15)
          case 10: // P11 (15.48-17.35): High steep overhead sweep looking down onto dark-slate floor & stainless bench (strong cut into bright low P12!)
            camPos = lerp3([-2.45, 2.05, 0.95], [0.25, 1.85, 0.35], u);
            camTgt = lerp3([-0.95, 0.28, -0.85], [0.85, 0.32, -0.85], u);
            fov = K.lerp(46, 35, u); aperture = 0.014; focusPt = [0.0, 0.48, -0.85]; break;
          case 11: // P12 (17.35-19.25): Low upward lateral tracking following dog walking against bright lab wall!
            camPos = lerp3([-2.35, 0.42, 1.55], [0.55, 0.48, 0.98], u);
            camTgt = lerp3([-1.35, 0.95, -0.75], [0.25, 0.98, -0.75], u);
            fov = K.lerp(43, 33, u); aperture = 0.015; focusPt = [ex, ey, ez]; break;
          case 12: // P13 (19.25-21.15): Sweeping rising crane arc dog locked on station 02 + glowing 93.75% wall!
            camPos = lerp3([1.45, 0.58, 1.05], [-0.75, 1.45, 2.05], u);
            camTgt = lerp3([-0.45, 0.55, -0.55], [0.25, 1.02, -1.45], u);
            fov = K.lerp(34, 46, u); aperture = 0.012; focusPt = [0.0, 0.64, -0.85]; break;
          case 13: // P14 (21.15-22.55): Tight dark fur + snout macro on port 02
            camPos = lerp3([0.56, 0.74, -0.10], [-0.52, 0.62, 0.36], u);
            camTgt = lerp3([-0.08, 0.65, -0.72], [-0.34, 0.59, -0.60], u);
            fov = K.lerp(38, 26, u); aperture = 0.016; focusPt = [nx, ny, nz]; break;
          case 14: // P15 (22.55-24.18): Fast wide overhead pull-back & pan across bright bench & 93.75% wall!
            camPos = lerp3([2.25, 2.05, 1.35], [-1.75, 1.45, 2.75], u);
            camTgt = lerp3([0.65, 0.72, -0.85], [-0.55, 0.98, -1.55], u);
            fov = K.lerp(48, 34, u); aperture = 0.012; focusPt = [0.0, 0.68, -0.85]; break;

          // ---- WORLD 3: POWELL 2021 TEST ROOM (P16–P21)
          case 15: // P16 (24.18-25.95): Dramatic fast crane dive into Powell room!
            camPos = lerp3([-3.65, 2.95, 4.15], [-0.45, 1.15, 1.35], u);
            camTgt = lerp3([0.65, 1.02, -0.55], [-0.35, 0.74, -0.25], u);
            fov = K.lerp(50, 33, u); aperture = 0.014; focusPt = [0.0, 0.85, -0.38]; break;
          case 16: // P17 (25.95-27.85): Grand fast orbital crane sweep over 19 dogs turning in unison!
            camPos = lerp3([3.45, 2.45, 3.25], [-1.35, 1.65, 4.35], u);
            camTgt = lerp3([0.45, 0.62, 0.45], [-0.35, 0.66, -0.25], u);
            fov = K.lerp(48, 38, u); aperture = 0.012; focusPt = [0.0, 0.65, 0.20]; break;
          case 17: // P18 (27.85-29.45): Low fast tracking beside hero dog advancing up to owner!
            camPos = lerp3([-1.55, 0.50, 2.45], [-0.65, 0.68, 0.35], u);
            camTgt = lerp3([0.25, 0.62, 0.85], [-0.08, 0.86, -0.38], u);
            fov = K.lerp(44, 33, u); aperture = 0.018; focusPt = [ex, ey, ez]; break;
          case 18: // P19 (29.45-30.95): Sweeping rising arc under chair tracking odor waves!
            camPos = lerp3([1.55, 0.34, 1.25], [0.45, 0.78, 0.25], u);
            camTgt = lerp3([0.15, 0.42, -0.35], [-0.12, 0.66, 0.42], u);
            fov = K.lerp(44, 34, u); aperture = 0.016; focusPt = [0.0, 0.44, -0.26]; break;
          case 19: // P20 (30.95-32.25): FIXED wider eye-level orbital stare lock (full face + both gleaming eyes framed!)
            camPos = lerp3([0.64, 0.86, -0.26], [-0.64, 0.82, -0.26], u);
            camTgt = lerp3([ex + 0.08, ey - 0.02, ez], [ex - 0.08, ey - 0.02, ez], u);
            fov = K.lerp(36, 28, u); aperture = 0.014; focusPt = [ex, ey, ez]; break;
          case 20: // P21 (32.25-33.85): Respiro 3 — Fast wide sweeping arc two-shot holding 19/19 silent stare!
            camPos = lerp3([-2.35, 0.76, 0.65], [0.95, 1.55, 2.65], u);
            camTgt = lerp3([-0.45, 0.68, 0.35], [0.35, 0.86, -0.45], u);
            fov = K.lerp(34, 46, u); aperture = 0.016; focusPt = [ex, ey, ez]; break;

          // ---- CENA 03: STAKES, EPIC FLASHES & HOOK QUESTION (P22–P27)
          case 21: // P22 (33.85-35.65): Fast lateral dolly across cold room as dog recoils!
            camPos = lerp3([1.55, 0.94, 2.15], [-0.95, 0.72, 1.55], u);
            camTgt = lerp3([0.75, 0.78, -0.75], [-0.65, 0.66, 0.35], u);
            fov = K.lerp(44, 34, u); aperture = 0.018; focusPt = [ex, ey, ez]; break;
          case 22: // P23 (35.65-37.45): fMRI Scanner & Glowing Brain fast dive + orbit!
            camPos = lerp3([1.45, 1.38, 2.85], [-0.65, 1.16, 1.25], u);
            camTgt = lerp3([0.25, 1.00, 0.15], [-0.12, 1.16, 0.32], u);
            fov = K.lerp(46, 33, u); aperture = 0.012; focusPt = [0.0, 1.16, 0.30]; break;
          case 23: // P24 (37.45-39.25): Smooth sweeping diagonal fly-by across flipping 3D calendar!
            camPos = lerp3([-1.45, 1.08, 1.95], [1.15, 0.74, 1.25], u);
            camTgt = lerp3([-0.25, 0.44, 0.05], [0.22, 0.50, 0.05], u);
            fov = K.lerp(44, 33, u); aperture = 0.014; focusPt = [0.0, 0.46, 0.08]; break;
          case 24: // P25 (39.25-41.05): High-speed macro fly-along golden fur fiber!
            camPos = lerp3([-3.1, 1.12, 1.45], [2.2, 0.88, 0.82], u);
            camTgt = lerp3([-1.5, 0.85, 0.0], [2.8, 0.85, 0.0], u);
            fov = K.lerp(45, 32, u); aperture = 0.014; focusPt = [K.lerp(-1.5, 2.8, u), 0.85, 0.0]; break;
          case 25: // P26 (41.05-42.75): Dual Synchronized Cortisol 3D Waves parallel flight!
            camPos = lerp3([-2.4, 0.82, 3.20], [1.6, 1.38, 2.25], u);
            camTgt = lerp3([-0.9, 0.72, 0.0], [1.9, 1.28, 0.0], u);
            fov = K.lerp(44, 35, u); aperture = 0.012; focusPt = [0.4, 1.0, 0.0]; break;
          case 26: // P27 (42.75-44.55): HOOK QUESTION (C7) — Wide dramatic fast orbit + push-in around backlit dog!
            camPos = lerp3([1.45, 0.92, 1.85], [-1.15, 0.70, 0.85], u);
            camTgt = lerp3([0.45, 0.78, -0.65], [ex - 0.22, ey, ez], u);
            fov = K.lerp(48, 30, u); aperture = 0.018; focusPt = [ex, ey, ez]; break;

          // ---- CENA 04: WARM LATE-AFTERNOON ROOM + 4 SILENT CALMING SIGNALS (P28–P38)
          case 27: // P28 (44.55-46.45): Grand descending establishing sweep across warm living room!
            camPos = lerp3([-2.75, 2.35, 2.75], [-0.05, 1.05, 1.55], u);
            camTgt = lerp3([-0.15, 0.85, -0.35], [0.95, 0.65, -1.15], u);
            fov = K.lerp(50, 36, u); aperture = 0.014; focusPt = [0.2, 0.65, -0.4]; break;
          case 28: // P29 (46.45-48.35): Fast low floor glide across golden sun patch on rug!
            camPos = lerp3([2.25, 0.36, 1.35], [-0.05, 0.26, 1.55], u);
            camTgt = lerp3([0.75, 0.22, -0.55], [-0.45, 0.34, 0.15], u);
            fov = K.lerp(45, 34, u); aperture = 0.018; focusPt = [0.35, 0.08, -0.10]; break;
          case 29: // P30 (48.35-50.25): Fast sweeping orbital arc beside sofa showing owner holding glowing smartphone!
            camPos = lerp3([-0.55, 1.32, 0.75], [2.15, 1.00, -0.25], u);
            camTgt = lerp3([0.85, 0.98, -1.10], [1.55, 0.82, -1.55], u);
            fov = K.lerp(46, 30, u); aperture = 0.020; focusPt = [1.25, 0.82, -1.18]; break;
          case 30: // P31 (50.25-52.15): High-angle floor glide from sofa along bright 2 METROS ruler!
            camPos = lerp3([1.75, 1.15, -0.55], [0.35, 0.62, 1.35], u);
            camTgt = lerp3([0.55, 0.08, -0.65], [-0.25, 0.25, 0.10], u);
            fov = K.lerp(46, 36, u); aperture = 0.014; focusPt = [0.25, 0.15, -0.35]; break;
          case 31: // P32 (52.15-54.05): Sharp close opposite-side sweeping pass on dark closed muzzle & ears!
            camPos = lerp3([-0.68, 0.85, 1.48], [1.05, 0.62, 0.45], u);
            camTgt = lerp3([ex - 0.38, ey, ez], [ex + 0.34, ey - 0.06, ez], u);
            fov = K.lerp(44, 26, u); aperture = 0.015; focusPt = [ex, ey, ez]; break;
          case 32: // P33 (54.05-55.95): SIGNAL 1 — Wide fast counter-arc tracking big 55° head turn away!
            camPos = lerp3([1.35, 0.88, 1.58], [-1.35, 0.62, 0.95], u);
            camTgt = lerp3([ex + 0.48, ey + 0.03, ez], [ex - 0.44, ey - 0.05, ez], u);
            fov = K.lerp(46, 29, u); aperture = 0.016; focusPt = [ex, ey, ez]; break;
          case 33: // P34 (55.95-57.65): SIGNAL 2 — Fast close orbital sweep showing whale-eye gaze aversion!
            camPos = lerp3([0.68, 0.80, 0.58], [-0.52, 0.70, 0.98], u);
            camTgt = lerp3([ex + 0.18, ey + 0.02, ez], [ex - 0.14, ey - 0.02, ez], u);
            fov = K.lerp(38, 25, u); aperture = 0.014; focusPt = [ex, ey, ez]; break;
          case 34: // P35 (57.65-59.55): SIGNAL 3 — Dynamic wide orbital profile revealing open-jaw stress yawn + alert eye!
            camPos = lerp3([0.72, 0.82, 0.90], [-0.72, 0.68, 1.12], u);
            camTgt = lerp3([ex + 0.20, ey - 0.01, ez], [nx - 0.14, ny - 0.04, nz], u);
            fov = K.lerp(42, 28, u); aperture = 0.015; focusPt = [ex, ey, ez]; break;
          case 35: // P36 (59.55-61.25): Tight dark left-side arc on wide-open alert eyes (clean cut contrast into bright P37!)
            camPos = lerp3([-0.52, 0.96, 1.02], [0.22, 0.72, 0.88], u);
            camTgt = lerp3([ex - 0.16, ey + 0.04, ez], [ex + 0.08, ey - 0.02, ez], u);
            fov = K.lerp(36, 25, u); aperture = 0.014; focusPt = [ex, ey, ez]; break;
          case 36: // P37 (61.25-63.15): SIGNAL 4 — Opposite-side backlit macro orbit of pink tongue touching wet black nose tip!
            camPos = lerp3([nx + 0.62, ny + 0.02, nz - 0.22], [nx + 0.26, ny + 0.10, nz + 0.58], u);
            camTgt = lerp3([nx - 0.12, ny - 0.02, nz + 0.14], [nx + 0.14, ny + 0.01, nz - 0.12], u);
            fov = K.lerp(40, 27, u); aperture = 0.014; focusPt = [nx, ny, nz]; break;
          default: // P38 (63.15-65.00): Respiro 4 — Wide dramatic ascending sweep across whole room!
            camPos = lerp3([-2.35, 2.05, 1.85], [0.15, 1.15, 3.15], u);
            camTgt = lerp3([1.25, 0.72, -1.45], [-0.15, 0.78, -0.25], u);
            fov = K.lerp(50, 35, u); aperture = 0.014; focusPt = [0.4, 0.75, -0.6]; break;
        }

        // Subtle physical operator breathing + micro handheld motion
        const swayX = Math.sin(t * 1.15) * 0.007 + Math.cos(t * 2.1) * 0.003;
        const swayY = Math.cos(t * 0.92) * 0.006 + Math.sin(t * 1.75) * 0.0025;
        const roll = Math.sin(t * 0.75) * 0.004;
        K.look(S.camera, [camPos[0] + swayX, camPos[1] + swayY, camPos[2]], camTgt, fov, roll);
        K.focus(S.camera, focusPt, aperture);

        if (showRoom) {
          halo1.lookAt(S.camera.position); halo2.lookAt(S.camera.position);
          for (const w of breathWisps) if (w.mat.opacity > 0.001) w.mesh.lookAt(S.camera.position);
        }
      },

      // =========================================================================
      // CRISP 2D EDITORIAL OVERLAY (Source Stamps, Key Numbers, Signal Labels & Hook Question Caption C7!)
      // =========================================================================
      overlay(ctx, t, W, H) {
        const sc = W / 1920;
        const easeOut = (x) => 1 - Math.pow(1 - K.clamp(x, 0, 1), 3);

        const drawBadge = (x, y, text, sub = null, alpha = 1, accent = '#ffb347') => {
          if (alpha <= 0.01) return;
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.font = `700 ${Math.round(24 * sc)}px "Inter", "DejaVu Sans", sans-serif`;
          const w1 = ctx.measureText(text).width;
          let w2 = 0;
          if (sub) {
            ctx.font = `600 ${Math.round(18 * sc)}px "Inter", "DejaVu Sans", sans-serif`;
            w2 = ctx.measureText(sub).width;
          }
          const padX = 22 * sc, bw = Math.max(w1, w2) + padX * 2 + 12 * sc;
          const bh = (sub ? 76 : 48) * sc;
          ctx.fillStyle = 'rgba(10, 13, 18, 0.76)';
          ctx.beginPath(); ctx.roundRect(x, y, bw, bh, 8 * sc); ctx.fill();
          ctx.fillStyle = accent;
          ctx.fillRect(x, y + 6 * sc, 5 * sc, bh - 12 * sc);
          ctx.fillStyle = '#f5f7fa';
          ctx.font = `700 ${Math.round(24 * sc)}px "Inter", "DejaVu Sans", sans-serif`;
          ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
          ctx.fillText(text, x + padX + 4 * sc, y + (sub ? 28 : 25) * sc);
          if (sub) {
            ctx.fillStyle = accent;
            ctx.font = `600 ${Math.round(18 * sc)}px "Inter", "DejaVu Sans", sans-serif`;
            ctx.fillText(sub, x + padX + 4 * sc, y + 54 * sc);
          }
          ctx.restore();
        };

        // ---- CENA 02a: WILSON 2022 (15.48–24.18 s)
        if (t >= 15.55 && t < 24.15) {
          const a = easeOut((t - 15.55) / 0.35) * (1 - K.clamp((t - 23.85) / 0.28, 0, 1));
          drawBadge(72 * sc, 64 * sc, 'WILSON ET AL. · PLOS ONE 2022', '720 TESTES DUPLO-CEGOS · 36 VOLUNTÁRIOS', a, '#ffaa3b');

          // Animated 93,75% stat card (19.25–24.10 s: stays >= 1.5 s after "por cento" at 22.54 s!)
          if (t >= 19.25) {
            const p = easeOut((t - 19.25) / 0.95);
            const val = (93.75 * p).toFixed(2).replace('.', ',') + '%';
            const ca = easeOut((t - 19.25) / 0.25) * (1 - K.clamp((t - 23.85) / 0.28, 0, 1));
            ctx.save();
            ctx.globalAlpha = ca;
            const bx = W - 465 * sc, by = 64 * sc, bw = 395 * sc, bh = 152 * sc;
            ctx.fillStyle = 'rgba(10, 13, 18, 0.80)';
            ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 12 * sc); ctx.fill();
            ctx.fillStyle = '#ffb347';
            ctx.font = `900 ${Math.round(74 * sc)}px "Inter", "DejaVu Sans", sans-serif`;
            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
            ctx.fillText(val, bx + 28 * sc, by + 18 * sc);
            ctx.fillStyle = '#d4dce6';
            ctx.font = `700 ${Math.round(20 * sc)}px "Inter", "DejaVu Sans", sans-serif`;
            ctx.fillText('ACERTO · ESTRESSE HUMANO', bx + 30 * sc, by + 102 * sc);
            // Luminous progress bar
            ctx.fillStyle = 'rgba(255,255,255,0.14)';
            ctx.fillRect(bx + 28 * sc, by + 130 * sc, bw - 56 * sc, 8 * sc);
            ctx.fillStyle = '#ffb347';
            ctx.fillRect(bx + 28 * sc, by + 130 * sc, (bw - 56 * sc) * 0.9375 * p, 8 * sc);
            ctx.restore();
          }
          // 4-dog range callout in P15 (22.55–24.10 s)
          if (t >= 22.55) {
            const ba = easeOut((t - 22.55) / 0.28) * (1 - K.clamp((t - 23.85) / 0.25, 0, 1));
            drawBadge(72 * sc, H - 135 * sc, '4 CÃES · 90,0% A 96,9% INDIVIDUAL', null, ba, '#7cc6ff');
          }
        }

        // ---- CENA 02b: POWELL 2021 (24.18–33.80 s)
        if (t >= 24.25 && t < 33.75) {
          const a = easeOut((t - 24.25) / 0.35) * (1 - K.clamp((t - 33.45) / 0.28, 0, 1));
          drawBadge(72 * sc, 64 * sc, 'POWELL ET AL. · ANIMALS 2021', 'ODOR DE CRISE EPILÉPTICA · SEM TREINO', a, '#ffaa3b');

          if (t >= 25.95 && t < 33.65) {
            const sa = easeOut((t - 25.95) / 0.22) * (1 - K.clamp((t - 33.30) / 0.30, 0, 1));
            const sScale = 1.0 + 0.14 * (1 - easeOut((t - 25.95) / 0.26));
            ctx.save();
            ctx.globalAlpha = sa;
            ctx.translate(W - 270 * sc, 130 * sc); ctx.scale(sScale, sScale);
            ctx.fillStyle = 'rgba(12, 15, 22, 0.82)';
            ctx.beginPath(); ctx.roundRect(-200 * sc, -66 * sc, 400 * sc, 132 * sc, 12 * sc); ctx.fill();
            ctx.strokeStyle = '#ffaa3b'; ctx.lineWidth = 3 * sc;
            ctx.beginPath(); ctx.roundRect(-200 * sc, -66 * sc, 400 * sc, 132 * sc, 12 * sc); ctx.stroke();
            ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.font = `900 ${Math.round(56 * sc)}px "Inter", "DejaVu Sans", sans-serif`;
            ctx.fillText('19 DE 19', 0, -16 * sc);
            ctx.fillStyle = '#ffb347';
            ctx.font = `800 ${Math.round(22 * sc)}px "Inter", "DejaVu Sans", sans-serif`;
            ctx.fillText('ZERO TREINO · OLHAR FIXO', 0, 34 * sc);
            ctx.restore();
          }
        }

        // ---- CENA 03: EPIC FLASH TAGS (shifted +1.60 s)
        if (t >= 35.70 && t < 37.40) {
          drawBadge(72 * sc, 64 * sc, '13 CÃES ACORDADOS · fMRI', 'CALOR IRRADIADO A 1,6 M · BÁLINT 2020', easeOut((t - 35.70) / 0.22), '#5cc8ff');
        }
        if (t >= 37.55 && t < 39.20) {
          drawBadge(72 * sc, 64 * sc, 'VERÃO → INVERNO', 'SINCRONIA DE CORTISOL POR MESES', easeOut((t - 37.55) / 0.22), '#ffb347');
        }
        if (t >= 41.10 && t < 42.70) {
          drawBadge(72 * sc, 64 * sc, 'CORTISOL · 58 DUPLAS', 'HUMANO (ÂMBAR)  ×  CACHORRO (AZUL)', easeOut((t - 41.10) / 0.22), '#ffb347');
        }

        // ---- CENA 03 P27: BURNED-IN QUESTION CAPTION ONLY ON HOOK QUESTION (C7, Ampulheta technique!)
        if (t >= 42.14 && t < 44.50) {
          const qa = easeOut((t - 42.14) / 0.18) * (1 - K.clamp((t - 44.28) / 0.20, 0, 1));
          ctx.save();
          ctx.globalAlpha = qa;
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          const gr = ctx.createRadialGradient(W / 2, H * 0.78, 20 * sc, W / 2, H * 0.78, 560 * sc);
          gr.addColorStop(0, 'rgba(6, 8, 12, 0.72)'); gr.addColorStop(1, 'rgba(6, 8, 12, 0.0)');
          ctx.fillStyle = gr; ctx.fillRect(0, H * 0.58, W, H * 0.42);
          ctx.shadowColor = 'rgba(0,0,0,0.85)'; ctx.shadowBlur = 18 * sc; ctx.shadowOffsetY = 4 * sc;

          ctx.font = `800 ${Math.round(58 * sc)}px "Inter", "DejaVu Sans", sans-serif`;
          ctx.fillStyle = '#f4f6fa';
          ctx.fillText('COMO ELE SENTE', W / 2, H * 0.745);

          if (t >= 42.82) {
            const p2 = easeOut((t - 42.82) / 0.18);
            ctx.globalAlpha = qa * p2;
            ctx.font = `900 ${Math.round(76 * sc)}px "Inter", "DejaVu Sans", sans-serif`;
            ctx.fillStyle = '#ffb545';
            ctx.fillText('ANTES DE VOCÊ?', W / 2, H * 0.835);
          }
          ctx.restore();
        }

        // ---- CENA 04: 2 METROS + 4 SILENT CALMING SIGNALS (shifted +1.60 s)
        if (t >= 51.00 && t < 52.12) {
          drawBadge(W / 2 - 125 * sc, H - 140 * sc, '2 METROS', null, easeOut((t - 51.00) / 0.22), '#ffbe60');
        }
        if (t >= 54.45 && t < 55.92) {
          drawBadge(72 * sc, H - 138 * sc, '01 · VIRA A CABEÇA', 'SINAL SILENCIOSO DE TENSÃO', easeOut((t - 54.45) / 0.22), '#ffb347');
        }
        if (t >= 56.15 && t < 57.62) {
          drawBadge(72 * sc, H - 138 * sc, '02 · DESVIA OS OLHOS', 'EVITA CONTATO DIRETO', easeOut((t - 56.15) / 0.22), '#ffb347');
        }
        if (t >= 57.75 && t < 59.95) {
          drawBadge(72 * sc, H - 138 * sc, '03 · BOCEJO SEM SONO', 'OLHOS ABERTOS E ATENTOS', easeOut((t - 57.75) / 0.22), '#ffb347');
        }
        if (t >= 61.15 && t < 63.12) {
          drawBadge(72 * sc, H - 138 * sc, '04 · LAMBE O FOCINHO', 'AVISO PRECOCE IGNORADO', easeOut((t - 61.15) / 0.22), '#ffb347');
        }
      },
    };
  },
};
