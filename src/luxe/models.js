/* ============================================================================
   MERGEN — مدل‌های سه‌بعدی رویه‌ای (بدون فایل مدل)
   هر مدل از شکل‌های ساده ساخته می‌شود و متریال‌ها با نقش (role) عوض می‌شوند.
   واحد: متر. مرکز مدل روی زمین (y=0) و در مبدأ است.
   ============================================================================ */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

/* ---------------------------------------------------------------- ابزارها */
function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}
const hexToRgb = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const rgba = (hex, a) => {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r},${g},${b},${a})`;
};
const lighten = (hex, k) => {
  const [r, g, b] = hexToRgb(hex).map((v) => Math.min(255, Math.round(v + (255 - v) * k)));
  return '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('');
};

function canvasTex(canvas, repeat = [1, 1]) {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat[0], repeat[1]);
  t.anisotropy = 8;
  return t;
}

/* ------------------------------------------------------------------ چوب */
const WOODS = {
  walnut: { base: '#5b2f1c', dark: '#22100a', light: '#a4663c', figure: 'burl' },
  oak: { base: '#b88e5d', dark: '#7b5b36', light: '#e0c493', figure: 'straight' },
  ebony: { base: '#2a1a12', dark: '#0a0503', light: '#5a3a2a', figure: 'burl' },
  ash: { base: '#cdb99a', dark: '#9c8663', light: '#efe3cd', figure: 'straight' },
};

function woodCanvas(key, seed) {
  const W = WOODS[key] || WOODS.walnut;
  const N = 1024;
  const c = document.createElement('canvas');
  c.width = c.height = N;
  const x = c.getContext('2d');
  const R = rng(seed * 977 + 13);
  x.fillStyle = W.base;
  x.fillRect(0, 0, N, N);
  // ابرهای نرم رنگی
  for (let i = 0; i < 46; i++) {
    const cx = R() * N, cy = R() * N, r = 120 + R() * 320;
    const g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
    const col = R() < 0.5 ? W.dark : W.light;
    g.addColorStop(0, rgba(col, 0.1 + R() * 0.1));
    g.addColorStop(1, rgba(col, 0));
    x.fillStyle = g;
    x.fillRect(0, 0, N, N);
  }
  // رگه‌ها
  const burl = W.figure === 'burl';
  const lines = burl ? 520 : 380;
  for (let i = 0; i < lines; i++) {
    const y0 = R() * N;
    const amp = burl ? 12 + R() * 46 : 3 + R() * 10;
    const freq = 0.003 + R() * 0.011;
    const ph = R() * 6.28;
    const dark = R() < 0.55;
    x.strokeStyle = rgba(dark ? W.dark : W.light, 0.05 + R() * (dark ? 0.2 : 0.14));
    x.lineWidth = 0.4 + R() * (burl ? 2.2 : 1.4);
    x.beginPath();
    for (let px = 0; px <= N; px += 8) {
      let y = y0 + Math.sin(px * freq + ph) * amp + Math.sin(px * freq * 2.7 + ph * 1.3) * amp * 0.35;
      if (burl) y += Math.sin((px - N / 2) * (y0 - N / 2) * 0.00007) * 22;
      px === 0 ? x.moveTo(px, y) : x.lineTo(px, y);
    }
    x.stroke();
  }
  // چشم‌های برل (گره‌های دایره‌ای)
  if (burl) {
    for (let i = 0; i < 18; i++) {
      const cx = R() * N, cy = R() * N, rx = 8 + R() * 26, ry = rx * (0.5 + R() * 0.7);
      for (let k = 0; k < 6; k++) {
        x.strokeStyle = rgba(W.dark, 0.1 + R() * 0.12);
        x.lineWidth = 0.6 + R();
        x.beginPath();
        x.ellipse(cx, cy, rx * (1 + k * 0.5), ry * (1 + k * 0.5), R() * 0.4, 0, Math.PI * 2);
        x.stroke();
      }
    }
    // قرینه‌سازی (بوک‌مچ)
    x.save();
    x.translate(N, 0);
    x.scale(-1, 1);
    x.drawImage(c, 0, 0, N / 2, N, 0, 0, N / 2, N);
    x.restore();
  }
  return c;
}

/* ---------------------------------------------------------------- مرمر */
const MARBLES = {
  white: { base: '#efece6', vein: '#7d7a76', gold: false },
  nero: { base: '#1a1a1b', vein: '#d9d2c0', gold: true },
  verde: { base: '#2c5646', vein: '#d6e6dc', gold: false },
};
function marbleCanvas(key, seed) {
  const M = MARBLES[key] || MARBLES.white;
  const N = 1024;
  const c = document.createElement('canvas');
  c.width = c.height = N;
  const x = c.getContext('2d');
  const R = rng(seed * 313 + 5);
  x.fillStyle = M.base;
  x.fillRect(0, 0, N, N);
  for (let i = 0; i < 24; i++) {
    const cx = R() * N, cy = R() * N, r = 100 + R() * 260;
    const g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, rgba(M.vein, 0.07));
    g.addColorStop(1, rgba(M.vein, 0));
    x.fillStyle = g;
    x.fillRect(0, 0, N, N);
  }
  const veins = 16;
  for (let i = 0; i < veins; i++) {
    let px = R() * N, py = R() < 0.5 ? 0 : R() * N;
    let ang = R() * 6.28;
    const wBase = 0.6 + R() * 2.6;
    x.strokeStyle = rgba(M.gold && R() < 0.6 ? '#c9a15a' : M.vein, 0.25 + R() * 0.45);
    x.lineWidth = wBase;
    x.beginPath();
    x.moveTo(px, py);
    for (let s = 0; s < 70; s++) {
      ang += (R() - 0.5) * 0.9;
      px += Math.cos(ang) * 22;
      py += Math.sin(ang) * 22;
      x.lineTo(px, py);
    }
    x.stroke();
  }
  return c;
}

/* --------------------------------------------------------------- پارچه */
let _weave;
function weaveBump() {
  if (_weave) return _weave;
  const N = 256;
  const c = document.createElement('canvas');
  c.width = c.height = N;
  const x = c.getContext('2d');
  const R = rng(99);
  x.fillStyle = '#808080';
  x.fillRect(0, 0, N, N);
  for (let i = 0; i < 9000; i++) {
    const v = 90 + R() * 80;
    x.fillStyle = `rgb(${v},${v},${v})`;
    x.fillRect(R() * N, R() * N, 1 + R() * 2, 1 + R() * 2);
  }
  _weave = canvasTex(c, [5, 5]);
  _weave.colorSpace = THREE.NoColorSpace;
  return _weave;
}

/* ------------------------------------------------------------- متریال‌ها */
const cache = new Map();
const ACCENTS = {
  brass: () => new THREE.MeshStandardMaterial({ color: '#c9a15a', metalness: 1, roughness: 0.2 }),
  champagne: () => new THREE.MeshStandardMaterial({ color: '#d9c7a1', metalness: 1, roughness: 0.24 }),
  steel: () => new THREE.MeshStandardMaterial({ color: '#3c3f42', metalness: 1, roughness: 0.34 }),
  rose: () => new THREE.MeshStandardMaterial({ color: '#c98f78', metalness: 1, roughness: 0.22 }),
};

export function makeMaterial(spec, seed = 1) {
  const key = typeof spec === 'string' ? spec : JSON.stringify(spec) + ':' + seed;
  if (cache.has(key)) return cache.get(key);
  let m;
  if (typeof spec === 'string') {
    m = (ACCENTS[spec] || ACCENTS.brass)();
  } else if (spec.wood) {
    m = new THREE.MeshPhysicalMaterial({
      map: canvasTex(woodCanvas(spec.wood, seed)),
      roughness: 0.32,
      clearcoat: 1,
      clearcoatRoughness: 0.1,
      metalness: 0,
    });
  } else if (spec.marble) {
    m = new THREE.MeshPhysicalMaterial({
      map: canvasTex(marbleCanvas(spec.marble, seed)),
      roughness: 0.18,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
    });
  } else if (spec.fabric) {
    m = new THREE.MeshPhysicalMaterial({
      color: spec.fabric,
      roughness: 0.92,
      sheen: 1,
      sheenRoughness: 0.5,
      sheenColor: new THREE.Color(lighten(spec.fabric, 0.35)),
      bumpMap: weaveBump(),
      bumpScale: 0.6,
    });
  } else if (spec.leather) {
    m = new THREE.MeshPhysicalMaterial({ color: spec.leather, roughness: 0.5, clearcoat: 0.35, clearcoatRoughness: 0.4 });
  } else if (spec.lacquer) {
    m = new THREE.MeshPhysicalMaterial({ color: spec.lacquer, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.12 });
  } else {
    m = new THREE.MeshStandardMaterial({ color: '#888' });
  }
  cache.set(key, m);
  return m;
}

const FIXED = {
  bedding: () => new THREE.MeshPhysicalMaterial({ color: '#efe9de', roughness: 0.95, sheen: 1, sheenRoughness: 0.6, sheenColor: new THREE.Color('#ffffff') }),
  linen: () => new THREE.MeshPhysicalMaterial({ color: '#d8cdb6', roughness: 0.95, sheen: 0.6, sheenRoughness: 0.7, sheenColor: new THREE.Color('#ffffff') }),
  book: () => new THREE.MeshStandardMaterial({ color: '#2a1c14', roughness: 0.55 }),
  bookB: () => new THREE.MeshStandardMaterial({ color: '#7a3b2b', roughness: 0.55 }),
  shade: () => new THREE.MeshStandardMaterial({ color: '#f1e3c4', emissive: '#ffcf8a', emissiveIntensity: 0.9, roughness: 0.9 }),
  brass: ACCENTS.brass,
  glass: () => new THREE.MeshPhysicalMaterial({ color: '#d9efe6', roughness: 0.05, transmission: 0.0, transparent: true, opacity: 0.55, metalness: 0 }),
};
const fixedCache = {};
const fx = (k) => (fixedCache[k] ||= FIXED[k]());

/* نقش‌ها → متریال از روی finish */
export function materialsFor(finish) {
  const p = finish.primary;
  const wood = (s, seed) => makeMaterial(s, seed);
  return {
    primary: wood(p, 1),
    panelA: wood(p, 11),
    panelB: wood(p, 12),
    secondary: wood(finish.secondary, 2),
    accent: makeMaterial(finish.accent || 'brass'),
    soft: makeMaterial(finish.soft || { fabric: '#1d4a3d' }),
  };
}

export function applyFinish(group, finish) {
  const mats = materialsFor(finish);
  group.traverse((o) => {
    if (o.isMesh && o.userData.role && mats[o.userData.role]) o.material = mats[o.userData.role];
  });
}

/* -------------------------------------------------------------- هندسه‌ها */
function rbox(w, h, d, r = 0.01) {
  const rad = Math.max(0.001, Math.min(r, w / 2 - 1e-4, h / 2 - 1e-4, d / 2 - 1e-4));
  return new RoundedBoxGeometry(w, h, d, 3, rad);
}

function add(g, geo, role, x = 0, y = 0, z = 0, rot) {
  const m = new THREE.Mesh(geo, role ? undefined : undefined);
  m.position.set(x, y, z);
  if (rot) m.rotation.set(rot[0] || 0, rot[1] || 0, rot[2] || 0);
  m.castShadow = m.receiveShadow = true;
  m.userData.role = role;
  g.add(m);
  return m;
}
function addFixed(g, geo, fixedKey, x = 0, y = 0, z = 0, rot) {
  const m = new THREE.Mesh(geo, fx(fixedKey));
  m.position.set(x, y, z);
  if (rot) m.rotation.set(rot[0] || 0, rot[1] || 0, rot[2] || 0);
  m.castShadow = m.receiveShadow = true;
  g.add(m);
  return m;
}

function vase(h = 0.28, r = 0.07) {
  const pts = [];
  const prof = [[0.0, 0], [0.55, 0], [0.7, 0.15], [1.0, 0.45], [0.8, 0.8], [0.4, 0.92], [0.42, 1.0], [0.55, 1.04]];
  prof.forEach(([a, b]) => pts.push(new THREE.Vector2(a * r, b * h)));
  return new THREE.LatheGeometry(pts, 40);
}

/* --------------------------------------------------------------- کنسول */
function buildConsole(o) {
  const { w, d, h, tv } = o;
  const g = new THREE.Group();
  const legH = tv ? 0.1 : 0.17, topT = 0.04, bodyH = h - legH - topT;
  const yBody = legH + bodyH / 2;
  add(g, rbox(w, bodyH, d, 0.012), 'secondary', 0, yBody, 0);
  add(g, rbox(w + 0.05, topT, d + 0.04, 0.012), 'primary', 0, legH + bodyH + topT / 2, 0);
  add(g, rbox(w + 0.052, 0.008, d + 0.042, 0.003), 'accent', 0, legH + bodyH + 0.001, 0);
  const n = 4, gap = 0.012;
  const pw = (w - 0.08 - gap * (n - 1)) / n, ph = bodyH - 0.08;
  for (let i = 0; i < n; i++) {
    const x = -w / 2 + 0.04 + pw / 2 + i * (pw + gap);
    add(g, rbox(pw + 0.016, ph + 0.016, 0.008, 0.003), 'accent', x, yBody, d / 2 + 0.001);
    add(g, rbox(pw, ph, 0.014, 0.004), i % 2 ? 'panelB' : 'panelA', x, yBody, d / 2 + 0.006);
    const hx = i % 2 === 0 ? x + pw / 2 - 0.03 : x - pw / 2 + 0.03;
    add(g, rbox(0.012, Math.min(0.16, ph * 0.5), 0.016, 0.005), 'accent', hx, yBody, d / 2 + 0.021);
  }
  add(g, rbox(w - 0.1, 0.02, d - 0.08, 0.006), 'accent', 0, legH - 0.01, 0);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    add(g, new THREE.CylinderGeometry(0.026, 0.011, legH, 20), 'accent', sx * (w / 2 - 0.08), legH / 2, sz * (d / 2 - 0.07));
  }
  // دکور روی رویه
  const top = legH + bodyH + topT;
  const v = addFixed(g, vase(0.3, 0.075), 'brass', w * 0.3, top, 0);
  addFixed(g, rbox(0.26, 0.03, 0.19, 0.006), 'book', -w * 0.28, top + 0.015, 0, [0, 0.25, 0]);
  addFixed(g, rbox(0.24, 0.025, 0.17, 0.006), 'bookB', -w * 0.28, top + 0.0425, 0, [0, -0.1, 0]);
  addFixed(g, new THREE.SphereGeometry(0.05, 28, 20), 'brass', -w * 0.28, top + 0.085, 0);
  v.castShadow = true;
  return g;
}

/* ------------------------------------------------------------- میز جلومبلی */
function roundTable(g, r, h, ox = 0, oz = 0) {
  add(g, new THREE.CylinderGeometry(r, r, 0.035, 72), 'secondary', ox, h - 0.0175, oz);
  const rim = add(g, new THREE.TorusGeometry(r + 0.001, 0.006, 14, 96), 'accent', ox, h - 0.035, oz, [Math.PI / 2, 0, 0]);
  rim.scale.z = 1;
  add(g, new THREE.CylinderGeometry(r * 0.74, r * 0.74, 0.022, 56), 'primary', ox, h * 0.34, oz);
  for (let k = 0; k < 4; k++) {
    const a = (k * Math.PI) / 2 + Math.PI / 4;
    add(g, new THREE.CylinderGeometry(0.014, 0.014, h - 0.05, 16), 'accent', ox + Math.cos(a) * r * 0.66, (h - 0.05) / 2 + 0.01, oz + Math.sin(a) * r * 0.66);
    add(g, new THREE.CylinderGeometry(0.022, 0.022, 0.01, 16), 'accent', ox + Math.cos(a) * r * 0.66, 0.005, oz + Math.sin(a) * r * 0.66);
  }
}

function buildCoffee(o) {
  const { w, d, h, shape } = o;
  const g = new THREE.Group();
  if (shape === 'round') {
    roundTable(g, w / 2, h);
  } else {
    const base = 0.1;
    add(g, rbox(w * 0.78, base, d * 0.74, 0.02), 'accent', 0, base / 2 + 0.01, 0);
    add(g, rbox(w, h - base - 0.02, d, 0.04), 'primary', 0, base + (h - base - 0.02) / 2, 0);
    add(g, rbox(w + 0.012, 0.024, d + 0.012, 0.011), 'accent', 0, base + 0.022, 0);
    add(g, rbox(w - 0.1, 0.01, d - 0.1, 0.004), 'secondary', 0, h - 0.004, 0);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(g, new THREE.CylinderGeometry(0.02, 0.012, 0.02, 16), 'accent', sx * w * 0.36, 0.01, sz * d * 0.34);
    addFixed(g, rbox(0.3, 0.035, 0.22, 0.006), 'book', -w * 0.18, h + 0.0, 0.0, [0, 0.35, 0]);
    addFixed(g, rbox(0.28, 0.03, 0.2, 0.006), 'bookB', -w * 0.18, h + 0.032, 0, [0, -0.05, 0]);
    addFixed(g, vase(0.26, 0.06), 'brass', w * 0.2, h, 0.0);
  }
  return g;
}

function buildSide() {
  const g = new THREE.Group();
  roundTable(g, 0.27, 0.55, -0.2, 0.0);
  roundTable(g, 0.21, 0.42, 0.32, 0.16);
  return g;
}

/* ---------------------------------------------------------------- مبل */
function buildSofa(o) {
  const { w, d, h, seats } = o;
  const g = new THREE.Group();
  const legH = 0.13, baseH = 0.17;
  const armW = seats > 1 ? 0.2 : 0.17;
  add(g, rbox(w, baseH, d, 0.05), 'primary', 0, legH + baseH / 2, 0);
  const armTop = 0.64;
  for (const s of [-1, 1]) add(g, rbox(armW, armTop - legH, d, 0.085), 'primary', s * (w / 2 - armW / 2), legH + (armTop - legH) / 2, 0);
  const backH = h - legH;
  add(g, rbox(w - 2 * armW + 0.04, backH, 0.24, 0.08), 'primary', 0, legH + backH / 2, -d / 2 + 0.12);
  const inner = w - 2 * armW - 0.01;
  const sw = inner / seats - 0.008;
  for (let i = 0; i < seats; i++) {
    const x = -inner / 2 + sw / 2 + i * (sw + 0.008) + 0.004;
    add(g, rbox(sw, 0.17, d - 0.3, 0.065), 'primary', x, legH + baseH + 0.075, 0.1);
    add(g, rbox(sw, 0.4, 0.17, 0.075), 'primary', x, legH + baseH + 0.34, -d / 2 + 0.34, [-0.2, 0, 0]);
  }
  for (const s of [-1, 1]) {
    add(g, rbox(0.4, 0.4, 0.13, 0.07), 'soft', s * (inner / 2 - 0.16), legH + baseH + 0.3, -d / 2 + 0.52, [-0.18, s * -0.35, s * 0.08]);
  }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    add(g, new THREE.CylinderGeometry(0.032, 0.014, legH, 20), 'accent', sx * (w / 2 - 0.09), legH / 2, sz * (d / 2 - 0.09));
  }
  return g;
}

/* ---------------------------------------------------------------- تخت */
function nightstand(g, x, z, s = 1) {
  add(g, rbox(0.5, 0.42, 0.4, 0.012), 'secondary', x, 0.16 + 0.21, z);
  add(g, rbox(0.46, 0.14, 0.012, 0.004), 'panelA', x, 0.16 + 0.31, z + 0.205);
  add(g, rbox(0.46, 0.14, 0.012, 0.004), 'panelB', x, 0.16 + 0.15, z + 0.205);
  add(g, new THREE.SphereGeometry(0.014, 16, 12), 'accent', x, 0.16 + 0.31, z + 0.22);
  add(g, new THREE.SphereGeometry(0.014, 16, 12), 'accent', x, 0.16 + 0.15, z + 0.22);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(g, new THREE.CylinderGeometry(0.022, 0.011, 0.16, 16), 'accent', x + sx * 0.2, 0.08, z + sz * 0.15);
  add(g, new THREE.CylinderGeometry(0.06, 0.07, 0.015, 24), 'accent', x, 0.16 + 0.4275 + 0.0, z - 0.04);
  add(g, new THREE.CylinderGeometry(0.01, 0.01, 0.2, 12), 'accent', x, 0.16 + 0.42 + 0.1, z - 0.04);
  addFixed(g, new THREE.CylinderGeometry(0.1, 0.13, 0.17, 28, 1, true), 'shade', x, 0.16 + 0.42 + 0.3, z - 0.04);
}

function buildBed(o) {
  const { w, d, h, style } = o;
  const g = new THREE.Group();
  const mw = w - 0.3, ml = d - 0.2;
  const zBack = -ml / 2 - 0.05;
  add(g, rbox(mw + 0.12, 0.26, ml + 0.1, 0.03), style === 'classic' ? 'secondary' : 'primary', 0, 0.2, 0);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(g, new THREE.CylinderGeometry(0.03, 0.016, 0.09, 18), 'accent', sx * (mw / 2 - 0.02), 0.045, sz * (ml / 2 - 0.02));
  add(g, rbox(mw, 0.26, ml, 0.06), 'bedding', 0, 0.46, 0);
  g.children[g.children.length - 1].userData.role = undefined;
  g.children[g.children.length - 1].material = fx('bedding');
  // تاج
  const hbW = mw + 0.3;
  if (style === 'channel') {
    add(g, rbox(hbW, h - 0.1, 0.1, 0.03), 'primary', 0, 0.1 + (h - 0.1) / 2, zBack);
    const n = Math.floor(hbW / 0.13);
    const cw = hbW / n;
    for (let i = 0; i < n; i++) {
      const cap = add(g, new THREE.CapsuleGeometry(cw * 0.46, h - 0.62, 6, 18), 'primary', -hbW / 2 + cw / 2 + i * cw, 0.62 + (h - 0.62) / 2 - 0.02, zBack + 0.07);
      cap.scale.z = 0.7;
    }
    add(g, rbox(hbW + 0.04, 0.025, 0.12, 0.01), 'accent', 0, h + 0.005, zBack);
  } else {
    // کلاسیک: تاج قوسی
    const shape = new THREE.Shape();
    const hw = hbW / 2;
    shape.moveTo(-hw, 0);
    shape.lineTo(hw, 0);
    shape.lineTo(hw, h * 0.72);
    shape.quadraticCurveTo(hw * 0.9, h, 0, h);
    shape.quadraticCurveTo(-hw * 0.9, h, -hw, h * 0.72);
    shape.lineTo(-hw, 0);
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.09, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 3, curveSegments: 24 });
    const m = add(g, geo, 'secondary', 0, 0.1, zBack - 0.045);
    add(g, rbox(hbW - 0.2, h * 0.58, 0.02, 0.01), 'panelA', 0, 0.1 + h * 0.42, zBack + 0.065);
  }
  // لحاف، رانر و بالش
  add(g, rbox(mw + 0.04, 0.07, ml * 0.58, 0.03), 'soft', 0, 0.6, ml * 0.2);
  g.children[g.children.length - 1].userData.role = 'soft';
  addFixed(g, rbox(mw + 0.06, 0.02, 0.38, 0.01), 'linen', 0, 0.64, ml * 0.08);
  for (const sx of [-1, 1]) {
    addFixed(g, rbox(0.62, 0.15, 0.42, 0.07), 'bedding', sx * (mw * 0.25), 0.66, -ml / 2 + 0.34, [-0.16, 0, 0]);
    addFixed(g, rbox(0.48, 0.13, 0.34, 0.06), 'linen', sx * (mw * 0.25), 0.74, -ml / 2 + 0.42, [-0.35, 0, 0]);
  }
  add(g, rbox(0.4, 0.4, 0.12, 0.06), 'soft', 0, 0.76, -ml / 2 + 0.5, [-0.4, 0, 0]);
  // پاتختی‌ها
  nightstand(g, -(mw / 2 + 0.45), zBack + 0.35);
  nightstand(g, mw / 2 + 0.45, zBack + 0.35);
  return g;
}

/* ------------------------------------------------------- میز ناهارخوری */
function chair(g, x, z, rotY) {
  const c = new THREE.Group();
  add(c, rbox(0.46, 0.075, 0.46, 0.03), 'soft', 0, 0.46, 0);
  add(c, rbox(0.46, 0.52, 0.065, 0.03), 'soft', 0, 0.76, -0.215, [-0.08, 0, 0]);
  add(c, rbox(0.5, 0.03, 0.5, 0.012), 'accent', 0, 0.41, 0);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    add(c, new THREE.CylinderGeometry(0.02, 0.012, 0.4, 14), 'accent', sx * 0.2, 0.2, sz * 0.2);
  }
  c.position.set(x, 0, z);
  c.rotation.y = rotY;
  g.add(c);
}

function buildDining(o) {
  const { w, d, h, seats, oval } = o;
  const g = new THREE.Group();
  const topT = 0.05;
  if (oval) {
    const top = add(g, new THREE.CylinderGeometry(0.5, 0.5, topT, 96), 'secondary', 0, h - topT / 2, 0);
    top.scale.set(w, 1, d);
    const rim = add(g, new THREE.TorusGeometry(0.5, 0.0035, 12, 128), 'accent', 0, h - topT, 0, [Math.PI / 2, 0, 0]);
    rim.scale.set(w, d, 1);
    add(g, new THREE.CylinderGeometry(0.17, 0.2, h - topT - 0.04, 36), 'primary', 0, (h - topT) / 2 + 0.02, 0);
    add(g, new THREE.CylinderGeometry(0.4, 0.42, 0.04, 48), 'accent', 0, 0.02, 0);
  } else {
    add(g, rbox(w, topT, d, 0.015), 'primary', 0, h - topT / 2, 0);
    add(g, rbox(w + 0.004, 0.012, d + 0.004, 0.005), 'accent', 0, h - topT + 0.006, 0);
    for (const s of [-1, 1]) {
      add(g, new THREE.CylinderGeometry(0.1, 0.14, h - topT - 0.07, 28), 'secondary', s * w * 0.27, (h - topT) / 2 + 0.035, 0);
      add(g, rbox(0.1, 0.07, d * 0.62, 0.02), 'secondary', s * w * 0.27, 0.035, 0);
      add(g, rbox(0.75, 0.04, 0.09, 0.015), 'accent', s * w * 0.27, 0.02, 0);
    }
  }
  addFixed(g, vase(0.34, 0.08), 'brass', 0, h, 0);
  const perSide = Math.max(2, Math.round((seats - 2) / 2));
  const span = (w * (oval ? 0.62 : 0.78));
  for (let i = 0; i < perSide; i++) {
    const x = perSide === 1 ? 0 : -span / 2 + (span * i) / (perSide - 1);
    chair(g, x, d / 2 + 0.2, Math.PI);
    chair(g, x, -d / 2 - 0.2, 0);
  }
  chair(g, w / 2 + (oval ? 0.1 : 0.22), 0, -Math.PI / 2);
  chair(g, -w / 2 - (oval ? 0.1 : 0.22), 0, Math.PI / 2);
  return g;
}

/* ----------------------------------------------------------------- ورود */
export function buildModel(product, finishId) {
  const { w, d, h } = product.dims;
  const m = { w: w / 100, d: d / 100, h: h / 100, ...(product.modelOpts || {}) };
  let g;
  switch (product.model) {
    case 'console': g = buildConsole(m); break;
    case 'coffee': g = buildCoffee({ shape: 'rect', ...m }); break;
    case 'side': g = buildSide(m); break;
    case 'sofa': g = buildSofa({ seats: 3, ...m }); break;
    case 'armchair': g = buildSofa({ ...m, seats: 1 }); break;
    case 'bed': g = buildBed({ style: 'channel', ...m }); break;
    case 'dining': g = buildDining({ seats: 6, ...m }); break;
    default: g = buildConsole(m);
  }
  const finish = product.finishes.find((f) => f.id === finishId) || product.finishes[0];
  applyFinish(g, finish);
  g.userData.bounds = new THREE.Box3().setFromObject(g);
  return g;
}

/* ------------------------------------------------------ نمونه‌ی رنگ/متریال */
const swatchCache = new Map();
export function finishSwatch(finish) {
  const spec = finish.secondary && finish.secondary.marble ? finish.secondary : finish.primary;
  const key = JSON.stringify(spec);
  if (swatchCache.has(key)) return swatchCache.get(key);
  const S = 96;
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const x = c.getContext('2d');
  if (spec.wood) x.drawImage(woodCanvas(spec.wood, 3), 0, 0, 1024, 1024, 0, 0, S, S);
  else if (spec.marble) x.drawImage(marbleCanvas(spec.marble, 4), 0, 0, 1024, 1024, 0, 0, S, S);
  else {
    const col = spec.fabric || spec.leather || spec.lacquer || '#777';
    const g = x.createLinearGradient(0, 0, S, S);
    g.addColorStop(0, lighten(col, 0.18));
    g.addColorStop(0.5, col);
    g.addColorStop(1, rgba('#000000', 0.0) && col);
    x.fillStyle = g;
    x.fillRect(0, 0, S, S);
    if (spec.fabric) {
      const R = rng(7);
      for (let i = 0; i < 700; i++) { x.fillStyle = `rgba(255,255,255,${R() * 0.07})`; x.fillRect(R() * S, R() * S, 1, 1); }
    }
  }
  const url = c.toDataURL('image/jpeg', 0.85);
  swatchCache.set(key, url);
  return url;
}
