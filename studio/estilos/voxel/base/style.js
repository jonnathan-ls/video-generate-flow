{
  // ---------------------------------------------------------------- conteúdo: gancho do Titanic (15 s, mesma voz de todos os estilos)
  // Fala (words.json): Duas@0.00 … madrugada@1.02 · quinze@1.90 … doze@3.88 · Na@4.68 … Carpathia@5.58 · capitão@6.68 Rostron@7.34
  //                    · vê@7.86 luz@8.20 verde@8.46 · Ele@10.08 … Titanic@11.10 · boiando@12.02 · Mas@12.86 … afundado@14.28
  const DURATION = 16;
  // uma palavra por etapa, em cubos na frente da base; a anterior é derrubada quando a nova chega
  const STAGES = [
    { word: '2:40', at: 0.3 },
    { word: '15/4/1912', at: 1.9 },
    { word: 'CARPATHIA', at: 5.58 },
    { word: 'ROSTRON', at: 7.34 },
    { word: 'LUZ VERDE', at: 8.46 },
    { word: 'TITANIC?', at: 11.1 },
    { word: 'AFUNDADO', at: 14.28, c: 'red' },
  ];
  const T = {
    navio: 4.66,                 // o Carpathia cai coluna por coluna no mar
    foto: 6.62,                  // o retrato de Rostron (foto de 1913) se monta em cubos
    mira: 7.86, luz: 8.18,       // a linha de visada sai da ponte; a luz verde acende
    fotoSai: 9.45,               // o retrato é derrubado para dar lugar ao Titanic
    titanic: 9.72, titDur: 1.5,  // o Titanic imaginado sobe camada por camada
    afunda: 12.95, afDur: 1.3, afundado: 14.28,  // afunda pela proa
  };
  const PAL = {
    seaA: '#2f6690', seaB: '#285b84', foam: '#cfe4f1', deepA: '#1f4569', deepB: '#183858', deepC: '#112a45',
    hull: '#23262b', hullRed: '#9a2f25', white: '#f1ede4', funnel: '#c9512f', buff: '#d6a04a', black: '#1b1c1f', mast: '#8a6a48',
    lit: '#ffd98a', smoke: '#8f969f', frame: '#6e4f33', green: '#3dff7a', dash: '#e9f2ff',
    letter: '#fff6e6', red: '#e2483a', ghost: '#cfe3f5',
    floor: '#30405a', plinth: '#f6f1e7',
  };
  const BASE = { hx: 27, hz: 10, top: 9 }, GROUND = BASE.top + 1;
  // ---------------------------------------------------------------- the model format
  // A voxel model is just a list of cells { x, y, z, c } on a whole-number grid (x right, y up, z toward the viewer,
  // c = a palette name). Three ways to write one:
  //   model((put) => { put(x, y, z, 'grass'); ... })   a generator function, for anything with a rule behind it
  //   slices([...front views, back to front], legend)  text maps you can read as a picture: rows are top to bottom
  //   layers([...floor plans, bottom to top], legend)  the same, seen from above
  // `put` on a cell that is taken replaces it, and put(x, y, z, null) carves it out again. Extra fields ride along on
  // the cell (put(x, y, z, c, { born: 0.4 })) for the animations to read.
  function model(fn) {
    const cells = new Map();
    fn((x, y, z, c, extra) => { const key = x + ',' + y + ',' + z; if (c) cells.set(key, Object.assign({ x, y, z, c }, extra)); else cells.delete(key); });
    return [...cells.values()];
  }
  const slices = (maps, legend) => model((put) => maps.forEach((rows, z) => rows.forEach((row, r) => [...row].forEach((ch, x) => { if (legend[ch]) put(x, rows.length - 1 - r, z, legend[ch]); }))));
  const layers = (maps, legend) => model((put) => maps.forEach((rows, y) => rows.forEach((row, z) => [...row].forEach((ch, x) => { if (legend[ch]) put(x, y, z, legend[ch]); }))));
  // keep only the cells you could ever see: drop every cell that is boxed in on all six sides (`sealed` = it also
  // sits on a table, so the bottom face counts as covered)
  function shell(cells, sealed) {
    const has = new Set(cells.map((v) => v.x + ',' + v.y + ',' + v.z)), f = (x, y, z) => has.has(x + ',' + y + ',' + z);
    const minY = Math.min(...cells.map((v) => v.y));
    return cells.filter((v) => !(f(v.x + 1, v.y, v.z) && f(v.x - 1, v.y, v.z) && f(v.x, v.y + 1, v.z) && (f(v.x, v.y - 1, v.z) || (sealed && v.y === minY)) && f(v.x, v.y, v.z + 1) && f(v.x, v.y, v.z - 1))
      && !(sealed && v.y === minY && f(v.x + 1, v.y, v.z) && f(v.x - 1, v.y, v.z) && f(v.x, v.y, v.z + 1) && f(v.x, v.y, v.z - 1) && f(v.x, v.y + 1, v.z)));
  }

  // Voxel lettering: a 5 x 7 pixel font, one number per row (5 bits, the left pixel is 16). text('SEED', 'letter', 2)
  // gives a model 7 cells tall and 2 deep; every cell remembers its column (`col`) so words can arrive as a wave.
  const FONT = {
    A: [14, 17, 17, 31, 17, 17, 17], B: [30, 17, 17, 30, 17, 17, 30], C: [14, 17, 16, 16, 16, 17, 14], D: [30, 17, 17, 17, 17, 17, 30], E: [31, 16, 16, 30, 16, 16, 31],
    F: [31, 16, 16, 30, 16, 16, 16], G: [14, 17, 16, 23, 17, 17, 15], H: [17, 17, 17, 31, 17, 17, 17], I: [14, 4, 4, 4, 4, 4, 14], J: [7, 2, 2, 2, 2, 18, 12],
    K: [17, 18, 20, 24, 20, 18, 17], L: [16, 16, 16, 16, 16, 16, 31], M: [17, 27, 21, 21, 17, 17, 17], N: [17, 17, 25, 21, 19, 17, 17], O: [14, 17, 17, 17, 17, 17, 14],
    P: [30, 17, 17, 30, 16, 16, 16], Q: [14, 17, 17, 17, 21, 18, 13], R: [30, 17, 17, 30, 20, 18, 17], S: [15, 16, 16, 14, 1, 1, 30], T: [31, 4, 4, 4, 4, 4, 4],
    U: [17, 17, 17, 17, 17, 17, 14], V: [17, 17, 17, 17, 17, 10, 4], W: [17, 17, 17, 21, 21, 21, 10], X: [17, 17, 10, 4, 10, 17, 17], Y: [17, 17, 17, 10, 4, 4, 4],
    Z: [31, 1, 2, 4, 8, 16, 31], 0: [14, 17, 19, 21, 25, 17, 14], 1: [4, 12, 4, 4, 4, 4, 14], 2: [14, 17, 1, 2, 4, 8, 31], 3: [31, 2, 4, 2, 1, 17, 14],
    4: [2, 6, 10, 18, 31, 2, 2], 5: [31, 16, 30, 1, 1, 17, 14], 6: [6, 8, 16, 30, 17, 17, 14], 7: [31, 1, 2, 4, 8, 8, 8], 8: [14, 17, 17, 14, 17, 17, 14],
    9: [14, 17, 17, 15, 1, 2, 12], '.': [0, 0, 0, 0, 0, 12, 12], '!': [4, 4, 4, 4, 4, 0, 4], '?': [14, 17, 1, 2, 4, 0, 4], '%': [24, 25, 2, 4, 8, 19, 3],
    '-': [0, 0, 0, 31, 0, 0, 0], '+': [0, 4, 4, 31, 4, 4, 0], ':': [0, 12, 12, 0, 12, 12, 0], '/': [1, 1, 2, 4, 8, 16, 16],
  };
  const textWidth = (str) => str.length * 6 - 1;
  const text = (str, c, depth = 2) => model((put) => [...str].forEach((ch, i) => (FONT[ch] || []).forEach((bits, r) => {
    for (let b = 0; b < 5; b++) if (bits & (16 >> b)) for (let z = 0; z < depth; z++) put(i * 6 + b, 6 - r, z, c, { col: i * 6 + b });
  })));
  // ---------------------------------------------------------------- the renderer (reusable: any models, any topic)
  // voxelKit(S) draws every cube of every model as one instanced mesh of small bevelled boxes.
  //   kit.add(cells, { at: [x, y, z], anim, window, glow, matrix })   place a model on the grid, returns the part
  //   kit.finish()                                                    build the mesh (call once, after the last add)
  //   kit.update(t)                                                   pose every cube for time t
  // `anim(v, t, o)` is called for every cube `v` with a pose `o` it may change: o.x o.y o.z (grid cells), o.s (size,
  // 0 hides it), o.sx o.sy o.sz (stretch), o.rx o.ry o.rz (tumble), o.to + o.mix (blend toward another colour),
  // o.glow (self-light). It must depend on t only. `window: [t0, t1]` says the part only moves between those times,
  // so outside them it is posed once and then left alone.
  function voxelKit(S, opt = {}) {
    const { THREE, scene } = S, size = opt.size || 0.25, shade = opt.shade == null ? 0.085 : opt.shade, parts = [];
    let mesh = null, count = 0;
    function add(cells, o = {}) {
      const at = o.at || [0, 0, 0];
      const voxels = cells.map((v) => {
        const p = { ...v, x: v.x + at[0], y: v.y + at[1], z: v.z + at[2], lx: v.x, ly: v.y, lz: v.z, h: K.hash(v.x + at[0], v.y + at[1] * 1.7, v.z + at[2] + 0.3), h2: K.hash(v.z + at[2] * 3.1, v.x + at[0], v.y + 9.2) };
        // the shade variation: each cube a touch lighter or darker than its neighbours, and a hair warmer or cooler
        p.color = new THREE.Color(PAL[v.c] || v.c).multiplyScalar(1 + (p.h - 0.5) * 2 * shade * (o.shade == null ? 1 : o.shade));
        p.color.r *= 1 + (p.h2 - 0.5) * 0.05; p.color.b *= 1 - (p.h2 - 0.5) * 0.05;
        return p;
      });
      const part = { voxels, anim: o.anim || null, window: o.window || null, glow: o.glow || 0, matrix: o.matrix || null, first: count, phase: null };
      count += voxels.length; parts.push(part);
      return part;
    }
    function finish() {
      // seg 1 gives each cube one narrow chamfer with rounded normals: 108 triangles, and the edge still catches the light
      const geo = K.roundedBox(size, size, size, size * (opt.bevel == null ? 0.1 : opt.bevel), 1);
      geo.setAttribute('aGlow', new THREE.InstancedBufferAttribute(new Float32Array(count), 1));
      const mat = new THREE.MeshStandardMaterial({ roughness: opt.roughness == null ? 0.6 : opt.roughness, metalness: 0 });
      mat.onBeforeCompile = (sh) => {   // per-cube glow: the cube's own colour, emitted
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aGlow; varying float vGlow;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvGlow = aGlow;');
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vGlow;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * vGlow;');
      };
      mesh = new THREE.InstancedMesh(geo, mat, count);
      mesh.setColorAt(0, new THREE.Color(1, 1, 1));
      mesh.castShadow = true; mesh.receiveShadow = true; mesh.frustumCulled = false;
      scene.add(mesh);
      return mesh;
    }
    const M = new THREE.Matrix4(), P = new THREE.Vector3(), Q = new THREE.Quaternion(), E = new THREE.Euler(), SC = new THREE.Vector3(), o = {};
    function update(t) {
      const mat = mesh.instanceMatrix.array, col = mesh.instanceColor.array, glow = mesh.geometry.attributes.aGlow.array;
      let changed = false;
      for (const p of parts) {
        const phase = !p.anim ? 1 : !p.window ? 0 : t < p.window[0] ? -1 : t > p.window[1] ? 1 : 0;
        if (phase !== 0 && p.phase === phase) continue;        // resting: already posed
        p.phase = phase; changed = true;
        for (let k = 0; k < p.voxels.length; k++) {
          const v = p.voxels[k], i = p.first + k, j = i * 16;
          o.x = v.x; o.y = v.y; o.z = v.z; o.s = 1; o.sx = o.sy = o.sz = 1; o.rx = o.ry = o.rz = 0; o.mix = 0; o.to = null; o.glow = p.glow;
          if (p.anim) p.anim(v, t, o);
          if (o.s <= 0.002) { mat.fill(0, j, j + 16); mat[j + 15] = 1; continue; }
          if (o.rx || o.ry || o.rz || p.matrix) {
            M.compose(P.set(o.x * size, o.y * size, o.z * size), Q.setFromEuler(E.set(o.rx, o.ry, o.rz)), SC.set(o.s * o.sx, o.s * o.sy, o.s * o.sz));
            if (p.matrix) M.premultiply(p.matrix);
            M.toArray(mat, j);
          } else {
            mat.fill(0, j, j + 16); mat[j] = o.s * o.sx; mat[j + 5] = o.s * o.sy; mat[j + 10] = o.s * o.sz; mat[j + 12] = o.x * size; mat[j + 13] = o.y * size; mat[j + 14] = o.z * size; mat[j + 15] = 1;
          }
          const c = v.color, m = o.to ? o.mix : 0;
          col[i * 3] = m ? c.r + (o.to.r - c.r) * m : c.r; col[i * 3 + 1] = m ? c.g + (o.to.g - c.g) * m : c.g; col[i * 3 + 2] = m ? c.b + (o.to.b - c.b) * m : c.b;
          glow[i] = o.glow;
        }
      }
      if (changed) { mesh.instanceMatrix.needsUpdate = true; mesh.instanceColor.needsUpdate = true; mesh.geometry.attributes.aGlow.needsUpdate = true; }
    }
    return { add, finish, update, size, parts };
  }

  // ---------------------------------------------------------------- voxel motion (small pure functions of time)
  // fall: how far a cube still is from home (1 = at the start of its drop, 0 = landed), with one small bounce after
  // it lands. pop: 0 -> 1 with overshoot, for things that grow or swell. knockOff: pushed off, dropping and
  // shrinking. Every build and break in the clip is one of these three with a different delay per cube.
  const fall = (u, d = 0.3) => (u <= 0 ? 1 : u < d ? 1 - (u / d) * (u / d) : 0.07 * Math.exp(-8 * (u - d)) * Math.abs(Math.sin((u - d) * 22)));
  const pop = (u, f = 3.2, damp = 0.42) => (u <= 0 ? 0 : K.spring(u, f, damp));
  function knockOff(v, u, o) {
    if (u <= 0) return;
    o.z += (6 + 5 * v.h2) * u; o.x += (v.h - 0.5) * 6 * u; o.y += 3 * v.h2 * u - 36 * u * u;
    o.rx = u * (5 + 9 * v.h); o.rz = u * 8 * (v.h2 - 0.5); o.s *= 1 - K.seg(u, 0.08, 0.24);
  }
  // the base builds itself outward from the front centre: one column of cubes after another drops in and bounces
  const dropIn = (v, t, o) => { const u = t - v.t0; if (u <= 0) { o.s = 0; return; } o.y += fall(u, 0.34) * 11; o.s = Math.min(1, u / 0.1); };
  const waveDelay = (v) => -0.75 + 0.039 * Math.hypot(v.x, v.z - BASE.hz) + v.y * 0.005 + v.h * 0.04;
  // A change of word crosses the face from left to right in SWEEP seconds: at every column the old cubes are knocked
  // off and, a moment later, the new ones fly in from the front and click on. v.x is the cube's column on the base.
  const SWEEP = 0.22, sweepDelay = (v) => K.clamp((v.x + 18) / 36) * SWEEP + v.h * 0.04;
  const wordAnim = (tin, tout) => (v, t, o) => {
    const u = t - tin - sweepDelay(v);
    if (u <= 0) { o.s = 0; return; }
    const k = fall(u, 0.19); o.z += k * 9; o.y += k * 2; o.s = Math.min(1, u / 0.08);
    knockOff(v, t - tout - sweepDelay(v), o);
  };
  // the plant leans very slightly in the wind, more the higher up a cube is
  const sway = (y, t) => 0.0065 * Math.pow(Math.max(0, y), 1.3) * (Math.sin(t * 2.3) + 0.5 * Math.sin(t * 3.7 + 1));

  // ---------------------------------------------------------------- os modelos deste clipe
  // A base: um bloco de mar 55 x 21 cubos, 10 de altura, cantos arredondados; a camada de cima é a superfície, que ondula.
  function seaModel() {
    const n = K.noise(5);
    return shell(model((put) => {
      for (let x = -BASE.hx; x <= BASE.hx; x++) for (let z = -BASE.hz; z <= BASE.hz; z++) {
        const cx = Math.abs(x) - (BASE.hx - 3), cz = Math.abs(z) - (BASE.hz - 3);
        if (cx > 0 && cz > 0 && cx * cx + cz * cz > 3.4 * 3.4) continue;
        const wave = n.n2(x * 0.11, z * 0.11) > 0.05 ? 1 : 0;
        for (let y = 0; y <= BASE.top; y++) {
          const h = K.hash(x, y, z);
          let c = y === BASE.top ? (n.n2(x * 0.13 + 5, z * 0.13) > 0.1 ? 'seaB' : 'seaA') : y >= 6 + wave ? 'deepA' : y >= 3 + wave ? 'deepB' : 'deepC';
          if (y === BASE.top && h > 0.93) c = 'foam';
          put(x, y, z, c);
        }
      }
    }), true);
  }
  // O Carpathia (165 m, uma chaminé, quatro mastros), proa para +x. Origem na popa.
  const CARPATHIA = model((put) => {
    for (let x = 0; x <= 16; x++) {
      const hw = x >= 15 ? (x === 16 ? 0 : 1) : x <= 1 ? 1 : 2;
      for (let z = -hw; z <= hw; z++) for (let y = 0; y <= 2; y++) put(x, y, z, y === 0 ? 'hullRed' : 'hull');
      if (x % 2 === 0 && x > 1 && x < 15) { put(x, 1, -hw, 'lit'); put(x, 1, hw, 'lit'); }
    }
    for (let x = 4; x <= 11; x++) for (let z = -1; z <= 1; z++) for (let y = 3; y <= 4; y++) put(x, y, z, y === 4 && z === 1 && x % 2 ? 'lit' : 'white');
    for (let x = 10; x <= 11; x++) for (let z = -1; z <= 1; z++) put(x, 5, z, 'white');
    for (let y = 5; y <= 10; y++) for (let x = 7; x <= 8; x++) put(x, y, 0, y >= 10 ? 'black' : 'funnel');
    for (const mx of [1, 3, 13, 15]) for (let y = 3; y <= 10; y++) put(mx, y, 0, 'mast', { mast: 1 });
  });
  // O Titanic (269 m, quatro chaminés), proa para +x.
  const TITANIC = model((put) => {
    for (let x = 0; x <= 25; x++) {
      const hw = x >= 23 ? (x === 25 ? 0 : 1) : x <= 1 ? 1 : 2;
      for (let z = -hw; z <= hw; z++) for (let y = 0; y <= 3; y++) put(x, y, z, y === 0 ? 'hullRed' : 'hull');
      if (x % 2 === 1 && x > 1 && x < 23) { put(x, 2, -hw, 'lit'); put(x, 2, hw, 'lit'); }
    }
    for (let x = 3; x <= 21; x++) for (let z = -1; z <= 1; z++) for (let y = 4; y <= 5; y++) put(x, y, z, y === 5 && z === 1 && x % 2 ? 'lit' : 'white');
    for (let x = 5; x <= 19; x++) for (let z = -1; z <= 1; z++) put(x, 6, z, 'white');
    for (const fx of [6, 10, 14, 18]) for (let y = 7; y <= 11; y++) for (let x = fx; x <= fx + 1; x++) put(x, y, 0, y === 11 ? 'black' : 'buff');
    for (const mx of [1, 24]) for (let y = 4; y <= 12; y++) put(mx, y, 0, 'mast', { mast: 1 });
  });

  registerStyle({
    id: 'voxel_titanic',
    name: 'Voxel',
    family: 'Filters over 3D',
    look: 'Tudo feito de cubos, como uma maquete voxel numa base; paleta curta, cada cubo um tom diferente do vizinho, a palavra em cubos na frente da base.',
    motion: 'Os cubos animam: caem coluna por coluna, sobem camada por camada, estufam, estalam e são derrubados, sempre com um quique na chegada.',
    topic: 'Gancho do Titanic: Rostron vê a luz verde e pensa que é o Titanic boiando',
    duration: DURATION,
    fonts: [],
    render: { samples: 56, shutter: 0.5, tone: 'neutral', exposure: 1.0, bloom: 0.34, bloomThreshold: 1.0, vignette: 0.22, grain: 0.012, saturation: 1.06, fov: 16, background: PAL.floor },

    async build(S) {
      const { THREE, K, scene, camera } = S;
      const kit = voxelKit(S, { size: 0.25 }), V = kit.size;
      const stamp = (part, extra = 0) => { part.voxels.forEach((v) => { v.t0 = waveDelay(v) + extra; }); return part; };

      // ---- o mar: o corpo cai com a onda de abertura; a superfície ondula o tempo todo
      const sea = seaModel();
      const OPEN = [-1, 1.4];
      stamp(kit.add(sea.filter((v) => v.y < BASE.top), { anim: dropIn, window: OPEN }));
      stamp(kit.add(sea.filter((v) => v.y === BASE.top), { anim: (v, t, o) => {
        dropIn(v, t, o);
        o.y += 0.2 * Math.sin(t * 1.6 + v.x * 0.33 + v.z * 0.5) + 0.12 * Math.sin(t * 2.3 - v.x * 0.21 + v.z * 0.17);
        if (v.c === 'foam') o.s *= 0.55 + 0.45 * (0.5 + 0.5 * Math.sin(t * 2.1 + v.x));
      } }));

      // ---- palavras na frente da base
      STAGES.forEach((s, i) => {
        const tout = i + 1 < STAGES.length ? STAGES[i + 1].at - 0.1 : 99;
        kit.add(text(s.word, s.c || 'letter', 2), { at: [-Math.floor(textWidth(s.word) / 2), 1, BASE.hz + 1], shade: 0.35, anim: wordAnim(s.at, tout), window: [s.at - 0.1, tout + 0.7] });
      });

      // ---- o Carpathia: cai coluna por coluna, avança um pouco, para quando o capitão vê a luz; balança no mar
      const CP = [-25, GROUND, 3];
      const drift = K.track([[T.navio + 0.6, 0], [T.mira, 1.6, 'out']]);
      const rock = (t, lx) => 0.12 * Math.sin(t * 1.5 + lx * 0.12);
      kit.add(CARPATHIA, { at: CP, anim: (v, t, o) => {
        const u = t - (T.navio + v.lx * 0.025 + v.ly * 0.03 + v.h * 0.05);
        if (u <= 0) { o.s = 0; return; }
        o.y += fall(u, 0.3) * 12 + rock(t, v.lx); o.s = Math.min(1, u / 0.08); o.x += drift(t);
        if (v.mast) { o.sx = o.sz = 0.42; }
        if (v.c === 'lit') o.glow = 1.3;
      } });
      // fumaça: cubos cinza saem da chaminé, sobem, vão para trás e encolhem
      const NP = 16;
      kit.add(Array.from({ length: NP }, (_, i) => ({ x: 0, y: 0, z: 0, c: 'smoke', i })), { shade: 0.3, anim: (v, t, o) => {
        const t0 = T.navio + 0.9; if (t < t0) { o.s = 0; return; }
        const u = (((t - t0) / 2.2 + v.i / NP) % 1);
        if (t - t0 < v.i / NP * 2.2) { o.s = 0; return; }
        o.x = CP[0] + 7.5 + drift(t) - u * 5; o.y = CP[1] + 11 + u * 5 + rock(t, 7); o.z = CP[2] + Math.sin(v.i * 2.1) * 0.8;
        o.s = (0.7 + 0.9 * u) * (1 - K.seg(u, 0.65, 1)); o.rx = u * 2 + v.i; o.ry = u * 1.5;
      } });

      // ---- o retrato de Rostron (foto de 1913, domínio público) montado em cubos de sépia, numa moldura
      const img = await new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = 'assets/rostron_1912.jpg'; });
      const PW = 22, PH = 29, cv = document.createElement('canvas'); cv.width = PW; cv.height = PH;
      const cx2 = cv.getContext('2d'); cx2.filter = 'grayscale(1) contrast(1.35) brightness(1.05)'; cx2.drawImage(img, 262, 30, 240, 316, 0, 0, PW, PH);
      const px = cx2.getImageData(0, 0, PW, PH).data, dark = new THREE.Color('#2b2520'), light = new THREE.Color('#f3e8d2');
      const portrait = model((put) => {
        for (let x = -1; x <= PW; x++) for (let y = -1; y <= PH; y++) {
          if (x < 0 || y < 0 || x >= PW || y >= PH) { put(x, PH - 1 - y, 0, 'frame', { d: 0 }); continue; }
          const l = px[(y * PW + x) * 4] / 255, c = dark.clone().lerp(light, Math.pow(l, 0.9));
          put(x, PH - 1 - y, 0, '#' + c.getHexString(), { d: Math.hypot(x - PW / 2, (PH - 1 - y) - PH * 0.62) });
        }
      });
      const pM = new THREE.Matrix4().makeTranslation(-6 * V, (GROUND + 0.75) * V, -8 * V).multiply(new THREE.Matrix4().makeScale(0.7, 0.7, 0.7));
      kit.add(portrait, { matrix: pM, shade: 0.15, window: [T.foto - 0.1, T.fotoSai + 1.2], anim: (v, t, o) => {
        const g = pop(t - T.foto - (v.c === 'frame' ? 0 : 0.08 + v.d * 0.016), 3.4, 0.42); o.s = g; o.z += (1 - Math.min(1, g)) * 2;
        knockOff(v, t - T.fotoSai - (v.lx / PW) * 0.25, o);
      } });

      // ---- a luz verde e a linha de visada da ponte até ela
      const LP = [15, GROUND + 1.5, -1];
      const bridge = [CP[0] + 10.5 + 1.6, GROUND + 6, CP[2]];
      const NDASH = 18;
      kit.add(Array.from({ length: NDASH }, (_, i) => ({ x: 0, y: 0, z: 0, c: 'dash', i })), { shade: 0, glow: 0.35, window: [T.mira - 0.1, T.afunda + 1], anim: (v, t, o) => {
        const f = (v.i + 0.5) / NDASH; o.x = K.lerp(bridge[0], LP[0], f); o.y = K.lerp(bridge[1], LP[1] + 0.5, f); o.z = K.lerp(bridge[2], LP[2], f);
        o.s = 0.42 * pop(t - T.mira - f * (T.luz - T.mira), 3.6, 0.45) * (1 - K.seg(t, T.afunda + f * 0.3, T.afunda + 0.25 + f * 0.3));
      } });
      kit.add(model((put) => { for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) if (Math.abs(x) + Math.abs(y) + Math.abs(z) <= 1) put(x, y, z, 'green'); }), { at: LP, shade: 0.2, anim: (v, t, o) => {
        o.s = pop(t - T.luz, 3.2, 0.36); o.glow = 2.4 + 0.6 * Math.sin(t * 11) * Math.sin(t * 7.3);
        o.y += 0.15 * Math.sin(t * 1.6 + LP[0] * 0.33 + LP[2] * 0.5);
      } });
      const greenLight = new THREE.PointLight('#43ff86', 0, 0, 2); greenLight.position.set(LP[0] * V, (LP[1] + 1) * V, LP[2] * V + 0.3); scene.add(greenLight);

      // ---- o Titanic que ele imagina: sobe camada por camada, pálido; depois afunda pela proa
      const ghost = new THREE.Color(PAL.ghost);
      kit.add(TITANIC, { at: [1, GROUND, -7], window: [T.titanic - 0.1, T.afunda + T.afDur + 0.4], anim: (v, t, o) => {
        const g = pop(t - T.titanic - v.ly / 12 * T.titDur - v.h * 0.12, 3.2, 0.45); o.s = g; o.y -= (1 - Math.min(1, g)) * 1.5;
        if (v.mast) { o.sx = o.sz = 0.42; }
        o.to = ghost; o.mix = 0.5; if (v.c === 'lit') { o.glow = 0.9; o.mix = 0; }
        const u = t - T.afunda - (25 - v.lx) * 0.03 - v.h * 0.06;                     // a proa desce primeiro
        if (u > 0) { o.y -= 26 * u * u + 2 * u; o.rz = -u * 1.2; o.s *= 1 - K.seg(u, 0.35, 0.75); }
      } });
      // espuma onde o casco entra na água
      kit.add(Array.from({ length: 22 }, (_, i) => ({ x: 0, y: 0, z: 0, c: 'foam', i })), { shade: 0.2, window: [T.afunda - 0.1, T.afunda + T.afDur + 0.8], anim: (v, t, o) => {
        const u = t - T.afunda - (25 - (v.i % 11) * 2.4) * 0.03 - 0.05; if (u <= 0 || u > 0.7) { o.s = 0; return; }
        const a = v.i * 2.39; o.x = 1 + 25 - (v.i % 11) * 2.4 + Math.cos(a) * 3 * u; o.z = -7 + Math.sin(a) * 3.2 * u; o.y = GROUND + 0.6 + 7 * u - 16 * u * u;
        o.s = 0.6 * (1 - K.seg(u, 0.35, 0.7)); o.rx = u * 8;
      } });
      kit.finish();

      // ---- mesa e pedestal lisos, para que os cubos sejam a única textura
      const floorTex = K.canvasTex(512, 512, (ctx, w, h) => { const g = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w * 0.5); g.addColorStop(0, '#9fb2cc'); g.addColorStop(0.3, '#7e93b2'); g.addColorStop(0.7, '#5a6d8c'); g.addColorStop(1, '#45577a'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); });
      const floor = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), new THREE.MeshStandardMaterial({ color: '#ffffff', map: floorTex, roughness: 0.9 }));
      const plinthH = 0.5, baseY = -0.5 * V;
      floor.rotation.x = -Math.PI / 2; floor.position.y = baseY - plinthH; floor.receiveShadow = true; scene.add(floor);
      const plinth = new THREE.Mesh(K.roundedBox((BASE.hx * 2 + 11) * V, plinthH, (BASE.hz * 2 + 12) * V, 0.16, 6), new THREE.MeshStandardMaterial({ color: PAL.plinth, roughness: 0.45 }));
      plinth.position.set(0, baseY - plinthH / 2, 0.5 * V); plinth.castShadow = true; plinth.receiveShadow = true; scene.add(plinth);

      // ---- luz: o mesmo sol macio vindo da frente à esquerda, mais frio (é madrugada), e o céu que ocluí os cantos
      K.env(S, { top: '#9fb6da', horizon: '#dfe7f1', bottom: '#8b98a8', intensity: 0.3 });
      K.sun(S, { pos: [-8, 13, 9], target: [0, 1.5, 0], color: '#f1f0ff', power: 2.7, size: 13, soft: 0.5, mapSize: 4096 });
      K.skyLight(S, { color: '#c9d7ff', power: 1.2, size: 12, center: [0, 2, 0], mapSize: 2048 });

      // ---- câmera: um movimento só, da palavra ao navio, ao retrato, à luz e ao Titanic
      const rad = Math.PI / 180;
      const shot = K.path([   // [yaw, pitch, altura do quadro em cubos, alvo x, y, z]
        [0, [-14, 27, 26, 0, 6, 5]],
        [1.9, [-11, 26.5, 33, 0, 8, 4]],
        [4.8, [-8, 26, 35, -3, 10, 2]],
        [6.9, [-4, 25, 44, -1, 17, 0]],
        [8.4, [1, 25, 44, 1, 16, 0]],
        [9.6, [3, 25, 40, 2, 13, 0]],
        [10.6, [5, 25, 37, 3, 11, 0]],
        [13.4, [8, 25, 36, 2, 9, 0]],
        [16, [10, 25, 35, 2, 8, 0]],
      ]);
      const subject = K.path([[0, [0, 4, BASE.hz]], [4.6, [0, 4, BASE.hz]], [5.2, [-17, GROUND + 4, 3]], [6.7, [-17, GROUND + 4, 3]], [7.2, [1, GROUND + 10, -8]], [7.9, [1, GROUND + 10, -8]], [8.4, [LP[0], LP[1], LP[2]]], [10, [LP[0], LP[1], LP[2]]], [10.6, [13, GROUND + 5, -7]], [16, [13, GROUND + 3, -7]]]);

      return {
        update(t) {
          kit.update(t);
          greenLight.intensity = 9 * pop(t - T.luz, 3.2, 0.36) * (1 + 0.15 * Math.sin(t * 11));
          const [yaw, pitch, frameH, tx, ty, tz] = shot(t), dist = frameH * V / (2 * Math.tan(camera.fov / 2 * rad));
          const dir = [Math.sin(yaw * rad) * Math.cos(pitch * rad), Math.sin(pitch * rad), Math.cos(yaw * rad) * Math.cos(pitch * rad)];
          const pos = [tx * V + dir[0] * dist, ty * V + dir[1] * dist, tz * V + dir[2] * dist];
          K.look(camera, pos, [tx * V, ty * V, tz * V]);
          const depth = (p) => (pos[0] - p[0] * V) * dir[0] + (pos[1] - p[1] * V) * dir[1] + (pos[2] - p[2] * V) * dir[2];
          K.focus(camera, (depth([0, 4, BASE.hz + 2]) + depth(subject(t))) / 2, 0.22);
        },
      };
    },

    sound(k) {
      const K = globalThis.K, r = K.rng(8);
      k.bed('room', 0, DURATION, { gain: 0.2 });
      // o mar, baixo
      for (let x = -0.6, i = 0; x < DURATION; x += 3.1, i++) k.noise(Math.max(0, x), { dur: 3.8, color: 'brown', filter: 'lowpass', f: [[0, 260], [1.9, 620], [3.8, 240]], gain: 0.035, a: 1.6, hold: 0.4, bus: 'amb', pan: i % 2 ? 0.3 : -0.3 });
      k.music('pad', 0, DURATION, { bpm: 80, gain: 0.1, chords: [['A3', 'E4', 'C5'], ['F3', 'C4', 'A4'], ['G3', 'D4', 'B4'], ['E3', 'B3', 'G4']] });
      // a base se montando
      k.withMinor(() => { for (let t = 0.02; t < 1.1; t += 0.04 + r() * 0.03) k.play('tock', t, { gain: 0.2 * (1 - t / 1.3), f: 420 + r() * 500, pan: r.range(-0.7, 0.7) }); });
      // cada palavra nova: a velha é derrubada, a nova estala letra por letra
      STAGES.forEach((s, i) => {
        if (i) k.play('swish', s.at - 0.1, { gain: 0.5 });
        [...s.word].forEach((_, j) => k.play('tock', s.at + 0.19 + (j + 0.5) / s.word.length * SWEEP, { gain: 0.17, f: 980 + j * 60, pan: (j - s.word.length / 2) * 0.12 }));
      });
      // o Carpathia cai no mar coluna por coluna
      k.play('thud', T.navio + 0.3, { gain: 1.2, f: 120 });
      k.play('tock', T.navio + 0.02, { gain: 1.4, f: 380, pan: -0.4 });
      k.withMinor(() => { for (let t = 0; t < 0.6; t += 0.035 + r() * 0.02) k.play('tock', T.navio + 0.05 + t, { gain: 0.25, f: 300 + r() * 300, pan: -0.4 + t * 0.4 }); });
      // o retrato se monta: estalos do centro para fora
      k.play('pop', T.foto + 0.1, { gain: 1.3, f: 520, pan: -0.1 });
      k.withMinor(() => { for (let i = 0; i < 12; i++) k.play('tick', T.foto + 0.12 + i * 0.03, { gain: 0.2, f: 2200 + r() * 1500, pan: r.range(-0.3, 0.2) }); });
      k.play('swish', T.fotoSai, { gain: 0.8 });
      // a visada e a luz verde
      k.withMinor(() => { for (let i = 0; i < 9; i++) k.play('tick', T.mira + i * (T.luz - T.mira) / 9, { gain: 0.3, f: 3000 + i * 120, pan: -0.3 + i * 0.08 }); });
      k.play('ding', T.luz, { gain: 0.6, f: 'B5', pan: 0.35 }); k.play('sparkle', T.luz + 0.05, { gain: 0.3, n: 4 });
      // o Titanic imaginado sobe: estalos subindo em escala
      k.play('tock', T.titanic + 0.02, { gain: 1.5, f: 340, pan: 0.3 });
      const scale = ['A4', 'C5', 'E5', 'A5', 'C6', 'E6', 'A6'];
      k.withMinor(() => scale.forEach((n, i) => k.play('pop', T.titanic + 0.12 + i * T.titDur / scale.length, { gain: 0.22, f: globalThis.SOUND.hz(n), pan: 0.3 })));
      // afunda: baque surdo, água, estalos caindo
      k.play('thud', T.afunda, { gain: 1.6, f: 70, pan: 0.3 });
      k.noise(T.afunda + 0.05, { dur: 1.2, color: 'pink', filter: 'lowpass', f: [[0, 1800], [1.2, 300]], gain: 0.12, a: 0.05, pan: 0.3 });
      k.withMinor(() => { for (let i = 0; i < 8; i++) k.play('pop', T.afunda + 0.25 + i * 0.12, { gain: 0.2, f: 500 - i * 40, pan: 0.3 }); });
      k.play('tock', T.afundado + 0.02, { gain: 1.0, f: 420, pan: 0 }) ;
    },
  });
}
