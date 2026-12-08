// scene.js — Round 3: Photorealistic late-afternoon living room + alert dog close-up -> owner silhouette reveal
// Reuses stage.js accumulation rendering (true optical DoF, soft area shadows, dome AO, GTAO, HDR bloom, AgX, grain).
window.STYLE = {
  id: 'fotorreal-codigo-cao',
  name: 'Fotorreal em Código — Cão e Dono (Fim de Tarde)',
  duration: 8.0,
  render: {
    samples: 96,
    fps: 30,
    shutter: 0.5,
    fov: 38,
    near: 0.08,
    far: 35,
    tone: 'agx',
    exposure: 1.16,
    bloom: 0.22,
    bloomThreshold: 0.92,
    bloomRadius: 1.2,
    vignette: 0.26,
    grain: 0.018,
    ca: 0.0014,
    saturation: 0.96,
    contrast: 1.04,
    lift: 0.006,
    shadows: true,
    ssao: 0.30,
    ssaoRadius: 0.16,
    ssaoBias: 0.022,
    ssgi: 0.75,
    ssgiRadius: 0.78,
    ssgiBounce: 0.48,
    vogelBokeh: true,
    cocPolish: 1.35,
    background: '#0b0908',
  },

  async build(S) {
    const { THREE, K, scene, renderer } = S;
    const { GLTFLoader, DRACOLoader, HDRLoader, LightProbeGenerator } = window.LOADERS;

    // ---------------------------------------------------------------- loaders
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
    scene.fog = new THREE.FogExp2('#14100d', 0.032);

    // ---------------------------------------------------------------- PBR Textures (Poly Haven CC0)
    const [
      woodDiff, woodNor, woodRough, woodAo,
      rugDiff, rugNor, rugRough, rugAo,
      wallDiff, wallNor, wallRough, wallAo,
      sofaFabDiff, sofaFabNor, sofaFabRough, sofaFabAo,
      dogNor, dogRough,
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
      loadTex('./assets/dog_nor.jpg', false, [1, 1]),
      loadTex('./assets/dog_rough.jpg', false, [1, 1]),
    ]);

    dogNor.flipY = false; dogNor.wrapS = dogNor.wrapT = THREE.ClampToEdgeWrapping;
    dogRough.flipY = false; dogRough.wrapS = dogRough.wrapT = THREE.ClampToEdgeWrapping;

    const ensureUV2 = (geo) => {
      if (geo.attributes.uv && !geo.attributes.uv2) geo.setAttribute('uv2', geo.attributes.uv);
      return geo;
    };

    // ---------------------------------------------------------------- Room Architecture (meters, beveled)
    const room = new THREE.Group();
    scene.add(room);

    // Rich dark oiled-walnut hardwood floor (no blown-out grazing Fresnel glare!)
    const floorMat = new THREE.MeshPhysicalMaterial({
      map: woodDiff, normalMap: woodNor, normalScale: new THREE.Vector2(0.95, 0.95),
      roughnessMap: woodRough, roughness: 1.0, aoMap: woodAo, aoMapIntensity: 0.95,
      color: new THREE.Color('#6a4c34'), envMapIntensity: 0.16,
      specularIntensity: 0.35, clearcoat: 0.0,
    });
    const floor = new THREE.Mesh(ensureUV2(new THREE.PlaneGeometry(8.8, 8.8)), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    room.add(floor);

    // Woven living-room rug (beveled wool boucle, grounded natural tone)
    const rugMat = new THREE.MeshPhysicalMaterial({
      map: rugDiff, normalMap: rugNor, normalScale: new THREE.Vector2(1.2, 1.2),
      roughnessMap: rugRough, roughness: 0.97, aoMap: rugAo, aoMapIntensity: 0.95,
      color: new THREE.Color('#7a6e60'), envMapIntensity: 0.22,
      sheen: 0.30, sheenRoughness: 0.88, sheenColor: new THREE.Color('#a89782'),
    });
    const rug = new THREE.Mesh(ensureUV2(K.roundedBox(3.5, 0.016, 2.65, 0.007, 4)), rugMat);
    rug.position.set(0.25, 0.008, -0.30);
    rug.receiveShadow = true;
    rug.castShadow = true;
    room.add(rug);

    // Plaster walls (warm twilight muted taupe — visible plaster grain, never pitch-black!)
    const wallMat = new THREE.MeshPhysicalMaterial({
      map: wallDiff, normalMap: wallNor, normalScale: new THREE.Vector2(0.7, 0.7),
      roughnessMap: wallRough, roughness: 0.95, aoMap: wallAo, aoMapIntensity: 0.85,
      color: new THREE.Color('#6e655c'), envMapIntensity: 0.24,
    });
    const backWall = new THREE.Mesh(ensureUV2(new THREE.BoxGeometry(8.8, 3.2, 0.15)), wallMat);
    backWall.position.set(0, 1.6, -3.15); backWall.receiveShadow = true; room.add(backWall);

    const leftWall = new THREE.Mesh(ensureUV2(new THREE.BoxGeometry(0.15, 3.2, 8.8)), wallMat);
    leftWall.position.set(-3.1, 1.6, 0.5); leftWall.receiveShadow = true; room.add(leftWall);

    const rightWall = new THREE.Mesh(ensureUV2(new THREE.BoxGeometry(0.18, 3.2, 8.8)), wallMat);
    rightWall.position.set(3.4, 1.6, 0.5); rightWall.receiveShadow = true; room.add(rightWall);

    const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(8.8, 8.8), new THREE.MeshStandardMaterial({ color: '#4d4640', roughness: 0.96 }));
    ceiling.rotation.x = Math.PI / 2; ceiling.position.y = 3.15; room.add(ceiling);

    // Baseboards (chamfered dark oak)
    const trimMat = new THREE.MeshPhysicalMaterial({ color: '#2c1f17', roughness: 0.68, envMapIntensity: 0.25 });
    const bbBack = new THREE.Mesh(K.roundedBox(8.4, 0.11, 0.028, 0.005, 3), trimMat);
    bbBack.position.set(0, 0.055, -3.06); bbBack.receiveShadow = true; bbBack.castShadow = true; room.add(bbBack);
    const bbLeft = new THREE.Mesh(K.roundedBox(0.028, 0.11, 8.4, 0.005, 3), trimMat);
    bbLeft.position.set(-3.01, 0.055, 0.5); bbLeft.receiveShadow = true; bbLeft.castShadow = true; room.add(bbLeft);
    const bbRight = new THREE.Mesh(K.roundedBox(0.028, 0.11, 8.4, 0.005, 3), trimMat);
    bbRight.position.set(3.30, 0.055, 0.5); bbRight.receiveShadow = true; room.add(bbRight);

    // Subtle closed door in dim far-left background (echoes beat 3 "Ele largou a porta")
    const doorGroup = new THREE.Group();
    doorGroup.position.set(-1.50, 0, -3.06);
    const doorWood = new THREE.MeshPhysicalMaterial({ color: '#3f2d20', roughness: 0.74, normalMap: woodNor, normalScale: new THREE.Vector2(0.4, 0.4), envMapIntensity: 0.25 });
    const doorFrame = new THREE.Mesh(K.roundedBox(0.98, 2.18, 0.06, 0.008, 3), trimMat);
    doorFrame.position.set(0, 1.09, 0); doorFrame.receiveShadow = true; doorGroup.add(doorFrame);
    const doorLeaf = new THREE.Mesh(K.roundedBox(0.84, 2.08, 0.045, 0.005, 3), doorWood);
    doorLeaf.position.set(0, 1.04, 0.015); doorLeaf.receiveShadow = true; doorGroup.add(doorLeaf);
    // Subtle recessed door panels
    for (const py of [0.62, 1.48]) {
      const pan = new THREE.Mesh(K.roundedBox(0.62, 0.68, 0.014, 0.004, 2), new THREE.MeshPhysicalMaterial({ color: '#35251a', roughness: 0.78 }));
      pan.position.set(0, py, 0.036); pan.receiveShadow = true; doorGroup.add(pan);
    }
    const doorKnob = new THREE.Mesh(new THREE.SphereGeometry(0.026, 16, 12), new THREE.MeshStandardMaterial({ color: '#6b5636', metalness: 0.42, roughness: 0.58 }));
    doorKnob.position.set(0.31, 0.98, 0.054); doorGroup.add(doorKnob);
    room.add(doorGroup);

    // Subtle framed artwork on back wall
    const picFrame = new THREE.Mesh(K.roundedBox(0.76, 0.54, 0.028, 0.006, 3), trimMat);
    picFrame.position.set(0.18, 1.82, -3.05); picFrame.castShadow = true; picFrame.receiveShadow = true; room.add(picFrame);
    const picCanvas = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.44), new THREE.MeshStandardMaterial({ color: '#3b352f', roughness: 0.88 }));
    picCanvas.position.set(0.18, 1.82, -3.034); room.add(picCanvas);

    // Soft sheer draped curtain on the far right wall (softly backlit by late-afternoon sun)
    const curtainMat = new THREE.MeshPhysicalMaterial({
      color: '#d4bca2', emissive: new THREE.Color('#ffaa58'), emissiveIntensity: 0.22,
      roughness: 0.94, sheen: 0.4, sheenColor: new THREE.Color('#ffd4a0'),
    });
    for (let i = 0; i < 6; i++) {
      const fold = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.075, 2.75, 16), curtainMat);
      fold.position.set(3.26, 1.42, -0.55 + i * 0.14);
      fold.scale.set(0.6, 1.0, 1.15);
      fold.castShadow = true; fold.receiveShadow = true;
      room.add(fold);
    }

    // ---------------------------------------------------------------- Poly Haven CC0 Furniture
    const [sofaGLTF, tableGLTF, plantGLTF, dogGLTF] = await Promise.all([
      loadGLTF('./assets/models/sofa_02/sofa_02_2k.gltf'),
      loadGLTF('./assets/models/side_table_01/side_table_01_2k.gltf'),
      loadGLTF('./assets/models/potted_plant_02/potted_plant_02_2k.gltf'),
      loadGLTF('./assets/dog.glb'),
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

    // Sofa (right-background)
    const sofa = sofaGLTF.scene;
    prepShadows(sofa, 0.35);
    const sofaBox0 = new THREE.Box3().setFromObject(sofa);
    sofa.position.set(1.00, -sofaBox0.min.y, -1.78);
    sofa.rotation.y = -0.28;
    room.add(sofa);

    // Warm muted woven cushion tucked softly at left corner of sofa
    const cushionMat = new THREE.MeshPhysicalMaterial({
      map: sofaFabDiff, normalMap: sofaFabNor, normalScale: new THREE.Vector2(0.8, 0.8),
      roughnessMap: sofaFabRough, roughness: 0.92, aoMap: sofaFabAo, aoMapIntensity: 0.85,
      color: new THREE.Color('#786c60'), envMapIntensity: 0.25, sheen: 0.3, sheenRoughness: 0.82,
    });
    const cushion = new THREE.Mesh(ensureUV2(K.roundedBox(0.34, 0.32, 0.11, 0.052, 6)), cushionMat);
    cushion.position.set(0.36, 0.56, -1.62);
    cushion.rotation.set(-0.22, -0.14, 0.16);
    cushion.castShadow = true; cushion.receiveShadow = true;
    room.add(cushion);

    // Side table + warm practical table lamp
    const sideTable = tableGLTF.scene;
    prepShadows(sideTable, 0.35);
    const stBox = new THREE.Box3().setFromObject(sideTable);
    sideTable.position.set(2.24, -stBox.min.y, -1.58);
    room.add(sideTable);

    const lampGroup = new THREE.Group();
    lampGroup.position.set(2.24, stBox.max.y - stBox.min.y, -1.58);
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

    // Potted plant (far left)
    const plant = plantGLTF.scene;
    prepShadows(plant, 0.32);
    const plBox = new THREE.Box3().setFromObject(plant);
    plant.position.set(-2.15, -plBox.min.y, -2.05);
    plant.scale.setScalar(1.08);
    room.add(plant);

    // ---------------------------------------------------------------- Owner Silhouette (natural human proportions, faceless, seated)
    const owner = new THREE.Group();
    owner.position.set(1.04, 0.44, -1.72);
    owner.rotation.y = -0.28;
    room.add(owner);

    const silMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#131112'),
      roughness: 0.91,
      metalness: 0.0,
      envMapIntensity: 0.18,
      sheen: 0.42,
      sheenRoughness: 0.65,
      sheenColor: new THREE.Color('#ffb868'),
    });

    const addPart = (parent, geo, pos, rot = [0, 0, 0], scl = [1, 1, 1]) => {
      const m = new THREE.Mesh(geo, silMat);
      m.position.set(...pos); m.rotation.set(...rot); m.scale.set(...scl);
      m.castShadow = true; m.receiveShadow = true;
      parent.add(m);
      return m;
    };

    const upperBody = new THREE.Group();
    upperBody.position.set(0, 0.0, -0.02);
    upperBody.rotation.x = -0.06;
    owner.add(upperBody);

    // Pelvis & relaxed seated sweater torso
    addPart(upperBody, new THREE.SphereGeometry(0.18, 24, 18), [0, 0.08, 0.04], [0, 0, 0], [1.12, 0.65, 0.95]);
    addPart(upperBody, new THREE.CapsuleGeometry(0.165, 0.30, 16, 24), [0, 0.29, -0.01], [0.05, 0, 0], [1.14, 1.0, 0.74]);
    // Natural human sloping shoulders (blended smoothly into sweater neckline)
    addPart(upperBody, new THREE.SphereGeometry(0.155, 28, 20), [0, 0.45, -0.01], [0, 0, 0], [1.50, 0.60, 0.76]);
    // Sweater collar / trapezius (relaxed natural hoodie/crewneck transition so bokeh never thins the neck)
    addPart(upperBody, new THREE.CylinderGeometry(0.095, 0.175, 0.14, 24), [0, 0.50, 0.0], [0.08, 0, 0]);
    // Natural proportional neck nestled into collar
    addPart(upperBody, new THREE.CylinderGeometry(0.078, 0.092, 0.08, 20), [0, 0.57, 0.012], [0.14, 0, 0]);

    // Natural real-scale human head seated comfortably on shoulders (faceless silhouette with soft hair contour)
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.67, 0.032);
    headGroup.rotation.set(0.18, -0.14, 0.03);
    upperBody.add(headGroup);
    addPart(headGroup, new THREE.SphereGeometry(0.132, 28, 22), [0, 0.015, -0.008], [0, 0, 0], [0.92, 1.06, 1.04]);
    addPart(headGroup, new THREE.SphereGeometry(0.128, 22, 16), [0, 0.034, -0.026], [0, 0, 0], [0.98, 0.96, 1.04]);
    addPart(headGroup, new THREE.SphereGeometry(0.092, 22, 16), [0, -0.062, 0.024], [0, 0, 0], [0.88, 0.88, 0.94]);

    // Natural relaxed arms along torso into lap
    addPart(upperBody, new THREE.CapsuleGeometry(0.056, 0.25, 12, 18), [-0.20, 0.30, 0.02], [0.22, 0, -0.12]);
    addPart(upperBody, new THREE.CapsuleGeometry(0.056, 0.25, 12, 18), [0.20, 0.30, 0.02], [0.22, 0, 0.12]);
    addPart(upperBody, new THREE.CapsuleGeometry(0.046, 0.23, 10, 16), [-0.14, 0.14, 0.18], [1.28, 0.40, -0.32]);
    addPart(upperBody, new THREE.CapsuleGeometry(0.046, 0.23, 10, 16), [0.14, 0.14, 0.18], [1.28, -0.40, 0.32]);

    // Seated thighs + lower legs grounded cleanly on rug
    addPart(owner, new THREE.CapsuleGeometry(0.088, 0.34, 12, 18), [-0.105, 0.05, 0.19], [Math.PI / 2 - 0.04, 0.10, 0]);
    addPart(owner, new THREE.CapsuleGeometry(0.088, 0.34, 12, 18), [0.105, 0.05, 0.19], [Math.PI / 2 - 0.04, -0.10, 0]);
    addPart(owner, new THREE.CapsuleGeometry(0.058, 0.36, 10, 16), [-0.13, -0.20, 0.39], [0.06, 0, 0.02]);
    addPart(owner, new THREE.CapsuleGeometry(0.058, 0.36, 10, 16), [0.13, -0.20, 0.39], [0.06, 0, -0.02]);
    addPart(owner, new THREE.CapsuleGeometry(0.042, 0.14, 8, 12), [-0.135, -0.40, 0.44], [Math.PI / 2, 0.12, 0]);
    addPart(owner, new THREE.CapsuleGeometry(0.042, 0.14, 8, 12), [0.135, -0.40, 0.44], [Math.PI / 2, -0.12, 0]);

    // Warm Golden-Amber Halo wrapping the owner's silhouette (soft diffused cinema bloom, golden-amber not harsh red)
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
      map: haloTex, color: new THREE.Color('#ffc46b').multiplyScalar(1.38),
      transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.68,
    });
    const halo1 = new THREE.Mesh(new THREE.PlaneGeometry(1.70, 1.70), haloMat1);
    halo1.position.set(1.06, 1.10, -2.14);
    scene.add(halo1);

    const haloMat2 = new THREE.MeshBasicMaterial({
      map: haloTex, color: new THREE.Color('#ffa03c').multiplyScalar(0.95),
      transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.34,
    });
    const halo2 = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 2.3), haloMat2);
    halo2.position.set(1.12, 1.06, -2.52);
    scene.add(halo2);

    // ---------------------------------------------------------------- The Dog (German Shepherd Dog GLB + Recessed Glossy Canine Eyes + Wet Nose)
    const dogRoot = new THREE.Group();
    scene.add(dogRoot);

    const dogModel = dogGLTF.scene;
    dogModel.updateMatrixWorld(true);
    const rawBox = new THREE.Box3().setFromObject(dogModel);
    const rawSz = rawBox.getSize(new THREE.Vector3());

    let dogMesh = null;
    dogModel.traverse((o) => { if (o.isMesh) dogMesh = o; });

    const targetH = 0.84;
    const dogScale = targetH / rawSz.y;
    dogModel.scale.multiplyScalar(dogScale);
    dogModel.updateMatrixWorld(true);
    const normBox = new THREE.Box3().setFromObject(dogModel);
    const normCtr = normBox.getCenter(new THREE.Vector3());
    dogModel.position.x -= normCtr.x;
    dogModel.position.y -= normBox.min.y;
    dogModel.position.z -= normCtr.z;
    dogRoot.add(dogModel);
    dogModel.updateMatrixWorld(true);

    // Exact head landmarks in dogRoot local space (meters)
    let nosePt = new THREE.Vector3(0.0089, 0.6442, 0.5361);
    let earTopL = new THREE.Vector3(-0.0837, 0.84, 0.3477), earTopR = new THREE.Vector3(0.0837, 0.84, 0.3477);
    let eyeSocketL = new THREE.Vector3(-0.0404, 0.6884, 0.4405);
    let eyeSocketR = new THREE.Vector3(0.0403, 0.6884, 0.4403);

    if (dogMesh) {
      const posAttr = dogMesh.geometry.attributes.position;
      const v = new THREE.Vector3();
      dogMesh.updateMatrixWorld(true);
      const mWorld = dogMesh.matrixWorld;
      let pMinZ = new THREE.Vector3(0, 0, 999), pMaxZ = new THREE.Vector3(0, 0, -999);
      earTopL.set(0, -9, 0); earTopR.set(0, -9, 0);
      const headPts = [];
      for (let i = 0; i < posAttr.count; i++) {
        v.fromBufferAttribute(posAttr, i).applyMatrix4(mWorld);
        if (v.y > 0.56) {
          headPts.push([v.x, v.y, v.z]);
          if (v.z < pMinZ.z) pMinZ.copy(v);
          if (v.z > pMaxZ.z) pMaxZ.copy(v);
          if (v.x < 0 && v.y > earTopL.y) earTopL.copy(v);
          if (v.x >= 0 && v.y > earTopR.y) earTopR.copy(v);
        }
      }
      const faceFwdSign = Math.abs(pMaxZ.z) > Math.abs(pMinZ.z) ? 1 : -1;
      nosePt.copy(faceFwdSign > 0 ? pMaxZ : pMinZ);

      const eyeTargetZ = nosePt.z - faceFwdSign * 0.095;
      const eyeTargetY = nosePt.y + 0.054;
      let bestL = null, bestDL = 999, bestR = null, bestDR = 999;
      for (const p of headPts) {
        const dz = p[2] - eyeTargetZ, dy = p[1] - eyeTargetY;
        if (p[0] < -0.030 && p[0] > -0.054) {
          const d = dz * dz + dy * dy;
          if (d < bestDL) { bestDL = d; bestL = p; }
        }
        if (p[0] > 0.030 && p[0] < 0.054) {
          const d = dz * dz + dy * dy;
          if (d < bestDR) { bestDR = d; bestR = p; }
        }
      }
      if (bestL) eyeSocketL.set(bestL[0], bestL[1], bestL[2]);
      if (bestR) eyeSocketR.set(bestR[0], bestR[1], bestR[2]);
    }

    const faceSign = nosePt.z >= 0 ? 1 : -1;

    // ---------------------------------------------------------------- Refractive Wet Canine Eyes (analytical Snell corneal refraction IOR 1.376 + recessed fibrous iris + crisp catchlight)
    const canineEyeMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#ffffff'),
      roughness: 0.022,
      metalness: 0.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.012,
      ior: 1.42,
      reflectivity: 0.96,
      envMapIntensity: 2.6,
    });
    canineEyeMat.onBeforeCompile = (sh) => {
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vEyeObj;\nvarying vec3 vEyeViewObj;')
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          vEyeObj = normalize(position);
          // View vector from surface to camera in eye local object space for Snell refraction
          vec3 camObj = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;
          vEyeViewObj = normalize(camObj - position);`);
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vEyeObj;\nvarying vec3 vEyeViewObj;')
        .replace('#include <map_fragment>', `#include <map_fragment>
          // Analytical corneal refraction (cornea IOR = 1.376): bends view ray inward onto recessed iris plane at z = 0.52
          vec3 nObj = normalize(vEyeObj);
          vec3 vObj = normalize(vEyeViewObj);
          vec3 refr = refract(-vObj, nObj, 1.0 / 1.376);
          float depthT = max(0.0, (nObj.z - 0.52) / max(0.25, -refr.z));
          vec2 irisXY = nObj.xy + refr.xy * depthT * 0.65;
          float r = length(irisXY);
          float ang = atan(irisXY.y, irisXY.x);
          // Fibrous radial mahogany-amber German Shepherd iris + deep black pupil + subtle caustic crescent on lower iris
          float fibers = 0.76 + 0.24 * sin(ang * 36.0 + r * 16.0) * cos(ang * 13.0 - r * 7.0);
          float caustic = smoothstep(0.15, 0.75, -irisXY.y) * smoothstep(0.22, 0.55, r) * (1.0 - smoothstep(0.55, 0.78, r));
          vec3 pupilCol = vec3(0.002, 0.0015, 0.0015);
          vec3 innerIris = vec3(0.145, 0.052, 0.012) * fibers + vec3(0.075, 0.032, 0.006) * caustic;
          vec3 outerIris = vec3(0.042, 0.015, 0.005) * fibers;
          vec3 limbal = vec3(0.005, 0.004, 0.003);
          vec3 col = mix(pupilCol, innerIris, smoothstep(0.23, 0.34, r));
          col = mix(col, outerIris, smoothstep(0.52, 0.72, r));
          col = mix(col, limbal, smoothstep(0.72, 0.86, r));
          // Darken shadow under upper eyelid
          col *= smoothstep(0.75, 0.15, irisXY.y) * 0.45 + 0.55;
          diffuseColor.rgb = col;
        `);
    };

    const lidRimMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#0c0907'),
      roughness: 0.52,
      metalness: 0.0,
      sheen: 0.18,
      sheenRoughness: 0.72,
      envMapIntensity: 0.35,
    });

    const eyeR = 0.0086;
    const makeEye = (pos, sideSign) => {
      const grp = new THREE.Group();
      grp.position.set(pos.x * 0.96, pos.y - 0.001, pos.z - faceSign * 0.0048);
      grp.rotation.y = (faceSign > 0 ? 0 : Math.PI) + sideSign * 0.25;

      // Single physically-refracted wet corneal eye sphere (zero milky artifact, zero double-pass cost!)
      const eyeBall = new THREE.Mesh(new THREE.SphereGeometry(eyeR, 32, 24), canineEyeMat);
      eyeBall.scale.set(1.0, 1.0, 1.05);
      grp.add(eyeBall);

      // Lower eyelid hood (almond canine eye contour)
      const lowerLid = new THREE.Mesh(
        new THREE.SphereGeometry(eyeR * 1.09, 20, 14, 0, Math.PI * 2, Math.PI * 0.52, Math.PI * 0.48),
        lidRimMat
      );
      lowerLid.rotation.x = 0.36;
      grp.add(lowerLid);

      // Upper eyelid hood (expressive alert shade + natural blink)
      const upperLid = new THREE.Mesh(
        new THREE.SphereGeometry(eyeR * 1.10, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.52),
        lidRimMat
      );
      upperLid.rotation.x = -0.34;
      grp.add(upperLid);
      grp.userData.upperLid = upperLid;

      dogRoot.add(grp);
      return grp;
    };

    const eyeL = makeEye(eyeSocketL, -1);
    const eyeR_obj = makeEye(eyeSocketR, 1);

    // ---------------------------------------------------------------- Organic German Shepherd Coat, Micro-Normal, SSS, Wet Pebbled Nose & Expressive Brow/Ears
    const dogAnimUniforms = {
      uTime: { value: 0 },
      uBrowAlert: { value: 0.35 },
      uEarSwivelL: { value: 0.0 },
      uEarSwivelR: { value: 0.0 },
      uSniff: { value: 0.0 },
      uSunDir: { value: new THREE.Vector3(5.0, 2.05, 0.85).normalize() },
    };
    if (dogMesh) {
      const colMap = dogMesh.material.map;
      if (colMap) {
        colMap.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
        colMap.colorSpace = THREE.SRGBColorSpace;
      }

      // Exact meter-space transform of dogMesh inside dogRoot (before dogRoot is placed in world)
      dogMesh.updateMatrixWorld(true);
      const toDogLocal = dogMesh.matrixWorld.clone();
      const fromDogLocal = toDogLocal.clone().invert();

      const earBaseL = new THREE.Vector3(earTopL.x * 0.82, earTopL.y - 0.105, earTopL.z - faceSign * 0.015);
      const earBaseR = new THREE.Vector3(earTopR.x * 0.82, earTopR.y - 0.105, earTopR.z - faceSign * 0.015);
      const browPtL = new THREE.Vector3(eyeSocketL.x * 0.85, eyeSocketL.y + 0.028, eyeSocketL.z + faceSign * 0.006);
      const browPtR = new THREE.Vector3(eyeSocketR.x * 0.85, eyeSocketR.y + 0.028, eyeSocketR.z + faceSign * 0.006);
      const chestPt = new THREE.Vector3(0, 0.44, nosePt.z * 0.36);

      const dogMat = new THREE.MeshPhysicalMaterial({
        map: colMap,
        normalMap: dogNor,
        normalScale: new THREE.Vector2(1.30, 1.30),
        roughnessMap: dogRough,
        roughness: 0.88,
        metalness: 0.0,
        ior: 1.46,
        envMapIntensity: 0.38,
        sheen: 0.28,
        sheenRoughness: 0.76,
        sheenColor: new THREE.Color('#8e5c2e'),
        clearcoat: 0.0,
        clearcoatRoughness: 0.14,
      });

      dogMat.onBeforeCompile = (sh) => {
        sh.uniforms.uTime = dogAnimUniforms.uTime;
        sh.uniforms.uBrowAlert = dogAnimUniforms.uBrowAlert;
        sh.uniforms.uEarSwivelL = dogAnimUniforms.uEarSwivelL;
        sh.uniforms.uEarSwivelR = dogAnimUniforms.uEarSwivelR;
        sh.uniforms.uSniff = dogAnimUniforms.uSniff;
        sh.uniforms.uSunDir = dogAnimUniforms.uSunDir;
        sh.uniforms.uToDogLocal = { value: toDogLocal };
        sh.uniforms.uFromDogLocal = { value: fromDogLocal };
        sh.uniforms.uNosePt = { value: nosePt.clone() };
        sh.uniforms.uEarTopL = { value: earTopL.clone() };
        sh.uniforms.uEarTopR = { value: earTopR.clone() };
        sh.uniforms.uEarBaseL = { value: earBaseL };
        sh.uniforms.uEarBaseR = { value: earBaseR };
        sh.uniforms.uEyeL = { value: eyeSocketL.clone() };
        sh.uniforms.uEyeR = { value: eyeSocketR.clone() };
        sh.uniforms.uBrowL = { value: browPtL };
        sh.uniforms.uBrowR = { value: browPtR };
        sh.uniforms.uChestPt = { value: chestPt };
        sh.uniforms.uFaceSign = { value: faceSign };

        sh.vertexShader = sh.vertexShader
          .replace('#include <common>', `#include <common>
            uniform float uTime, uBrowAlert, uEarSwivelL, uEarSwivelR, uSniff, uFaceSign;
            uniform mat4 uToDogLocal, uFromDogLocal;
            uniform vec3 uNosePt, uEarTopL, uEarTopR, uEarBaseL, uEarBaseR, uEyeL, uEyeR, uBrowL, uBrowR, uChestPt;
            varying vec3 vDogPos;
            varying vec3 vDogNrm;
            varying float vWetNose;
            varying float vEarThin;`)
          .replace('#include <begin_vertex>', `#include <begin_vertex>
            vec3 dogP = (uToDogLocal * vec4(transformed, 1.0)).xyz;
            vec3 dogN = normalize(mat3(uToDogLocal) * objectNormal);
            vDogPos = dogP;
            vDogNrm = dogN;

            // Exact meter-space wet rhinarium mask (dark pebbled leather nose tip)
            vec3 dNVec = dogP - uNosePt;
            float dNose = length(vec3(dNVec.x * 1.15, (dNVec.y + 0.005) * 1.25, (dNVec.z + uFaceSign * 0.006) * 0.92));
            vWetNose = 1.0 - smoothstep(0.017, 0.032, dNose);

            // Thin ear pinna mask (for warm backlit SSS translucency + ear swivel animation)
            float earHL = clamp((dogP.y - (uEarBaseL.y - 0.01)) / 0.115, 0.0, 1.0);
            float earHR = clamp((dogP.y - (uEarBaseR.y - 0.01)) / 0.115, 0.0, 1.0);
            float earRadL = 1.0 - smoothstep(0.025, 0.068, length(dogP.xz - uEarTopL.xz));
            float earRadR = 1.0 - smoothstep(0.025, 0.068, length(dogP.xz - uEarTopR.xz));
            float earMaskL = earHL * earRadL * step(dogP.x, 0.0);
            float earMaskR = earHR * earRadR * step(0.0, dogP.x);
            vEarThin = clamp((earMaskL + earMaskR) * smoothstep(0.25, 0.85, max(earHL, earHR)), 0.0, 1.0);

            // Accumulate anatomical displacements in clean meter space
            vec3 disp = vec3(0.0);

            // 1. Living chest breathing (~22 bpm)
            float chestMask = 1.0 - smoothstep(0.06, 0.28, length(dogP - uChestPt));
            disp += dogN * (sin(uTime * 2.35) * 0.0046 * chestMask);

            // 2. Expressive animated brow ridges (alert lift + slight inner furrow above eyes)
            float browML = 1.0 - smoothstep(0.008, 0.038, length(dogP - uBrowL));
            float browMR = 1.0 - smoothstep(0.008, 0.038, length(dogP - uBrowR));
            float browM = max(browML, browMR);
            // Inner brow lifts slightly higher for soulful attentive expression
            float innerBias = 1.0 - smoothstep(0.012, 0.042, abs(dogP.x));
            disp.y += browM * uBrowAlert * (0.0045 + 0.0030 * innerBias);
            disp.z += browM * uFaceSign * uBrowAlert * 0.0022;

            // 3. Independent ear swivel & alert perk around ear bases
            float eL = uEarSwivelL;
            float eR = uEarSwivelR;
            disp.z += uFaceSign * (earMaskL * eL * 0.016 + earMaskR * eR * 0.016);
            disp.x += (earMaskL * (-abs(eL) * 0.006 - eL * 0.004) + earMaskR * (abs(eR) * 0.006 + eR * 0.004));
            disp.y += (earMaskL * max(0.0, eL) + earMaskR * max(0.0, eR)) * 0.005;

            // 4. Subtle nostril micro-sniff
            float sniffMask = 1.0 - smoothstep(0.012, 0.042, length(dNVec));
            disp += dogN * (uSniff * 0.0018 * sniffMask);

            vec3 movedDogP = dogP + disp;
            transformed = (uFromDogLocal * vec4(movedDogP, 1.0)).xyz;
          `);

        sh.fragmentShader = sh.fragmentShader
          .replace('#include <common>', `#include <common>
            uniform vec3 uNosePt, uEarTopL, uEarTopR, uEyeL, uEyeR, uBrowL, uBrowR, uSunDir;
            uniform float uFaceSign;
            varying vec3 vDogPos;
            varying vec3 vDogNrm;
            varying float vWetNose;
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
            // --- German Shepherd realistic coat markings (applied AFTER map_fragment over real dog_COL!) ---
            float organic = gsdFbm(vDogPos * 16.0) * 0.038;
            float furStreak = gsdNoise3(vec3(vDogPos.x * 195.0, vDogPos.y * 55.0, vDogPos.z * 115.0));
            float guardTick = gsdNoise3(vec3(vDogPos.x * 360.0, vDogPos.y * 130.0, vDogPos.z * 240.0));

            // 1. Classic dark German Shepherd facial mask (snout, nose bridge, lips, eye rims)
            vec3 dN = vDogPos - uNosePt;
            float snoutDist = length(vec3(dN.x * 1.10, (dN.y + 0.012) * 1.15, (dN.z + uFaceSign * 0.042) * 0.68));
            float facialMask = 1.0 - smoothstep(0.045, 0.125, snoutDist + organic);
            // Dark eyeliner & eye-shadow contour around eyes
            float eyeRingL = 1.0 - smoothstep(0.011, 0.034, length(vDogPos - uEyeL));
            float eyeRingR = 1.0 - smoothstep(0.011, 0.034, length(vDogPos - uEyeR));
            float eyeRing = max(eyeRingL, eyeRingR);

            // 2. Sable/black forehead crown, widow's peak & dorsal neck/saddle stripe
            float centerX = 1.0 - smoothstep(0.022, 0.088, abs(vDogPos.x) + organic * 0.55);
            float crownTop = smoothstep(0.66, 0.745, vDogPos.y + organic * 0.5) * smoothstep(0.24, 0.45, vDogPos.z * uFaceSign);
            float dorsalBack = centerX * smoothstep(0.26, 0.64, vDogPos.y) * (1.0 - smoothstep(0.14, 0.38, vDogPos.z * uFaceSign));

            // 3. Dark outer ear backs & ear tips, warm golden inner ear edge
            float earZone = smoothstep(0.73, 0.80, vDogPos.y);
            float earOuter = earZone * smoothstep(-0.12, 0.42, -vDogNrm.z * uFaceSign + abs(vDogNrm.x) * 0.35);
            float earTip = smoothstep(0.785, 0.835, vDogPos.y);
            float earInner = earZone * smoothstep(0.32, 0.78, vDogNrm.z * uFaceSign) * (1.0 - earTip * 0.75);

            // 4. Warm golden-sienna German Shepherd eyebrow pips & cheek/chest warmth
            float pipL = 1.0 - smoothstep(0.007, 0.024, length(vDogPos - (uBrowL + vec3(0.0, 0.005, 0.0))));
            float pipR = 1.0 - smoothstep(0.007, 0.024, length(vDogPos - (uBrowR + vec3(0.0, 0.005, 0.0))));
            float browPips = max(pipL, pipR);
            float throatRuff = (1.0 - smoothstep(0.03, 0.13, abs(vDogPos.x))) * smoothstep(0.30, 0.54, vDogPos.y) * smoothstep(0.28, 0.44, vDogPos.z * uFaceSign) * (1.0 - facialMask);

            // Rich physical linear coat pigments (deep sable/black & warm sienna tan, never chalky!)
            vec3 darkGuard = vec3(0.022, 0.016, 0.012);
            vec3 sableCrown = vec3(0.075, 0.044, 0.022);
            vec3 warmTan = vec3(0.30, 0.155, 0.062);
            vec3 warmRuff = vec3(0.32, 0.185, 0.088);

            // Enrich base photogrammetry coat (slightly deeper saturation & directional short-coat guard ticking)
            diffuseColor.rgb *= vec3(0.84, 0.76, 0.68) * (0.80 + 0.30 * furStreak + 0.12 * guardTick);
            // Sable crown & forehead richness
            diffuseColor.rgb = mix(diffuseColor.rgb, sableCrown * (0.78 + 0.42 * furStreak), clamp(crownTop * 0.72 + centerX * crownTop * 0.28, 0.0, 0.78));
            // Deep black facial mask, eye rims, dorsal saddle, outer ears & tips
            float darkAmt = clamp(facialMask * 0.84 + eyeRing * 0.62 + dorsalBack * 0.76 + earOuter * 0.68 + earTip * 0.76, 0.0, 0.90);
            diffuseColor.rgb = mix(diffuseColor.rgb, darkGuard * (0.80 + 0.38 * guardTick), darkAmt);
            // Warm sienna eyebrow pips & throat/inner-ear highlights
            diffuseColor.rgb = mix(diffuseColor.rgb, warmTan, browPips * 0.58);
            diffuseColor.rgb = mix(diffuseColor.rgb, warmRuff, clamp(throatRuff * 0.28 + earInner * 0.32, 0.0, 0.40));

            // Wet charcoal-black pebbled rhinarium leather
            float nosePebble = gsdNoise3(vDogPos * 620.0);
            vec3 noseCol = vec3(0.009, 0.008, 0.008) * (0.80 + 0.40 * nosePebble);
            diffuseColor.rgb = mix(diffuseColor.rgb, noseCol, vWetNose * 0.97);`)
          .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
            // Procedural short-coat directional micro-normal (not strand-by-strand) + wet rhinarium pebble normal
            vec3 furGrad = vec3(
              gsdNoise3(vec3(vDogPos.x * 280.0 + 0.4, vDogPos.y * 80.0, vDogPos.z * 175.0)) - gsdNoise3(vec3(vDogPos.x * 280.0 - 0.4, vDogPos.y * 80.0, vDogPos.z * 175.0)),
              gsdNoise3(vec3(vDogPos.x * 280.0, vDogPos.y * 80.0 + 0.4, vDogPos.z * 175.0)) - gsdNoise3(vec3(vDogPos.x * 280.0, vDogPos.y * 80.0 - 0.4, vDogPos.z * 175.0)),
              gsdNoise3(vec3(vDogPos.x * 280.0, vDogPos.y * 80.0, vDogPos.z * 175.0 + 0.4)) - gsdNoise3(vec3(vDogPos.x * 280.0, vDogPos.y * 80.0, vDogPos.z * 175.0 - 0.4))
            );
            vec3 pebGrad = vec3(
              gsdNoise3(vDogPos * 680.0 + vec3(0.35, 0.0, 0.0)) - gsdNoise3(vDogPos * 680.0 - vec3(0.35, 0.0, 0.0)),
              gsdNoise3(vDogPos * 680.0 + vec3(0.0, 0.35, 0.0)) - gsdNoise3(vDogPos * 680.0 - vec3(0.0, 0.35, 0.0)),
              gsdNoise3(vDogPos * 680.0 + vec3(0.0, 0.0, 0.35)) - gsdNoise3(vDogPos * 680.0 - vec3(0.0, 0.0, 0.35))
            );
            vec3 coatNormal = normalize(normal + furGrad * 0.36);
            vec3 noseNormal = normalize(nonPerturbedNormal + pebGrad * 0.16);
            normal = normalize(mix(coatNormal, noseNormal, vWetNose));`)
          .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
            // Short fur slightly rougher in recesses, sleek wet rhinarium (roughness ~0.14)
            float furRoughVar = (gsdNoise3(vDogPos * 190.0) - 0.5) * 0.12;
            roughnessFactor = clamp(roughnessFactor + furRoughVar, 0.65, 0.96);
            roughnessFactor = mix(roughnessFactor, 0.14, vWetNose);`)
          .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
            // Approximated Subsurface Scattering (SSS): warm backlit translucency in thin ears + soft skin/coat wrap
            vec3 viewDirW = normalize(vViewPosition);
            float fresnelRim = pow(1.0 - clamp(dot(geometryNormal, viewDirW), 0.0, 1.0), 2.5);
            // Warm backlit crimson-amber glow through thin ear cartilage
            vec3 earSSS = vec3(0.55, 0.16, 0.05) * vEarThin * (0.14 + 0.42 * fresnelRim);
            // Soft warm coat/skin scatter to eliminate harsh clay shadow terminators
            vec3 skinWrap = diffuseColor.rgb * vec3(1.18, 0.72, 0.44) * (0.04 + 0.06 * fresnelRim) * (1.0 - vWetNose);
            // Crisp wet specular boost on moist rhinarium leather
            float noseSpec = pow(fresnelRim, 1.5) * vWetNose * 0.34;
            reflectedLight.indirectDiffuse += earSSS + skinWrap;
            reflectedLight.indirectSpecular += vec3(0.95, 0.85, 0.75) * noseSpec;`);
      };

      dogMesh.material = dogMat;
      dogMesh.castShadow = true;
      dogMesh.receiveShadow = true;
    }

    // Place dog on the rug (left third), angled 3/4 toward camera-right
    dogRoot.position.set(-0.56, 0.014, 0.44);
    const dogBaseRotY = (faceSign > 0 ? 0 : Math.PI) + 0.34;
    dogRoot.rotation.y = dogBaseRotY;
    dogRoot.updateMatrixWorld(true);

    const eyeMidLocal = eyeSocketL.clone().add(eyeSocketR).multiplyScalar(0.5);
    const dogFocusPt = eyeMidLocal.clone().applyMatrix4(dogRoot.matrixWorld);

    // ---------------------------------------------------------------- Lighting (Late-afternoon warm half-light)
    // 1. Low golden late-afternoon window sun from right (soft area shadow across rug & dog)
    K.sun(S, {
      pos: [5.0, 2.05, 0.85],
      target: [-0.45, 0.48, 0.25],
      color: '#ffbe78',
      power: 2.6,
      size: 3.6,
      soft: 0.45,
      mapSize: 2048,
      bias: -0.0003,
      normalBias: 0.014,
    });

    // 2. Soft cool-twilight interior bounce from left-front (lifts dark shadows naturally like a real room!)
    const hemi = new THREE.HemisphereLight('#948c84', '#382a1e', 0.42);
    scene.add(hemi);

    K.spot(S, {
      pos: [-2.3, 1.85, 2.3],
      target: [-0.65, 0.72, -0.5],
      color: '#88a8d4',
      power: 10.5,
      angle: 1.18,
      penumbra: 0.96,
      soft: 0.65,
      shadow: false,
    });

    // 3. Sculpted warm side-key + crisp corneal catchlight on the dog's face/eyes
    K.spot(S, {
      pos: [0.92, 1.02, 1.72],
      target: [dogFocusPt.x, dogFocusPt.y, dogFocusPt.z],
      color: '#ffe0ba',
      power: 6.2,
      angle: 0.60,
      penumbra: 0.90,
      soft: 0.28,
      mapSize: 1024,
      bias: -0.0003,
      normalBias: 0.010,
    });

    // 4. Warm golden-amber rim light behind the owner (carves golden shoulders/head contour, soft penumbra so no hard wall disc)
    K.spot(S, {
      pos: [1.32, 1.85, -2.55],
      target: [1.04, 0.88, -1.68],
      color: '#ffa23e',
      power: 20.0,
      angle: 0.88,
      penumbra: 0.92,
      soft: 0.32,
      mapSize: 1024,
      bias: -0.0004,
      normalBias: 0.016,
    });

    // 5. Practical warm table lamp + soft warm room bounce illuminating back plaster wall & closed door subtly
    const lampLight = new THREE.PointLight('#ffa246', 4.2, 6.2, 1.75);
    lampLight.position.set(2.24, 0.98, -1.58);
    scene.add(lampLight);

    const roomBounce = new THREE.PointLight('#c89c74', 2.4, 7.5, 1.6);
    roomBounce.position.set(-0.4, 1.45, -1.2);
    scene.add(roomBounce);

    // 6. Physical hemisphere dome occlusion (soft contact shadows under paws, rug, sofa)
    K.skyLight(S, {
      color: '#9c9084',
      power: 0.55,
      size: 4.2,
      center: [0.1, 0.3, -0.4],
      mapSize: 1024,
      dist: 12,
      spread: 0.85,
    });

    // 7. Real GPU GI Bake: One-shot CubeCamera at dog position -> L2 Spherical Harmonics LightProbe + local room PMREM
    // Captures actual multi-surface bounce from warm walnut floor, rug, backlit curtain, lamp, amber halo & walls!
    dogRoot.visible = false;
    const prevEnvInt = scene.environmentIntensity;
    scene.environmentIntensity = 0.25;
    const cubeRT = new THREE.WebGLCubeRenderTarget(128, {
      type: THREE.HalfFloatType,
      generateMipmaps: true,
      minFilter: THREE.LinearMipmapLinearFilter,
    });
    const cubeCam = new THREE.CubeCamera(0.12, 20, cubeRT);
    cubeCam.position.set(dogFocusPt.x, dogFocusPt.y, dogFocusPt.z);
    cubeCam.update(renderer, scene);
    const roomLightProbe = await LightProbeGenerator.fromCubeRenderTarget(renderer, cubeRT);
    roomLightProbe.intensity = 0.56;
    scene.add(roomLightProbe);
    const localPmrem = new THREE.PMREMGenerator(renderer);
    const localEnvRT = localPmrem.fromCubemap(cubeRT.texture);
    localPmrem.dispose();
    cubeRT.dispose();
    scene.environment = localEnvRT.texture;
    scene.environmentIntensity = 0.44;
    dogRoot.visible = true;
    // Lower generic hemisphere light since the physical LightProbe now supplies true directional room bounce
    hemi.intensity = 0.16;

    // ---------------------------------------------------------------- Subtle Dust Motes in Warm Sunbeam
    const rng = K.rng('fotorreal-motes-2026');
    const moteCount = 70;
    const moteGeo = new THREE.BufferGeometry();
    const motePos = new Float32Array(moteCount * 3);
    const moteBase = [];
    for (let i = 0; i < moteCount; i++) {
      const x = rng.range(-1.0, 2.2), y = rng.range(0.35, 1.9), z = rng.range(-2.1, 0.8);
      moteBase.push([x, y, z, rng.range(0, 6.28), rng.range(0.15, 0.42)]);
      motePos[i * 3] = x; motePos[i * 3 + 1] = y; motePos[i * 3 + 2] = z;
    }
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
    const moteMat = new THREE.PointsMaterial({
      color: '#ffd49c', size: 0.009, transparent: true, opacity: 0.16,
      blending: THREE.AdditiveBlending, depthWrite: false,
    });
    scene.add(new THREE.Points(moteGeo, moteMat));

    // ---------------------------------------------------------------- Continuous Cinematic Camera Choreography (8 s)
    const ex = dogFocusPt.x, ey = dogFocusPt.y, ez = dogFocusPt.z;
    const camPosPath = K.path([
      [0.0, [ex + 0.30, ey + 0.03, ez + 0.68]],
      [2.2, [ex + 0.16, ey + 0.04, ez + 0.80]],
      [5.2, [ex - 0.10, ey + 0.08, ez + 1.12]],
      [8.0, [ex - 0.24, ey + 0.11, ez + 1.26]],
    ]);
    const camTgtPath = K.path([
      [0.0, [ex + 0.04, ey - 0.02, ez - 0.04]],
      [2.2, [ex + 0.16, ey - 0.01, ez - 0.18]],
      [5.2, [ex + 0.54, ey + 0.05, ez - 0.65]],
      [8.0, [ex + 0.78, ey + 0.08, ez - 0.92]],
    ]);
    const fovTrack = K.track([
      [0.0, 38],
      [3.2, 37, 'inOut'],
      [8.0, 35, 'inOut'],
    ]);
    const apTrack = K.track([
      [0.0, 0.015],
      [3.5, 0.020, 'inOut'],
      [8.0, 0.023, 'inOut'],
    ]);

    return {
      update(t) {
        dogAnimUniforms.uTime.value = t;
        // Expressive brow & ear animation (alert eyebrow lift + independent ear swivel)
        dogAnimUniforms.uBrowAlert.value = 0.35 + 0.45 * Math.sin(t * 0.85) + 0.35 * Math.exp(-Math.pow((t - 2.2) / 0.7, 2));
        dogAnimUniforms.uEarSwivelL.value = 0.85 * Math.exp(-Math.pow((t - 1.9) * 2.8, 2)) - 0.35 * Math.exp(-Math.pow((t - 5.2) * 2.4, 2)) + Math.sin(t * 1.1) * 0.14;
        dogAnimUniforms.uEarSwivelR.value = -0.55 * Math.exp(-Math.pow((t - 1.9) * 2.8, 2)) + 0.70 * Math.exp(-Math.pow((t - 5.2) * 2.4, 2)) + Math.cos(t * 0.9) * 0.12;
        dogAnimUniforms.uSniff.value = Math.sin(t * 4.5) * 0.5 * Math.exp(-Math.pow((t - 4.0) / 1.2, 2));
        dogRoot.rotation.y = dogBaseRotY + Math.sin(t * 0.55) * 0.014;
        dogRoot.rotation.z = Math.sin(t * 0.62) * 0.016;

        // Subtle natural eye blink at t = 2.65s and t = 6.20s
        const blink1 = Math.exp(-Math.pow((t - 2.65) / 0.075, 2));
        const blink2 = Math.exp(-Math.pow((t - 6.20) / 0.075, 2));
        const blink = Math.min(1, blink1 + blink2);
        const lidAngle = K.lerp(-0.38, 0.16, blink);
        eyeL.userData.upperLid.rotation.x = lidAngle;
        eyeR_obj.userData.upperLid.rotation.x = lidAngle;

        // Subtle breathing of seated owner
        owner.position.y = 0.44 + Math.sin(t * 1.45) * 0.0035;
        headGroup.rotation.x = 0.15 + Math.sin(t * 0.75 + 1.0) * 0.014;

        haloMat1.opacity = 0.64 + Math.sin(t * 1.15) * 0.04;
        halo1.lookAt(S.camera.position);
        halo2.lookAt(S.camera.position);

        const pArr = moteGeo.attributes.position.array;
        for (let i = 0; i < moteCount; i++) {
          const b = moteBase[i];
          pArr[i * 3] = b[0] + Math.sin(t * b[4] + b[3]) * 0.035;
          pArr[i * 3 + 1] = b[1] + Math.cos(t * b[4] * 0.8 + b[3]) * 0.025 + t * 0.007;
          pArr[i * 3 + 2] = b[2] + Math.sin(t * b[4] * 0.6 + b[3] * 1.7) * 0.025;
        }
        moteGeo.attributes.position.needsUpdate = true;

        const p = camPosPath(t);
        const g = camTgtPath(t);
        const swayX = Math.sin(t * 0.92) * 0.006 + Math.cos(t * 1.65) * 0.0025;
        const swayY = Math.cos(t * 0.70) * 0.005 + Math.sin(t * 1.35) * 0.002;
        const roll = Math.sin(t * 0.62) * 0.0035;

        K.look(S.camera, [p[0] + swayX, p[1] + swayY, p[2]], [g[0], g[1], g[2]], fovTrack(t), roll);

        dogRoot.updateMatrixWorld(true);
        const curEyeWorld = eyeMidLocal.clone().applyMatrix4(dogRoot.matrixWorld);
        K.focus(S.camera, [curEyeWorld.x, curEyeWorld.y, curEyeWorld.z], apTrack(t));
      },
    };
  },
};
