/* ============================================================================
   MERGEN — سفارش اختصاصی: «از دل تاریکی»
   شکاف نور باز می‌شود، کلمه‌ی «امضا» از عمق صحنه به سمت بیننده می‌آید،
   قطعه از تاریکی بیرون می‌آید، اجزایش از هم باز می‌شوند و دوباره جمع می‌شوند؛
   بعد کنار می‌رود و فرم سفارش با ابعادی که می‌نویسید قطعه را زنده تغییر می‌دهد.
   ============================================================================ */
import * as THREE from 'three';
import { byId } from './data.js';
import { buildModel, applyFinish, finishSwatch } from './models.js';
import { Stage, hasWebGL } from './stage.js';
import { $, $$, fa, initChrome, toast, waLink, reduceMotion } from './shared.js';

const ss = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const TYPES = ['مبل و راحتی', 'سرویس خواب', 'میز ناهارخوری', 'میز تلویزیون و کنسول', 'کتابخانه و دکور', 'طرح دلخواه'];

export function initCustom() {
  initChrome();
  const p = byId('mahan-console');
  let userFinish = p.finishes[0], shownFinish = null;
  const film = $('#film'), cv = $('#cv');

  /* فرم */
  $('#fType').innerHTML = TYPES.map((t, i) => `<button type="button" role="radio" aria-checked="${i === 0}" class="rounded-full border border-[#241C15]/20 px-4 py-2 text-xs transition hover:border-[#8a6a2b] aria-checked:border-[#8a6a2b] aria-checked:bg-[#8a6a2b] aria-checked:text-white dark:border-white/15 dark:hover:border-[#c1a96f] dark:aria-checked:border-[#c1a96f] dark:aria-checked:bg-[#c1a96f] dark:aria-checked:text-[#080908]">${t}</button>`).join('');
  $('#fFinish').innerHTML = p.finishes.map((f, i) => `<button type="button" role="radio" aria-checked="${i === 0}" data-i="${i}" aria-label="${f.fa}" title="${f.fa}" class="size-12 rounded-full border-2 border-transparent bg-cover bg-center outline-offset-4 transition hover:scale-110 aria-checked:scale-110 aria-checked:border-[#8a6a2b] dark:aria-checked:border-[#c1a96f]" style="background-image:url(${finishSwatch(f)})"></button>`).join('');
  $('#finUser').textContent = userFinish.fa;
  const radio = (box, fn) => box.addEventListener('click', (e) => {
    const b = e.target.closest('[role=radio]'); if (!b) return;
    $$('[role=radio]', box).forEach((x) => x.setAttribute('aria-checked', String(x === b)));
    fn && fn(b);
  });
  radio($('#fType'));
  radio($('#fFinish'), (b) => { userFinish = p.finishes[Number(b.dataset.i)]; $('#finUser').textContent = userFinish.fa; });
  const dim = { w: p.dims.w, d: p.dims.d, h: p.dims.h };
  ['W', 'D', 'H'].forEach((k) => { $(`#f${k}`).value = dim[k.toLowerCase()]; $(`#f${k}`).addEventListener('input', (e) => { dim[k.toLowerCase()] = Number(e.target.value) || p.dims[k.toLowerCase()]; }); });
  $('#orderForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#fName').value.trim(), tel = $('#fPhone').value.trim();
    if (name.length < 2 || tel.replace(/\D/g, '').length < 10) { toast('نام و شماره‌ی تماس را کامل وارد کنید.'); return; }
    const type = $('#fType [aria-checked=true]').textContent;
    const msg = `سلام، می‌خواهم سفارش اختصاصی بدهم.\nنوع قطعه: ${type}\nابعاد (سانتی‌متر): عرض ${fa(dim.w)}، عمق ${fa(dim.d)}، ارتفاع ${fa(dim.h)}\nجنس و رنگ: ${userFinish.fa}\nتوضیحات: ${$('#fNote').value.trim() || '—'}\nنام: ${name}\nتلفن: ${tel}`;
    window.open(waLink(msg), '_blank', 'noopener');
    toast('پیام شما در واتساپ آماده‌ی ارسال است.');
  });

  /* کلمه‌های جمله‌ی اصلی */
  const sig = $('#sig');
  sig.innerHTML = sig.textContent.trim().split(/\s+/).map((w) => `<span class="inline-block transition-none">${w}</span>`).join(' ');
  const words = $$('span', sig);
  const el = { reveal: $('#reveal'), slit: $('#slitLine'), ghost: $('#ghost'), barT: $('#barT'), barB: $('#barB'), t0: $('#t0'), fin: $('#finLive'), cards: $$('[data-card]') };

  const frame = (c, light) => {
    const x = lerp(49.7, 0, ss(0.02, 0.85, c));
    el.reveal.style.clipPath = `inset(0 ${x}% 0 ${x}%)`;
    el.slit.style.opacity = String(1 - ss(0.5, 0.95, c));
    el.slit.style.transform = `scaleY(${1 - 0.3 * ss(0, 0.4, c)})`;
    el.t0.style.opacity = String(1 - ss(0.3, 0.6, c));
    const g = ss(0.35, 1.6, c);
    el.ghost.style.transform = `translate(-50%,-50%) scale(${lerp(0.2, 7, g * g)})`;
    el.ghost.style.opacity = String(ss(0.35, 0.8, c) * (1 - ss(1.1, 1.6, c)) * (light ? 0.6 : 1));
    el.ghost.style.filter = `blur(${(ss(1.0, 1.6, c) * 14).toFixed(1)}px)`;
    el.barT.style.transform = `translateY(${-ss(0.9, 1.35, c) * 101}%)`;
    el.barB.style.transform = `translateY(${ss(0.9, 1.35, c) * 101}%)`;
    words.forEach((w, i) => { const q = ss(0.62 + i * 0.07, 0.86 + i * 0.07, c) * (1 - ss(1.45, 1.8, c)); w.style.opacity = String(q); w.style.transform = `translateY(${(1 - q) * 22}px)`; w.style.filter = `blur(${((1 - q) * 8).toFixed(1)}px)`; });
    el.cards.forEach((card, i) => { const q = ss(1.55 + i * 0.12, 1.85 + i * 0.12, c) * (1 - ss(2.45, 2.75, c)); card.style.opacity = String(q); card.style.transform = `translateY(${(1 - q) * 24}px)`; });
  };

  if (!hasWebGL() || reduceMotion) { // بدون سه‌بعدی: متن‌ها ثابت و فرم کامل
    document.documentElement.classList.add('nogl');
    cv.hidden = true; el.reveal.style.clipPath = 'none'; frame(5, false);
    words.forEach((w) => { w.style.opacity = 1; w.style.transform = w.style.filter = 'none'; });
    return;
  }

  const stage = new Stage(cv, { particles: true, autoRotate: 0 });
  const baseExp = stage.renderer.toneMappingExposure;
  const holder = new THREE.Group(); stage.pivot.add(holder);
  const model = buildModel(p, userFinish.id); holder.add(model);
  const bb = new THREE.Box3().setFromObject(model), size = bb.getSize(new THREE.Vector3()), c0 = bb.getCenter(new THREE.Vector3());
  model.scale.setScalar(2.6 / Math.max(size.x, size.y * 1.7));
  model.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  const parts = model.children.map((ch) => {
    const d = new THREE.Box3().setFromObject(ch).getCenter(new THREE.Vector3()).sub(c0);
    d.y = d.y * 1.2 + 0.12;
    return { ch, p0: ch.position.clone(), dir: d.clone().normalize(), amt: 0.25 + Math.min(d.length(), 1.4) * 0.55 };
  });
  const look = new THREE.Vector3(0, 0.55, 0);

  stage.onFrame = (s) => {
    const now = performance.now();
    const c = Math.min(5, Math.max(0, -film.getBoundingClientRect().top / innerHeight));
    const light = !document.documentElement.classList.contains('dark');
    frame(c, light);
    const e = ss(0.45, 1.2, c);
    s.renderer.toneMappingExposure = baseExp * (light ? 1.25 : 1) * (0.15 + 0.85 * e);
    cv.style.opacity = String(Math.min(1, e * 1.5));

    const ex = ss(1.6, 2.0, c) - ss(2.4, 2.8, c);
    parts.forEach((q) => q.ch.position.copy(q.p0).addScaledVector(q.dir, q.amt * ex));

    // سیر دوربین: دالی از دور، چرخش در کالبدشکافی، سپس کنار رفتن قطعه برای فرم
    const asp = s.size.w / s.size.h, k = asp < 1 ? 2.4 : 1;
    const az = c < 3.2 ? lerp(0.6, -0.5, ss(0.6, 3.2, c)) : lerp(-0.5, 0.3, ss(3.2, 4.2, c));
    const dist = lerp(9.5, 5.8, ss(0.4, 1.5, c)) * (1 + 0.25 * ex) * k;
    const shake = (1 - ss(1.4, 2.0, c)) * 0.04;
    s.camera.position.set(Math.sin(az) * dist + Math.sin(now / 900) * shake, 1.7 + Math.cos(now / 1100) * shake, Math.cos(az) * dist);
    s.camera.lookAt(look);
    const aside = ss(3.6, 4.5, c);
    holder.position.x = asp > 1.1 ? -1.9 * aside : 0;
    holder.position.y = asp > 1.1 ? 0 : 0.5 * aside;
    holder.scale.set(dim.w / p.dims.w, dim.h / p.dims.h, dim.d / p.dims.d); // ابعاد فرم، قطعه را زنده تغییر می‌دهد
    holder.scale.clampScalar(0.5, 2);

    // در فصل جنس، رنگ‌ها یکی‌یکی عوض می‌شوند؛ بعد رنگ انتخاب کاربر
    const N = p.finishes.length;
    const f = c > 2.7 && c < 3.6 ? p.finishes[Math.min(N - 1, Math.floor(((c - 2.7) / 0.9) * N))] : userFinish;
    if (f !== shownFinish) { shownFinish = f; applyFinish(model, f); el.fin.textContent = f.fa; }
  };
}
