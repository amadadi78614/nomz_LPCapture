// Lowveld Padel 3D court: glass-walled padel court at night with a live rally.
// Camera is driven by scroll progress (0 = broadcast high angle, 1 = player's eye at the baseline).
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

const LIME = 0xd9f24a, COURT = 0x1d63c9, SURROUND = 0x0c1a3a, LINE = 0xffffff;

export function createCourt(canvas, { mobile = false, reduced = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !mobile, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.6));
  renderer.setClearColor(0x070b17);
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x070b17, 26, 70);
  const camera = new THREE.PerspectiveCamera(mobile ? 58 : 42, 1, 0.1, 200);

  scene.add(new THREE.HemisphereLight(0x9fb8ff, 0x0b1024, 0.9));
  const key = new THREE.DirectionalLight(0xffffff, 1.1); key.position.set(-6, 14, 8); scene.add(key);

  // ground + court
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), new THREE.MeshStandardMaterial({ color: SURROUND, roughness: 1 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -0.01; scene.add(ground);
  const grid = new THREE.GridHelper(120, 60, 0x1b2c58, 0x122046); grid.position.y = 0; grid.material.transparent = true; grid.material.opacity = 0.35; scene.add(grid);
  const court = new THREE.Mesh(new THREE.PlaneGeometry(20, 10), new THREE.MeshStandardMaterial({ color: COURT, roughness: 0.85, emissive: 0x07204a, emissiveIntensity: 0.6 }));
  court.rotation.x = -Math.PI / 2; scene.add(court);
  const pad = new THREE.Mesh(new THREE.PlaneGeometry(21.4, 11.4), new THREE.MeshStandardMaterial({ color: 0x0f3b85, roughness: 1 }));
  pad.rotation.x = -Math.PI / 2; pad.position.y = -0.005; scene.add(pad);

  // lines: sidelines, baselines, service lines (6.95 m from net), centre service line
  const lp = [];
  const seg = (x1, z1, x2, z2) => lp.push(x1, 0.012, z1, x2, 0.012, z2);
  seg(-10, -5, 10, -5); seg(-10, 5, 10, 5); seg(-10, -5, -10, 5); seg(10, -5, 10, 5);
  seg(-6.95, -5, -6.95, 5); seg(6.95, -5, 6.95, 5); seg(-6.95, 0, 6.95, 0);
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(lp, 3));
  const courtLines = new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: LINE }));
  const LINE_COUNT = lp.length / 3; lg.setDrawRange(0, 0); scene.add(courtLines);

  // net
  const net = new THREE.Mesh(new THREE.PlaneGeometry(10, 0.88, 40, 4), new THREE.MeshBasicMaterial({ color: 0xdfe8ff, wireframe: true, transparent: true, opacity: 0.55 }));
  net.rotation.y = Math.PI / 2; net.position.set(0, 0.44, 0); scene.add(net);
  const tape = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.06, 10), new THREE.MeshBasicMaterial({ color: 0xffffff })); tape.position.set(0, 0.9, 0); scene.add(tape);
  [-5.1, 5.1].forEach(z => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.95), new THREE.MeshStandardMaterial({ color: 0x9aa6c4 })); p.position.set(0, 0.47, z); scene.add(p); });

  // glass walls (back walls full width, side walls 4 m from each end) + mesh fence above / between
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x9cc4ff, transparent: true, opacity: 0.12, roughness: 0.05, metalness: 0, side: THREE.DoubleSide, depthWrite: false });
  const edgeMat = new THREE.LineBasicMaterial({ color: 0xbfd6ff, transparent: true, opacity: 0.55 });
  const meshMat = new THREE.LineBasicMaterial({ color: 0x40507a, transparent: true, opacity: 0.55 });
  const panel = (w, h, x, y, z, rotY) => {
    const g = new THREE.PlaneGeometry(w, h); const m = new THREE.Mesh(g, glassMat); m.position.set(x, y, z); m.rotation.y = rotY; scene.add(m);
    const e = new THREE.LineSegments(new THREE.EdgesGeometry(g), edgeMat); e.position.copy(m.position); e.rotation.y = rotY; scene.add(e);
  };
  const fence = (w, h, x, y, z, rotY, step = 0.25) => {
    const pts = [];
    for (let a = -w / 2; a <= w / 2 + 1e-6; a += step) pts.push(a, -h / 2, 0, a, h / 2, 0);
    for (let b = -h / 2; b <= h / 2 + 1e-6; b += step) pts.push(-w / 2, b, 0, w / 2, b, 0);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    const l = new THREE.LineSegments(g, meshMat); l.position.set(x, y, z); l.rotation.y = rotY; scene.add(l);
  };
  [-10, 10].forEach(x => {
    for (let i = 0; i < 5; i++) panel(2, 3, x, 1.5, -4 + i * 2, Math.PI / 2);
    fence(10, 1, x, 3.5, 0, Math.PI / 2, 0.33);
    [-5, 5].forEach(z => { for (let i = 0; i < 2; i++) panel(2, 3, x - Math.sign(x) * (1 + i * 2), 1.5, z, 0); fence(4, 1, x - Math.sign(x) * 2, 3.5, z, 0, 0.33); });
  });
  [-5, 5].forEach(z => fence(12, 3, 0, 1.5, z, 0, 0.33));
  // posts
  const postMat = new THREE.MeshStandardMaterial({ color: 0x1b2440, metalness: .6, roughness: .4 });
  for (const x of [-10, -8, -6, -2, 2, 6, 8, 10]) for (const z of [-5, 5]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.08, 4, 0.08), postMat); p.position.set(x, 2, z); scene.add(p); }

  // floodlights on tall poles
  const lamps = [];
  for (const [x, z] of [[-11, -7], [11, -7], [-11, 7], [11, 7]]) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 8), postMat); pole.position.set(x, 4, z); scene.add(pole);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.35, 0.5), new THREE.MeshBasicMaterial({ color: 0xffffff })); head.position.set(x, 8.1, z); head.lookAt(0, 0, 0); scene.add(head);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: 0xcfe0ff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    glow.scale.set(mobile ? 5 : 2.6, mobile ? 5 : 2.6, 1); glow.position.copy(head.position); scene.add(glow); lamps.push(glow);
    const sl = new THREE.SpotLight(0xe8f0ff, 30, 40, 0.7, 0.6, 1.4); sl.position.set(x, 8, z); sl.target.position.set(x * 0.3, 0, z * 0.3); scene.add(sl, sl.target);
  }

  // ball + trail
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.16, 24, 16), new THREE.MeshStandardMaterial({ color: LIME, emissive: LIME, emissiveIntensity: 0.55, roughness: 0.6 }));
  scene.add(ball);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: LIME, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.8 }));
  halo.scale.set(1.3, 1.3, 1); scene.add(halo);
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(0.2, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.35 }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.015; scene.add(shadow);
  const TRAIL = 40, trailPos = new Float32Array(TRAIL * 3), trailCol = new Float32Array(TRAIL * 3);
  const tg = new THREE.BufferGeometry(); tg.setAttribute('position', new THREE.BufferAttribute(trailPos, 3)); tg.setAttribute('color', new THREE.BufferAttribute(trailCol, 3));
  const trail = new THREE.Line(tg, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending }));
  scene.add(trail);

  // bounce ripples + glass flashes
  const ripples = [];
  for (let i = 0; i < 6; i++) { const r = new THREE.Mesh(new THREE.RingGeometry(0.15, 0.22, 40), new THREE.MeshBasicMaterial({ color: LIME, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })); r.rotation.x = -Math.PI / 2; r.position.y = 0.02; r.userData.t = 1; scene.add(r); ripples.push(r); }
  const flashes = [];
  for (let i = 0; i < 3; i++) { const f = new THREE.Mesh(new THREE.CircleGeometry(1.2, 32), new THREE.MeshBasicMaterial({ map: glowTex(), color: 0xcfe4ff, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })); f.rotation.y = Math.PI / 2; f.userData.t = 1; scene.add(f); flashes.push(f); }
  let ri = 0, fi = 0, shake = 0;
  const impact = (p, onGlass) => {
    if (onGlass) { const f = flashes[fi++ % flashes.length]; f.position.set(Math.sign(p.x) * 9.8, p.y, p.z); f.userData.t = 0; shake = 0.12; }
    else { const r = ripples[ri++ % ripples.length]; r.position.x = p.x; r.position.z = p.z; r.userData.t = 0; }
  };

  // rally: each shot = hit point -> bounce on far side -> (sometimes) off the back glass -> next hit point
  let legs = [], legT = 0, side = -1;
  const rnd = (a, b) => a + Math.random() * (b - a);
  function newShot(from) {
    side = -side;
    const bounce = new THREE.Vector3(side * rnd(4, 8.5), 0.08, rnd(-3.8, 3.8));
    const glass = Math.random() < 0.5;
    const out = [];
    out.push({ a: from.clone(), b: bounce, h: rnd(1.6, 3.2), d: rnd(0.9, 1.2), floor: true });
    if (glass) {
      const wall = new THREE.Vector3(side * 9.85, rnd(1, 1.8), bounce.z + rnd(-1.5, 1.5));
      const hit = new THREE.Vector3(side * rnd(6.5, 8), rnd(0.8, 1.2), wall.z + rnd(-1, 1));
      out.push({ a: bounce, b: wall, h: 0.9, d: 0.45, glass: true }, { a: wall, b: hit, h: 0.5, d: 0.55 });
    } else {
      const hit = new THREE.Vector3(side * rnd(8, 9.4), rnd(0.8, 1.3), bounce.z + rnd(-1.2, 1.2));
      out.push({ a: bounce, b: hit, h: 1.1, d: 0.55 });
    }
    return out;
  }
  legs = newShot(new THREE.Vector3(-8.5, 1, 0));
  const pos = new THREE.Vector3();
  for (let i = 0; i < TRAIL; i++) { trailPos.set([-8.5, 1, 0], i * 3); }

  let composer = null, bloom = null;
  if (!mobile) {
    composer = new EffectComposer(renderer); composer.addPass(new RenderPass(scene, camera));
    bloom = new UnrealBloomPass(new THREE.Vector2(512, 512), 0.7, 0.45, 0.72); composer.addPass(bloom); composer.addPass(new OutputPass());
  }
  let intro = reduced ? 1 : -1;
  let progress = 0, mx = 0, my = 0, w = 1, h = 1, running = true, raf = 0, last = performance.now(), t = 0;
  const camA = new THREE.Vector3(0, 21, 17), camB = new THREE.Vector3(-15.5, 2.3, 1.2), lookA = new THREE.Vector3(0, 0, 0), lookB = new THREE.Vector3(2, 0.9, 0);
  const camPos = new THREE.Vector3(), look = new THREE.Vector3();
  const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

  function resize() {
    const r = canvas.getBoundingClientRect(); w = Math.max(1, r.width); h = Math.max(1, r.height);
    renderer.setSize(w, h, false); if (composer) composer.setSize(w, h); camera.aspect = w / h;
    camera.fov = w / h < 0.8 ? 64 : 42; camera.updateProjectionMatrix();
  }
  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (!running) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now; t += dt;
    // ball
    if (!reduced) {
      let L = legs[0]; legT += dt / L.d;
      while (legT >= 1) { legT -= 1; if (L.floor) impact(L.b, false); if (L.glass) impact(L.b, true); legs.shift(); if (!legs.length) legs = newShot(L.b); L = legs[0]; }
      pos.lerpVectors(L.a, L.b, legT); pos.y += L.h * 4 * legT * (1 - legT);
    } else pos.set(3, 1.4, 0.5);
    ball.position.copy(pos); halo.position.copy(pos);
    shadow.position.x = pos.x; shadow.position.z = pos.z; shadow.material.opacity = 0.4 / (1 + pos.y);
    trailPos.copyWithin(3, 0, (TRAIL - 1) * 3); trailPos[0] = pos.x; trailPos[1] = pos.y; trailPos[2] = pos.z;
    for (let i = 0; i < TRAIL; i++) { const k = 1 - i / TRAIL; trailCol[i * 3] = 0.85 * k; trailCol[i * 3 + 1] = 0.95 * k; trailCol[i * 3 + 2] = 0.29 * k; }
    tg.attributes.position.needsUpdate = true; tg.attributes.color.needsUpdate = true;
    lamps.forEach((l, i) => l.material.opacity = 0.75 + Math.sin(t * 2 + i) * 0.08);
    if (intro < 0) lg.setDrawRange(0, 0); else if (intro < 1) { intro = Math.min(1, intro + dt / 1.8); lg.setDrawRange(0, Math.floor(LINE_COUNT * (1 - Math.pow(1 - intro, 3)) / 2) * 2); } else lg.setDrawRange(0, LINE_COUNT);
    ball.visible = halo.visible = trail.visible = intro > 0.6;
    ripples.forEach(r => { if (r.userData.t < 1) { r.userData.t = Math.min(1, r.userData.t + dt * 1.6); const k = r.userData.t; r.scale.setScalar(1 + k * 6); r.material.opacity = (1 - k) * 0.9; } });
    flashes.forEach(f => { if (f.userData.t < 1) { f.userData.t = Math.min(1, f.userData.t + dt * 2.2); f.material.opacity = (1 - f.userData.t) * 0.9; f.scale.setScalar(1 + f.userData.t); } });
    shake *= 0.86;
    // camera
    const p = ease(progress);
    camPos.lerpVectors(camA, camB, p); look.lerpVectors(lookA, lookB, p);
    if (!reduced) { camPos.x += Math.sin(t * 0.15) * 1.2 * (1 - p) + mx * 1.4; camPos.y += my * 0.8; camPos.z += Math.cos(t * 0.12) * 0.8 * (1 - p); }
    camera.position.copy(camPos); if (shake > 0.002) { camera.position.x += (Math.random() - .5) * shake; camera.position.y += (Math.random() - .5) * shake; }
    camera.lookAt(look);
    if (composer) composer.render(); else renderer.render(scene, camera);
  }
  resize(); addEventListener('resize', resize);
  raf = requestAnimationFrame(frame);
  return {
    setProgress(v) { progress = Math.max(0, Math.min(1, v)); },
    setPointer(x, y) { mx = x; my = y; },
    setRunning(v) { running = v; if (v) last = performance.now(); },
    dispose() { cancelAnimationFrame(raf); removeEventListener('resize', resize); composer && composer.dispose && composer.dispose(); renderer.dispose(); },
    intro() { if (intro < 0) intro = 0; }
  };
}

let _glow;
function glowTex() {
  if (_glow) return _glow;
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,255,255,.5)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64); _glow = new THREE.CanvasTexture(c); return _glow;
}
