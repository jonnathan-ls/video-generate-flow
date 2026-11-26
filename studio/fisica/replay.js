// studio/fisica/replay.js: toca no navegador a gravação feita por fisica.mjs (script comum; precisa de window.THREE).
//   FISICA.pose(bake, t, i, obj)      põe a peça i no quadro t (interpola posição e giro; esconde se ainda não existe ou já sumiu)
//   FISICA.posar(bake, t, objs)       idem para a lista inteira (objs[i] = mesh da peça i)
//   FISICA.sons(bake, o)              pancadas agrupadas em eventos de som: [{t, kind, gain, pan, som, nota, n}]
//   FISICA.tremida(bake, t, o)        força da tremida da câmera no instante t (soma das pancadas recentes)
(() => {
  const qa = { x: 0, y: 0, z: 0, w: 1 };
  let QA, QB;
  const lerp = (a, b, u) => a + (b - a) * u;
  function pose(bk, t, i, obj) {
    QA = QA || new THREE.Quaternion(); QB = QB || new THREE.Quaternion();
    const f = Math.min(Math.max(t * bk.fps, 0), bk.frames - 1.001), i0 = Math.floor(f), u = f - i0;
    const a = bk.pieces[i].xf, o = i0 * 7, n = o + 7;
    if (a[o + 1] < -10 && a[n + 1] < -10) { obj.visible = false; return; }
    obj.visible = true;
    if (a[o + 1] < -10) { obj.position.set(a[n], a[n + 1], a[n + 2]); obj.quaternion.set(a[n + 3], a[n + 4], a[n + 5], a[n + 6]); return; }
    if (a[n + 1] < -10) { obj.position.set(a[o], a[o + 1], a[o + 2]); obj.quaternion.set(a[o + 3], a[o + 4], a[o + 5], a[o + 6]); return; }
    obj.position.set(lerp(a[o], a[n], u), lerp(a[o + 1], a[n + 1], u), lerp(a[o + 2], a[n + 2], u));
    QA.set(a[o + 3], a[o + 4], a[o + 5], a[o + 6]); QB.set(a[n + 3], a[n + 4], a[n + 5], a[n + 6]);
    obj.quaternion.slerpQuaternions(QA, QB, u);
  }
  function posar(bk, t, objs) { for (let i = 0; i < objs.length; i++) if (objs[i]) pose(bk, t, i, objs[i]); }

  // Som: pancadas a cada `janela` s viram um evento; volume pela soma das velocidades. Peças grandes (não "caco")
  // pedem som grave; só cacos, som de entulho pequeno. `som` = descrição para o Earshot (inglês).
  function sons(bk, o = {}) {
    const jan = o.janela ?? 0.06, max = o.max ?? 40, pequeno = o.pequeno ?? ['chunk'];
    const somGrande = o.somGrande ?? 'a heavy concrete slab crashing down', somPequeno = o.somPequeno ?? 'small rubble pieces falling';
    const bins = {};
    for (const e of bk.impacts) { const b = Math.round(e.t / jan); (bins[b] = bins[b] || []).push(e); }
    let out = Object.entries(bins).map(([b, l]) => {
      const sum = l.reduce((s, e) => s + e.v, 0), x = l.reduce((s, e) => s + e.x, 0) / l.length, grande = l.some((e) => !pequeno.includes(e.kind));
      return { t: +(+b * jan).toFixed(3), kind: grande ? 'thud' : 'tock', gain: Math.min(grande ? 0.55 : 0.22, (grande ? 0.06 : 0.03) + sum * 0.012),
        pan: Math.max(-0.6, Math.min(0.6, x / 6)), som: grande ? somGrande : somPequeno, nota: `física: ${l.length} pancada(s)`, n: l.length, forca: sum };
    });
    // densidade: fica com as mais fortes (o mix não aguenta 80 pancadas em 3 s), na ordem do tempo
    if (out.length > max) out = out.sort((a, b) => b.forca - a.forca).slice(0, max).sort((a, b) => a.t - b.t);
    return out;
  }
  function tremida(bk, t, o = {}) {
    const lim = o.min ?? 2.6, k = o.k ?? 0.004, teto = o.teto ?? 0.12;
    let s = 0;
    for (const m of bk.marcas || []) { const u = t - m.t; if (u > 0 && u < 0.8 && (o.marcas ?? ['carga']).includes(m.nome)) s += 0.05 * Math.exp(-u * 6); }
    for (const e of bk.impacts) { if (e.v < lim) continue; const u = t - e.t; if (u > 0 && u < 0.5) s += k * e.v * Math.exp(-u * 9); }
    return Math.min(s, teto);
  }
  window.FISICA = { pose, posar, sons, tremida };
})();
