// The champions wall: the back glass of a padel court. The panels flip over once, left to right, to show the
// next title, then rest. The camera never moves and nothing is tied to scroll speed: an earlier version with a
// flying ball and a drifting camera made people queasy.
import * as THREE from 'three';

const LIME = '#d9f24a', DISPLAY = '"Saira Condensed","Arial Narrow",sans-serif', DATA = '"Saira",sans-serif';
const loadImg = src => new Promise(r => { if (!src) return r(null); const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });

function wrap(g, text, max) { const out = []; let line = ''; for (const w of text.split(' ')) { const t = line ? line + ' ' + w : w; if (g.measureText(t).width > max && line) { out.push(line); line = w; } else line = t; } out.push(line); return out; }
function rounded(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }

// One poster per title, painted once and cut across the panels
function poster(item, img, W, H, tall) {
  const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  const u = tall ? W / 1040 : H / 840;
  g.fillStyle = item.c2; g.fillRect(0, 0, W, H);
  let q = g.createRadialGradient(tall ? W * .5 : W * .24, tall ? H * .3 : H * .45, 0, tall ? W * .5 : W * .24, tall ? H * .3 : H * .45, tall ? H * .75 : W * .62);
  q.addColorStop(0, item.c1); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  // court lines behind everything
  g.strokeStyle = 'rgba(255,255,255,.13)'; g.lineWidth = 5 * u; g.strokeRect(40 * u, 40 * u, W - 80 * u, H - 80 * u);
  g.beginPath(); if (tall) { g.moveTo(40 * u, H * .56); g.lineTo(W - 40 * u, H * .56); } else { g.moveTo(W * .44, 40 * u); g.lineTo(W * .44, H - 40 * u); } g.stroke();

  // art
  const ax = tall ? W / 2 : W * .225, ay = tall ? H * .285 : H / 2, as = tall ? 440 * u : 620 * u;
  g.save();
  if (item.art === 'cover' && img) {
    const bw = tall ? W : W * .44, bh = tall ? H * .56 : H, k = Math.max(bw / img.width, bh / img.height);
    g.beginPath(); g.rect(0, 0, bw, bh); g.clip(); g.drawImage(img, (bw - img.width * k) / 2, (bh - img.height * k) / 2, img.width * k, img.height * k);
    g.restore(); g.save(); q = tall ? g.createLinearGradient(0, bh * .6, 0, bh) : g.createLinearGradient(bw * .6, 0, bw, 0); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(1, item.c2); g.fillStyle = q; g.fillRect(0, 0, bw, bh);
  } else if (item.art === 'daisy') {
    g.translate(ax, ay); g.fillStyle = '#fff7e0'; g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 30 * u;
    for (let i = 0; i < 14; i++) { g.save(); g.rotate(i * Math.PI / 7); g.beginPath(); g.ellipse(0, -as * .29, as * .085, as * .21, 0, 0, 7); g.fill(); g.restore(); }
    g.fillStyle = '#ffb81f'; g.beginPath(); g.arc(0, 0, as * .15, 0, 7); g.fill();
  } else if (item.art === 'third') {
    g.fillStyle = '#fff'; g.font = `800 ${as * 1.15}px ${DISPLAY}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('3', ax - as * .2, ay + as * .06);
    g.fillStyle = LIME; g.font = `800 ${as * .34}px ${DISPLAY}`; g.fillText('RD', ax + as * .3, ay - as * .22);
  } else if (img) {
    const k = Math.min(as / img.width, as / img.height), w = img.width * k, h = img.height * k;
    g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 50 * u; g.shadowOffsetY = 22 * u; g.fillStyle = '#000'; rounded(g, ax - w / 2, ay - h / 2, w, h, 34 * u); g.fill(); g.shadowColor = 'transparent';
    g.clip(); g.drawImage(img, ax - w / 2 - 3, ay - h / 2 - 3, w + 6, h + 6);
  }
  g.restore();

  // words
  const x = tall ? 78 * u : W * .475, max = tall ? W - 150 * u : W * .485; let y = tall ? H * .64 : 165 * u;
  g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  g.fillStyle = LIME; g.font = `700 ${(tall ? 36 : 34) * u}px ${DATA}`; g.fillText(item.date, x, y, max);
  g.fillStyle = '#fff'; let size = (tall ? 132 : 200) * u; let rows;
  do { g.font = `800 ${size}px ${DISPLAY}`; rows = item.event.map(t => t.toUpperCase()); size *= .94; } while ((rows.length > 2 || rows.some(r => g.measureText(r).width > max)) && size > 40 * u);
  size /= .94; y += size * .95; rows.forEach(r => { g.fillText(r, x, y); y += size * .86; });
  if (item.score && !tall) {
    y = H - 100 * u; g.fillStyle = LIME; g.font = `800 ${215 * u}px ${DISPLAY}`; g.fillText(item.score, x, y); const sw = g.measureText(item.score).width;
    g.fillStyle = 'rgba(255,255,255,.86)'; g.font = `600 ${40 * u}px ${DATA}`; wrap(g, item.scoreNote, max - sw - 40 * u).forEach((r, i, a) => g.fillText(r, x + sw + 36 * u, y - (a.length - 1 - i) * 50 * u - 10 * u));
  }
  // soft reflections so it reads as glass
  g.globalCompositeOperation = 'lighter'; q = g.createLinearGradient(0, 0, W, H); q.addColorStop(.0, 'rgba(255,255,255,.10)'); q.addColorStop(.18, 'rgba(255,255,255,0)'); q.addColorStop(.52, 'rgba(255,255,255,0)'); q.addColorStop(.6, 'rgba(255,255,255,.07)'); q.addColorStop(.68, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  return c;
}

export async function createFlipWall(canvas, items, { tall = false, reduced = false, onReady } = {}) {
  await Promise.all([document.fonts.load(`800 80px "Saira Condensed"`), document.fonts.load(`700 30px "Saira"`)]).catch(() => {});
  const imgs = await Promise.all(items.map(i => loadImg(i.img)));
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  let cap = tall ? 2 : 1.5;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, 1, .1, 80);
  scene.add(new THREE.AmbientLight('#ffffff', 1.5)); const dl = new THREE.DirectionalLight('#ffffff', 1.75); dl.position.set(0, 1.5, 10); scene.add(dl);

  const COLS = tall ? 3 : 6, ROWS = tall ? 2 : 1, W = tall ? 5.2 : 12.4, H = tall ? 5.1 : 4.2, gap = .045, pw = W / COLS, ph = H / ROWS;
  const breathe = () => new Promise(r => setTimeout(r, 0));
  const mats = [];
  for (let i = 0; i < items.length; i++) {
    await breathe();
    const t = new THREE.CanvasTexture(poster(items[i], imgs[i], tall ? 1040 : 2480, tall ? 1020 : 840, tall)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    renderer.initTexture(t); // copy it across now, not later
    mats.push(new THREE.MeshLambertMaterial({ map: t }));
  }
  const edgeMat = new THREE.MeshLambertMaterial({ color: '#9fc4ff' }), edgeGeo = new THREE.BoxGeometry(pw - gap, ph - gap, .06);
  const panes = [];
  const build = (root) => {
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      const g = new THREE.Group(); g.position.set(-W / 2 + pw * (c + .5), ph * (r + .5), 0);
      const geo = (flip) => { const p = new THREE.PlaneGeometry(pw - gap, ph - gap), uv = p.attributes.uv; for (let i = 0; i < 4; i++) uv.setXY(i, (c + (uv.getX(i) * (pw - gap) + gap / 2) / pw) / COLS, (r + (uv.getY(i) * (ph - gap) + gap / 2) / ph) / ROWS); if (flip) p.rotateY(Math.PI); return p; };
      const front = new THREE.Mesh(geo(false), mats[0]), back = new THREE.Mesh(geo(true), mats[0]); front.position.z = .032; back.position.z = -.032;
      g.add(new THREE.Mesh(edgeGeo, edgeMat), front, back); root.add(g); panes.push({ g, front, back, c, r });
    }
  };
  const wall = new THREE.Group(), mirror = new THREE.Group(); mirror.scale.y = -1; mirror.position.y = -.1; scene.add(wall, mirror); build(wall); build(mirror);

  // steel frame
  const steel = new THREE.MeshLambertMaterial({ color: '#33415f' });
  const bar = (w, h, x, y) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, .1), steel); m.position.set(x, y, -.12); scene.add(m); };
  bar(W + .3, .09, 0, H + .05); for (let i = 0; i <= COLS; i++) bar(.05, H + .1, -W / 2 + i * pw, H / 2);

  // court floor over the mirror, so the wall reflects in it
  const fc = document.createElement('canvas'); fc.width = fc.height = 512; { const g = fc.getContext('2d'), q = g.createLinearGradient(0, 0, 0, 512); q.addColorStop(0, 'rgba(24,82,176,.80)'); q.addColorStop(.6, 'rgba(14,48,112,.93)'); q.addColorStop(1, 'rgba(7,11,23,1)'); g.fillStyle = q; g.fillRect(0, 0, 512, 512); g.fillStyle = 'rgba(255,255,255,.85)'; g.fillRect(0, 172, 512, 5); g.fillRect(254, 172, 4, 340); }
  const ft = new THREE.CanvasTexture(fc); ft.colorSpace = THREE.SRGBColorSpace;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(W * 2.6, 12), new THREE.MeshBasicMaterial({ map: ft, transparent: true })); floor.rotation.x = -Math.PI / 2; floor.position.set(0, -.05, 5.9); scene.add(floor);

  const N = items.length, DUR = 1.05;
  const cl = (v) => Math.min(1, Math.max(0, v)), ease = (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  let from = 0, to = 0, t01 = 1, want = 0, dist = 10, raf = 0, last = 0, seen = true, dead = false, slow = 0;
  const pose = () => {
    const dir = to >= from ? 1 : -1;
    for (const p of panes) {
      const o = (dir > 0 ? p.c : COLS - 1 - p.c) / COLS, t = ease(cl((t01 - o * .42) / .58));
      if (p.front.material !== mats[from]) p.front.material = mats[from]; if (p.back.material !== mats[to]) p.back.material = mats[to];
      p.g.rotation.y = -dir * Math.PI * t;
    }
    cam.position.set(0, H * .46, dist); cam.lookAt(0, H * (tall ? .46 : .44), 0);
  };
  const size = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; const r = Math.min(cap, devicePixelRatio || 1);
    if (canvas.width !== Math.floor(w * r) || canvas.height !== Math.floor(h * r)) { renderer.setPixelRatio(r); renderer.setSize(w, h, false); }
    cam.aspect = w / h; cam.updateProjectionMatrix(); const t = Math.tan(cam.fov * Math.PI / 360); dist = Math.max((W + (tall ? .25 : .9)) / 2 / (t * cam.aspect), (H + (tall ? .55 : .75)) / 2 / t); wake();
  };
  const tick = (now) => {
    raf = 0; if (dead) return; const gapMs = last ? now - last : 16, dt = Math.min(.05, gapMs / 1000); last = now;
    if (t01 >= 1 && want !== to) { from = to; to = want; t01 = 0; }
    if (t01 < 1) { t01 = reduced ? 1 : Math.min(1, t01 + dt / DUR); }
    if (gapMs > 30 && gapMs < 400) { if (++slow > 16 && Math.min(cap, devicePixelRatio || 1) > .8) { cap = Math.max(.75, Math.min(cap, devicePixelRatio || 1) - .25); slow = 0; size(); } } else if (slow > 0) slow -= .25;
    pose(); renderer.render(scene, cam); if ((t01 < 1 || want !== to) && seen) wake(); else last = 0;
  };
  const wake = () => { if (!raf && seen && !dead) raf = requestAnimationFrame(tick); };
  const ro = new ResizeObserver(size); ro.observe(canvas);
  const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); }); io.observe(canvas);

  // rehearse every flip on the hidden canvas, a step at a time, so nothing stalls on the first scroll
  size(); const gl = renderer.getContext(), px = new Uint8Array(4);
  for (let k = 0; k < N; k++) { if (dead) break; from = k; to = Math.min(N - 1, k + 1); t01 = .5; pose(); renderer.render(scene, cam); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); await breathe(); }
  from = to = want; t01 = 1; pose(); renderer.render(scene, cam); onReady && onReady();
  return {
    set(n) { want = Math.min(N - 1, Math.max(0, n)); wake(); },
    dispose() { dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); mats.forEach(m => { m.map.dispose(); m.dispose(); }); scene.traverse(o => o.geometry && o.geometry.dispose()); renderer.dispose(); },
  };
}
