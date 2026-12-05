/* خانه‌ی سه‌بعدی: قطعه‌های یک کالکشن داخل یک اتاق برش‌خورده (دو دیوار و کف) چیده می‌شوند. */
import * as THREE from 'three';
import { byId } from './data.js';
import { buildModel } from './models.js';
import { Stage } from './stage.js';

const W = 14, D = 8.4, H = 3.4;
// [x, z, چرخش] برای هر نوع قطعه؛ قطعه‌ی تازه = یک خط اضافه
const SLOT = {
  sofa: [3.6, -3.45, 0], coffee: [3.6, -1.7, 0], side: [5.6, -3.4, 0], armchair: [6.0, -1.0, -1.0],
  tv: [-6.55, 2.7, Math.PI / 2], console: [-1.0, -3.65, 0], dining: [-1.3, 1.5, 0], bed: [-5.7, -1.2, Math.PI / 2],
};
const ss = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };

function planks(c) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 256;
  const x = cv.getContext('2d'); x.fillStyle = c; x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 8; i++) { x.fillStyle = `rgba(0,0,0,${0.05 + Math.random() * 0.09})`; x.fillRect(0, i * 32, 256, 32); x.fillStyle = 'rgba(0,0,0,.4)'; x.fillRect(0, i * 32, 256, 1.5); }
  const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(5, 3); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
const box = (w, h, d, m, x, y, z, shadow = true) => {
  const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.receiveShadow = shadow; return o;
};

export function initRoom(cv) {
  const stage = new Stage(cv, { autoRotate: 0 });
  const kl = stage.key;
  if (kl) { const c = kl.shadow.camera; c.left = c.bottom = -10; c.right = c.top = 10; c.far = 40; c.updateProjectionMatrix(); kl.shadow.mapSize.set(4096, 4096); kl.shadow.map?.dispose(); kl.shadow.map = null; }
  const world = new THREE.Group(); stage.scene.add(world);
  const gold = new THREE.MeshStandardMaterial({ color: 0xe8c987, metalness: 1, roughness: 0.3 });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.98, 1, 80), new THREE.MeshBasicMaterial({ color: 0xe8c987, side: THREE.DoubleSide, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2; ring.visible = false; stage.scene.add(ring);

  let items = [], focus = -1, t0 = 0, last = performance.now();
  const look = new THREE.Vector3(0, 0.9, -0.4), lookT = look.clone(); let dist = 18;

  function set(col) {
    world.clear(); focus = -1; ring.visible = false;
    const wall = new THREE.MeshStandardMaterial({ color: col.wall, roughness: 0.92 });
    const floor = new THREE.MeshStandardMaterial({ map: planks(col.floor), roughness: 0.5 });
    world.add(box(W, 0.12, D, floor, 0, -0.04, 0));
    world.add(box(W, H, 0.2, wall, 0, H / 2, -D / 2 - 0.1));
    world.add(box(0.2, H, D, wall, -W / 2 - 0.1, H / 2, 0));
    const skirt = new THREE.MeshStandardMaterial({ color: 0xf1ece0, roughness: 0.6 });
    world.add(box(W, 0.14, 0.05, skirt, 0, 0.09, -D / 2 + 0.03), box(0.05, 0.14, D, skirt, -W / 2 + 0.03, 0.09, 0));
    // پنجره‌ی نورانی روی دیوار پشت + قاب طلایی
    const win = new THREE.Mesh(new THREE.PlaneGeometry(3, 1.7), new THREE.MeshBasicMaterial({ color: 0xfff1cf }));
    win.position.set(-3.6, 1.9, -D / 2 + 0.02); world.add(win);
    [[3.1, 0.07, 0, 0.88], [3.1, 0.07, 0, -0.88], [0.07, 1.8, 1.52, 0], [0.07, 1.8, -1.52, 0], [0.05, 1.7, 0, 0]].forEach(([w, h, x, y]) => world.add(box(w, h, 0.08, gold, -3.6 + x, 1.9 + y, -D / 2 + 0.04, false)));
    // قاب تابلو و فرش و آباژور
    world.add(box(1.8, 1.0, 0.05, gold, 3.6, 2.0, -D / 2 + 0.03, false), box(1.64, 0.84, 0.06, new THREE.MeshStandardMaterial({ color: 0x14221d, roughness: 0.8 }), 3.6, 2.0, -D / 2 + 0.035, false));
    world.add(box(5, 0.02, 3.6, new THREE.MeshStandardMaterial({ color: col.rug, roughness: 1 }), 3.9, 0.03, -1.7));
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.28, 24, 16), new THREE.MeshBasicMaterial({ color: 0xffe2a8 }));
    lamp.position.set(3.6, 2.6, -1.7); world.add(lamp, box(0.012, 0.8, 0.012, gold, 3.6, 3.0, -1.7, false));
    const pl = new THREE.PointLight(0xffd9a0, 40, 14, 2); pl.position.set(3.6, 2.5, -1.7); world.add(pl);
    const wl = new THREE.PointLight(0xfff1cf, 25, 12, 2); wl.position.set(-3.6, 1.9, -3); world.add(wl);

    items = col.pieces.map((id) => {
      const p = byId(id), g = buildModel(p), bb = new THREE.Box3().setFromObject(g);
      const plane = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0);
      g.traverse((o) => { if (!o.isMesh) return; o.castShadow = o.receiveShadow = true; o.material = o.material.clone(); o.material.clippingPlanes = [plane]; o.material.clipShadows = true; });
      const [x, z, r] = SLOT[p.modelOpts?.tv ? 'tv' : p.model];
      g.position.set(x, 0.02, z); g.rotation.y = r; world.add(g);
      const s = bb.getSize(new THREE.Vector3());
      return { g, plane, h: bb.max.y, x, z, r: Math.max(s.x, s.z) * 0.62 };
    });
    t0 = performance.now();
  }

  stage.onFrame = (s) => {
    const now = performance.now(), dt = Math.min(0.05, (now - last) / 1000); last = now;
    items.forEach((it, i) => { it.plane.constant = 0.02 + ss(0, 1, (now - t0 - i * 260) / 1500) * (it.h + 0.1); });
    const asp = s.size.w / s.size.h, f = items[focus];
    const distT = Math.min(42, Math.max(8, (f ? 3.6 : 8.6) / (0.268 * asp)));
    lookT.set(f ? f.x : 0, f ? 0.7 : 0.9, f ? f.z : -0.4);
    look.lerp(lookT, 1 - Math.exp(-dt * 3)); dist += (distT - dist) * (1 - Math.exp(-dt * 3));
    const dir = new THREE.Vector3(0.28 + s.pointer.sx * 0.3 + Math.sin(now / 5000) * 0.06, 0.5, 1).normalize();
    s.camera.position.copy(look).addScaledVector(dir, dist); s.camera.lookAt(look);
    if (f) { ring.visible = true; ring.position.set(f.x, 0.05, f.z); ring.scale.setScalar(f.r * (1 + Math.sin(now / 300) * 0.03)); }
  };
  return { set, focus: (i) => { focus = i === focus ? -1 : i; if (focus < 0) ring.visible = false; return focus; } };
}
