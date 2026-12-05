/* ============================================================================
   MERGEN — صفحه‌ی کالکشن «چرخ کارگاه»
   همه‌ی قطعه‌ها روی یک حلقه‌ی چرخان‌اند. هر قطعه هرچه به جلو نزدیک‌تر شود
   از کف ساخته می‌شود؛ هرچه دور شود دوباره به نقشه برمی‌گردد.
   ============================================================================ */
import * as THREE from 'three';
import { COLLECTIONS, byId, catFa } from './data.js';
import { initRoom } from './room.js';
import { buildModel } from './models.js';
import { Stage, hasWebGL } from './stage.js';
import { $, $$, fa, money, updateBadge } from './shared.js';

const ss = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const mod = (n, m) => ((n % m) + m) % m;
const R = 4.2; // شعاع حلقه

/* هر مدل صفحه‌ی برش مخصوص خودش را دارد: زیرش کامل، بالایش فقط خطوط نقشه */
function makePiece(p, i, N) {
  const g = buildModel(p);
  const bb = new THREE.Box3().setFromObject(g);
  const size = bb.getSize(new THREE.Vector3());
  const s = Math.min(1.15, 1.9 / Math.max(size.x, size.z * 0.9, size.y * 1.25));
  const solid = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0);
  const ghost = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const lineMat = new THREE.LineBasicMaterial({ color: 0xe8c987, transparent: true, opacity: 0.5, clippingPlanes: [ghost] });
  const meshes = [];
  g.traverse((o) => o.isMesh && meshes.push(o));
  meshes.forEach((m) => {
    m.material = m.material.clone(); // متریال‌ها بین مدل‌ها مشترک‌اند؛ هر مدل نسخه‌ی خودش را می‌خواهد
    m.material.clippingPlanes = [solid];
    m.material.clipShadows = true;
    m.add(new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry, 9), lineMat));
  });
  const rr = Math.max(size.x, size.z) * 0.62;
  const ring = new THREE.Mesh(new THREE.RingGeometry(rr * 0.985, rr, 80), new THREE.MeshBasicMaterial({ color: 0xe8c987, side: THREE.DoubleSide, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2;
  g.add(ring);
  const th = (i / N) * Math.PI * 2;
  const holder = new THREE.Group();
  holder.position.set(Math.sin(th) * R, 0, Math.cos(th) * R);
  g.rotation.y = th;
  g.scale.setScalar(s);
  holder.add(g);
  return {
    holder, g, th,
    build(t) {
      lineMat.opacity = 0.4 + t * 0.2;
      if (t >= 0.999) { solid.constant = 99; ghost.constant = -99; ring.visible = false; return; }
      const y = -0.02 + t * (size.y + 0.04);
      solid.constant = y * s; ghost.constant = -y * s;
      ring.position.y = y; ring.visible = t > 0.001;
    },
  };
}

export function initCollection() {
  document.documentElement.classList.add('dark');
  updateBadge();
  let col, list, N, step, pieces = [], stage = null, room = null;
  const q = new URLSearchParams(location.search).get('id');
  const qc = COLLECTIONS.find((c) => c.pieces.includes(q)) || COLLECTIONS[0];
  let target = 0, pos = 0, shown = -1;
  const mod = (n, m) => ((n % m) + m) % m;

  function load(id) {
    col = COLLECTIONS.find((c) => c.id === id);
    list = col.pieces.map(byId); N = list.length; step = (Math.PI * 2) / N;
    target = pos = 0; shown = -1;
    const cats = [...new Set(list.map((p) => p.cat))];
    $('#cols').innerHTML = COLLECTIONS.map((c) => `<button type="button" data-col="${c.id}" aria-pressed="${c.id === id}" class="rounded-full border border-white/15 px-5 py-2 text-sm text-white/70 transition hover:border-[#e8c987] aria-pressed:border-[#e8c987] aria-pressed:bg-[#e8c987] aria-pressed:font-semibold aria-pressed:text-[#16100a]">${c.fa}</button>`).join('');
    $('#colName').textContent = `کالکشن ${col.fa}`;
    $('#colEn').textContent = col.en;
    $('#colLine').textContent = cats.map(catFa).join(' · ');
    $('#cats').innerHTML = cats.map((c) => `<button type="button" data-cat="${c}" aria-pressed="false" class="rounded-full border border-white/15 px-4 py-1.5 text-xs text-white/70 transition hover:border-[#e8c987] hover:text-[#e8c987] aria-pressed:border-[#e8c987] aria-pressed:bg-[#e8c987] aria-pressed:text-[#16100a]">${catFa(c)}</button>`).join('');
    $('#dots').innerHTML = list.map((p, i) => `<button type="button" data-i="${i}" aria-label="${p.name}" class="group grid h-8 w-6 place-items-center"><i class="block h-1 w-5 rounded-full bg-white/25 transition-all group-aria-[current=true]:w-9 group-aria-[current=true]:bg-[#e8c987]"></i></button>`).join('');
    $('#count').textContent = `${fa(N)} قطعه`;
    const other = COLLECTIONS.find((c) => c.id !== id);
    $('#nextCol').dataset.col = other.id;
    $('#nextName').textContent = other.fa; $('#nextEn').textContent = other.en;
    $('#roomName').textContent = `خانه‌ی ${col.fa}`;
    $('#rchips').innerHTML = list.map((p, i) => `<button type="button" data-r="${i}" aria-pressed="false" class="rounded-full border border-white/15 bg-black/30 px-4 py-1.5 text-xs text-white/80 backdrop-blur transition hover:border-[#e8c987] aria-pressed:border-[#e8c987] aria-pressed:bg-[#e8c987] aria-pressed:text-[#16100a]">${p.name}</button>`).join('');
    if (stage) { pieces.forEach((pc) => stage.pivot.remove(pc.holder)); pieces = list.map((p, i) => makePiece(p, i, N)); pieces.forEach((pc) => stage.pivot.add(pc.holder)); } // shortcut: مدل‌های قبلی dispose نمی‌شوند؛ برای ده قطعه مهم نیست
    if (room) room.set(col);
    select(0);
  }

  const photo = $('#photo');
  function select(i) {
    if (i === shown) return;
    shown = i;
    const p = list[i];
    $('#num').textContent = `${fa(i + 1).padStart(2, '۰')} / ${fa(N).padStart(2, '۰')}`;
    $('#name').textContent = p.name;
    $('#en').textContent = p.en;
    $('#meta').textContent = `${catFa(p.cat)} · ${p.tag}`;
    $('#line').textContent = p.tagline;
    $('#price').textContent = money(p.price);
    $('#go').href = `product-3d.html?id=${p.id}`;
    $$('#dots button').forEach((b) => b.firstElementChild.parentElement.setAttribute('aria-current', String(Number(b.dataset.i) === i)));
    $$('#cats button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cat === p.cat)));
    const ph = p.photos[0];
    photo.style.opacity = 0;
    setTimeout(() => {
      photo.src = './img/' + ph.src;
      photo.className = `h-full w-full ${ph.studio ? 'bg-[#f1ece0] object-contain' : 'object-cover'} transition-opacity duration-500`;
      photo.onload = () => { photo.style.opacity = 1; };
    }, 160);
  }

  const go = (d) => { target = Math.round(target) + d; };
  $('#next').addEventListener('click', () => go(1));
  $('#prev').addEventListener('click', () => go(-1));
  $('#dots').addEventListener('click', (e) => {
    const b = e.target.closest('[data-i]');
    if (!b) return;
    const i = Number(b.dataset.i), cur = mod(Math.round(target), N);
    let d = i - cur;
    if (d > N / 2) d -= N;
    if (d < -N / 2) d += N;
    target = Math.round(target) + d;
  });
  $('#cats').addEventListener('click', (e) => {
    const b = e.target.closest('[data-cat]');
    if (!b) return;
    const i = list.findIndex((p) => p.cat === b.dataset.cat);
    $(`#dots [data-i="${i}"]`).click();
  });
  $('#cols').addEventListener('click', (e) => { const b = e.target.closest('[data-col]'); if (b && b.dataset.col !== col.id) load(b.dataset.col); });
  $('#nextCol').addEventListener('click', (e) => { load(e.currentTarget.dataset.col); scrollTo({ top: 0, behavior: 'smooth' }); });
  $('#toRoom').addEventListener('click', () => $('#room').scrollIntoView({ behavior: 'smooth' }));
  $('#rchips').addEventListener('click', (e) => {
    const b = e.target.closest('[data-r]'); if (!b || !room) return;
    const f = room.focus(Number(b.dataset.r));
    $$('#rchips button').forEach((x) => x.setAttribute('aria-pressed', String(Number(x.dataset.r) === f)));
  });
  addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') go(1);
    if (e.key === 'ArrowRight') go(-1);
    if (e.key === 'Enter' && document.activeElement === document.body) location.href = $('#go').href;
  });
  let snapT;
  $('#wheel').addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; // اسکرول عمودی = رفتن به صفحه‌ی پایین
    e.preventDefault();
    target += e.deltaX * 0.006;
    clearTimeout(snapT);
    snapT = setTimeout(() => { target = Math.round(target); }, 140);
  }, { passive: false });
  let drag = null, moved = 0;
  const cv = $('#cv');
  cv.addEventListener('pointerdown', (e) => { drag = e.clientX; moved = 0; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', (e) => {
    if (drag === null) return;
    const dx = e.clientX - drag; drag = e.clientX; moved += Math.abs(dx);
    target -= dx * 0.006;
  });
  const end = () => {
    if (drag === null) return;
    drag = null;
    if (moved < 6) location.href = $('#go').href; // یک کلیک روی قطعه‌ی جلو = ورود به صفحه‌ی محصول
    else target = Math.round(target);
  };
  cv.addEventListener('pointerup', end);
  cv.addEventListener('pointercancel', () => { drag = null; target = Math.round(target); });

  if (!hasWebGL()) { cv.hidden = true; $('#hint').textContent = 'برای دیدن مدل سه‌بعدی به مرورگر دارای WebGL نیاز است.'; load(qc.id); return; }

  /* صحنه */
  stage = new Stage(cv, { particles: true, autoRotate: 0 });
  stage.pivot.position.z = -R; // قطعه‌ی جلو دقیقاً روی مبدأ می‌ماند تا سایه‌ها درست بیفتند
  room = initRoom($('#rv'));
  load(qc.id);
  { const k = list.findIndex((p) => p.id === q); if (k > 0) target = pos = k; }

  let last = performance.now();
  stage.onFrame = (s) => {
    const now = performance.now(), dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    pos += (target - pos) * (1 - Math.exp(-dt * 6));
    s.pivot.rotation.y = -pos * step;
    pieces.forEach((pc, i) => {
      const dd = mod(pos - i, N), d = Math.min(dd, N - dd);
      const t = ss(0.62, 0.1, d);
      pc.build(t);
      pc.g.rotation.y = pc.th + Math.sin(now / 1900) * 0.22 * t;
    });
    const idx = mod(Math.round(pos), N);
    if (idx !== shown) select(idx);
    const asp = s.size.w / s.size.h;
    const k = asp < 1 ? 1.55 : 1;
    s.camera.position.set(s.pointer.sx * 0.5, 2.1 * k, 5.4 * k);
    s.camera.lookAt(0, 0.95, -0.4);
  };
}
