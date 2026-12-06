/* ============================================================================
   MERGEN — صفحه‌ی محصول «از نقشه تا قطعه»
   اسکرول = فیلم: نقشه ← ساخت (از کف بالا می‌آید) ← کالبدشکافی ← متریال ← نور ← سفارش
   ============================================================================ */
import * as THREE from 'three';
import { PRODUCTS, byId, catFa, PHONE_DISPLAY } from './data.js';
import { buildModel, applyFinish, finishSwatch } from './models.js';
import { Stage, hasWebGL } from './stage.js';
import { $, $$, fa, money, addToCart, updateBadge, toast, waLink } from './shared.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ss = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const rad = THREE.MathUtils.degToRad;

/* دوربین در هر فصل: [زاویه‌ی افقی، زاویه‌ی عمودی، ضریب فاصله] */
const SHOTS = [[38, 12, 1.0], [18, 20, 1.0], [52, 30, 1.45], [12, 10, 0.66], [-28, 14, 1.0], [30, 16, 1.1]];

/* ساعت‌های روز */
const DAY = [
  { t: 0, n: 'سپیده‌دم', c: '#ff9a6b', i: 1.2, p: [-4, 1.6, 3], e: 0.3, s: ['#2a1a2e', '#c46a4a'] },
  { t: 0.25, n: 'صبح', c: '#ffe0b8', i: 2.2, p: [-3, 3.2, 3.4], e: 0.55, s: ['#0b1a1f', '#7d8f86'] },
  { t: 0.5, n: 'ظهر', c: '#fff4e0', i: 2.8, p: [1, 5.5, 2.5], e: 0.8, s: ['#0d1f1b', '#a9b9a8'] },
  { t: 0.75, n: 'غروب', c: '#ff7a4a', i: 1.6, p: [4, 1.4, 3], e: 0.35, s: ['#1d1020', '#d0603f'] },
  { t: 1, n: 'شب', c: '#7aa0ff', i: 0.5, p: [3, 3, 3], e: 0.12, s: ['#03060d', '#0b1a2e'] },
];

/* نقشه ← ساخته‌شده: صفحه‌ی برش افقی. زیرش جسم کامل، بالایش فقط خطوط نقشه */
function makeForge(stage, model) {
  const bb = new THREE.Box3().setFromObject(model);
  const size = bb.getSize(new THREE.Vector3());
  const c0 = bb.getCenter(new THREE.Vector3());
  const H = size.y;
  const solid = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0);
  const ghost = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const lineMat = new THREE.LineBasicMaterial({ color: 0xe8c987, transparent: true, opacity: 0.9, clippingPlanes: [ghost] });
  const meshes = [];
  model.traverse((o) => o.isMesh && meshes.push(o));
  meshes.forEach((m) => m.add(new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry, 9), lineMat)));

  const parts = model.children.map((ch) => {
    const d = new THREE.Box3().setFromObject(ch).getCenter(new THREE.Vector3()).sub(c0);
    d.y = d.y * 1.2 + 0.12;
    const len = d.length();
    return { ch, p0: ch.position.clone(), dir: d.normalize(), amt: 0.25 + Math.min(len, 1.4) * 0.5 };
  });

  const R = Math.max(size.x, size.z) * 0.62;
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(R * 0.985, R, 96),
    new THREE.MeshBasicMaterial({ color: 0xe8c987, side: THREE.DoubleSide, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }),
  );
  ring.rotation.x = -Math.PI / 2;
  stage.scene.add(ring);

  const forge = {
    H, size,
    arm() {
      model.traverse((o) => {
        if (!o.isMesh) return;
        [].concat(o.material).forEach((m) => { m.clippingPlanes = [solid]; m.clipShadows = true; m.needsUpdate = true; });
      });
    },
    build(t) {
      if (t >= 1) { solid.constant = H + 5; ghost.constant = -(H + 5); ring.visible = false; return; }
      const y = -0.02 + t * (H + 0.04);
      solid.constant = y; ghost.constant = -y; ring.position.y = y; ring.visible = t > 0.001;
    },
    explode(t) { parts.forEach((p) => p.ch.position.copy(p.p0).addScaledVector(p.dir, p.amt * t)); },
  };
  forge.arm();
  return forge;
}

export function initProduct() {
  document.documentElement.classList.add('dark');
  updateBadge();
  const p = byId(new URLSearchParams(location.search).get('id')) || PRODUCTS[0];
  let finish = p.finishes[0];

  /* متن‌ها */
  document.title = `${p.name} | مرگن`;
  $('#pName').textContent = p.name;
  $('#pEn').textContent = p.en;
  $('#pCat').textContent = catFa(p.cat);
  $('#pLine').textContent = p.tagline;
  $('#pDesc').textContent = p.desc;
  $('#pPrice').textContent = money(p.price);
  $('#pDims').innerHTML = [['عرض', p.dims.w], ['عمق', p.dims.d], ['ارتفاع', p.dims.h]]
    .map(([k, v]) => `<div class="rounded-2xl border border-white/10 bg-white/[.04] px-3 py-3 text-center"><b class="block text-2xl font-light text-[#e8c987]">${fa(v)}</b><small class="text-[10px] text-white/50">سانتی‌متر</small><span class="mt-1 block text-xs text-white/70">${k}</span></div>`).join('');
  $('#pMats').innerHTML = [...p.materials, ...p.features].map((m) => `<li class="flex gap-2"><i class="mt-2 size-1.5 shrink-0 rounded-full bg-[#e8c987]"></i>${m}</li>`).join('');
  $('#finishes').innerHTML = p.finishes.map((f, i) => `<button type="button" data-i="${i}" role="radio" aria-checked="${i === 0}" aria-label="${f.fa}" class="size-14 rounded-full border-2 border-white/20 bg-cover bg-center outline-offset-4 transition hover:scale-110 aria-checked:border-[#e8c987] aria-checked:scale-110" style="background-image:url(${finishSwatch(f)})"></button>`).join('');
  $('#finName').textContent = finish.fa;
  $('#wa').href = waLink(`سلام، درباره‌ی «${p.name}» می‌خواهم مشاوره بگیرم.`);
  $('#phone').textContent = PHONE_DISPLAY;
  $('#more').innerHTML = PRODUCTS.filter((x) => x.id !== p.id).slice(0, 4)
    .map((x) => `<a href="product-3d.html?id=${x.id}" class="rounded-full border border-white/15 px-5 py-2 text-sm text-white/80 transition hover:border-[#e8c987] hover:text-[#e8c987]">${x.name}</a>`).join('');
  $('#photos').innerHTML = p.photos.map((ph, i) => `<img src="./img/${ph.src}" alt="${p.name} ${fa(i + 1)}" loading="lazy" class="aspect-[4/3] w-full rounded-2xl ${ph.studio ? 'bg-[#f1ece0] object-contain' : 'object-cover'}">`).join('');
  $('#fb').src = './img/' + p.photos[0].src;

  const film = $('#film'), sky = $('#sky');
  const rail = $$('[data-go]');
  rail.forEach((b) => b.addEventListener('click', () => scrollTo({ top: film.offsetTop + Number(b.dataset.go) * innerHeight, behavior: 'smooth' })));

  /* سفارش */
  const add = $('#add');
  add.addEventListener('click', () => {
    if (add.dataset.done) { location.href = 'cart.html'; return; }
    addToCart(p, finish);
    toast(`${p.name} (${finish.fa}) به سبد اضافه شد`);
    add.dataset.done = '1';
    add.firstElementChild.textContent = 'در سبد شما · مشاهده سبد';
  });

  if (!hasWebGL()) { $('#pvCanvas').hidden = true; $('#fb').classList.remove('hidden'); return; }

  /* صحنه */
  const stage = new Stage($('#pvCanvas'), { autoRotate: 0, offsetX: 0.17 });
  let model = buildModel(p, finish.id);
  stage.show(model, { instant: true });
  const forge = makeForge(stage, model);

  /* خط‌های ابعاد (فقط در فصل نقشه) */
  const { w, d, h } = { w: p.dims.w / 100, d: p.dims.d / 100, h: p.dims.h / 100 };
  const o = 0.14;
  const segs = [
    [[-w / 2, 0, d / 2 + o], [w / 2, 0, d / 2 + o], p.dims.w],
    [[w / 2 + o, 0, d / 2], [w / 2 + o, 0, -d / 2], p.dims.d],
    [[-w / 2 - o, 0, d / 2 + o], [-w / 2 - o, h, d / 2 + o], p.dims.h],
  ];
  const pts = [];
  segs.forEach(([a, b]) => pts.push(...a, ...b));
  const dims = new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)), new THREE.LineBasicMaterial({ color: 0xe8c987, depthTest: false, transparent: true }));
  dims.renderOrder = 10;
  stage.pivot.add(dims);
  const labels = segs.map(([a, b, v]) => {
    const el = document.createElement('span');
    el.className = 'absolute left-0 top-0 rounded-full bg-[#050a08]/80 px-2 py-0.5 text-[11px] text-[#e8c987] ring-1 ring-[#e8c987]/40';
    el.textContent = `${fa(v)} cm`;
    $('#pvDims').appendChild(el);
    return { el, mid: new THREE.Vector3(...a).add(new THREE.Vector3(...b)).multiplyScalar(0.5) };
  });

  /* چرخاندن مدل با کشیدن */
  let yaw = 0, yawT = 0, drag = null;
  film.addEventListener('pointerdown', (e) => { if (!e.target.closest('[data-panel]')) drag = e.clientX; });
  addEventListener('pointerup', () => { drag = null; });
  addEventListener('pointermove', (e) => { if (drag !== null) { yawT += (e.clientX - drag) * 0.008; drag = e.clientX; } });

  /* نور */
  const lerpDay = (u) => {
    let i = 0;
    while (i < DAY.length - 2 && u > DAY[i + 1].t) i++;
    const a = DAY[i], b = DAY[i + 1], k = ss(0, 1, (u - a.t) / (b.t - a.t));
    const col = new THREE.Color(a.c).lerp(new THREE.Color(b.c), k);
    const lerp = (x, y) => x + (y - x) * k;
    stage.key.color.copy(col);
    stage.key.intensity = lerp(a.i, b.i);
    stage.key.position.set(lerp(a.p[0], b.p[0]), lerp(a.p[1], b.p[1]), lerp(a.p[2], b.p[2]));
    stage.scene.environmentIntensity = lerp(a.e, b.e);
    const s0 = new THREE.Color(a.s[0]).lerp(new THREE.Color(b.s[0]), k).getStyle();
    const s1 = new THREE.Color(a.s[1]).lerp(new THREE.Color(b.s[1]), k).getStyle();
    sky.style.background = `linear-gradient(180deg, ${s0} 0%, ${s1} 130%)`;
    $('#timeName').textContent = (k < 0.5 ? a : b).n;
  };
  const time = $('#time');
  time.addEventListener('input', () => lerpDay(time.value / 100));
  lerpDay(time.value / 100);

  /* متریال */
  $('#finishes').addEventListener('click', (e) => {
    const b = e.target.closest('[data-i]');
    if (!b) return;
    finish = p.finishes[Number(b.dataset.i)];
    $$('#finishes [data-i]').forEach((x) => x.setAttribute('aria-checked', String(x === b)));
    $('#finName').textContent = finish.fa;
    applyFinish(model, finish);
    forge.arm();
  });

  /* حلقه‌ی فیلم: هر فریم از روی اسکرول */
  const tgt = new THREE.Vector3();
  let curShot = [...SHOTS[0]];
  stage.onFrame = (s) => {
    const c = clamp(-film.getBoundingClientRect().top / innerHeight, 0, 5);
    forge.build(ss(0.45, 1.45, c));
    forge.explode(ss(1.75, 2.1, c) - ss(2.55, 2.9, c));
    const i = Math.min(4, Math.floor(c)), k = ss(0, 1, c - i);
    for (let n = 0; n < 3; n++) curShot[n] = SHOTS[i][n] + (SHOTS[i + 1][n] - SHOTS[i][n]) * k;
    const base = s._camBase ? s._camBase.distanceTo(s.fitTarget) : 5;
    const [az, el, dm] = curShot;
    const dist = base * dm;
    tgt.copy(s.fitTarget);
    s.camera.position.set(tgt.x + Math.sin(rad(az)) * Math.cos(rad(el)) * dist, tgt.y + Math.sin(rad(el)) * dist, tgt.z + Math.cos(rad(az)) * Math.cos(rad(el)) * dist);
    s.camera.lookAt(tgt);
    yaw += (yawT - yaw) * 0.12;
    s.pivot.rotation.y = yaw;
    const showDims = c < 1.0;
    dims.visible = showDims;
    labels.forEach((l) => {
      l.el.hidden = !showDims;
      if (!showDims) return;
      const v = dims.localToWorld(l.mid.clone()).project(s.camera);
      l.el.style.transform = `translate(${((v.x + 1) / 2) * s.size.w}px, ${((1 - v.y) / 2) * s.size.h}px) translate(-50%,-50%)`;
    });
    rail.forEach((b) => b.setAttribute('aria-current', String(Math.round(c) === Number(b.dataset.go))));
  };
}
