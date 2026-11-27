// Vellaro process scene: a kitchen that assembles step by step (Three.js, loaded on demand)
const section = document.getElementById('process');
const canvas = section && section.querySelector('.process__canvas');

if (section && canvas) {
  const hasGL = (() => {
    try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); }
    catch (e) { return false; }
  })();
  const conn = navigator.connection || {};
  const lowEnd = conn.saveData || /2g/.test(conn.effectiveType || '') || (navigator.deviceMemory && navigator.deviceMemory <= 2);
  if (!hasGL || lowEnd) {
    section.classList.add('no-webgl');
  } else {
    const io = new IntersectionObserver(async entries => {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      try { await boot(); } catch (err) { console.warn('Process scene failed', err); section.classList.add('no-webgl'); }
    }, { rootMargin: '900px 0px' });
    io.observe(section);
  }
}

async function boot() {
  const THREE = await import('./vendor/three.module.min.js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mobileQ = matchMedia('(max-width: 860px)');

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  const target = new THREE.Vector3(-0.2, 0.95, -0.4);

  // ---------- textures ----------
  const canvasTex = (w, h, draw) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = renderer.capabilities.getMaxAnisotropy();
    return t;
  };
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

  const planks = canvasTex(1024, 1024, (x, w, h) => {
    const rows = 14, rh = h / rows;
    for (let r = 0; r < rows; r++) {
      let px = -rnd() * 300;
      while (px < w) {
        const len = 260 + rnd() * 320;
        const l = 30 + rnd() * 9;
        x.fillStyle = `hsl(${26 + rnd() * 4},${34 + rnd() * 8}%,${l}%)`;
        x.fillRect(px, r * rh, len, rh);
        for (let g = 0; g < 7; g++) {
          x.strokeStyle = `rgba(35,20,8,${0.06 + rnd() * 0.08})`;
          x.lineWidth = 1 + rnd();
          const yy = r * rh + 4 + g * (rh - 8) / 6;
          x.beginPath(); x.moveTo(px, yy);
          x.bezierCurveTo(px + len * 0.3, yy + 3 - rnd() * 6, px + len * 0.7, yy + 3 - rnd() * 6, px + len, yy);
          x.stroke();
        }
        x.fillStyle = 'rgba(18,10,4,.6)'; x.fillRect(px, r * rh, 2, rh);
        px += len;
      }
      x.fillStyle = 'rgba(18,10,4,.55)'; x.fillRect(0, r * rh, w, 2);
    }
  });
  planks.wrapS = planks.wrapT = THREE.RepeatWrapping;

  const kraft = canvasTex(512, 512, (x, w, h) => {
    x.fillStyle = '#b39069'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) { x.fillStyle = `rgba(${rnd() > 0.5 ? '255,240,215' : '70,45,20'},${rnd() * 0.08})`; x.fillRect(rnd() * w, rnd() * h, 2, 2); }
    x.fillStyle = 'rgba(70,45,20,.35)';
    for (let i = 1; i < 4; i++) x.fillRect(0, i * h / 4, w, 3);
    x.fillStyle = 'rgba(70,120,170,.55)';
    for (let i = 1; i < 4; i++) x.fillRect(0, i * h / 4 - 6, w, 10);
  });

  // ---------- materials ----------
  const RAW_WALL = new THREE.Color('#7d766c'), PAINT_WALL = new THREE.Color('#d9ccb6');
  const RAW_CAB = new THREE.Color('#c8a675'), PAINT_CAB = new THREE.Color('#41564c');
  const wallMat = new THREE.MeshStandardMaterial({ color: RAW_WALL.clone(), roughness: 0.95 });
  const floorMat = new THREE.MeshStandardMaterial({ map: planks, roughness: 0.55 });
  const cabMat = new THREE.MeshStandardMaterial({ color: RAW_CAB.clone(), roughness: 0.6 });
  cabMat.userData.paint = 'cab';
  wallMat.userData.paint = 'wall';
  const quartz = new THREE.MeshStandardMaterial({ color: '#efebe3', roughness: 0.18 });
  const brass = new THREE.MeshStandardMaterial({ color: '#c39554', metalness: 0.55, roughness: 0.35, emissive: '#3a2a14', emissiveIntensity: 0.4 });
  const trim = new THREE.MeshStandardMaterial({ color: '#f2ece1', roughness: 0.45 });
  const seamMat = new THREE.MeshStandardMaterial({ color: '#bdb5a8', roughness: 1 });
  const dark = new THREE.MeshStandardMaterial({ color: '#211c18', roughness: 0.9 });

  const mesh = (geo, mat, cast = true) => { const m = new THREE.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = true; return m; };
  const box = (w, h, d, mat, x = 0, y = 0, z = 0) => { const m = mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); return m; };

  // ---------- shell ----------
  const W = 6, D = 5, H = 2.8;
  const shell = new THREE.Group(); scene.add(shell);
  shell.add(box(W + 0.2, 0.08, D + 0.2, floorMat, 0, -0.04, 0));
  const backWall = box(W + 0.2, H, 0.12, wallMat, 0, H / 2, -D / 2 - 0.06);
  const leftWall = box(0.12, H, D + 0.12, wallMat, -W / 2 - 0.06, H / 2, 0);
  shell.add(backWall, leftWall);
  // bronze hairline on the cut edges
  const edgeMat = new THREE.LineBasicMaterial({ color: '#c1975c', transparent: true, opacity: 0.55 });
  [backWall, leftWall].forEach(wl => { const e = new THREE.LineSegments(new THREE.EdgesGeometry(wl.geometry), edgeMat); wl.add(e); });
  const shadowPlane = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: 0.35 }));
  shadowPlane.rotation.x = -Math.PI / 2; shadowPlane.position.y = -0.081; shadowPlane.receiveShadow = true; scene.add(shadowPlane);

  // window on the left wall
  const win = new THREE.Group();
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.3), new THREE.MeshStandardMaterial({ color: '#1d1814', emissive: '#ffc27a', emissiveIntensity: 1.1 }));
  glass.rotation.y = Math.PI / 2; win.add(glass);
  [[0, 0.68, 1.12, 0.06], [0, -0.68, 1.12, 0.06], [0, 0, 0.04, 1.3], [0, 0, 1.0, 0.04]].forEach(([y, z0, w, h], i) => {
    const f = i < 2 ? box(0.05, 0.06, 1.12, trim, 0, i === 0 ? 0.68 : -0.68, 0) : i === 2 ? box(0.05, 1.3, 0.04, trim, 0, 0, 0) : box(0.05, 0.04, 1.0, trim, 0, 0, 0);
    win.add(f);
  });
  win.add(box(0.05, 1.42, 0.06, trim, 0, 0, 0.56), box(0.05, 1.42, 0.06, trim, 0, 0, -0.56), box(0.12, 0.04, 1.24, trim, 0.04, -0.72, 0));
  win.position.set(-W / 2 + 0.02, 1.6, 0.7);
  scene.add(win);
  // door on the left wall
  const door = new THREE.Group();
  door.add(box(0.05, 2.04, 0.86, trim, 0, 1.02, 0));
  door.add(box(0.06, 2.12, 0.06, trim, 0, 1.06, 0.46), box(0.06, 2.12, 0.06, trim, 0, 1.06, -0.46), box(0.06, 0.08, 0.98, trim, 0, 2.12, 0));
  const knob = mesh(new THREE.SphereGeometry(0.03, 16, 12), brass); knob.position.set(0.05, 1.0, 0.32); door.add(knob);
  door.position.set(-W / 2 + 0.02, 0, 1.85);
  scene.add(door);

  // ---------- animated registry ----------
  const anims = [];
  const reg = (obj, range, opts = {}) => {
    const mats = [];
    obj.traverse(o => {
      if (o.isMesh || o.isLine || o.isSprite) {
        if (!o.isSprite) o.material = o.material.clone();
        o.material.transparent = true;
        mats.push(o.material);
      }
    });
    const a = { obj, range, mats, base: obj.position.clone(), baseOp: mats.map(m => m.opacity), u: 0, dy: opts.dy || 0, grow: opts.grow || false, keepT: opts.keepTransparent || false };
    obj.visible = false;
    anims.push(a);
    scene.add(obj);
    return a;
  };

  // drywall seams (raw until paint)
  const seams = new THREE.Group();
  [-1.5, 0, 1.5].forEach(x => seams.add(box(0.1, H, 0.005, seamMat, x, H / 2, -D / 2 + 0.003)));
  [-1.2, 0.4].forEach(z => seams.add(box(0.005, H, 0.1, seamMat, -W / 2 + 0.003, H / 2, z)));
  reg(seams, [1, 3]);

  // 1. measure
  const dashed = new THREE.LineDashedMaterial({ color: '#d9b77f', dashSize: 0.12, gapSize: 0.07 });
  const line = pts => { const g = new THREE.BufferGeometry().setFromPoints(pts.map(p => new THREE.Vector3(...p))); const l = new THREE.Line(g, dashed); l.computeLineDistances(); return l; };
  const measure = new THREE.Group();
  measure.add(line([[-3, 0.02, 2.75], [3, 0.02, 2.75]]), line([[-3, 0.02, 2.6], [-3, 0.02, 2.9]]), line([[3, 0.02, 2.6], [3, 0.02, 2.9]]));
  measure.add(line([[3.15, 0, -2.45], [3.15, H, -2.45]]));
  measure.add(line([[-2, 0.02, -2.5], [1, 0.02, -2.5], [1, 0.02, -1.9], [-2, 0.02, -1.9], [-2, 0.02, -2.5]]));
  measure.add(line([[-2, 1.5, -2.49], [1.65, 1.5, -2.49], [1.65, 2.22, -2.49], [-2, 2.22, -2.49], [-2, 1.5, -2.49]]));
  reg(measure, [1, 1]);

  // 2. protect
  const protect = new THREE.Group();
  const paper = box(W - 0.1, 0.008, D - 0.1, new THREE.MeshStandardMaterial({ map: kraft, roughness: 0.95 }), 0, 0.006, 0);
  paper.castShadow = false;
  protect.add(paper);
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(D - 0.2, H - 0.05), new THREE.MeshStandardMaterial({ color: '#dfe9ee', roughness: 0.12, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false }));
  sheet.rotation.y = Math.PI / 2; sheet.position.set(2.35, H / 2, 0);
  protect.add(sheet);
  const pole = mesh(new THREE.CylinderGeometry(0.006, 0.006, H, 8), new THREE.MeshStandardMaterial({ color: '#b9b4ab', metalness: 0.8, roughness: 0.35 }));
  [-2.3, 0, 2.3].forEach(z => { const p = pole.clone(); p.position.set(2.35, H / 2, z); protect.add(p); });
  reg(protect, [2, 4], { keepTransparent: true });

  // 3. build: shaker doors
  const shaker = (w, h, handle = 'top') => {
    const g = new THREE.Group(), t = 0.022, r = 0.065;
    g.add(box(w, r, t, cabMat, 0, h / 2 - r / 2, 0), box(w, r, t, cabMat, 0, -h / 2 + r / 2, 0));
    g.add(box(r, h - 2 * r, t, cabMat, -w / 2 + r / 2, 0, 0), box(r, h - 2 * r, t, cabMat, w / 2 - r / 2, 0, 0));
    g.add(box(w - 2 * r, h - 2 * r, t * 0.5, cabMat, 0, 0, -t * 0.3));
    const bar = mesh(new THREE.CylinderGeometry(0.0065, 0.0065, 0.15, 10), brass);
    bar.position.set(w / 2 - r / 2, handle === 'top' ? h / 2 - 0.16 : -h / 2 + 0.16, t / 2 + 0.022);
    g.add(bar);
    [0.05, -0.05].forEach(o => { const post = mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.02, 8), brass); post.rotation.x = Math.PI / 2; post.position.set(bar.position.x, bar.position.y + o, t / 2 + 0.011); g.add(post); });
    return g;
  };
  const base = new THREE.Group();
  base.add(box(3, 0.1, 0.52, dark, -0.5, 0.05, -2.23));
  base.add(box(3, 0.8, 0.58, cabMat, -0.5, 0.5, -2.2));
  for (let i = 0; i < 4; i++) { const d = shaker(0.73, 0.74, 'top'); d.position.set(-1.875 + i * 0.75, 0.5, -1.895); base.add(d); }
  base.add(box(3.06, 0.04, 0.64, quartz, -0.5, 0.92, -2.18));
  reg(base, [3, 5], { dy: 0.45 });

  const uppers = new THREE.Group();
  uppers.add(box(3, 0.72, 0.34, cabMat, -0.5, 1.86, -2.33));
  for (let i = 0; i < 4; i++) { const d = shaker(0.73, 0.68, 'bottom'); d.position.set(-1.875 + i * 0.75, 1.86, -2.15); uppers.add(d); }
  reg(uppers, [3, 5], { dy: 0.45 });

  const pantry = new THREE.Group();
  pantry.add(box(0.62, 2.22, 0.6, cabMat, 1.33, 1.11, -2.2));
  const pd1 = shaker(0.58, 1.38, 'top'); pd1.position.set(1.33, 0.79, -1.89); pantry.add(pd1);
  const pd2 = shaker(0.58, 0.72, 'bottom'); pd2.position.set(1.33, 1.86, -1.89); pantry.add(pd2);
  reg(pantry, [3, 5], { dy: 0.45 });

  // 4. trim: crown and baseboards
  const crownShape = new THREE.Shape();
  crownShape.moveTo(0, 0); crownShape.lineTo(0, -0.13); crownShape.lineTo(0.015, -0.13);
  crownShape.quadraticCurveTo(0.03, -0.03, 0.13, -0.012); crownShape.lineTo(0.13, 0); crownShape.lineTo(0, 0);
  const crownGeo = len => new THREE.ExtrudeGeometry(crownShape, { depth: len, bevelEnabled: false, curveSegments: 12 });
  const crownBack = mesh(crownGeo(W), trim); crownBack.geometry.rotateY(-Math.PI / 2); crownBack.geometry.translate(W / 2, 0, 0); crownBack.position.set(0, H, -D / 2);
  const crownLeft = mesh(crownGeo(D), trim); crownLeft.geometry.translate(0, 0, -D / 2); crownLeft.position.set(-W / 2, H, 0);
  reg(crownBack, [4, 5], { grow: 'x' }); reg(crownLeft, [4, 5], { grow: 'z' });
  const baseBack = box(W, 0.13, 0.02, trim, 0, 0.065, -D / 2 + 0.01);
  const baseLeft = box(0.02, 0.13, D, trim, -W / 2 + 0.01, 0.065, 0);
  reg(baseBack, [4, 5], { grow: 'x' }); reg(baseLeft, [4, 5], { grow: 'z' });

  // 5. finish: under-cabinet light, styling
  const finish = new THREE.Group();
  finish.add(mesh(new THREE.BoxGeometry(2.95, 0.012, 0.03), new THREE.MeshStandardMaterial({ color: '#fff1d6', emissive: '#ffd59a', emissiveIntensity: 4 }), false));
  finish.children[0].position.set(-0.5, 1.493, -2.2);
  const vase = mesh(new THREE.CylinderGeometry(0.06, 0.085, 0.3, 32), new THREE.MeshStandardMaterial({ color: '#e9e1d3', roughness: 0.35 }));
  vase.position.set(-1.45, 1.09, -2.25); finish.add(vase);
  const stem = mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.45, 6), new THREE.MeshStandardMaterial({ color: '#6b5a3c' }));
  stem.position.set(-1.43, 1.42, -2.25); stem.rotation.z = 0.15; finish.add(stem);
  const bowl = mesh(new THREE.SphereGeometry(0.15, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#7a5634', roughness: 0.4, side: THREE.DoubleSide }));
  bowl.rotation.x = Math.PI; bowl.position.set(0.25, 1.09, -2.12); finish.add(bowl);
  const board = box(0.42, 0.025, 0.28, new THREE.MeshStandardMaterial({ color: '#a77c4f', roughness: 0.6 }), -0.65, 0.955, -2.3);
  board.rotation.y = 0.12; finish.add(board);
  const rug = box(2.4, 0.01, 1.1, new THREE.MeshStandardMaterial({ color: '#3a3029', roughness: 1 }), -0.5, 0.006, -0.9);
  rug.castShadow = false; finish.add(rug);
  reg(finish, [5, 5]);

  // ---------- lights ----------
  scene.add(new THREE.HemisphereLight('#fff2dc', '#2c241d', 0.9));
  const sun = new THREE.DirectionalLight('#ffe6c2', 2.1);
  sun.position.set(6, 8, 7); sun.target.position.set(-0.5, 0, -1);
  sun.castShadow = true;
  const sm = mobileQ.matches ? 512 : 1024;
  sun.shadow.mapSize.set(sm, sm);
  Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 1, far: 30 });
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02; sun.shadow.radius = 4;
  scene.add(sun, sun.target);
  const windowGlow = new THREE.PointLight('#ffb46b', 2.2, 6, 2); windowGlow.position.set(-2.55, 1.6, 0.7); scene.add(windowGlow);
  const leds = [-1.6, -0.5, 0.6].map(x => { const l = new THREE.PointLight('#ffd49a', 0, 1.8, 2); l.position.set(x, 1.42, -2.12); scene.add(l); return l; });

  const paintMats = { wall: [], cab: [] };
  scene.traverse(o => { if (o.material && o.material.userData && o.material.userData.paint) paintMats[o.material.userData.paint].push(o.material); });

  // ---------- sizing ----------
  const pin = section.querySelector('.process__pin');
  const titleEl = section.querySelector('.process__title');
  const listEl = section.querySelector('.pstep-list');
  let fitDist = 12;
  const layoutMobile = () => {
    if (!mobileQ.matches) { canvas.style.top = ''; canvas.style.height = ''; return; }
    const p = pin.getBoundingClientRect();
    const top = titleEl.getBoundingClientRect().bottom - p.top + 12;
    const bottom = listEl.getBoundingClientRect().top - p.top - 8;
    canvas.style.top = `${Math.round(top)}px`;
    canvas.style.height = `${Math.max(140, Math.round(bottom - top))}px`;
  };
  const resize = () => {
    layoutMobile();
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = mobileQ.matches ? 34 : 26;
    if (mobileQ.matches) camera.clearViewOffset();
    else camera.setViewOffset(w, h, -w * 0.2, -h * 0.02, w, h);
    camera.updateProjectionMatrix();
    // distance that fits the room inside the smaller field of view
    const vf = THREE.MathUtils.degToRad(camera.fov);
    const hf = 2 * Math.atan(Math.tan(vf / 2) * camera.aspect);
    fitDist = Math.max(2.5 / Math.sin(vf / 2), 3.75 / Math.sin(hf / 2));
  };
  new ResizeObserver(resize).observe(pin);
  window.addEventListener('resize', resize);
  resize();

  // ---------- loop ----------
  let visible = true;
  new IntersectionObserver(e => { visible = e[0].isIntersecting; }).observe(section);
  const ease = t => 1 - Math.pow(1 - t, 3);
  let paint = 0, glow = 0, last = performance.now(), idleFrames = 0;
  const camState = { a: 0.7, r: 10 };

  const frame = now => {
    requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!visible) return;
    const st = window.__vellaroProcess || { p: 0, step: 1 };
    let moving = false;
    const k = reduce ? 1 : 1 - Math.exp(-dt * 4.5);

    anims.forEach(a => {
      const t = st.step >= a.range[0] && st.step <= a.range[1] ? 1 : 0;
      a.u += (t - a.u) * k;
      if (Math.abs(t - a.u) < 0.001) a.u = t; else moving = true;
      const e = ease(a.u);
      a.obj.visible = a.u > 0.002;
      a.mats.forEach((m, i) => {
        m.opacity = a.baseOp[i] * a.u;
        const wantT = a.keepT || a.u < 0.999;
        if (m.transparent !== wantT) { m.transparent = wantT; m.needsUpdate = true; }
      });
      if (a.dy) a.obj.position.y = a.base.y + (1 - e) * a.dy;
      if (a.grow === 'z') a.obj.scale.set(1, 1, Math.max(0.001, e));
      else if (a.grow) a.obj.scale.set(Math.max(0.001, e), 1, 1);
    });

    paint += ((st.step >= 4 ? 1 : 0) - paint) * k;
    glow += ((st.step >= 5 ? 1 : 0) - glow) * k;
    paintMats.wall.forEach(m => m.color.copy(RAW_WALL).lerp(PAINT_WALL, paint));
    paintMats.cab.forEach(m => { m.color.copy(RAW_CAB).lerp(PAINT_CAB, paint); m.roughness = 0.6 - paint * 0.2; });
    leds.forEach(l => { l.intensity = glow * 1.6; });
    windowGlow.intensity = 2.2 + glow * 2.4;
    glass.material.emissiveIntensity = 1.1 + glow * 0.9;
    renderer.toneMappingExposure = 1.0 + glow * 0.12;

    const mob = mobileQ.matches;
    const ta = reduce ? 0.4 : 0.72 - st.p * 0.62;
    const tr = mob ? fitDist * (1 - glow * 0.05) : 16.5 - glow * 1.6;
    camState.a += (ta - camState.a) * (reduce ? 1 : 1 - Math.exp(-dt * 3));
    camState.r += (tr - camState.r) * (reduce ? 1 : 1 - Math.exp(-dt * 3));
    camera.position.set(target.x + Math.sin(camState.a) * camState.r, camState.r * 0.36, target.z + Math.cos(camState.a) * camState.r);
    camera.lookAt(target);
    if (Math.abs(ta - camState.a) > 0.0005 || Math.abs(tr - camState.r) > 0.002 || Math.abs((st.step >= 4 ? 1 : 0) - paint) > 0.002 || Math.abs((st.step >= 5 ? 1 : 0) - glow) > 0.002) moving = true;
    idleFrames = moving ? 0 : idleFrames + 1;
    if (idleFrames < 3) renderer.render(scene, camera);
  };
  requestAnimationFrame(frame);
  section.classList.add('has-scene');
}
