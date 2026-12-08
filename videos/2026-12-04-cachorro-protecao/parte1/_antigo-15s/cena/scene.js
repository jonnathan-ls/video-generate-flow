// scene.js — 15 s real hook v2 (decupado, 7 planos, cão com esqueleto animado)
// Video: videos/2026-12-04-cachorro-protecao/
// Style: Fotorreal em Código (studio/estilos/fotorreal-codigo/prompt.md — three.js GPU Vulkan + h264_nvenc)
// Rigged German Shepherd origin: https://www.blenderkit.com/asset-gallery-detail/d45d4039-660e-460d-b6e6-b3c2a4742a6c/
window.__leito = 'quiet late afternoon living room silence subtle indoor air';

window.STYLE = {
  id: 'fotorreal-codigo-cao-15s-v3',
  name: 'Fotorreal em Código — Gancho 15 s v3 (Qualidade v1 + 7 Planos)',
  duration: 15.0,
  render: {
    samples: 96,
    fps: 30,
    shutter: 0.5,
    fov: 38,
    near: 0.06,
    far: 35,
    tone: 'agx',
    exposure: 1.16,
    bloom: 0.22,
    bloomThreshold: 0.92,
    bloomRadius: 1.20,
    vignette: 0.26,
    grain: 0.018,
    ca: 0.0014,
    saturation: 0.94,
    contrast: 1.05,
    lift: 0.006,
    shadows: true,
    ssao: 0.30,
    ssaoRadius: 0.16,
    ssaoBias: 0.022,
    ssgi: 0.74,
    ssgiRadius: 0.78,
    ssgiBounce: 0.46,
    vogelBokeh: true,
    cocPolish: 1.35,
    background: '#0a0a0c',
  },

  // ---------------------------------------------------------------- Sound Design (synced to words.json & 7-shot decupagem)
  sound(k, events) {
    const log = (t, kind, reason, note) => {
      if (events) events.push({ t: +t.toFixed(2), kind, reason, note });
    };

    // Continuous domestic late-afternoon room tone (never silent during respiros)
    k.bed('room', 0.0, 15.0, { gain: 0.85 });
    k.noise(0.0, { dur: 15.0, color: 'brown', filter: 'lowpass', f: 145, gain: 0.11, a: 0.3, hold: 14.2, bus: 'amb' });
    k.tone(0.0, { f: 55, type: 'sine', dur: 15.0, gain: 0.055, a: 0.6, hold: 13.6, bus: 'amb' });
    k.tone(2.8, { f: 82.4, type: 'triangle', dur: 12.2, gain: 0.032, a: 1.4, hold: 9.8, filter: 'lowpass', f2: 260, bus: 'amb' });
    log(0.0, 'ambient', 'scene:S01@0.0', 'silêncio doméstico de fim de tarde na sala');

    // Subtle distant wall clock ticks
    for (let s = 0.6; s < 14.6; s += 1.0) {
      k.noise(s, { dur: 0.012, filter: 'bandpass', f: 2800, q: 4.5, gain: 0.030, pan: -0.45, bus: 'amb' });
    }

    // P1: 0.22 s — "perigo"
    k.play('thud', 0.22, { f: 78, gain: 0.36 });
    log(0.22, 'thud', 'word:perigo', 'pulso grave sutil na abertura (P1)');

    // P2: 2.80 s — "você." (halo âmbar cresce + abre respiro 1)
    k.play('impact', 2.80, { f: 68, gain: 0.48 });
    k.tone(2.80, { f: [[0, 74], [2.0, 52]], type: 'sine', dur: 2.1, gain: 0.16, a: 0.04, verb: 0.35 });
    log(2.80, 'impact', 'word:você', 'ressonância grave no halo âmbar do dono (P2)');

    // P2 Respiro 1: 3.85 s — respiração/ar + giro de orelhas
    k.noise(3.85, { dur: 0.78, color: 'pink', filter: 'bandpass', f: [[0, 420], [0.4, 720], [0.78, 360]], q: 1.4, gain: 0.13, a: 0.28, pan: -0.25, verb: 0.2 });
    log(3.85, 'whoosh', 'scene:S01@3.85', 'ar da sala e giro de orelhas no respiro 1 (P2)');

    // P3: 5.22 s — "largou" (peso do corpo/patas no tapete ao girar da porta para o dono)
    k.noise(5.22, { dur: 0.32, color: 'brown', filter: 'bandpass', f: [[0, 320], [0.16, 560], [0.32, 260]], q: 1.2, gain: 0.14, a: 0.05, pan: -0.20 });
    log(5.22, 'swish', 'word:largou', 'movimento de corpo e patas no tapete ao largar a porta (P3)');

    // P3: 5.86 s — "porta" (estalido suave na porta fechada)
    k.play('tock', 5.86, { f: 520, gain: 0.26, pan: -0.55 });
    log(5.86, 'tock', 'word:porta', 'estalido suave distante na porta fechada (P3)');

    // P4: 6.36 s — "cravou" (pulso duplo contido no ECU dos olhos)
    k.play('thud', 6.36, { f: 88, gain: 0.42 });
    k.play('thud', 6.62, { f: 72, gain: 0.28 });
    log(6.36, 'thud', 'word:cravou', 'pulso duplo contido quando o olhar trava (P4)');

    // P5: 7.68 s — "corpo." (passagem óptica do eixo de olhar ao peito do dono)
    k.play('whoosh', 7.50, { dur: 0.55, top: 1100, gain: 0.24, pan: 0.25 });
    log(7.68, 'whoosh', 'word:corpo', 'passagem suave de foco do olhar até o peito do dono (P5)');

    // P6: 10.32 s — "hálito" (sopro leve de respiração acompanhando a pluma âmbar)
    k.noise(10.22, { dur: 0.95, color: 'pink', filter: 'bandpass', f: [[0, 540], [0.45, 980], [0.95, 380]], q: 1.1, gain: 0.18, a: 0.25, pan: 0.38, verb: 0.25 });
    log(10.32, 'whoosh', 'word:hálito', 'sopro leve de respiração acompanhando a pluma âmbar (P6)');

    // P6: 11.54 s — "suor" (pulso grave baixo quando partículas de suor sobem)
    k.play('thud', 11.54, { f: 64, gain: 0.46 });
    k.tone(11.54, { f: [[0, 110], [1.4, 82]], type: 'sine', dur: 1.6, gain: 0.14, a: 0.08, verb: 0.3 });
    log(11.54, 'thud', 'word:suor', 'pulso grave baixo quando as partículas químicas sobem (P6)');

    // P7: 12.62 s — "nariz" (dois farejos suaves no macro do focinho)
    k.noise(12.62, { dur: 0.24, color: 'pink', filter: 'bandpass', f: [[0, 900], [0.14, 1750], [0.24, 800]], q: 1.8, gain: 0.17, a: 0.05, pan: -0.32 });
    k.noise(12.92, { dur: 0.18, color: 'pink', filter: 'bandpass', f: [[0, 850], [0.10, 1600], [0.18, 750]], q: 1.8, gain: 0.12, a: 0.04, pan: -0.32 });
    log(12.62, 'swish', 'word:nariz', 'farejo sutil do focinho captando as partículas (P7)');

    // P7 Respiro 2: 13.55 s — sustentação grave suave até 15.0 s
    k.tone(13.40, { f: [[0, 62], [1.5, 55]], type: 'sine', dur: 1.6, gain: 0.18, a: 0.25, hold: 0.9, verb: 0.35 });
    k.noise(13.55, { dur: 1.3, color: 'brown', filter: 'lowpass', f: 380, gain: 0.15, a: 0.3, hold: 0.6, verb: 0.25 });
    log(13.55, 'riser', 'scene:S01@13.55', 'sustentação grave suave no respiro final (P7)');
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

    // ---------------------------------------------------------------- HDRI (Poly Haven CC0: cayley_interior)
    const hdrTex = await loadHDR('./assets/cayley_interior_2k.hdr');
    hdrTex.mapping = THREE.EquirectangularReflectionMapping;
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromEquirectangular(hdrTex);
    pmrem.dispose();
    hdrTex.dispose();
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.38;
    scene.environmentRotation = new THREE.Euler(0, 2.35, 0);
    scene.fog = new THREE.FogExp2('#121214', 0.030);

    // ---------------------------------------------------------------- PBR Textures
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

    // ---------------------------------------------------------------- Room Architecture (meters, beveled, 360-degree solid)
    const room = new THREE.Group();
    scene.add(room);

    const floorMat = new THREE.MeshPhysicalMaterial({
      map: woodDiff, normalMap: woodNor, normalScale: new THREE.Vector2(0.95, 0.95),
      roughnessMap: woodRough, roughness: 1.0, aoMap: woodAo, aoMapIntensity: 0.95,
      color: new THREE.Color('#6a4c34'), envMapIntensity: 0.16,
      specularIntensity: 0.35, clearcoat: 0.0,
    });
    const floor = new THREE.Mesh(ensureUV2(new THREE.PlaneGeometry(9.6, 9.6)), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    room.add(floor);

    const rugMat = new THREE.MeshPhysicalMaterial({
      map: rugDiff, normalMap: rugNor, normalScale: new THREE.Vector2(1.2, 1.2),
      roughnessMap: rugRough, roughness: 0.97, aoMap: rugAo, aoMapIntensity: 0.95,
      color: new THREE.Color('#7a6e60'), envMapIntensity: 0.22,
      sheen: 0.30, sheenRoughness: 0.88, sheenColor: new THREE.Color('#a89782'),
    });
    const rug = new THREE.Mesh(ensureUV2(K.roundedBox(3.7, 0.016, 2.85, 0.007, 4)), rugMat);
    rug.position.set(0.25, 0.008, -0.25);
    rug.receiveShadow = true; rug.castShadow = true;
    room.add(rug);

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
    const bbBack = new THREE.Mesh(K.roundedBox(8.8, 0.11, 0.028, 0.005, 3), trimMat);
    bbBack.position.set(0, 0.055, -3.06); bbBack.receiveShadow = true; bbBack.castShadow = true; room.add(bbBack);
    const bbFront = new THREE.Mesh(K.roundedBox(8.8, 0.11, 0.028, 0.005, 3), trimMat);
    bbFront.position.set(0, 0.055, 3.46); bbFront.receiveShadow = true; room.add(bbFront);
    const bbLeft = new THREE.Mesh(K.roundedBox(0.028, 0.11, 8.8, 0.005, 3), trimMat);
    bbLeft.position.set(-3.01, 0.055, 0.2); bbLeft.receiveShadow = true; bbLeft.castShadow = true; room.add(bbLeft);
    const bbRight = new THREE.Mesh(K.roundedBox(0.028, 0.11, 8.8, 0.005, 3), trimMat);
    bbRight.position.set(3.30, 0.055, 0.2); bbRight.receiveShadow = true; room.add(bbRight);

    // Closed door in back-left wall (featured in P3: "Ele largou a porta")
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
    // Cool twilight hallway light seam at bottom of closed door
    const doorGapMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#7ca2d4').multiplyScalar(1.35), transparent: true, opacity: 0.42 });
    const doorGap = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 0.016), doorGapMat);
    doorGap.position.set(0, 0.012, 0.043); doorGroup.add(doorGap);
    room.add(doorGroup);

    // Framed wall artwork (back wall + left wall so reverse shots have rich architectural depth!)
    const picFrame = new THREE.Mesh(K.roundedBox(0.76, 0.54, 0.028, 0.006, 3), trimMat);
    picFrame.position.set(0.18, 1.82, -3.05); picFrame.castShadow = true; picFrame.receiveShadow = true; room.add(picFrame);
    const picCanvas = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.44), new THREE.MeshStandardMaterial({ color: '#3b352f', roughness: 0.88 }));
    picCanvas.position.set(0.18, 1.82, -3.034); room.add(picCanvas);

    // Warm translucent curtains on right window
    const curtainMat = new THREE.MeshPhysicalMaterial({
      color: '#d4bca2', emissive: new THREE.Color('#ffaa58'), emissiveIntensity: 0.24,
      roughness: 0.94, sheen: 0.4, sheenColor: new THREE.Color('#ffd4a0'),
    });
    for (let i = 0; i < 6; i++) {
      const fold = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.075, 2.75, 16), curtainMat);
      fold.position.set(3.26, 1.42, -0.55 + i * 0.14);
      fold.scale.set(0.6, 1.0, 1.15);
      fold.castShadow = true; fold.receiveShadow = true;
      room.add(fold);
    }

    // ---------------------------------------------------------------- Poly Haven CC0 Furniture + Rigged German Shepherd
    const [sofaGLTF, tableGLTF, plantGLTF, dogGLTF] = await Promise.all([
      loadGLTF('./assets/models/sofa_02/sofa_02_2k.gltf'),
      loadGLTF('./assets/models/side_table_01/side_table_01_2k.gltf'),
      loadGLTF('./assets/models/potted_plant_02/potted_plant_02_2k.gltf'),
      loadGLTF('./assets/dog_rigged.glb'),
    ]);

    const prepShadows = (root, envMult = 0.35) => {
      root.traverse((o) => {
        if (o.isMesh) {
          o.castShadow = true;
          o.receiveShadow = true;
          if (o.material && o.material.envMapIntensity !== undefined) o.material.envMapIntensity = envMult;
        }
      });
    };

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
    cushion.position.set(0.76, 0.56, -1.75);
    cushion.rotation.set(-0.22, -0.45, 0.16);
    cushion.castShadow = true; cushion.receiveShadow = true;
    room.add(cushion);

    const sideTable = tableGLTF.scene;
    prepShadows(sideTable, 0.35);
    const stBox = new THREE.Box3().setFromObject(sideTable);
    sideTable.position.set(2.22, -stBox.min.y, -1.12);
    room.add(sideTable);

    const lampGroup = new THREE.Group();
    lampGroup.position.set(2.22, stBox.max.y - stBox.min.y, -1.12);
    const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.082, 0.27, 24), new THREE.MeshPhysicalMaterial({ color: '#26201c', roughness: 0.42, metalness: 0.38 }));
    lampBase.position.y = 0.135; lampBase.castShadow = true; lampGroup.add(lampBase);
    const lampShade = new THREE.Mesh(
      new THREE.CylinderGeometry(0.115, 0.175, 0.22, 28, 1, true),
      new THREE.MeshPhysicalMaterial({
        color: '#f2c995', emissive: new THREE.Color('#ff9d42'), emissiveIntensity: 1.75,
        roughness: 0.85, side: THREE.DoubleSide,
      })
    );
    lampShade.position.y = 0.35; lampGroup.add(lampShade);
    room.add(lampGroup);

    const plant = plantGLTF.scene;
    prepShadows(plant, 0.32);
    const plBox = new THREE.Box3().setFromObject(plant);
    plant.position.set(-2.30, -plBox.min.y, -2.15);
    plant.scale.setScalar(1.08);
    room.add(plant);

    // Subtle distant corner lamp near front-left (low dim accent, no orange wash on dog)
    const backCornerLamp = new THREE.Group();
    backCornerLamp.position.set(-2.25, 0, 2.25);
    const flPole = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.018, 1.52, 12), new THREE.MeshStandardMaterial({ color: '#251e19', metalness: 0.45, roughness: 0.5 }));
    flPole.position.y = 0.76; backCornerLamp.add(flPole);
    const flShade = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.20, 0.26, 24, 1, true),
      new THREE.MeshPhysicalMaterial({ color: '#9c8f82', emissive: new THREE.Color('#c89258'), emissiveIntensity: 0.52, roughness: 0.90, side: THREE.DoubleSide })
    );
    flShade.position.y = 1.48; backCornerLamp.add(flShade);
    room.add(backCornerLamp);

    // ---------------------------------------------------------------- Owner Silhouette (organic backlit seated human: draped sweater folds, natural posture, hands, hair, faceless)
    const owner = new THREE.Group();
    owner.position.set(1.28, 0.44, -1.42);
    owner.rotation.y = -0.58;
    room.add(owner);

    const silMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#09090b'),
      normalMap: sofaFabNor,
      normalScale: new THREE.Vector2(1.0, 1.0),
      roughness: 0.96,
      metalness: 0.0,
      envMapIntensity: 0.05,
      sheen: 0.34,
      sheenRoughness: 0.78,
      sheenColor: new THREE.Color('#e69440'),
    });
    const silSkinMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#0c0a0b'),
      roughness: 0.86,
      metalness: 0.0,
      envMapIntensity: 0.06,
      sheen: 0.24,
      sheenRoughness: 0.74,
      sheenColor: new THREE.Color('#d8883e'),
    });

    const addPart = (parent, geo, pos, rot = [0, 0, 0], scl = [1, 1, 1], mat = silMat) => {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(...pos); m.rotation.set(...rot); m.scale.set(...scl);
      m.castShadow = true; m.receiveShadow = true;
      parent.add(m);
      return m;
    };

    // Helper: displace a mesh with organic cloth drapery folds (waist, sleeves, knees)
    const addClothFolds = (geo, amp = 0.011, freqY = 26.0, freqAng = 5.0, seed = 0.0) => {
      const pos = geo.attributes.position;
      const v = new THREE.Vector3();
      for (let i = 0; i < pos.count; i++) {
        v.fromBufferAttribute(pos, i);
        const ang = Math.atan2(v.z, v.x);
        const r = Math.hypot(v.x, v.z);
        if (r < 0.005) continue;
        const fold1 = Math.sin(v.y * freqY + ang * freqAng + seed) * 0.55;
        const fold2 = Math.cos(v.y * (freqY * 1.65) - ang * (freqAng + 2.0) + seed * 1.7) * 0.30;
        const fold3 = Math.sin(v.y * (freqY * 0.55) + v.x * 11.0 + seed * 0.6) * 0.35;
        const dr = (fold1 + fold2 + fold3) * amp;
        const k = (r + dr) / r;
        pos.setXYZ(i, v.x * k, v.y, v.z * k);
      }
      pos.needsUpdate = true;
      geo.computeVertexNormals();
      return geo;
    };

    // Helper: variable-radius tapered organic tube with soft cloth creases (for sleeves & trousers)
    const makeDrapedTube = (curve, segs, radFn, radialSegs = 18, foldAmp = 0.0055, seed = 0) => {
      const frames = curve.computeFrenetFrames(segs, false);
      const pts = curve.getPoints(segs);
      const positions = [];
      const uvs = [];
      const indices = [];
      const tmp = new THREE.Vector3();
      for (let i = 0; i <= segs; i++) {
        const u = i / segs;
        const baseR = radFn(u);
        const P = pts[i];
        const N = frames.normals[i];
        const B = frames.binormals[i];
        for (let j = 0; j <= radialSegs; j++) {
          const vAng = (j / radialSegs) * Math.PI * 2;
          const ca = Math.cos(vAng), sa = Math.sin(vAng);
          // Slight natural gravity sag & cloth crease wrinkles along bend
          const crease = (Math.sin(u * 28.0 + vAng * 3.0 + seed) * 0.6 + Math.cos(u * 46.0 - vAng * 2.0 + seed) * 0.4) * foldAmp;
          const rx = baseR * (1.0 + 0.07 * Math.cos(vAng * 2.0)) + crease;
          const ry = baseR * (1.0 - 0.05 * Math.cos(vAng * 2.0)) + crease;
          tmp.copy(P)
            .addScaledVector(N, ca * rx)
            .addScaledVector(B, sa * ry);
          positions.push(tmp.x, tmp.y, tmp.z);
          uvs.push(j / radialSegs, u * 3.0);
        }
      }
      const stride = radialSegs + 1;
      for (let i = 0; i < segs; i++) {
        for (let j = 0; j < radialSegs; j++) {
          const a = i * stride + j;
          const b = (i + 1) * stride + j;
          const c = (i + 1) * stride + (j + 1);
          const d = i * stride + (j + 1);
          indices.push(a, b, d, b, c, d);
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      return geo;
    };

    // Relaxed seated upper body (natural slight slouch back into sofa + subtle shoulder asymmetry!)
    const upperBody = new THREE.Group();
    upperBody.position.set(0.01, -0.02, -0.04);
    upperBody.rotation.set(-0.11, 0.05, 0.025);
    owner.add(upperBody);

    // Sculpted anatomical draped sweater torso (elliptical chest/back, natural waist folds, dropped casual shoulders)
    const torsoPts = [
      new THREE.Vector2(0.01, 0.00),
      new THREE.Vector2(0.225, 0.03),
      new THREE.Vector2(0.215, 0.12),
      new THREE.Vector2(0.198, 0.22),
      new THREE.Vector2(0.218, 0.34),
      new THREE.Vector2(0.242, 0.43),
      new THREE.Vector2(0.220, 0.49),
      new THREE.Vector2(0.145, 0.535),
      new THREE.Vector2(0.095, 0.565),
      new THREE.Vector2(0.068, 0.60),
    ];
    const torsoGeo = new THREE.LatheGeometry(torsoPts, 40);
    // Asymmetric anatomical shaping: slouch curve, ribcage depth, slight relaxed right shoulder drop, sweater folds
    {
      const p = torsoGeo.attributes.position;
      const v = new THREE.Vector3();
      for (let i = 0; i < p.count; i++) {
        v.fromBufferAttribute(p, i);
        const h = K.clamp(v.y / 0.60, 0, 1);
        // Elliptical chest/waist (wider across shoulders, flatter back/chest)
        v.x *= 1.08 + 0.08 * Math.sin(h * Math.PI);
        v.z *= 0.64 + 0.10 * Math.sin(h * Math.PI * 0.85);
        // Gentle seated spine S-curve (slouch forward slightly at upper back/neck)
        v.z += Math.sin(h * Math.PI) * -0.028 + h * h * 0.042;
        // Subtle natural posture asymmetry (left shoulder 1.2 cm higher/forward than right)
        if (v.y > 0.32) {
          const shW = K.clamp((v.y - 0.32) / 0.22, 0, 1);
          v.y += (v.x < 0 ? 0.012 : -0.010) * shW * Math.min(1, Math.abs(v.x) / 0.18);
          v.z += (v.x < 0 ? 0.012 : -0.006) * shW;
        }
        p.setXYZ(i, v.x, v.y, v.z);
      }
      p.needsUpdate = true;
      addClothFolds(torsoGeo, 0.010, 24.0, 4.0, 1.3);
    }
    addPart(upperBody, torsoGeo, [0, 0, 0]);

    // Draped knit hoodie/sweater collar fold wrapping base of neck (eliminates bowling-pin neck silhouette!)
    const collarGeo = new THREE.TorusGeometry(0.108, 0.044, 16, 32);
    addClothFolds(collarGeo, 0.008, 30.0, 5.0, 2.7);
    addPart(upperBody, collarGeo, [0.0, 0.538, 0.014], [Math.PI / 2 + 0.16, 0.04, 0.03], [1.14, 1.06, 0.92]);
    // Soft hoodie hood / folded lapel bulk behind neck (natural casual silhouette in backlight!)
    const hoodGeo = new THREE.SphereGeometry(0.115, 22, 16);
    addClothFolds(hoodGeo, 0.009, 24.0, 4.0, 0.8);
    addPart(upperBody, hoodGeo, [0.0, 0.525, -0.072], [0.25, 0, 0.04], [1.35, 0.68, 0.72]);

    // Natural tilted head + layered tousled hair silhouette + subtle ears (100% faceless in backlight!)
    const headGroup = new THREE.Group();
    headGroup.position.set(-0.008, 0.682, 0.042);
    headGroup.rotation.set(0.24, -0.14, 0.055);
    upperBody.add(headGroup);
    // Neck cylinder nested cleanly inside collar
    addPart(headGroup, new THREE.CylinderGeometry(0.056, 0.068, 0.11, 20), [0, -0.095, -0.015], [0.16, 0, 0], [1, 1, 1], silSkinMat);
    // Cranium + sculpted jaw/chin contour
    addPart(headGroup, new THREE.SphereGeometry(0.106, 28, 22), [0, 0.018, -0.005], [0, 0, 0], [0.86, 1.06, 1.04], silSkinMat);
    addPart(headGroup, new THREE.SphereGeometry(0.078, 22, 16), [0, -0.052, 0.022], [0.12, 0, 0], [0.80, 0.88, 0.90], silSkinMat);
    // Subtle ears (crucial human silhouette cue!)
    addPart(headGroup, new THREE.SphereGeometry(0.026, 12, 10), [-0.092, -0.004, -0.005], [0, 0.15, 0.12], [0.42, 1.15, 0.72], silSkinMat);
    addPart(headGroup, new THREE.SphereGeometry(0.026, 12, 10), [0.092, -0.004, -0.005], [0, -0.15, -0.12], [0.42, 1.15, 0.72], silSkinMat);
    // Layered natural hair mass (breaks egg/mannequin outline with soft backlit hair rim!)
    const hairMain = new THREE.SphereGeometry(0.116, 26, 20);
    addClothFolds(hairMain, 0.007, 34.0, 6.0, 4.1);
    addPart(headGroup, hairMain, [0.005, 0.044, -0.022], [-0.14, 0.08, -0.04], [0.95, 0.92, 1.05]);
    const hairCrown = new THREE.SphereGeometry(0.092, 20, 14);
    addClothFolds(hairCrown, 0.008, 28.0, 5.0, 1.9);
    addPart(headGroup, hairCrown, [-0.014, 0.078, -0.006], [0.10, 0, 0.14], [1.05, 0.62, 0.96]);
    const hairNape = new THREE.SphereGeometry(0.082, 18, 14);
    addClothFolds(hairNape, 0.006, 26.0, 5.0, 3.2);
    addPart(headGroup, hairNape, [0.0, -0.018, -0.058], [0, 0, 0], [1.02, 0.92, 0.78]);

    // Natural asymmetric draped sleeves (variable radius: fuller shoulder/elbow folds, tapered cuff)
    const armCurveL = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.225, 0.455, -0.010),
      new THREE.Vector3(-0.275, 0.305, 0.035),
      new THREE.Vector3(-0.245, 0.155, 0.145),
      new THREE.Vector3(-0.155, 0.110, 0.265),
    ]);
    const armCurveR = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.220, 0.440, -0.018),
      new THREE.Vector3(0.265, 0.285, 0.025),
      new THREE.Vector3(0.215, 0.145, 0.155),
      new THREE.Vector3(0.065, 0.105, 0.260),
    ]);
    const sleeveRad = (u) => {
      const shoulder = 0.074 * (1 - u);
      const cuff = 0.044 * u;
      const elbowDrape = 0.010 * Math.exp(-Math.pow((u - 0.52) / 0.18, 2));
      return shoulder + cuff + elbowDrape;
    };
    addPart(upperBody, makeDrapedTube(armCurveL, 26, sleeveRad, 18, 0.006, 1.1), [0, 0, 0]);
    addPart(upperBody, makeDrapedTube(armCurveR, 26, sleeveRad, 18, 0.006, 3.7), [0, 0, 0]);

    // Resting hands with wrist, palm & relaxed curved fingers resting naturally in lap/thigh!
    const buildHand = (pos, rot, mirror = 1) => {
      const h = new THREE.Group();
      h.position.set(...pos);
      h.rotation.set(...rot);
      addPart(h, new THREE.CapsuleGeometry(0.024, 0.032, 8, 12), [0, 0, 0], [Math.PI / 2, 0, 0], [1.0, 1.0, 0.68], silSkinMat);
      addPart(h, new THREE.SphereGeometry(0.034, 14, 12), [0, -0.004, 0.035], [0, 0, 0], [1.05, 0.56, 1.18], silSkinMat);
      // 4 gently curled fingers + thumb
      for (let f = 0; f < 4; f++) {
        const fx = (f - 1.5) * 0.0155 * mirror;
        const fl = 0.042 - Math.abs(f - 1.3) * 0.006;
        addPart(h, new THREE.CapsuleGeometry(0.0072, fl, 6, 8), [fx, -0.014, 0.072], [1.18 + f * 0.05, 0, fx * 1.4], [1, 1, 1], silSkinMat);
      }
      addPart(h, new THREE.CapsuleGeometry(0.0085, 0.032, 6, 8), [-0.034 * mirror, -0.006, 0.044], [1.0, 0.45 * mirror, -0.4 * mirror], [1, 1, 1], silSkinMat);
      upperBody.add(h);
    };
    buildHand([-0.145, 0.106, 0.275], [0.18, 0.42, -0.15], 1);
    buildHand([0.055, 0.102, 0.270], [0.22, -0.58, 0.18], -1);

    // Relaxed asymmetric draped trouser legs + soft sofa throw/blanket across lap + grounded feet
    const legCurveL = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.115, 0.045, 0.02),
      new THREE.Vector3(-0.140, 0.040, 0.25),
      new THREE.Vector3(-0.155, -0.045, 0.40),
      new THREE.Vector3(-0.150, -0.395, 0.445),
    ]);
    const legCurveR = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.110, 0.045, 0.02),
      new THREE.Vector3(0.125, 0.042, 0.24),
      new THREE.Vector3(0.135, -0.050, 0.37),
      new THREE.Vector3(0.115, -0.395, 0.375),
    ]);
    const trouserRad = (u) => {
      const thigh = 0.098 * (1 - u * 0.42);
      const kneeFold = 0.008 * Math.exp(-Math.pow((u - 0.56) / 0.14, 2));
      return thigh + kneeFold;
    };
    addPart(owner, makeDrapedTube(legCurveL, 26, trouserRad, 18, 0.007, 2.2), [0, 0, 0]);
    addPart(owner, makeDrapedTube(legCurveR, 26, trouserRad, 18, 0.007, 5.1), [0, 0, 0]);
    // Grounded relaxed shoes/feet on rug
    addPart(owner, new THREE.CapsuleGeometry(0.042, 0.13, 8, 12), [-0.155, -0.408, 0.505], [Math.PI / 2, 0.16, 0], [1.0, 1.0, 0.72]);
    addPart(owner, new THREE.CapsuleGeometry(0.042, 0.13, 8, 12), [0.122, -0.408, 0.435], [Math.PI / 2, -0.14, 0], [1.0, 1.0, 0.72]);
    // Soft casual lap/pelvis drape & folded sweater hem across seat (organic mass, never rigid mannequin!)
    const lapDrape = new THREE.SphereGeometry(0.21, 24, 16);
    addClothFolds(lapDrape, 0.014, 20.0, 4.0, 0.5);
    addPart(owner, lapDrape, [-0.02, 0.045, 0.11], [0.12, 0.08, -0.05], [1.22, 0.52, 1.05]);

    owner.updateMatrixWorld(true);
    const ownerChestWorld = new THREE.Vector3(0, 0.36, 0.08).applyMatrix4(owner.matrixWorld);
    const ownerMouthWorld = new THREE.Vector3(0, 0.60, 0.13).applyMatrix4(owner.matrixWorld);

    // Warm Golden-Amber Halo wrapping the owner silhouette (confirms T21 thumbnail)
    const haloTex = K.canvasTex(512, 512, (ctx, w, h) => {
      const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      g.addColorStop(0.00, 'rgba(255, 224, 148, 1.00)');
      g.addColorStop(0.20, 'rgba(255, 182, 82, 0.72)');
      g.addColorStop(0.46, 'rgba(238, 138, 44, 0.25)');
      g.addColorStop(0.76, 'rgba(185, 92, 24, 0.05)');
      g.addColorStop(1.00, 'rgba(110, 50, 10, 0.00)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    });
    const haloMat1 = new THREE.MeshBasicMaterial({
      map: haloTex, color: new THREE.Color('#ffc46b').multiplyScalar(1.45),
      transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.68,
    });
    const halo1 = new THREE.Mesh(new THREE.PlaneGeometry(1.78, 1.78), haloMat1);
    halo1.position.set(1.52, 1.08, -1.78);
    scene.add(halo1);

    const haloMat2 = new THREE.MeshBasicMaterial({
      map: haloTex, color: new THREE.Color('#ffa03c').multiplyScalar(0.95),
      transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.36,
    });
    const halo2 = new THREE.Mesh(new THREE.PlaneGeometry(2.85, 2.35), haloMat2);
    halo2.position.set(1.66, 1.05, -2.06);
    scene.add(halo2);

    // ---------------------------------------------------------------- Rigged German Shepherd (42-bone skeleton + Snell Eyes + Wet Nose + Fur Shader)
    const dogRoot = new THREE.Group();
    scene.add(dogRoot);

    const dogModel = dogGLTF.scene;
    dogRoot.add(dogModel);
    dogModel.updateMatrixWorld(true);

    // Collect bones, rest quaternions, and meshes
    const bones = {};
    const restQ = {};
    const restPos = {};
    let dogMesh = null;
    let noseMesh = null;

    dogModel.traverse((o) => {
      if (o.isBone) {
        bones[o.name] = o;
        restQ[o.name] = o.quaternion.clone();
        restPos[o.name] = o.position.clone();
      }
      if (o.isMesh) {
        o.frustumCulled = false; // Important for SkinnedMesh in close-ups!
        if (o.name === 'dogfix') dogMesh = o;
        else if (o.name === 'dogfix001') {
          noseMesh = o;
          // Hide jagged 76-vertex stock nose (replaced below with smooth high-res sculpted canine rhinarium + nostrils!)
          o.visible = false;
        } else if (/tongue|teeth|Cube002|eye|Sphere00/i.test(o.name)) {
          // Hide blocky tongue/teeth and flat stock eyeballs (replaced by head-bone-parented Snell wet eyes + eyelids)
          o.visible = false;
        }
      }
    });

    // Cleanly & symmetrically close lower jaw in RAW bind-pose geometry using SPATIALLY WELDED vertices (zero UV-seam tearing, zero chin crease!)
    let earLTopRaw = new THREE.Vector3(-0.380, 0.881, 0.195);
    let earRTopRaw = new THREE.Vector3(-0.353, 0.881, 0.005);
    if (dogMesh) {
      dogMesh.updateMatrixWorld(true);
      const posAttr = dogMesh.geometry.attributes.position;
      const idxAttr = dogMesh.geometry.index;
      const toM = dogMesh.matrixWorld.clone();
      const fromM = toM.clone().invert();
      const v = new THREE.Vector3();

      // 1. Spatially weld coincident vertices across UV seams so BFS, jaw rotation & smoothing NEVER split a seam!
      const rawPts = new Array(posAttr.count);
      const vertToWeld = new Int32Array(posAttr.count);
      const weldMap = new Map();
      const weldPts = [];
      earLTopRaw.set(0, -9, 0); earRTopRaw.set(0, -9, 0);
      for (let i = 0; i < posAttr.count; i++) {
        v.fromBufferAttribute(posAttr, i).applyMatrix4(toM);
        rawPts[i] = v.clone();
        if (v.y > 0.78 && v.x < -0.25) {
          if (v.z >= 0.047 && v.y > earLTopRaw.y) earLTopRaw.copy(v);
          if (v.z < 0.047 && v.y > earRTopRaw.y) earRTopRaw.copy(v);
        }
        const key = `${Math.round(v.x * 2000)},${Math.round(v.y * 2000)},${Math.round(v.z * 2000)}`;
        let wId = weldMap.get(key);
        if (wId === undefined) {
          wId = weldPts.length;
          weldMap.set(key, wId);
          weldPts.push(v.clone());
        }
        vertToWeld[i] = wId;
      }

      // Build welded adjacency graph (seam-continuous!)
      const wCount = weldPts.length;
      const wAdjSets = Array.from({ length: wCount }, () => new Set());
      for (let i = 0; i < idxAttr.count; i += 3) {
        const a = vertToWeld[idxAttr.getX(i)];
        const b = vertToWeld[idxAttr.getX(i + 1)];
        const c = vertToWeld[idxAttr.getX(i + 2)];
        if (a !== b) { wAdjSets[a].add(b); wAdjSets[b].add(a); }
        if (b !== c) { wAdjSets[b].add(c); wAdjSets[c].add(b); }
        if (c !== a) { wAdjSets[c].add(a); wAdjSets[a].add(c); }
      }
      const wAdj = wAdjSets.map((s) => Array.from(s));

      // Raw bind-space centerline of muzzle/jaw is Z = +0.044
      const rawMidZ = 0.044;
      const ySplit = (x) => 0.625 + (x + 0.54) * 0.14;

      // 2. Seed BFS strictly on lower jaw/chin below ySplit in welded space
      const jawDist = new Int16Array(wCount).fill(-1);
      const q = [];
      for (let wId = 0; wId < wCount; wId++) {
        const p = weldPts[wId];
        if (p.x < -0.500 && p.y < ySplit(p.x) - 0.002 && p.y > 0.550 && Math.abs(p.z - rawMidZ) < 0.090) {
          jawDist[wId] = 0;
          q.push(wId);
        }
      }
      let headI = 0;
      while (headI < q.length) {
        const u = q[headI++];
        const d = jawDist[u];
        if (d >= 36) continue;
        for (const nb of wAdj[u]) {
          if (jawDist[nb] >= 0) continue;
          const p = weldPts[nb];
          if (p.x < -0.395 && p.y < ySplit(p.x) + 0.002 && p.y > 0.480 && Math.abs(p.z - rawMidZ) < 0.098) {
            jawDist[nb] = d + 1;
            q.push(nb);
          }
        }
      }

      // 3. Smooth anatomical jaw rotation (-0.36 rad) + long continuous feather into throat
      const hinge = new THREE.Vector3(-0.448, 0.632, rawMidZ);
      const qClose = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), -0.36);
      const smoothMask = new Uint8Array(wCount);
      for (let wId = 0; wId < wCount; wId++) {
        const p = weldPts[wId];
        if (jawDist[wId] >= 0) {
          const wX = K.clamp((-0.400 - p.x) / 0.105, 0, 1);
          const wXs = wX * wX * (3 - 2 * wX);
          const wD = K.clamp((36 - jawDist[wId]) / 12, 0, 1);
          const wDs = wD * wD * (3 - 2 * wD);
          const wY = K.clamp((p.y - 0.485) / 0.085, 0, 1);
          const wYs = wY * wY * (3 - 2 * wY);
          const w = wXs * wDs * (0.20 + 0.80 * wYs);
          if (w > 0) {
            const rel = p.clone().sub(hinge);
            const rot = rel.clone().applyQuaternion(qClose);
            p.copy(hinge).add(rel.lerp(rot, w));
            const tipW = K.clamp((-0.490 - p.x) / 0.065, 0, 1);
            p.y += w * tipW * 0.007;
          }
        }
        if (p.x > -0.545 && p.x < -0.390 && p.y > 0.485 && p.y < 0.618 && Math.abs(p.z - rawMidZ) < 0.100) {
          smoothMask[wId] = 1;
        }
      }

      // 4. 8 passes of welded Laplacian smoothing strictly on under-chin/throat (seamless across UV seams -> ZERO crease, ZERO slit!)
      const nextW = weldPts.map((p) => p.clone());
      for (let pass = 0; pass < 8; pass++) {
        for (let wId = 0; wId < wCount; wId++) {
          if (!smoothMask[wId] || wAdj[wId].length === 0) continue;
          let sx = 0, sy = 0, sz = 0;
          const nbs = wAdj[wId];
          for (let j = 0; j < nbs.length; j++) {
            const np = weldPts[nbs[j]];
            sx += np.x; sy += np.y; sz += np.z;
          }
          const invN = 1 / nbs.length;
          const lam = 0.46;
          nextW[wId].set(
            weldPts[wId].x + (sx * invN - weldPts[wId].x) * lam,
            weldPts[wId].y + (sy * invN - weldPts[wId].y) * lam,
            weldPts[wId].z + (sz * invN - weldPts[wId].z) * lam
          );
        }
        for (let wId = 0; wId < wCount; wId++) {
          if (smoothMask[wId]) weldPts[wId].copy(nextW[wId]);
        }
      }

      // 5. Write welded positions back to every UV vertex identically!
      for (let i = 0; i < posAttr.count; i++) {
        v.copy(weldPts[vertToWeld[i]]).applyMatrix4(fromM);
        posAttr.setXYZ(i, v.x, v.y, v.z);
      }
      posAttr.needsUpdate = true;
      dogMesh.geometry.computeVertexNormals();
    }

    // Exact SKINNED bind-space landmarks (for headBone-parented eyes, sculpted wet nose & camera tracking anchors)
    const noseBind = new THREE.Vector3(-0.591, 0.680, -0.015);
    const eyeRBind = new THREE.Vector3(-0.453, 0.715, -0.046);
    const eyeLBind = new THREE.Vector3(-0.464, 0.716, 0.040);

    // Exact RAW bind-space landmarks (for pre-skinning vertex/fragment shader coat markings, ear swivel, brow & breathing!)
    // Verified +0.0507 m Z offset between raw geometry and skinned pose!
    const rawCenterZ = 0.0465;
    const noseRaw = new THREE.Vector3(-0.591, 0.680, 0.0357);
    const eyeRRaw = new THREE.Vector3(-0.452, 0.715, 0.0044);
    const eyeLRaw = new THREE.Vector3(-0.464, 0.717, 0.0912);
    const earLBaseRaw = new THREE.Vector3(earLTopRaw.x, earLTopRaw.y - 0.105, earLTopRaw.z - 0.032);
    const earRBaseRaw = new THREE.Vector3(earRTopRaw.x, earRTopRaw.y - 0.105, earRTopRaw.z + 0.025);
    const browLRaw = new THREE.Vector3(-0.468, 0.742, 0.086);
    const browRRaw = new THREE.Vector3(-0.458, 0.742, 0.008);
    const chestRaw = new THREE.Vector3(-0.18, 0.44, rawCenterZ);

    // ---------------------------------------------------------------- Snell-Refracted Wet Canine Eyes parented to Head Bone (ORG-spine011)
    const canineEyeMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#ffffff'),
      roughness: 0.020,
      metalness: 0.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.010,
      ior: 1.42,
      reflectivity: 0.96,
      envMapIntensity: 2.8,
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
          vec3 innerIris = vec3(0.068, 0.032, 0.011) * fibers + vec3(0.038, 0.018, 0.005) * caustic;
          vec3 outerIris = vec3(0.022, 0.010, 0.004) * fibers;
          vec3 limbal = vec3(0.003, 0.0025, 0.002);
          vec3 col = mix(pupilCol, innerIris, smoothstep(0.32, 0.44, r));
          col = mix(col, outerIris, smoothstep(0.56, 0.74, r));
          col = mix(col, limbal, smoothstep(0.74, 0.88, r));
          col *= smoothstep(0.75, 0.15, irisXY.y) * 0.45 + 0.55;
          diffuseColor.rgb = col;
        `);
    };

    const lidRimMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#0c0907'),
      roughness: 0.48,
      metalness: 0.0,
      sheen: 0.18,
      sheenRoughness: 0.72,
      envMapIntensity: 0.35,
    });

    const headBone = bones['ORG-spine011'];
    headBone.updateMatrixWorld(true);
    const headInv = headBone.matrixWorld.clone().invert();
    const headRotInv = new THREE.Quaternion();
    headBone.getWorldQuaternion(headRotInv).invert();

    // Attach head tracking anchors (eyes, nose tip) directly to headBone so camera/particles track real bone transforms!
    const eyeMidAnchor = new THREE.Object3D();
    eyeMidAnchor.position.copy(eyeLBind.clone().add(eyeRBind).multiplyScalar(0.5).applyMatrix4(headInv));
    headBone.add(eyeMidAnchor);

    const noseAnchor = new THREE.Object3D();
    noseAnchor.position.copy(noseBind.clone().applyMatrix4(headInv));
    headBone.add(noseAnchor);

    const makeHeadEye = (bindPos, sideSign) => {
      // Eye sphere + animated eyelids mounted in headBone local space, oriented to look forward (-X) & slightly outward!
      const holder = new THREE.Group();
      holder.position.copy(bindPos.clone().applyMatrix4(headInv));
      // Build world-space desired orientation (eye +Z points forward -X, slightly outward by sideSign)
      const fwdDir = new THREE.Vector3(-0.96, -0.02, sideSign * 0.28).normalize();
      const lookMat = new THREE.Matrix4().lookAt(new THREE.Vector3(0, 0, 0), fwdDir.clone().negate(), new THREE.Vector3(0, 1, 0));
      const worldQ = new THREE.Quaternion().setFromRotationMatrix(lookMat);
      holder.quaternion.copy(headRotInv).multiply(worldQ);

      const eyeR = 0.0138;
      const eyeBall = new THREE.Mesh(new THREE.SphereGeometry(eyeR, 32, 24), canineEyeMat);
      eyeBall.scale.set(1.0, 1.0, 1.06);
      holder.add(eyeBall);

      const lowerLid = new THREE.Mesh(
        new THREE.SphereGeometry(eyeR * 1.07, 20, 14, 0, Math.PI * 2, Math.PI * 0.56, Math.PI * 0.44),
        lidRimMat
      );
      lowerLid.rotation.x = 0.58;
      holder.add(lowerLid);

      const upperLid = new THREE.Mesh(
        new THREE.SphereGeometry(eyeR * 1.08, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.52),
        lidRimMat
      );
      upperLid.rotation.x = -0.68;
      holder.add(upperLid);
      holder.userData.upperLid = upperLid;

      headBone.add(holder);
      return holder;
    };

    const eyeL = makeHeadEye(eyeLBind, +1);
    const eyeR = makeHeadEye(eyeRBind, -1);

    // ---------------------------------------------------------------- Organic German Shepherd Coat (EXACT base/scene.js PBR, markings, micro-normal, roughness, sheen & SSS!)
    const dogAnimUniforms = {
      uTime: { value: 0 },
      uBrowAlert: { value: 0.35 },
      uEarSwivelL: { value: 0.0 },
      uEarSwivelR: { value: 0.0 },
      uSniff: { value: 0.0 },
    };

    if (dogMesh) {
      const colMap = dogMesh.material.map;
      if (colMap) {
        colMap.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
        colMap.colorSpace = THREE.SRGBColorSpace;
      }
      dogMesh.updateMatrixWorld(true);
      const toBind = dogMesh.matrixWorld.clone();
      const fromBind = toBind.clone().invert();

      const dogMat = new THREE.MeshPhysicalMaterial({
        map: colMap,
        normalMap: dogFurNor,
        normalScale: new THREE.Vector2(1.28, 1.28),
        roughnessMap: dogFurRough,
        roughness: 0.88,
        metalness: 0.0,
        ior: 1.46,
        envMapIntensity: 0.36,
        sheen: 0.24,
        sheenRoughness: 0.80,
        sheenColor: new THREE.Color('#6a5b4d'),
        clearcoat: 0.0,
        clearcoatRoughness: 0.14,
      });

      dogMat.onBeforeCompile = (sh) => {
        sh.uniforms.uTime = dogAnimUniforms.uTime;
        sh.uniforms.uBrowAlert = dogAnimUniforms.uBrowAlert;
        sh.uniforms.uEarSwivelL = dogAnimUniforms.uEarSwivelL;
        sh.uniforms.uEarSwivelR = dogAnimUniforms.uEarSwivelR;
        sh.uniforms.uSniff = dogAnimUniforms.uSniff;
        sh.uniforms.uToBind = { value: toBind };
        sh.uniforms.uFromBind = { value: fromBind };
        sh.uniforms.uCenterZ = { value: rawCenterZ };
        sh.uniforms.uNose = { value: noseRaw };
        sh.uniforms.uEyeL = { value: eyeLRaw };
        sh.uniforms.uEyeR = { value: eyeRRaw };
        sh.uniforms.uEarLBase = { value: earLBaseRaw };
        sh.uniforms.uEarRBase = { value: earRBaseRaw };
        sh.uniforms.uEarLTop = { value: earLTopRaw };
        sh.uniforms.uEarRTop = { value: earRTopRaw };
        sh.uniforms.uBrowL = { value: browLRaw };
        sh.uniforms.uBrowR = { value: browRRaw };
        sh.uniforms.uChest = { value: chestRaw };

        sh.vertexShader = sh.vertexShader
          .replace('#include <common>', `#include <common>
            uniform float uTime, uBrowAlert, uEarSwivelL, uEarSwivelR, uSniff, uCenterZ;
            uniform mat4 uToBind, uFromBind;
            uniform vec3 uNose, uEyeL, uEyeR, uEarLBase, uEarRBase, uEarLTop, uEarRTop, uBrowL, uBrowR, uChest;
            varying vec3 vBindPos;
            varying vec3 vBindNrm;
            varying float vEarThin;`)
          .replace('#include <begin_vertex>', `#include <begin_vertex>
            vec3 bp = (uToBind * vec4(transformed, 1.0)).xyz;
            vec3 bn = normalize(mat3(uToBind) * objectNormal);
            vBindPos = bp;
            vBindNrm = bn;

            // Exact RAW-space ear masks (+Y up, -X forward, Z > uCenterZ left ear, Z < uCenterZ right ear)
            float eHL = clamp((bp.y - (uEarLBase.y - 0.008)) / 0.115, 0.0, 1.0);
            float eHR = clamp((bp.y - (uEarRBase.y - 0.008)) / 0.115, 0.0, 1.0);
            float eRadL = 1.0 - smoothstep(0.030, 0.082, length(bp.xz - uEarLBase.xz));
            float eRadR = 1.0 - smoothstep(0.030, 0.082, length(bp.xz - uEarRBase.xz));
            float maskL = eHL * eRadL * step(uCenterZ, bp.z);
            float maskR = eHR * eRadR * step(bp.z, uCenterZ);
            vEarThin = clamp((maskL + maskR) * smoothstep(0.22, 0.85, max(eHL, eHR)), 0.0, 1.0);

            // Real angular ear swivel around each ear base Y-axis + slight tilt!
            if (maskL > 0.001) {
              float aL = uEarSwivelL * maskL;
              vec3 rel = bp - uEarLBase;
              float c = cos(aL), s = sin(aL);
              vec3 rot = vec3(rel.x * c + rel.z * s, rel.y, -rel.x * s + rel.z * c);
              rot.x -= maskL * max(0.0, uEarSwivelL) * 0.010;
              rot.y += maskL * max(0.0, uEarSwivelL) * 0.008;
              bp = uEarLBase + rot;
            }
            if (maskR > 0.001) {
              float aR = -uEarSwivelR * maskR;
              vec3 rel = bp - uEarRBase;
              float c = cos(aR), s = sin(aR);
              vec3 rot = vec3(rel.x * c + rel.z * s, rel.y, -rel.x * s + rel.z * c);
              rot.x -= maskR * max(0.0, uEarSwivelR) * 0.010;
              rot.y += maskR * max(0.0, uEarSwivelR) * 0.008;
              bp = uEarRBase + rot;
            }

            // Ribcage breathing
            float chestM = 1.0 - smoothstep(0.06, 0.28, length(bp - uChest));
            bp += bn * (sin(uTime * 2.55) * 0.0060 * chestM);

            // Alert eyebrows
            float bML = 1.0 - smoothstep(0.008, 0.042, length(bp - uBrowL));
            float bMR = 1.0 - smoothstep(0.008, 0.042, length(bp - uBrowR));
            float bM = max(bML, bMR);
            float innerBias = 1.0 - smoothstep(0.012, 0.044, abs(bp.z - uCenterZ));
            bp.y += bM * uBrowAlert * (0.0050 + 0.0030 * innerBias);
            bp.x -= bM * uBrowAlert * 0.0028;

            // Active nostril/muzzle micro-flare when sniffing
            float snM = 1.0 - smoothstep(0.015, 0.065, length(bp - uNose));
            bp += bn * (uSniff * 0.0028 * snM);
            bp.y += uSniff * 0.0020 * snM;

            transformed = (uFromBind * vec4(bp, 1.0)).xyz;
          `);

        sh.fragmentShader = sh.fragmentShader
          .replace('#include <common>', `#include <common>
            uniform float uCenterZ;
            uniform vec3 uNose, uEyeL, uEyeR, uEarLTop, uEarRTop, uBrowL, uBrowR;
            varying vec3 vBindPos;
            varying vec3 vBindNrm;
            varying float vEarThin;

            float gsdHash3(vec3 p) {
              p = fract(p * 0.3183099 + 0.1);
              p *= 17.0;
              return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
            }
            float gsdNoise3(vec3 x) {
              vec3 i = floor(x), f = fract(x);
              f = f * f * (3.0 - 2.0 * f);
              return mix(
                mix(mix(gsdHash3(i + vec3(0,0,0)), gsdHash3(i + vec3(1,0,0)), f.x),
                    mix(gsdHash3(i + vec3(0,1,0)), gsdHash3(i + vec3(1,1,0)), f.x), f.y),
                mix(mix(gsdHash3(i + vec3(0,0,1)), gsdHash3(i + vec3(1,0,1)), f.x),
                    mix(gsdHash3(i + vec3(0,1,1)), gsdHash3(i + vec3(1,1,1)), f.x), f.y),
                f.z);
            }
            float gsdFbm(vec3 p) {
              float v = 0.0, a = 0.5;
              for (int k = 0; k < 3; k++) { v += a * gsdNoise3(p); p *= 2.07; a *= 0.5; }
              return v;
            }`)
          .replace('#include <map_fragment>', `#include <map_fragment>
            // --- EXACT base/scene.js German Shepherd coat markings (ALL smoothstep edge0 < edge1 guaranteed valid in GLSL!) ---
            float latZ = abs(vBindPos.z - uCenterZ);
            float organic = gsdFbm(vBindPos * 16.0) * 0.036;
            float furStreak = gsdNoise3(vec3(vBindPos.x * 115.0, vBindPos.y * 58.0, (vBindPos.z - uCenterZ) * 205.0));
            float guardTick = gsdNoise3(vec3(vBindPos.x * 240.0, vBindPos.y * 135.0, (vBindPos.z - uCenterZ) * 360.0));

            // 1. Classic deep charcoal-black German Shepherd facial mask (snout, nose bridge, upper/lower lips, chin, eye rims)
            vec3 dN = vBindPos - uNose;
            float snoutDist = length(vec3((dN.x - 0.060) * 0.60, (dN.y + 0.008) * 1.05, dN.z * 1.02));
            float facialMask = 1.0 - smoothstep(0.058, 0.148, snoutDist + organic);
            // Dark nose bridge extending smoothly up between the eyes
            float bridgeMask = (1.0 - smoothstep(0.016, 0.052, latZ + organic * 0.4)) * smoothstep(0.665, 0.745, vBindPos.y) * smoothstep(-0.60, -0.45, vBindPos.x) * (1.0 - smoothstep(-0.45, -0.37, vBindPos.x));
            // Dark lip/chin seal so mouth line reads naturally dark
            float lipZone = (1.0 - smoothstep(0.052, 0.105, abs(vBindPos.x - (-0.535)))) * (1.0 - smoothstep(0.028, 0.060, abs(vBindPos.y - 0.625))) * (1.0 - smoothstep(0.038, 0.078, latZ));
            facialMask = clamp(max(max(facialMask, lipZone * 0.96), bridgeMask * 0.82), 0.0, 1.0);
            // Dark eyeliner & eye-shadow contour around both eyes
            float eyeRingL = 1.0 - smoothstep(0.015, 0.042, length(vBindPos - uEyeL));
            float eyeRingR = 1.0 - smoothstep(0.015, 0.042, length(vBindPos - uEyeR));
            float eyeRing = max(eyeRingL, eyeRingR);

            // 2. Deep sable/charcoal forehead crown, widow's peak & FULL jet-black German Shepherd saddle across back/shoulders/neck!
            float centerBand = 1.0 - smoothstep(0.030, 0.125, latZ + organic * 0.55);
            // Head crown: starts above eyes (y > 0.715) across skull & widow's peak (valid edge0 < edge1!)
            float crownTop = smoothstep(0.708, 0.758, vBindPos.y + organic * 0.40) * (1.0 - smoothstep(-0.48, -0.26, vBindPos.x));
            // Wide unmistakable jet-black German Shepherd saddle spanning upper back, flanks, shoulders & dorsal neck
            float backSpanX = smoothstep(-0.36, -0.15, vBindPos.x) * (1.0 - smoothstep(0.34, 0.56, vBindPos.x));
            float backDropY = smoothstep(0.18 + latZ * 0.58, 0.34 + latZ * 0.40, vBindPos.y + organic * 0.65);
            float saddleMask = backSpanX * backDropY;
            float dorsalNeck = centerBand * smoothstep(0.50, 0.70, vBindPos.y) * smoothstep(-0.43, -0.26, vBindPos.x) * (1.0 - smoothstep(-0.18, -0.02, vBindPos.x));
            float dorsalBack = clamp(max(saddleMask, dorsalNeck), 0.0, 1.0);

            // 3. Dark outer ear backs & ear tips, subtle warm inner ear edge
            float earZone = smoothstep(0.750, 0.805, vBindPos.y) * (1.0 - smoothstep(-0.45, -0.24, vBindPos.x));
            float earOuter = earZone * smoothstep(-0.18, 0.34, vBindNrm.x + abs(vBindNrm.z) * 0.38);
            float earTip = earZone * smoothstep(0.810, 0.870, vBindPos.y);
            float earInner = earZone * smoothstep(0.26, 0.76, -vBindNrm.x) * (1.0 - earTip * 0.78);

            // 4. Warm golden-sienna German Shepherd eyebrow pips & throat/chest warmth
            float pipL = 1.0 - smoothstep(0.008, 0.024, length(vBindPos - (uBrowL + vec3(0.0, 0.006, 0.0))));
            float pipR = 1.0 - smoothstep(0.008, 0.024, length(vBindPos - (uBrowR + vec3(0.0, 0.006, 0.0))));
            float browPips = max(pipL, pipR);
            float throatRuff = (1.0 - smoothstep(0.03, 0.13, latZ)) * smoothstep(0.26, 0.58, vBindPos.y) * (1.0 - smoothstep(-0.44, -0.22, vBindPos.x)) * (1.0 - facialMask);

            // Rich physical linear coat pigments matching v1_t1.jpg (jet-charcoal mask/saddle, dark sable crown, grounded ochre-sienna tan!)
            vec3 darkGuard = vec3(0.005, 0.005, 0.006);
            vec3 sableCrown = vec3(0.026, 0.022, 0.020);
            vec3 warmTan = vec3(0.20, 0.105, 0.045);
            vec3 warmRuff = vec3(0.22, 0.125, 0.056);

            // Neutralize pale pinkish-peach tint of stock rigged texture -> rich grounded v1 ochre-sienna!
            vec3 baseCoat = pow(max(diffuseColor.rgb, vec3(0.001)), vec3(1.28, 1.32, 1.42));
            // Smoothly blend out pale collar seam around neck junction
            float collarBand = (1.0 - smoothstep(0.055, 0.135, abs(vBindPos.x - (-0.310)))) * smoothstep(0.36, 0.72, vBindPos.y);
            float lumaCol = dot(baseCoat, vec3(0.299, 0.587, 0.114));
            baseCoat = mix(baseCoat, min(baseCoat, vec3(0.11, 0.068, 0.032)), collarBand * smoothstep(0.07, 0.22, lumaCol) * 0.90);

            diffuseColor.rgb = baseCoat * vec3(0.76, 0.68, 0.56) * (0.76 + 0.34 * furStreak + 0.14 * guardTick);
            // Dark sable-charcoal forehead crown & widow's peak (catches cool twilight highlight just like v1_t1.jpg!)
            diffuseColor.rgb = mix(diffuseColor.rgb, sableCrown * (0.76 + 0.42 * furStreak), clamp(crownTop * 0.88 + centerBand * crownTop * 0.20, 0.0, 0.90));
            // Jet charcoal-black facial mask, eye rims, black dorsal saddle, outer ears & tips
            float darkAmt = clamp(facialMask * 0.95 + eyeRing * 0.84 + dorsalBack * 0.97 + earOuter * 0.84 + earTip * 0.86, 0.0, 0.97);
            diffuseColor.rgb = mix(diffuseColor.rgb, darkGuard * (0.78 + 0.38 * guardTick), darkAmt);
            // Warm sienna eyebrow pips & throat/inner-ear accents
            diffuseColor.rgb = mix(diffuseColor.rgb, warmTan, browPips * 0.44);
            diffuseColor.rgb = mix(diffuseColor.rgb, warmRuff, clamp(throatRuff * 0.20 + earInner * 0.22, 0.0, 0.32));`)
          .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
            // Procedural short-coat directional micro-normal (EXACT base/scene.js strength!)
            vec3 furGrad = vec3(
              gsdNoise3(vec3(vBindPos.x * 175.0 + 0.4, vBindPos.y * 80.0, (vBindPos.z - uCenterZ) * 280.0)) - gsdNoise3(vec3(vBindPos.x * 175.0 - 0.4, vBindPos.y * 80.0, (vBindPos.z - uCenterZ) * 280.0)),
              gsdNoise3(vec3(vBindPos.x * 175.0, vBindPos.y * 80.0 + 0.4, (vBindPos.z - uCenterZ) * 280.0)) - gsdNoise3(vec3(vBindPos.x * 175.0, vBindPos.y * 80.0 - 0.4, (vBindPos.z - uCenterZ) * 280.0)),
              gsdNoise3(vec3(vBindPos.x * 175.0, vBindPos.y * 80.0, (vBindPos.z - uCenterZ) * 280.0 + 0.4)) - gsdNoise3(vec3(vBindPos.x * 175.0, vBindPos.y * 80.0, (vBindPos.z - uCenterZ) * 280.0 - 0.4))
            );
            normal = normalize(normal + furGrad * 0.36);`)
          .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
            // Short fur slightly rougher in recesses (EXACT base/scene.js!)
            float furRoughVar = (gsdNoise3(vBindPos * 190.0) - 0.5) * 0.12;
            roughnessFactor = clamp(roughnessFactor + furRoughVar, 0.65, 0.96);`)
          .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
            // Approximated Subsurface Scattering (SSS): warm backlit ear translucency + soft coat wrap (attenuated on jet-black mask/saddle!)
            vec3 viewDirW = normalize(vViewPosition);
            float fresnelRim = pow(1.0 - clamp(dot(geometryNormal, viewDirW), 0.0, 1.0), 2.5);
            vec3 earSSS = vec3(0.42, 0.13, 0.04) * vEarThin * (0.10 + 0.34 * fresnelRim);
            float coatLum = clamp(dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114)) * 8.0, 0.15, 1.0);
            vec3 skinWrap = diffuseColor.rgb * vec3(1.06, 0.72, 0.48) * (0.028 + 0.045 * fresnelRim) * coatLum;
            reflectedLight.indirectDiffuse += earSSS + skinWrap;`);
      };

      dogMesh.material = dogMat;
      dogMesh.castShadow = true;
      dogMesh.receiveShadow = true;
    }

    // High-res anatomically sculpted wet canine rhinarium (with real recessed comma nostrils + philtrum cleft + pebbled leather!)
    // Replaces the low-poly 76-vertex stock noseMesh so P4 & P7 macro show crisp dark wet leather and legible nostrils with zero white polygon blobs!
    {
      const noseGeo = new THREE.SphereGeometry(1.0, 48, 36);
      const pos = noseGeo.attributes.position;
      const v = new THREE.Vector3();
      for (let i = 0; i < pos.count; i++) {
        v.fromBufferAttribute(pos, i);
        // Sculpt canine rhinarium in local nose coords: +Z = forward tip, +Y = up, +/-X = left/right
        const xScale = 0.0275 * (1.0 + 0.16 * v.y - 0.12 * Math.max(0, -v.y));
        const yScale = 0.0218 * (1.0 - 0.10 * Math.abs(v.x));
        const zScale = 0.0210;
        let x = v.x * xScale;
        let y = v.y * yScale;
        let z = v.z * zScale;

        // Subtle flat-forward frontal pad
        if (v.z > 0.32) {
          z -= (v.z - 0.32) * 0.0040;
        }
        // Central vertical philtrum groove along lower front centerline
        const philtrum = Math.exp(-Math.pow(v.x / 0.13, 2)) * K.clamp(0.45 - v.y, 0, 1) * K.clamp(v.z, 0, 1);
        z -= philtrum * 0.0034;

        // Two deeply sculpted comma-shaped canine nostrils on front-upper sides!
        const ax = Math.abs(v.x);
        const nostMain = Math.exp(-(Math.pow((ax - 0.46) / 0.16, 2) + Math.pow((v.y - 0.06) / 0.20, 2))) * K.clamp((v.z - 0.15) / 0.55, 0, 1);
        const nostWing = Math.exp(-(Math.pow((ax - 0.68) / 0.13, 2) + Math.pow((v.y + 0.08) / 0.15, 2))) * K.clamp((v.z - 0.02) / 0.50, 0, 1);
        const nostDepth = Math.min(1.0, nostMain + nostWing * 0.78);
        z -= nostDepth * 0.0082;
        // Subtle raised alar rim around each nostril
        const alarRim = Math.exp(-(Math.pow((ax - 0.52) / 0.25, 2) + Math.pow((v.y - 0.24) / 0.15, 2))) * K.clamp(v.z, 0, 1) * (1.0 - nostDepth);
        z += alarRim * 0.0018;

        pos.setXYZ(i, x, y, z);
      }
      pos.needsUpdate = true;
      noseGeo.computeVertexNormals();

      const noseMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#070708'),
        roughness: 0.44,
        metalness: 0.0,
        ior: 1.40,
        specularIntensity: 0.52,
        clearcoat: 0.0,
        envMapIntensity: 0.18,
      });
      noseMat.onBeforeCompile = (sh) => {
        sh.uniforms.uSniff = dogAnimUniforms.uSniff;
        sh.vertexShader = sh.vertexShader
          .replace('#include <common>', '#include <common>\nuniform float uSniff;\nvarying vec3 vNoseLocal;')
          .replace('#include <begin_vertex>', `#include <begin_vertex>
            vNoseLocal = transformed;
            float wingW = smoothstep(0.007, 0.022, abs(transformed.x)) * smoothstep(-0.004, 0.014, transformed.z);
            transformed.x += sign(transformed.x) * wingW * uSniff * 0.0028;
            transformed.y += uSniff * 0.0014 * smoothstep(-0.005, 0.016, transformed.z);
          `);
        sh.fragmentShader = sh.fragmentShader
          .replace('#include <common>', `#include <common>
            varying vec3 vNoseLocal;
            float nHash(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
            float nNoise(vec3 x){
              vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
              return mix(mix(mix(nHash(i+vec3(0,0,0)),nHash(i+vec3(1,0,0)),f.x),mix(nHash(i+vec3(0,1,0)),nHash(i+vec3(1,1,0)),f.x),f.y),
                         mix(mix(nHash(i+vec3(0,0,1)),nHash(i+vec3(1,0,1)),f.x),mix(nHash(i+vec3(0,1,1)),nHash(i+vec3(1,1,1)),f.x),f.y),f.z);
            }`)
          .replace('#include <map_fragment>', `#include <map_fragment>
            float peb = nNoise(vNoseLocal * 640.0);
            float ax = abs(vNoseLocal.x) / 0.0275;
            float ny = vNoseLocal.y / 0.0218;
            float nz = vNoseLocal.z / 0.0210;
            float nostCav = exp(-(pow((ax - 0.46) / 0.16, 2.0) + pow((ny - 0.06) / 0.20, 2.0))) * clamp((nz - 0.06) / 0.42, 0.0, 1.0);
            float nostSlit = exp(-(pow((ax - 0.68) / 0.13, 2.0) + pow((ny + 0.08) / 0.14, 2.0))) * clamp((nz + 0.02) / 0.38, 0.0, 1.0);
            float cav = clamp(nostCav + nostSlit * 0.88, 0.0, 1.0);
            diffuseColor.rgb = vec3(0.011, 0.010, 0.010) * (0.78 + 0.42 * peb);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.0004, 0.0004, 0.0004), cav * 0.99);`)
          .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
            vec3 pG = vec3(
              nNoise(vNoseLocal * 680.0 + vec3(0.35,0,0)) - nNoise(vNoseLocal * 680.0 - vec3(0.35,0,0)),
              nNoise(vNoseLocal * 680.0 + vec3(0,0.35,0)) - nNoise(vNoseLocal * 680.0 - vec3(0,0.35,0)),
              nNoise(vNoseLocal * 680.0 + vec3(0,0,0.35)) - nNoise(vNoseLocal * 680.0 - vec3(0,0,0.35))
            );
            normal = normalize(normal + pG * 0.32);`)
          .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
            float axR = abs(vNoseLocal.x) / 0.0275;
            float nyR = vNoseLocal.y / 0.0218;
            float nzR = vNoseLocal.z / 0.0210;
            float cavR = clamp(exp(-(pow((axR - 0.46) / 0.18, 2.0) + pow((nyR - 0.06) / 0.22, 2.0))) * clamp((nzR - 0.04) / 0.40, 0.0, 1.0), 0.0, 1.0);
            roughnessFactor = mix(0.34 + nNoise(vNoseLocal * 420.0) * 0.16, 0.98, cavR);`)
          .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
            // Kill specular/clearcoat inside deep dark nostril cavities so nostrils stay pitch-dark & crisp!
            float axL = abs(vNoseLocal.x) / 0.0275;
            float nyL = vNoseLocal.y / 0.0218;
            float nzL = vNoseLocal.z / 0.0210;
            float cavL = clamp(exp(-(pow((axL - 0.46) / 0.18, 2.0) + pow((nyL - 0.06) / 0.22, 2.0))) * clamp((nzL - 0.02) / 0.40, 0.0, 1.0)
                             + exp(-(pow((axL - 0.68) / 0.14, 2.0) + pow((nyL + 0.08) / 0.16, 2.0))) * clamp((nzL + 0.04) / 0.36, 0.0, 1.0), 0.0, 1.0);
            reflectedLight.directSpecular *= (1.0 - cavL * 0.96);
            reflectedLight.indirectSpecular *= (1.0 - cavL * 0.96);`);
      };

      const noseHolder = new THREE.Group();
      noseHolder.position.copy(new THREE.Vector3(-0.585, 0.680, -0.015).applyMatrix4(headInv));
      const noseLook = new THREE.Matrix4().lookAt(new THREE.Vector3(0, 0, 0), new THREE.Vector3(1, 0.04, 0).normalize(), new THREE.Vector3(0, 1, 0));
      const noseWorldQ = new THREE.Quaternion().setFromRotationMatrix(noseLook);
      noseHolder.quaternion.copy(headRotInv).multiply(noseWorldQ);
      const sculptedNose = new THREE.Mesh(noseGeo, noseMat);
      sculptedNose.castShadow = true;
      sculptedNose.receiveShadow = true;
      noseHolder.add(sculptedNose);
      headBone.add(noseHolder);
    }

    // Place rigged dog on rug (left third); body angled diagonally (-122 deg) between closed door (-75 deg) and owner (-148 deg)!
    // Wait: local -X rotated by rotY faces (-cos(rotY), 0, sin(rotY)).
    // Door from dog (-0.52, 0.32) to (-1.38, -3.06) -> (-0.86, -3.38) -> dir (-0.25, -0.97) -> rotY = -1.32 rad (-75 deg)
    // Owner from dog (-0.52, 0.32) to (1.28, -1.42) -> (+1.80, -1.74) -> dir (+0.72, -0.69) -> rotY = -2.37 rad (-136 deg)
    // Wait: if dog body faces rotY = -2.18 rad (-125 deg, angled slightly right-back toward owner):
    //   - Turning neck/head LEFT (+50 deg = +0.87 rad) aims straight at the closed door!
    //   - Turning neck/head RIGHT (-15 deg = -0.26 rad) aims straight at the owner's chest!
    //   - AND in P1 (Thumb T21), we can angle camera slightly right-front of the dog so we see a clear 3/4 face + eyes on the left AND owner + halo on the right!
    // Let's verify P1 sightline: if dog is at (-0.55, 0.016, 0.32) and owner is at (1.28, 0.44, -1.42):
    //   - From camera (-0.88, 0.78, 1.52) looking at (0.28, 0.78, -0.58):
    //     Dog is in left foreground, owner is in right background!
    //     If dog's body is at rotY = +2.68 rad (facing (+0.89, 0, +0.44) — toward camera-right!):
    //     Wait: let's check angle from (+0.89, +0.44) to Owner (+0.72, -0.69): that's only 67°!
    //     Let's put the CLOSED DOOR on the LEFT WALL at (-3.02, 0, 0.55) OR keep it on back-left AND check!
    //     Wait: if dog's body faces rotY = -2.55 rad (+214 deg = facing (+0.83, 0, -0.56) = almost straight toward owner on right-back!):
    //     Let's check dot product with camera at (-0.30, 0.78, 1.65): camera is at (+0.25, +1.33) from dog, so we see the dog's RIGHT profile (eye + snout + both ears clearly visible facing RIGHT toward the owner on the sofa!!).
    //     YES!! In T21 ("cão à esquerda encarando silhueta desfocada do dono"), a 3/4-right profile of the dog on the left facing RIGHT toward the owner silhouette on the right is LITERALLY the story thumbnail!!
    //     AND when the dog turns its head +62° LEFT (toward the back-left door at (-1.38, -3.06)) in P3 and then swings -70° RIGHT back onto the owner, BOTH the door AND the owner are 100% physically aligned!!
    dogRoot.position.set(-0.54, 0.016, 0.34);
    const dogBaseYaw = -2.35; // body angled 3/4 right-back toward owner
    dogRoot.rotation.y = dogBaseYaw;
    dogRoot.updateMatrixWorld(true);

    // Helper: rotate a bone cleanly around a WORLD-SPACE axis (relative to dogRoot space!)
    const _parentQ = new THREE.Quaternion();
    const _localAxis = new THREE.Vector3();
    const _dq = new THREE.Quaternion();
    const _yAxis = new THREE.Vector3(0, 1, 0);
    const _zAxis = new THREE.Vector3(0, 0, 1);
    const _xAxis = new THREE.Vector3(1, 0, 0);

    function rotateBoneInDogSpace(boneName, dogAxis, angle) {
      const b = bones[boneName];
      if (!b || Math.abs(angle) < 1e-6) return;
      b.parent.updateMatrixWorld(true);
      // Transform dogAxis from dogRoot space to bone parent's local space
      const worldAxis = dogAxis.clone().applyQuaternion(dogRoot.quaternion).normalize();
      b.parent.getWorldQuaternion(_parentQ);
      _localAxis.copy(worldAxis).applyQuaternion(_parentQ.invert()).normalize();
      _dq.setFromAxisAngle(_localAxis, angle);
      b.quaternion.premultiply(_dq);
    }

    function poseDog({
      headYaw = 0,     // + = turn left (toward door), - = turn right (toward owner/camera-right)
      headPitch = 0,   // + = nose DOWN, - = nose UP (sniffing!)
      headRoll = 0,    // + = tilt head right, - = tilt left
      bodyLean = 0,    // + = lean forward/alert, - = pull back slightly
      tailWag = 0,     // subtle tail alert sway
      tailLift = 0,    // + = alert raised tail
      earL = 0,        // + = swivel forward/alert, - = swivel back toward door
      earR = 0,
      brow = 0.35,
      sniff = 0,
      blink = 0,
      t = 0,
    }) {
      // Reset all bones to bind pose first (deterministic seek for any frame t!)
      for (const k in restQ) {
        bones[k].quaternion.copy(restQ[k]);
      }
      dogRoot.updateMatrixWorld(true);

      // Subtle body posture lean through spine & shoulders
      if (Math.abs(bodyLean) > 1e-4) {
        rotateBoneInDogSpace('ORG-spine006', _zAxis, bodyLean * 0.25);
        rotateBoneInDogSpace('ORG-spine007', _zAxis, bodyLean * 0.30);
        rotateBoneInDogSpace('ORG-spine008', _zAxis, bodyLean * 0.20);
      }

      // Natural anatomical head + neck yaw distributed across thoracic spine, lower neck, upper neck, and skull!
      rotateBoneInDogSpace('ORG-spine007', _yAxis, headYaw * 0.08);
      rotateBoneInDogSpace('ORG-spine008', _yAxis, headYaw * 0.14);
      rotateBoneInDogSpace('ORG-spine009', _yAxis, headYaw * 0.26);
      rotateBoneInDogSpace('ORG-spine010', _yAxis, headYaw * 0.24);
      rotateBoneInDogSpace('ORG-spine011', _yAxis, headYaw * 0.28);

      // Pitch (nose up / down)
      rotateBoneInDogSpace('ORG-spine009', _zAxis, headPitch * 0.32);
      rotateBoneInDogSpace('ORG-spine010', _zAxis, headPitch * 0.28);
      rotateBoneInDogSpace('ORG-spine011', _zAxis, headPitch * 0.40);

      // Curious / alert head roll
      rotateBoneInDogSpace('ORG-spine011', _xAxis, headRoll);

      // Tail alert tension & micro-sway
      rotateBoneInDogSpace('ORG-spine003', _zAxis, -tailLift * 0.45);
      rotateBoneInDogSpace('ORG-spine002', _zAxis, -tailLift * 0.35);
      rotateBoneInDogSpace('ORG-spine003', _yAxis, tailWag * 0.45);
      rotateBoneInDogSpace('ORG-spine002', _yAxis, tailWag * 0.55);
      rotateBoneInDogSpace('ORG-spine001', _yAxis, tailWag * 0.65);

      // Facial + ear uniforms
      dogAnimUniforms.uTime.value = t;
      dogAnimUniforms.uEarSwivelL.value = earL;
      dogAnimUniforms.uEarSwivelR.value = earR;
      dogAnimUniforms.uBrowAlert.value = brow;
      dogAnimUniforms.uSniff.value = sniff;

      // Eyelids (wide open alert at -0.68, closing smoothly to +0.20 on blinks!)
      const lidAngle = K.lerp(-0.68, 0.20, K.clamp(blink, 0, 1));
      eyeL.userData.upperLid.rotation.x = lidAngle;
      eyeR.userData.upperLid.rotation.x = lidAngle;

      dogRoot.updateMatrixWorld(true);
    }

    // Initialize rest pose once to locate head for lighting & light probe
    poseDog({ headYaw: -0.1, t: 0 });
    const dogFocusPt = new THREE.Vector3();
    eyeMidAnchor.getWorldPosition(dogFocusPt);

    // ---------------------------------------------------------------- Lighting (EXACT v1 twilight balance: visible muted walls, cool shadows, localized amber ONLY behind owner!)
    K.sun(S, {
      pos: [5.0, 2.05, 0.95],
      target: [-0.40, 0.50, 0.15],
      color: '#ffc484',
      power: 2.55,
      size: 3.6,
      soft: 0.45,
      mapSize: 2048,
      bias: -0.0003,
      normalBias: 0.014,
    });

    const hemi = new THREE.HemisphereLight('#92a8c2', '#342b24', 0.46);
    scene.add(hemi);

    // Cool twilight sky/window fill from front-left (matches v1's cool slate highlight on dog forehead + makes back plaster wall & door legible!)
    K.spot(S, {
      pos: [-2.25, 2.05, 2.30],
      target: [-0.75, 0.85, -1.25],
      color: '#88acd8',
      power: 16.0,
      angle: 1.28,
      penumbra: 0.95,
      soft: 0.65,
      shadow: false,
    });

    // Sculpted neutral-ivory side-key + crisp corneal catchlight on dog's face (exact v1 balance without orange cast!)
    K.spot(S, {
      pos: [0.95, 1.08, 1.65],
      target: [dogFocusPt.x, dogFocusPt.y, dogFocusPt.z],
      color: '#f4eadc',
      power: 5.4,
      angle: 0.62,
      penumbra: 0.90,
      soft: 0.28,
      mapSize: 1024,
      bias: -0.0003,
      normalBias: 0.010,
    });

    // Warm golden-amber rim light STRICTLY localized behind the owner silhouette (tight cone & finite distance so ZERO orange spill hits the dog in P4!)
    const ownerRim = K.spot(S, {
      pos: [1.72, 1.82, -2.08],
      target: [1.28, 0.78, -1.42],
      color: '#ffa23e',
      power: 21.0,
      angle: 0.62,
      penumbra: 0.90,
      soft: 0.30,
      mapSize: 1024,
      bias: -0.0004,
      normalBias: 0.016,
    });
    ownerRim.distance = 3.2;
    ownerRim.decay = 2.0;

    const lampLight = new THREE.PointLight('#ffa448', 3.6, 3.8, 2.0);
    lampLight.position.set(2.22, 0.98, -1.12);
    scene.add(lampLight);

    // Soft neutral-twilight interior bounce illuminating back plaster wall, framed picture & closed door (never pitch-black, never orange wash!)
    const roomBounce = new THREE.PointLight('#a6aab2', 2.8, 8.2, 1.55);
    roomBounce.position.set(-0.45, 1.55, -1.25);
    scene.add(roomBounce);

    K.skyLight(S, {
      color: '#96a2b0',
      power: 0.58,
      size: 4.4,
      center: [0.1, 0.3, -0.4],
      mapSize: 1024,
      dist: 12,
      spread: 0.85,
    });

    // Baked L2 SH LightProbe + local room PMREM cube reflection (GPU GI)
    // Dim additive amber halo during GI bake so room ambient stays balanced late-afternoon twilight like v1!
    dogRoot.visible = false;
    halo1.visible = false;
    halo2.visible = false;
    ownerRim.intensity = 6.5;
    lampLight.intensity = 2.0;
    scene.environmentIntensity = 0.26;
    const cubeRT = new THREE.WebGLCubeRenderTarget(128, {
      type: THREE.HalfFloatType,
      generateMipmaps: true,
      minFilter: THREE.LinearMipmapLinearFilter,
    });
    const cubeCam = new THREE.CubeCamera(0.12, 20, cubeRT);
    cubeCam.position.set(dogFocusPt.x, dogFocusPt.y, dogFocusPt.z);
    cubeCam.update(renderer, scene);
    const roomLightProbe = await LightProbeGenerator.fromCubeRenderTarget(renderer, cubeRT);
    roomLightProbe.intensity = 0.58;
    scene.add(roomLightProbe);
    const localPmrem = new THREE.PMREMGenerator(renderer);
    const localEnvRT = localPmrem.fromCubemap(cubeRT.texture);
    localPmrem.dispose();
    cubeRT.dispose();
    scene.environment = localEnvRT.texture;
    scene.environmentIntensity = 0.44;
    dogRoot.visible = true;
    halo1.visible = true;
    halo2.visible = true;
    ownerRim.intensity = 21.0;
    lampLight.intensity = 4.0;
    hemi.intensity = 0.22;

    // ---------------------------------------------------------------- Soft Atmospheric Particles (Dust, Gaze Axis, Amber Breath Plume, VOC Sweat)
    const softPuffTex = K.canvasTex(128, 128, (ctx, w, h) => {
      const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      g.addColorStop(0.0, 'rgba(255, 226, 168, 0.95)');
      g.addColorStop(0.32, 'rgba(255, 178, 84, 0.45)');
      g.addColorStop(0.68, 'rgba(232, 126, 38, 0.12)');
      g.addColorStop(1.0, 'rgba(180, 80, 18, 0.00)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    });

    // 1. Ambient dusk dust motes
    const rng = K.rng('cachorro-15s-v2-motes');
    const moteCount = 72;
    const moteGeo = new THREE.BufferGeometry();
    const motePos = new Float32Array(moteCount * 3);
    const moteBase = [];
    for (let i = 0; i < moteCount; i++) {
      const x = rng.range(-1.4, 2.2), y = rng.range(0.35, 1.9), z = rng.range(-2.2, 1.2);
      moteBase.push([x, y, z, rng.range(0, 6.28), rng.range(0.18, 0.48)]);
      motePos[i * 3] = x; motePos[i * 3 + 1] = y; motePos[i * 3 + 2] = z;
    }
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
    scene.add(new THREE.Points(moteGeo, new THREE.PointsMaterial({
      map: softPuffTex, color: '#ffd49c', size: 0.020, transparent: true, opacity: 0.24,
      blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true,
    })));

    // 2. P5 ("no seu corpo"): Subtle luminous golden gaze-axis filament + bokeh orbs connecting dog eye line -> owner chest
    const gazeCount = 48;
    const gazeGeo = new THREE.SphereGeometry(0.0018, 8, 6);
    const gazeMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#ffd078').multiplyScalar(2.4),
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const gazeInst = new THREE.InstancedMesh(gazeGeo, gazeMat, gazeCount);
    gazeInst.frustumCulled = false;
    scene.add(gazeInst);
    const gazeFrac = [];
    for (let i = 0; i < gazeCount; i++) {
      gazeFrac.push({
        u: (i + 0.5) / gazeCount,
        ox: rng.range(-0.04, 0.04),
        oy: rng.range(-0.03, 0.03),
        phase: rng.range(0, 6.28),
        sz: rng.range(0.55, 1.20),
      });
      K.place(gazeInst, i, [0, -10, 0], null, 0.0001);
    }
    gazeInst.instanceMatrix.needsUpdate = true;

    // 3. P6–P7 ("sinais no seu hálito"): Delicate amber breath plume drifting from owner -> dog
    const breathCount = 18;
    const breathWisps = [];
    const breathGroup = new THREE.Group();
    scene.add(breathGroup);
    for (let i = 0; i < breathCount; i++) {
      const mat = new THREE.MeshBasicMaterial({
        map: softPuffTex,
        color: new THREE.Color('#ffc46e').multiplyScalar(1.22),
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        opacity: 0.0,
      });
      const sz = rng.range(0.16, 0.28);
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(sz, sz), mat);
      breathGroup.add(mesh);
      breathWisps.push({
        mesh, mat,
        delay: (i / breathCount) * 2.2,
        spreadX: rng.range(-0.14, 0.10),
        spreadY: rng.range(-0.06, 0.14),
        spreadZ: rng.range(-0.12, 0.12),
        phase: rng.range(0, 6.28),
        baseOp: rng.range(0.075, 0.125),
        baseScale: rng.range(0.85, 1.35),
      });
    }

    // 4. P6–P7 ("e no seu suor ... nariz humano"): Ethereal microscopic amber VOC motes
    const vocCount = 160;
    const vocGeo = new THREE.SphereGeometry(0.0014, 8, 6);
    const vocMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#ffc262').multiplyScalar(2.1),
      transparent: true,
      opacity: 0.62,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const vocInst = new THREE.InstancedMesh(vocGeo, vocMat, vocCount);
    vocInst.frustumCulled = false;
    scene.add(vocInst);
    const vocData = [];
    for (let i = 0; i < vocCount; i++) {
      vocData.push({
        launch: rng.range(9.55, 12.60),
        dur: rng.range(2.1, 3.6),
        ox: ownerChestWorld.x + rng.range(-0.28, 0.24),
        oy: ownerChestWorld.y + rng.range(-0.08, 0.30),
        oz: ownerChestWorld.z + rng.range(-0.14, 0.22),
        arcY: rng.range(0.05, 0.24),
        swirlR: rng.range(0.035, 0.15),
        phase: rng.range(0, 6.28),
        freq: rng.range(1.5, 2.9),
        sz: rng.range(0.45, 1.05),
        endOffX: rng.range(-0.06, 0.10),
        endOffY: rng.range(-0.05, 0.08),
        endOffZ: rng.range(-0.06, 0.09),
      });
      K.place(vocInst, i, [0, -10, 0], null, 0.0001);
    }
    vocInst.instanceMatrix.needsUpdate = true;

    // ---------------------------------------------------------------- Cut Boundaries (strict half-frame boundaries: zero shutter ghosting!)
    // FPS = 30 -> half-frame = (k - 0.5) / 30
    const C1 = 67.5 / 30;   // 2.250 s  (P1 -> P2: "estar em você")
    const C2 = 149.5 / 30;  // 4.983 s  (P2 -> P3: "Ele largou a porta")
    const C3 = 190.5 / 30;  // 6.350 s  (P3 -> P4: "e cravou os olhos")
    const C4 = 226.5 / 30;  // 7.550 s  (P4 -> P5: "no seu corpo")
    const C5 = 281.5 / 30;  // 9.383 s  (P5 -> P6: "sinais no seu hálito e no seu suor")
    const C6 = 364.5 / 30;  // 12.150 s (P6 -> P7: "que escapam ao nariz humano")

    const curEyeWorld = new THREE.Vector3();
    const curNoseWorld = new THREE.Vector3();
    const curEarRWorld = new THREE.Vector3();
    const tmpPos = new THREE.Vector3();
    const tmpTgt = new THREE.Vector3();
    const tmpFocus = new THREE.Vector3();

    const lerp3 = (a, b, u) => [K.lerp(a[0], b[0], u), K.lerp(a[1], b[1], u), K.lerp(a[2], b[2], u)];

    return {
      update(t) {
        // ============================================================ 1. SKELETAL DOG CHOREOGRAPHY (continuous physical action!)
        // Remember dogBaseYaw = -2.35 rad:
        //   headYaw = 0.00  -> looking straight at Owner on Sofa!
        //   headYaw = +1.05 -> looking straight at Closed Door on back-left wall!
        //   headYaw = -0.35 -> angled slightly 3/4 toward front-right camera (great for P1 thumb!)
        let headYaw = 0, headPitch = 0, headRoll = 0, bodyLean = 0, tailWag = 0, tailLift = 0.15;
        let earL = 0, earR = 0, brow = 0.30, sniff = 0;

        if (t < C1) {
          // P1 (0.00–2.25 s): Thumb T21 hero shot — dog in crisp 3/4 front-right view on left (BOTH eyes + dark muzzle + cool-lit crown visible, matching v1_t1.jpg!),
          // then tenses neck & turns subtly toward owner on "sente" (1.44 s)!
          const u = K.seg(t, 0.0, C1);
          const uSente = K.seg(t, 1.30, C1, K.ease.inOut);
          headYaw = K.lerp(-0.90, -0.50, uSente) + Math.sin(t * 1.1) * 0.02;
          headPitch = K.lerp(0.03, -0.04, uSente) + Math.sin(t * 0.9) * 0.012;
          headRoll = K.lerp(0.03, -0.02, uSente);
          bodyLean = K.lerp(0.0, 0.08, uSente);
          earL = K.lerp(0.10, 0.45, uSente);
          earR = K.lerp(-0.12, 0.58, uSente);
          brow = K.lerp(0.35, 0.68, uSente);
          tailLift = 0.15 + 0.15 * u;
          tailWag = Math.sin(t * 1.8) * 0.04;
        } else if (t < C2) {
          // P2 (2.25–4.98 s): OTS behind dog looking at owner + halo; ears swivel sharply on "você" (2.80 s)
          // and head/neck begins pivoting from door-left toward owner-right during respiro 1!
          const uEarSnap = K.seg(t, 2.75, 3.25, K.ease.out);
          const uPivot = K.seg(t, 3.30, C2, K.ease.inOut);
          headYaw = K.lerp(0.75, 0.22, uPivot);
          headPitch = K.lerp(0.04, -0.06, uPivot);
          headRoll = -0.06 * uPivot;
          bodyLean = K.lerp(-0.04, 0.12, uPivot);
          earL = K.lerp(-0.45, 0.60, uEarSnap) + Math.sin(t * 2.2) * 0.04;
          earR = K.lerp(-0.30, 0.72, uEarSnap);
          brow = 0.45 + 0.35 * uPivot;
          tailLift = 0.25 + 0.20 * uPivot;
          tailWag = Math.sin(t * 1.4) * 0.025;
        } else if (t < C3) {
          // P3 (4.98–6.35 s): "Ele largou a porta" — BIG unmistakable ~65° skeletal head+neck turn!
          // Starts looking straight at closed door (+0.98 rad), then swings cleanly across to owner (-0.05 rad)!
          const uTurn = K.seg(t, 5.14, 6.22, K.ease.inOut);
          headYaw = K.lerp(0.98, -0.06, uTurn);
          headPitch = -0.06 * Math.sin(uTurn * Math.PI) - 0.03 * uTurn;
          headRoll = 0.10 * Math.sin(uTurn * Math.PI);
          bodyLean = K.lerp(-0.06, 0.16, uTurn);
          earL = K.lerp(-0.48, 0.62, K.seg(t, 5.10, 5.75, K.ease.out));
          earR = K.lerp(-0.55, 0.68, K.seg(t, 5.15, 5.85, K.ease.out));
          brow = K.lerp(0.35, 0.85, uTurn);
          tailLift = 0.35 + 0.15 * uTurn;
          tailWag = 0.0; // rigid alert stillness in tail
        } else if (t < C4) {
          // P4 (6.35–7.55 s): ECU "e cravou os olhos" — locked staring right into camera/owner axis!
          const uLock = K.seg(t, C3, C4, K.ease.out);
          headYaw = K.lerp(-0.04, 0.02, uLock);
          headPitch = K.lerp(-0.02, 0.09, uLock); // slight lowered predator/guardian focus brow!
          headRoll = K.lerp(0.03, -0.02, uLock);
          bodyLean = K.lerp(0.14, 0.22, uLock);
          earL = 0.65 + 0.15 * uLock;
          earR = 0.68 + 0.15 * uLock;
          brow = 0.82 + 0.22 * uLock;
          tailLift = 0.45;
        } else if (t < C5) {
          // P5 (7.55–9.38 s): MS-Low reverse axis onto owner's chest ("no seu corpo. Ele capta")
          const u = K.seg(t, C4, C5, K.ease.inOut);
          headYaw = 0.00 + Math.sin(t * 0.9) * 0.015;
          headPitch = K.lerp(0.06, -0.04, u); // begins raising muzzle slightly as scent registers
          bodyLean = K.lerp(0.20, 0.24, u);
          earL = 0.72;
          earR = 0.72;
          brow = 0.88;
          tailLift = 0.45;
        } else if (t < C6) {
          // P6 (9.38–12.15 s): MWS two-shot ("sinais no seu hálito e no seu suor")
          // Dog visibly raises head & stretches neck forward tracking the amber scent stream!
          const uLift = K.seg(t, 9.65, 11.95, K.ease.inOut);
          const uSniffStart = K.seg(t, 10.6, 12.0, K.ease.out);
          headYaw = K.lerp(0.02, -0.08, uLift);
          headPitch = K.lerp(0.02, -0.26, uLift) + Math.sin(t * 4.5) * 0.018 * uSniffStart; // nose lifts clearly into air!
          headRoll = Math.sin(t * 1.4) * 0.04;
          bodyLean = K.lerp(0.18, 0.30, uLift);
          earL = 0.62 + 0.12 * Math.sin(t * 2.5);
          earR = 0.68 - 0.08 * Math.sin(t * 2.1);
          brow = 0.75;
          sniff = uSniffStart * (0.45 + 0.45 * Math.sin(t * 6.5));
          tailLift = 0.40;
        } else {
          // P7 (12.15–15.00 s): Macro wet nose ("que escapam ao nariz humano." + Respiro 2)
          // Active double sniff with clear muzzle tilt + nostril flare + calm blink at 13.95 s!
          const u = K.seg(t, C6, 15.0, K.ease.inOut);
          const sniffPulse1 = Math.exp(-Math.pow((t - 12.72) / 0.16, 2));
          const sniffPulse2 = Math.exp(-Math.pow((t - 13.06) / 0.15, 2));
          const sniffPulse3 = Math.exp(-Math.pow((t - 14.32) / 0.22, 2)) * 0.65;
          const activeSniff = Math.min(1, sniffPulse1 + sniffPulse2 + sniffPulse3 + 0.18 * (0.5 + 0.5 * Math.sin(t * 5.2)));

          headYaw = K.lerp(-0.84, -0.94, u) + Math.sin(t * 1.5) * 0.018;
          headPitch = -0.10 - 0.065 * (sniffPulse1 + sniffPulse2 * 0.85) + Math.sin(t * 1.2) * 0.014;
          headRoll = K.lerp(-0.03, 0.04, u);
          bodyLean = 0.22 - 0.03 * u;
          earL = 0.66 + 0.14 * sniffPulse1;
          earR = 0.70 + 0.14 * sniffPulse2;
          brow = 0.72 + 0.18 * (sniffPulse1 + sniffPulse2);
          sniff = activeSniff;
          tailLift = 0.38;
        }

        // Natural soft blinks (never during P4 "cravou os olhos"!)
        const blink = Math.min(1,
          Math.exp(-Math.pow((t - 1.85) / 0.07, 2)) +
          Math.exp(-Math.pow((t - 10.95) / 0.07, 2)) +
          Math.exp(-Math.pow((t - 13.95) / 0.08, 2))
        );

        poseDog({ headYaw, headPitch, headRoll, bodyLean, tailWag, tailLift, earL, earR, brow, sniff, blink, t });

        // Update world anchors from live animated head bone!
        eyeMidAnchor.getWorldPosition(curEyeWorld);
        noseAnchor.getWorldPosition(curNoseWorld);
        curEarRWorld.copy(curEyeWorld).add(new THREE.Vector3(-0.08, 0.13, 0.05));

        // ============================================================ 2. OWNER & HALO ANIMATION
        owner.position.y = 0.44 + Math.sin(t * 1.45) * 0.0045;
        upperBody.rotation.x = -0.11 + Math.sin(t * 1.45) * 0.012;
        headGroup.rotation.x = 0.24 + Math.sin(t * 0.72 + 1.0) * 0.012;

        const haloBeat1 = Math.exp(-Math.pow((t - 3.10) / 1.30, 2));
        const haloBeat2 = Math.exp(-Math.pow((t - 11.40) / 1.85, 2));
        haloMat1.opacity = 0.64 + 0.26 * haloBeat1 + 0.15 * haloBeat2 + Math.sin(t * 1.1) * 0.03;
        haloMat2.opacity = 0.32 + 0.14 * haloBeat1 + 0.08 * haloBeat2;
        ownerRim.intensity = 20.5 + 8.0 * haloBeat1 + 4.5 * haloBeat2;

        // ============================================================ 3. ATMOSPHERIC EFFECTS (Dust, Gaze Axis, Breath Plume, VOC)
        const pArr = moteGeo.attributes.position.array;
        for (let i = 0; i < moteCount; i++) {
          const b = moteBase[i];
          pArr[i * 3] = b[0] + Math.sin(t * b[4] + b[3]) * 0.038;
          pArr[i * 3 + 1] = b[1] + Math.cos(t * b[4] * 0.8 + b[3]) * 0.025 + t * 0.005;
          pArr[i * 3 + 2] = b[2] + Math.sin(t * b[4] * 0.6 + b[3] * 1.7) * 0.025;
        }
        moteGeo.attributes.position.needsUpdate = true;

        // P5 ("no seu corpo", 7.55–9.38 s): subtle golden 3D gaze-axis glints connecting dog eye -> owner chest (u in 0.38..0.98 for silky optical bokeh)
        const gazeAlpha = K.seg(t, C4, C4 + 0.35, K.ease.out) * (1.0 - K.seg(t, C5 - 0.30, C5, K.ease.in));
        gazeInst.visible = gazeAlpha > 0.001;
        gazeMat.opacity = gazeAlpha * 0.72;
        if (gazeInst.visible) {
          for (let i = 0; i < gazeCount; i++) {
            const g = gazeFrac[i];
            const rawU = (g.u + (t - C4) * 0.28) % 1.0;
            const u = K.lerp(0.38, 0.98, rawU);
            const px = K.lerp(curEyeWorld.x, ownerChestWorld.x, u) + g.ox + Math.sin(t * 2.2 + g.phase) * 0.018;
            const py = K.lerp(curEyeWorld.y, ownerChestWorld.y + 0.04, u) + g.oy + Math.cos(t * 1.9 + g.phase) * 0.014;
            const pz = K.lerp(curEyeWorld.z, ownerChestWorld.z, u);
            const env = Math.sin(rawU * Math.PI);
            K.place(gazeInst, i, [px, py, pz], null, Math.max(0.0001, g.sz * env));
          }
          gazeInst.instanceMatrix.needsUpdate = true;
        }

        // P6–P7 ("sinais no seu hálito", t >= 9.45 s): amber breath plume
        for (let i = 0; i < breathCount; i++) {
          const w = breathWisps[i];
          const age = t - (9.45 + w.delay);
          if (age <= 0 || age > 4.8) {
            w.mat.opacity = 0;
            continue;
          }
          const u = K.clamp(age / 4.2, 0, 1);
          const env = Math.sin(u * Math.PI);
          w.mat.opacity = w.baseOp * env * (0.78 + 0.22 * K.seg(t, 9.6, 10.4, K.ease.out));
          const px = K.lerp(ownerMouthWorld.x, curNoseWorld.x + 0.04, K.ease.out(u) * 0.94) + w.spreadX * (0.4 + u * 1.7) + Math.sin(t * 1.3 + w.phase) * 0.06;
          const py = K.lerp(ownerMouthWorld.y, curNoseWorld.y + 0.02, u * 0.86) + w.spreadY * (0.3 + u * 1.3) + Math.sin(u * Math.PI) * 0.11;
          const pz = K.lerp(ownerMouthWorld.z, curNoseWorld.z + 0.02, K.ease.out(u) * 0.94) + w.spreadZ * (0.4 + u * 1.5);
          w.mesh.position.set(px, py, pz);
          w.mesh.scale.setScalar(w.baseScale * (0.60 + u * 1.45));
        }

        // P6–P7 ("e no seu suor ... nariz humano", t >= 9.65 s): 3D luminous amber VOC particles
        const vocEnv = K.seg(t, 9.65, 10.55, K.ease.out);
        vocInst.visible = vocEnv > 0.001;
        if (vocInst.visible) {
          for (let i = 0; i < vocCount; i++) {
            const d = vocData[i];
            const age = t - d.launch;
            if (age <= 0) {
              K.place(vocInst, i, [0, -10, 0], null, 0.0001);
              continue;
            }
            const u = K.clamp(age / d.dur, 0, 1.15);
            const ue = K.ease.inOut(Math.min(1, u));
            const tx = curNoseWorld.x + d.endOffX;
            const ty = curNoseWorld.y + d.endOffY;
            const tz = curNoseWorld.z + d.endOffZ;
            const swirl = Math.sin(Math.min(1, u) * Math.PI) * d.swirlR;
            const px = K.lerp(d.ox, tx, ue) + Math.sin(t * d.freq + d.phase) * swirl;
            const py = K.lerp(d.oy, ty, ue) + Math.sin(Math.min(1, u) * Math.PI) * d.arcY + Math.cos(t * d.freq * 0.8 + d.phase) * swirl * 0.6;
            const pz = K.lerp(d.oz, tz, ue) + Math.cos(t * d.freq * 0.7 + d.phase) * swirl;
            const env = Math.sin(K.clamp(u, 0, 1) * Math.PI * 0.88) * vocEnv;
            K.place(vocInst, i, [px, py, pz], null, Math.max(0.0001, d.sz * env));
          }
          vocInst.instanceMatrix.needsUpdate = true;
        }

        // ============================================================ 4. 7-SHOT CINEMATOGRAPHY (Hard cuts on half-frame boundaries!)
        let camPos, camTgt, fov, aperture, focusPt;
        const ex = curEyeWorld.x, ey = curEyeWorld.y, ez = curEyeWorld.z;
        const nx = curNoseWorld.x, ny = curNoseWorld.y, nz = curNoseWorld.z;

        if (t < C1) {
          // P1 (0.00–2.25 s): MCU Thumb T21 — Dog full 3/4 face (eyes + dark mask + ears + chest) in left third matching v1_t1.jpg, owner + amber halo + warm table lamp in bokeh on right!
          const u = K.seg(t, 0.0, C1, K.ease.inOut);
          camPos = lerp3([0.08, 0.77, 1.44], [0.16, 0.76, 1.30], u);
          camTgt = lerp3([0.36, 0.75, -0.58], [0.44, 0.75, -0.66], u);
          fov = K.lerp(40, 38, u);
          aperture = 0.025;
          focusPt = [ex, ey, ez];
        } else if (t < C2) {
          // P2 (2.25–4.98 s): OTS — Dog's right shoulder & ear occupy ONLY left edge (~22% frame); owner silhouette + amber halo completely clear in right-center!
          const u = K.seg(t, C1, C2, K.ease.inOut);
          camPos = lerp3([-0.50, 0.94, 0.78], [-0.34, 0.92, 0.64], u);
          camTgt = lerp3([1.04, 0.91, -1.24], [1.20, 0.91, -1.36], u);
          fov = K.lerp(41, 39, u);
          aperture = 0.032;
          const rackToDog = K.seg(t, 3.45, 4.45, K.ease.inOut);
          tmpFocus.set(0.42, 0.88, -0.58).lerp(curEarRWorld, rackToDog * 0.90);
          focusPt = [tmpFocus.x, tmpFocus.y, tmpFocus.z];
        } else if (t < C3) {
          // P3 (4.98–6.35 s): MS "Ele largou a porta" — Closed door clearly visible behind left, dog swings head ~65° to right!
          const u = K.seg(t, C2, C3, K.ease.inOut);
          camPos = lerp3([0.38, 0.78, 1.25], [0.46, 0.76, 1.12], u);
          camTgt = lerp3([-0.74, 0.74, -0.78], [-0.52, 0.72, -0.35], u);
          fov = K.lerp(40, 38, u);
          aperture = 0.015;
          focusPt = [ex, ey, ez];
        } else if (t < C4) {
          // P4 (6.35–7.55 s): ECU "e cravou os olhos" — Tight frontal-3/4 lock on wide-open gleaming Snell refractive eyes!
          const u = K.seg(t, C3, C4, K.ease.out);
          camPos = lerp3([0.52, 0.74, -0.44], [0.38, 0.73, -0.32], u);
          camTgt = lerp3([ex - 0.01, ey - 0.01, ez], [ex, ey - 0.01, ez], u);
          fov = K.lerp(33, 29.5, u);
          aperture = 0.016;
          focusPt = [ex, ey, ez];
        } else if (t < C5) {
          // P5 (7.55–9.38 s): MS-Low reverse axis ("no seu corpo. Ele capta") — clean view along dog's gaze axis with glowing focus line -> owner silhouette in creamy soft bokeh!
          const u = K.seg(t, C4, C5, K.ease.inOut);
          camPos = lerp3([0.04, 0.80, -0.08], [0.24, 0.82, -0.32], u);
          camTgt = lerp3([ownerChestWorld.x - 0.04, ownerChestWorld.y + 0.08, ownerChestWorld.z], [ownerChestWorld.x, ownerChestWorld.y + 0.06, ownerChestWorld.z], u);
          fov = K.lerp(42, 38, u);
          aperture = 0.036;
          // Focus lands closer on the golden gaze-axis particles so backlit owner silhouette stays dreamily out of focus!
          tmpFocus.set(curEyeWorld.x, curEyeWorld.y, curEyeWorld.z).lerp(ownerChestWorld, 0.44 + 0.12 * u);
          focusPt = [tmpFocus.x, tmpFocus.y, tmpFocus.z];
        } else if (t < C6) {
          // P6 (9.38–12.15 s): MWS lateral two-shot ("sinais no seu hálito e no seu suor") — owner silhouette softly defocused on right, dog razor-sharp on left, amber stream crossing!
          const u = K.seg(t, C5, C6, K.ease.inOut);
          camPos = lerp3([0.78, 0.90, 1.98], [0.42, 0.84, 1.84], u);
          camTgt = lerp3([0.38, 0.78, -0.45], [0.18, 0.76, -0.32], u);
          fov = K.lerp(36, 35, u);
          aperture = 0.028;
          tmpFocus.set(curNoseWorld.x + 0.20, curNoseWorld.y + 0.04, curNoseWorld.z - 0.20).lerp(curNoseWorld, K.seg(t, 10.0, C6, K.ease.inOut));
          focusPt = [tmpFocus.x, tmpFocus.y, tmpFocus.z];
        } else {
          // P7 (12.15–15.00 s): Macro 3/4 front-side — ENTIRE snout, wet sculpted nostrils & cleanly closed mouth comfortably framed in left third + FULL owner silhouette in golden bokeh on right!
          const u = K.seg(t, C6, 15.0, K.ease.inOut);
          camPos = lerp3([nx + 0.22, ny + 0.025, nz + 0.64], [nx + 0.26, ny + 0.030, nz + 0.58], u);
          camTgt = lerp3([nx + 0.18, ny - 0.005, nz - 0.18], [nx + 0.21, ny - 0.005, nz - 0.22], u);
          fov = K.lerp(39, 37, u);
          aperture = 0.019;
          focusPt = [nx, ny, nz];
        }

        // Subtle organic handheld operator breathing (never freezes any shot!)
        const swayX = Math.sin(t * 0.95) * 0.0055 + Math.cos(t * 1.68) * 0.0022;
        const swayY = Math.cos(t * 0.74) * 0.0048 + Math.sin(t * 1.42) * 0.0018;
        const roll = Math.sin(t * 0.62) * 0.0032;

        K.look(S.camera, [camPos[0] + swayX, camPos[1] + swayY, camPos[2]], camTgt, fov, roll);
        K.focus(S.camera, focusPt, aperture);

        // Billboard halo & breath wisps cleanly toward active camera
        halo1.lookAt(S.camera.position);
        halo2.lookAt(S.camera.position);
        for (let i = 0; i < breathCount; i++) {
          if (breathWisps[i].mat.opacity > 0.001) breathWisps[i].mesh.lookAt(S.camera.position);
        }
      },
    };
  },
};
