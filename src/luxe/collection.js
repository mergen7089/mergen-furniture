/* ============================================================================
   MERGEN — صفحه‌ی کالکشن
   • هیرو: صحنه‌ی سه‌بعدی با قطعه‌های ویژه (چرخان روی سکو)
   • فیلتر دسته‌ها + مرتب‌سازی + شبکه‌ی ادیتوریال با کارت‌های شیشه‌ای
   ============================================================================ */
import { CATEGORIES, PRODUCTS, FEATURED, byId, catFa } from './data.js';
import { buildModel } from './models.js';
import { Stage, hasWebGL } from './stage.js';
import { $, $$, fa, money, favs, toggleFav, photoHTML, initChrome, initReveal, reduceMotion, canHover, toast } from './shared.js';
import { finishSwatch } from './models.js';

export function initCollection() {
  initChrome();
  initHero();
  initGrid();
  initReveal();
}

/* ------------------------------------------------------------------ هیرو */
function initHero() {
  const list = FEATURED.map(byId).filter(Boolean);
  const hero = $('#hero');
  const canvas = $('#heroCanvas');
  const nameEl = $('#hName'), enEl = $('#hEn'), tagEl = $('#hTag'), numEl = $('#hNum'), linkEl = $('#hLink'), lineEl = $('#hLine'), prog = $('#hProg');
  let idx = 0, timer = 0, stage = null;

  const webgl = hasWebGL();
  if (!webgl) hero.classList.add('no-webgl');
  else {
    try {
      stage = new Stage(canvas, { dais: true, particles: true, autoRotate: 0.28, offsetX: 0.13 });
    } catch (e) { hero.classList.add('no-webgl'); stage = null; }
  }

  const poster = $('#heroPoster');

  function show(i, first = false) {
    idx = (i + list.length) % list.length;
    const p = list[idx];
    hero.classList.remove('swap');
    void hero.offsetWidth;
    if (!first) hero.classList.add('swap');
    nameEl.textContent = p.name;
    enEl.textContent = p.en;
    tagEl.textContent = catFa(p.cat) + ' · ' + p.tag;
    lineEl.textContent = p.tagline;
    numEl.textContent = `${fa(idx + 1).padStart(2, '۰')} / ${fa(list.length).padStart(2, '۰')}`;
    linkEl.href = `product.html?id=${p.id}`;
    linkEl.setAttribute('aria-label', `مشاهده‌ی ${p.name}`);
    if (poster) poster.src = './img/' + p.photos[0].src;
    if (stage) stage.show(buildModel(p), { instant: first });
    $$('.h-dot').forEach((d, k) => d.setAttribute('aria-current', String(k === idx)));
    restart();
  }

  function restart() {
    clearTimeout(timer);
    prog.classList.remove('run');
    if (reduceMotion) return;
    void prog.offsetWidth;
    prog.classList.add('run');
    timer = setTimeout(() => show(idx + 1), 7500);
  }

  $('#hDots').innerHTML = list.map((p, k) => `<button class="h-dot" type="button" aria-label="${p.name}"></button>`).join('');
  $$('.h-dot').forEach((d, k) => d.addEventListener('click', () => show(k)));
  $('#hPrev').addEventListener('click', () => show(idx - 1));
  $('#hNext').addEventListener('click', () => show(idx + 1));
  hero.addEventListener('pointerenter', () => { clearTimeout(timer); prog.classList.remove('run'); });
  hero.addEventListener('pointerleave', () => restart());
  addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(idx + 1);
    if (e.key === 'ArrowRight') show(idx - 1);
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) clearTimeout(timer); else restart(); });

  show(0, true);
}

/* ------------------------------------------------------------------ شبکه */
function initGrid() {
  const grid = $('#grid');
  const bar = $('#cats');
  const sortEl = $('#sort');
  const countEl = $('#count');
  const params = new URLSearchParams(location.search);
  let cat = CATEGORIES.some((c) => c.id === params.get('cat')) ? params.get('cat') : 'all';
  let sort = 'default';

  const counts = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.id === 'all' ? PRODUCTS.length : PRODUCTS.filter((p) => p.cat === c.id).length]));
  bar.innerHTML = CATEGORIES.filter((c) => counts[c.id] > 0).map((c) => `<button type="button" class="chip" data-cat="${c.id}" aria-pressed="${c.id === cat}">${c.fa}<sup>${fa(counts[c.id])}</sup></button>`).join('');

  function items() {
    let a = PRODUCTS.filter((p) => cat === 'all' || p.cat === cat);
    if (sort === 'lo') a = [...a].sort((x, y) => x.price - y.price);
    if (sort === 'hi') a = [...a].sort((x, y) => y.price - x.price);
    return a;
  }

  const heart = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 21s-7.2-4.6-9.4-9.3C1.2 8.6 3.1 5 6.6 5c2 0 3.5 1.1 5.4 3 1.9-1.9 3.4-3 5.4-3 3.5 0 5.4 3.600 4 6.700C19.200 16.400 12 21 12 21z"/></svg>';
  const span = ['s7', 's5', 's4', 's4', 's4'];

  function card(p, i) {
    const f = favs().has(p.id);
    const dots = p.finishes.slice(0, 4).map((x) => `<i style="background-image:url(${finishSwatch(x)})" title="${x.fa}"></i>`).join('');
    return `<article class="card ${span[i % span.length]}" data-reveal style="--i:${i % 6}">
      <div class="card-media">
        <a class="card-img" href="product.html?id=${p.id}" tabindex="-1" aria-hidden="true">${photoHTML(p.photos[0], p.name)}<span class="glare"></span></a>
        <span class="card-tag">${p.tag}</span>
        <button class="fav" type="button" aria-pressed="${f}" aria-label="افزودن ${p.name} به علاقه‌مندی‌ها" data-fav="${p.id}">${heart}</button>
        <span class="card-3d" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16"><path d="M12 2 3 7v10l9 5 9-5V7l-9-5Zm0 2.200 6.500 3.600L12 11.400 5.500 7.800 12 4.200ZM5 9.500l6 3.300v6.900l-6-3.300V9.500Zm8 10.200v-6.900l6-3.300v6.900l-6 3.300Z"/></svg>۳D</span>
      </div>
      <div class="card-body">
        <h3><a href="product.html?id=${p.id}">${p.name}</a></h3>
        <span class="en">${p.en}</span>
        <div class="card-foot"><span class="price">${money(p.price)}</span><span class="dots" aria-label="${fa(p.finishes.length)} گزینه‌ی رنگ و متریال">${dots}</span></div>
      </div>
    </article>`;
  }

  function render(animate = true) {
    const list = items();
    countEl.textContent = `${fa(list.length)} محصول`;
    const paint = () => {
      grid.innerHTML = list.map(card).join('');
      grid.classList.remove('swap');
      initReveal(grid);
      bindTilt();
    };
    if (animate && !reduceMotion) {
      grid.classList.add('swap');
      setTimeout(paint, 180);
    } else paint();
  }

  function bindTilt() {
    if (!canHover || reduceMotion) return;
    $$('.card-media', grid).forEach((m) => {
      m.addEventListener('pointermove', (e) => {
        const b = m.getBoundingClientRect();
        const x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
        m.style.setProperty('--ry', ((x - 0.5) * 9).toFixed(2) + 'deg');
        m.style.setProperty('--rx', ((0.5 - y) * 9).toFixed(2) + 'deg');
        m.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
        m.style.setProperty('--my', (y * 100).toFixed(1) + '%');
      });
      m.addEventListener('pointerleave', () => { m.style.setProperty('--rx', '0deg'); m.style.setProperty('--ry', '0deg'); });
    });
  }

  bar.addEventListener('click', (e) => {
    const b = e.target.closest('[data-cat]');
    if (!b) return;
    cat = b.dataset.cat;
    $$('.chip', bar).forEach((c) => c.setAttribute('aria-pressed', String(c === b)));
    const u = new URL(location.href);
    cat === 'all' ? u.searchParams.delete('cat') : u.searchParams.set('cat', cat);
    history.replaceState(null, '', u);
    render();
  });
  sortEl.addEventListener('change', () => { sort = sortEl.value; render(); });
  grid.addEventListener('click', (e) => {
    const b = e.target.closest('[data-fav]');
    if (!b) return;
    const on = toggleFav(b.dataset.fav);
    b.setAttribute('aria-pressed', String(on));
    toast(on ? 'به علاقه‌مندی‌ها اضافه شد' : 'از علاقه‌مندی‌ها برداشته شد');
  });

  render(false);
}
