// راه‌انداز مستقل این بخش از صفحه اصلی مرگن.
export function initHomeSearch() {
/* ==========================================================
   SECTION 01 HEADER — جستجو: پنل از چپ + «شوروم تاریک»
   نور مثل چراغ‌قوه حرکت می‌کند و مبلمان را فقط زیر نور نشان می‌دهد؛ با تایپ، مبلمان مربوط روشن می‌شود؛
   روی آباژور کلیک کنید تا کل شوروم روشن شود.
   ========================================================== */
try {
(function () {
  const IDX = [
    { t: 'مبلمان', k: 'sofa couch furniture مبل کاناپه راحتی', u: '#slider01', s: 'SOFA' },
    { t: 'سرویس خواب', k: 'bedroom bed تخت کمد دراور', u: '#layers', s: 'BEDROOM' },
    { t: 'سرویس ناهارخوری', k: 'dining table میز ناهارخوری صندلی', u: '#mergen-v3', s: 'DINING' },
    { t: 'انواع میز', k: 'tables desk میز عسلی میز کار جلو مبلی', u: '#slider02', s: 'TABLES' },
    { t: 'کنسول و استند', k: 'console stand جاکفشی کنسول', u: '#collection', s: 'COLLECTION' },
    { t: 'کنسول‌های مرگن', k: 'console entryway کنسول ورودی', u: '#console-slider', s: 'CONSOLES' },
    { t: 'سوفاسپیس', k: 'sofaspace sofa space مبلمان و فضا', u: '#material-space', s: 'SOFASPACE' },
    { t: 'کتابخانه متریال', k: 'material library چوب رنگ پارچه کالیته وکیوم', u: '#materialsOpen', s: 'MATERIALS' },
    { t: 'اتاق کودک', k: 'baby kids نوزاد کودک', u: 'baby-collection.html', s: 'BABY' },
    { t: 'سوالات متداول', k: 'faq پرسش سوال', u: '#faq', s: 'FAQ' },
    { t: 'تماس با ما', k: 'contact تلفن شماره ارتباط', u: '#contact', s: 'CONTACT' },
    { t: 'درباره ما', k: 'about brand story برند', u: 'footer-links.html#about', s: 'ABOUT' },
    { t: 'شرایط استفاده', k: 'terms قوانین', u: 'footer-links.html#terms', s: 'TERMS' },
    { t: 'مرجوعی', k: 'returns بازگشت کالا', u: 'footer-links.html#returns', s: 'RETURNS' },
    { t: 'ارسال و تحویل', k: 'shipping delivery حمل', u: 'footer-links.html#shipping', s: 'SHIPPING' },
    { t: 'حریم خصوصی', k: 'privacy', u: 'footer-links.html#privacy', s: 'PRIVACY' },
    { t: 'رهگیری سفارش', k: 'order tracking پیگیری', u: 'footer-links.html#ordertracking', s: 'TRACKING' },
    { t: 'علاقه‌مندی‌ها', k: 'wishlist favorites', u: 'wishlist.html', s: 'WISHLIST' },
    { t: 'سبد خرید', k: 'cart basket', u: 'cart.html', s: 'CART' },
    { t: 'مقایسه محصولات', k: 'compare', u: 'compare.html', s: 'COMPARE' },
    { t: 'ورود / ثبت‌نام', k: 'login register حساب', u: 'login.html', s: 'ACCOUNT' }
  ].filter(x => !x.u.startsWith('#') || document.querySelector(x.u));
  const norm = s => (s || '').toLowerCase().replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/[\u200c\s]+/g, ' ').trim();

  /* مبلمان شوروم (خطی): مختصات داخل viewBox 520×300، کف = y 248 */
  const ITEMS = [
    { id: 'sofa', s: 'SOFA', u: '#slider01', k: 'sofa couch furniture مبل مبلمان کاناپه راحتی', oy: -24, c: [100, 200], hit: [14, 140, 172, 112], lx: 100,
      d: '<g transform="translate(20,150)"><rect x="14" y="8" width="132" height="46" rx="10"/><rect x="0" y="48" width="160" height="34" rx="8"/><rect x="-10" y="26" width="22" height="56" rx="9"/><rect x="148" y="26" width="22" height="56" rx="9"/><path d="M10 82v14M150 82v14M14 30h132" stroke-opacity=".5"/></g>' },
    { id: 'table', s: 'TABLES', u: '#slider02', k: 'tables table desk میز عسلی میز کار انواع', oy: -24, c: [226, 220], hit: [198, 180, 56, 72], lx: 226,
      d: '<g transform="translate(208,0)"><ellipse cx="18" cy="192" rx="26" ry="7"/><path d="M18 199v49M4 248h28"/></g>' },
    { id: 'console', s: 'CONSOLE', u: '#console-slider', k: 'console stand entryway کنسول جاکفشی استند ورودی', oy: -24, c: [302, 208], hit: [244, 160, 116, 92], lx: 302,
      d: '<g transform="translate(250,168)"><rect x="0" y="0" width="104" height="9" rx="2"/><rect x="6" y="9" width="92" height="44" rx="3"/><path d="M6 31h92M52 9v44"/><path d="M42 20h6M56 20h6M42 42h6M56 42h6"/><path d="M12 53v27M92 53v27"/></g>' },
    { id: 'dining', s: 'DINING', u: '#mergen-v3', k: 'dining table chair ناهارخوری میز ناهارخوری صندلی', oy: -24, c: [430, 218], hit: [354, 170, 160, 82], lx: 430,
      d: '<g transform="translate(380,188)"><rect x="0" y="0" width="100" height="8" rx="2"/><path d="M10 8v52M90 8v52"/><path d="M-20 14v46M-20 40h20M0 40v20"/><path d="M120 14v46M120 40h-20M100 40v20"/></g>' },
    { id: 'crib', s: 'KIDS', u: 'baby-collection.html', k: 'baby crib kids نوزاد کودک اتاق کودک تخت کودک', oy: 166, c: [74, 205], hit: [14, 150, 120, 100], lx: 74,
      d: '<g transform="translate(24,168)"><path d="M0 12h100M0 -14v94M100 -14v94M14 12v50M30 12v50M46 12v50M62 12v50M78 12v50M94 12v50M0 62h100"/></g>' },
    { id: 'bed', s: 'BEDROOM', u: '#layers', k: 'bed bedroom سرویس خواب تخت خواب', oy: 166, c: [215, 200], hit: [142, 148, 148, 104], lx: 215,
      d: '<g transform="translate(150,150)"><rect x="0" y="0" width="130" height="44" rx="6"/><rect x="-6" y="44" width="142" height="30" rx="6"/><rect x="14" y="24" width="40" height="16" rx="6"/><rect x="76" y="24" width="40" height="16" rx="6"/><path d="M0 74v24M130 74v24"/></g>' },
    { id: 'wardrobe', s: 'WARDROBE', u: '#layers', k: 'wardrobe closet cabinet کمد کمد لباس دراور', oy: 166, c: [344, 190], hit: [298, 114, 92, 140], lx: 344,
      d: '<g transform="translate(306,120)"><rect x="0" y="0" width="76" height="120" rx="3"/><path d="M38 0v120M30 56v10M46 56v10M6 120v8M70 120v8"/></g>' },
    { id: 'desk', s: 'DESK', u: '#slider02', k: 'desk office work table میز کار میز تحریر', oy: 166, c: [450, 216], hit: [372, 170, 134, 82], lx: 450,
      d: '<g transform="translate(398,184)"><rect x="0" y="0" width="104" height="8" rx="2"/><rect x="64" y="8" width="38" height="46" rx="2"/><path d="M64 28h38M8 8v56M-24 20v44M-24 44h18M-6 44v20"/></g>' }
  ];
  ITEMS.forEach(i => { i.c = [i.c[0], i.c[1] + i.oy]; i.hit = [i.hit[0], i.hit[1] + i.oy, i.hit[2], i.hit[3]]; });
  const DECO = '<g transform="translate(0,-24)"><rect x="46" y="38" width="46" height="62" rx="2"/><rect x="104" y="50" width="36" height="46" rx="2"/></g><path d="M0 224H520M0 414H520"/>';
  const items = () => ITEMS.map(i => `<g class="item" data-id="${i.id}" transform="translate(0,${i.oy})">${i.d}<text class="lbl" x="${i.lx}" y="268">${i.s}</text></g>`).join('');

  const box = document.createElement('div');
  box.className = 'mg-search'; box.setAttribute('aria-hidden', 'true');
  box.innerHTML = `<div class="mgs-scrim"></div><aside class="mgs-panel" role="dialog" aria-label="جستجو">
    <button class="mgs-close" type="button" aria-label="بستن">×</button>
    <div class="mgs-top"><span class="mgs-kicker">MERGEN / SEARCH</span>
      <label class="mgs-field"><i class="fa-solid fa-magnifying-glass"></i><input type="search" placeholder="دنبال چی می‌گردی؟" autocomplete="off"><kbd>ESC</kbd></label>
      <div class="mgs-chips">${['مبلمان', 'سرویس خواب', 'میز', 'کنسول', 'متریال', ].map(c => `<button type="button">${c}</button>`).join('')}</div>
      <ul class="mgs-results"></ul></div>
    <div class="mgs-play"><p class="mgs-hint">نور را حرکت بده تا شوروم را کشف کنی</p>
      <svg viewBox="0 0 520 450" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <defs>
          <radialGradient id="mgsBeam"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
          <mask id="mgsMask" maskUnits="userSpaceOnUse" x="0" y="0" width="520" height="450"><rect width="520" height="450" fill="#000"/><circle class="beam" cx="260" cy="215" r="105" fill="url(#mgsBeam)"/></mask>
        </defs>
        <g class="scene dim">${DECO}${items()}</g>
        <g mask="url(#mgsMask)"><g class="scene lit">${DECO}${items()}</g></g>
        <g class="hits">${ITEMS.map(i => `<rect data-id="${i.id}" x="${i.hit[0]}" y="${i.hit[1]}" width="${i.hit[2]}" height="${i.hit[3]}"/>`).join('')}</g>
      </svg></div></aside>`;
  document.body.appendChild(box);
  const input = box.querySelector('input'), list = box.querySelector('.mgs-results'), play = box.querySelector('.mgs-play'), svg = play.querySelector('svg'), beam = svg.querySelector('.beam');
  const litItems = [...svg.querySelectorAll('.lit .item')], dimItems = [...svg.querySelectorAll('.dim .item')];
  const byId = id => ITEMS.find(i => i.id === id);

  function go(u) {
    close();
    if (u.startsWith('#')) setTimeout(() => { const el = document.querySelector(u); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 350);
    else location.href = u;
  }

  /* ---------- نتایج + روشن‌شدن مبلمان مربوط ---------- */
  let qHit = null;
  function search() {
    const q = norm(input.value).split(' ').filter(Boolean);
    litItems.forEach(g => g.classList.remove('hit')); qHit = null;
    if (!q.length) { list.innerHTML = ''; return; }
    const res = IDX.filter(x => { const h = norm(x.t + ' ' + x.k + ' ' + x.s); return q.every(w => h.includes(w)); }).slice(0, 6);
    list.innerHTML = res.length ? res.map(x => `<li><a href="${x.u}" data-u="${x.u}">${x.t}<small>${x.s}</small></a></li>`).join('') : '<li class="empty">نتیجه‌ای پیدا نشد؛ شوروم را بگرد، شاید چیزی پیدا کنی.</li>';
    ITEMS.forEach((it, n) => { if (q.every(w => norm(it.k).includes(w))) { litItems[n].classList.add('hit'); qHit = qHit || it.c; } });
    if (qHit) { tx = qHit[0]; ty = qHit[1]; tr = 120; idle = performance.now(); }
  }
  list.addEventListener('click', e => { const a = e.target.closest('a[data-u]'); if (a) { e.preventDefault(); go(a.dataset.u); } });
  box.querySelectorAll('.mgs-chips button').forEach(b => b.addEventListener('click', () => { input.value = b.textContent; search(); input.focus(); }));
  input.addEventListener('input', search);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') { const a = list.querySelector('a'); if (a) a.click(); } });

  /* ---------- نور ---------- */
  let bx = 260, by = 215, br = 105, tx = 260, ty = 215, tr = 105, hot = null, idle = 0, raf = 0;
  const reduce = matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function loop(t) {
    if (!hot && !qHit && !reduce && t - idle > 2200) { tx = 260 + 190 * Math.sin(t / 2800); ty = 215 + 150 * Math.sin(t / 3400); tr = 105; }
    bx += (tx - bx) * .07; by += (ty - by) * .07; br += (tr - br) * .06;
    beam.setAttribute('cx', bx); beam.setAttribute('cy', by); beam.setAttribute('r', br);
    ITEMS.forEach((it, n) => { const near = Math.hypot(bx - it.c[0], by - it.c[1]) < br * .8; litItems[n].classList.toggle('near', near); });
    raf = requestAnimationFrame(loop);
  }
  const pt = e => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const m = svg.getScreenCTM(); return m ? p.matrixTransform(m.inverse()) : { x: 260, y: 215 }; };
  svg.addEventListener('pointermove', e => { if (hot) return; const p = pt(e); tx = p.x; ty = p.y; tr = 105; idle = performance.now(); });
  svg.addEventListener('pointerover', e => { const id = e.target.dataset && e.target.dataset.id; if (id) { hot = byId(id); tx = hot.c[0]; ty = hot.c[1]; tr = 125; litItems.forEach((g, n) => g.classList.toggle('hit', ITEMS[n] === hot)); } });
  svg.addEventListener('pointerout', e => { if (e.target.dataset && e.target.dataset.id) { hot = null; search(); } });
  svg.addEventListener('click', e => {
    const id = e.target.dataset && e.target.dataset.id; if (id) go(byId(id).u);
  });

  /* ---------- باز و بسته شدن ---------- */
  function open() {
    box.classList.add('open'); box.setAttribute('aria-hidden', 'false'); document.documentElement.style.overflow = 'hidden';
    idle = performance.now(); if (!raf) raf = requestAnimationFrame(loop);
    setTimeout(() => input.focus(), 420);
  }
  function close() { box.classList.remove('open'); box.setAttribute('aria-hidden', 'true'); document.documentElement.style.overflow = ''; setTimeout(() => { if (!box.classList.contains('open')) { cancelAnimationFrame(raf); raf = 0; } }, 900); }
  document.addEventListener('click', e => { if (e.target.closest('[data-search]')) { e.preventDefault(); open(); } });
  box.querySelector('.mgs-scrim').addEventListener('click', close); box.querySelector('.mgs-close').addEventListener('click', close);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && box.classList.contains('open')) close(); });
})();
} catch (e) { console.error('MERGEN JS [SECTION 01 HEADER — SEARCH]:', e); }

/* ==========================================================
}
