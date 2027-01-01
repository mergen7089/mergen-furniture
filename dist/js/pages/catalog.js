/* =============================================================================
   MERGEN — کاتالوگ: catalog.html (لیست و کالکشن‌ها) و catalog-product.html (محصول)
   داده‌ها فقط در js/catalog/data.js هستند؛ این فایل برای محصول جدید تغییر نمی‌کند.
   ============================================================================= */
(() => {
  const C = window.CATALOG || CATALOG;
  const L = (o, k = 'fa') => (mgEN ? o[k === 'fa' ? 'en' : k + 'En'] : o[k]);
  const T = (fa, en) => (mgEN ? en : fa);
  const n = (x) => x.toLocaleString(mgEN ? 'en' : 'fa-IR', { useGrouping: false });
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const $ = (id) => document.getElementById(id);

  const { byId, cat, money } = mgStore;
  const col = (id) => C.collections.find((c) => c.id === id);
  const inCat = (key) => C.products.filter((p) => p.cat === key);
  const title = mgStore.title;
  const src = (file) => 'img/' + file;
  const link = (q) => mgUrl('catalog.html' + (q ? '?' + q : ''));
  const plink = (p) => mgUrl('catalog-product.html?id=' + p.id);
  /* محصول هم‌کالکشن در یک دسته؛ اگر نبود، یکی را ثابت (نه تصادفی) انتخاب می‌کند */
  const mate = (key, p) => {
    const list = inCat(key);
    return list.find((x) => x.col === p.col && x.id !== p.id) || list.filter((x) => x.id !== p.id)[C.collections.findIndex((c) => c.id === p.col) % Math.max(1, list.length - (key === p.cat ? 1 : 0))];
  };

  const card = (p) => `<a class="ct-card" style="view-transition-name:p-${p.id}" href="${plink(p)}">
    <span class="ct-shot"><img loading="lazy" decoding="async" src="${src(p.img[0])}" alt="${esc(title(p))}"></span>
    <span class="ct-card-text"><b>${esc(title(p))}</b><small>${T('کالکشن', 'Collection')} ${esc(L(col(p.col)))}</small><span class="ct-price">${money(mgStore.price(p))}</span></span></a>`;

  /* ===================== گالری محصول =====================
     Swiper: ورق‌خوردن سه‌بعدی، پخش خودکار با نوار پیشرفت، تصاویر کوچک و بزرگ‌نمایی تمام‌صفحه */
  function gallery(p) {
    const slides = (lazy) => p.img.map((f, i) => `<div class="swiper-slide"><div class="swiper-zoom-container"><img src="${src(f)}" alt="${esc(title(p))} - ${n(i + 1)}"${lazy && i ? ' loading="lazy"' : ''}></div></div>`).join('');
    const main = $('ctMain'), thumbsBox = $('ctThumbs'), box = main.closest('.ct-gallery');
    main.querySelector('.swiper-wrapper').innerHTML = slides(true);
    thumbsBox.querySelector('.swiper-wrapper').innerHTML = p.img.map((f) => `<div class="swiper-slide"><img src="${src(f)}" alt=""><i></i></div>`).join('');
    $('ctOf').textContent = n(p.img.length);
    if (!window.Swiper) return;
    const thumbs = new Swiper(thumbsBox, { slidesPerView: 'auto', spaceBetween: 10, watchSlidesProgress: true });
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const swiper = new Swiper(main, {
      thumbs: { swiper: thumbs },
      navigation: { prevEl: '.ct-prev', nextEl: '.ct-next' },
      keyboard: true,
      grabCursor: true,
      rewind: true,
      speed: calm ? 0 : 900,
      zoom: { maxRatio: 3 },
      autoplay: calm ? false : { delay: 4500, pauseOnMouseEnter: true, disableOnInteraction: false },
      effect: 'creative',
      creativeEffect: {
        prev: { translate: ['-28%', 0, -420], rotate: [0, 0, -6], opacity: 0, shadow: true },
        next: { translate: ['100%', 0, 0], rotate: [0, -28, 0] },
      },
      on: {
        slideChange: (s) => { $('ctNow').textContent = n(s.realIndex + 1); },
        autoplayTimeLeft: (s, left, progress) => box.style.setProperty('--play', 1 - progress),
      },
    });
    const full = (open) => {
      box.classList.toggle('ct-full', open);
      document.body.style.overflow = open ? 'hidden' : '';
      if (!open) swiper.zoom.out();
      if (swiper.autoplay) open ? swiper.autoplay.stop() : swiper.autoplay.start();
      swiper.update();
    };
    $('ctExpand').addEventListener('click', () => full(!box.classList.contains('ct-full')));
    addEventListener('keydown', (e) => e.key === 'Escape' && box.classList.contains('ct-full') && full(false));
  }

  /* ===================== لیست محصولات و کالکشن‌ها ===================== */
  PAGES.catalog = function () {
    const q = new URLSearchParams(location.search);
    const state = { view: q.get('view') || '', group: q.get('group') || '', cat: q.get('cat') || '', col: q.get('col') || '', style: q.get('style') || '', s: '', sort: '', shown: 24, key: '', lo: null, hi: null };
    if (state.cat && C.categories[state.cat]) state.group = C.categories[state.cat].group;

    const chip = (key, value, label, on) => `<button type="button" class="ct-chip" data-key="${key}" data-value="${value}" aria-pressed="${on}">${esc(label)}</button>`;
    const fold = (s) => s.replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/‌/g, ' ').toLowerCase().trim();

    function renderCollections() {
      $('ctGrid').innerHTML = C.collections.map((c) => {
        const items = C.products.filter((p) => p.col === c.id);
        const shots = ['sofa', 'bedroom', 'dining', 'tv'].map((k) => items.find((p) => p.cat === k)).filter(Boolean);
        return `<a class="ct-col" href="${link('col=' + c.id)}"><span class="ct-mosaic">${(shots.length ? shots : items).slice(0, 4).map((p) => `<img loading="lazy" decoding="async" src="${src(p.img[0])}" alt="">`).join('')}</span>
          <span class="ct-card-text"><b>${esc(L(c))}</b><small>${esc(L(c, 'note'))} · ${n(items.length)} ${T('محصول', 'items')}</small></span></a>`;
      }).join('');
    }

    function render() {
      const collections = state.view === 'collections';
      $('ctFilters').hidden = collections;
      $('ctGrid').className = collections ? 'ct-grid ct-grid-col' : 'ct-grid';
      $('ctTabProducts').setAttribute('aria-current', collections ? 'false' : 'page');
      $('ctTabCollections').setAttribute('aria-current', collections ? 'page' : 'false');
      const c = col(state.col);
      $('ctTitle').textContent = collections ? T('کالکشن‌ها', 'Collections') : c ? T('کالکشن ' + c.fa, c.en + ' collection') : T('محصولات مرگن', 'MERGEN products');
      $('ctLead').textContent = c && !collections ? L(c, 'note') + T('. همه‌ی قطعه‌ها با هم ست هستند.', '. Every piece is designed to match.')
        : collections ? T('هر کالکشن یک خانواده‌ی هماهنگ از مبل، خواب، میز و دکور است.', 'Each collection is a matching family of sofas, bedrooms, tables and décor.')
        : T('مدل را انتخاب کنید، قطعه‌ها را بچینید و درخواست ساخت بدهید.', 'Pick a model, choose your pieces and request a quote.');
      history.replaceState(null, '', location.pathname + (() => {
        const u = new URLSearchParams();
        for (const k of ['view', 'col', state.cat ? 'cat' : 'group', 'style']) if (state[k]) u.set(k, state[k]);
        return String(u) ? '?' + u : '';
      })());
      $('ctMore').hidden = true;
      $('ctCount').textContent = '';
      $('ctEmpty').hidden = true;
      if (collections) { $('ctPrice').hidden = true; return renderCollections(); }

      $('ctGroups').innerHTML = chip('group', '', T('همه', 'All'), !state.group) + C.groups.map(([id, fa, en]) => chip('group', id, T(fa, en), state.group === id)).join('');
      const subs = Object.entries(C.categories).filter(([, v]) => v.group === state.group);
      $('ctCats').innerHTML = subs.length > 1 ? chip('cat', '', T('همه‌ی این بخش', 'All in section'), !state.cat) + subs.map(([k, v]) => chip('cat', k, L(v, 'plural'), state.cat === k)).join('') : '';
      if (C.products.some((p) => p.cat === state.cat && p.style)) $('ctCats').innerHTML += chip('style', '', T('همه‌ی سبک‌ها', 'All styles'), !state.style) + C.styles.map(([id, fa, en]) => chip('style', id, T(fa, en), state.style === id)).join('');
      $('ctCol').value = state.col;

      const words = fold(state.s).split(/\s+/).filter(Boolean);
      const list = C.products.filter((p) =>
        (!state.col || p.col === state.col) && (!state.cat || p.cat === state.cat) && (!state.group || cat(p).group === state.group) && (!state.style || p.style === state.style) &&
        words.every((w) => fold(`${title(p)} ${L(col(p.col))} ${L(cat(p), 'plural')}`).includes(w)));
      const key = [state.col, state.cat, state.group, state.style, state.s].join('|');
      if (key !== state.key) Object.assign(state, { key, lo: null, hi: null });
      priceBar(list);
      show(list);
    }

    /* ---- نوار قیمت: بازه و ستون‌ها از محصولات همین فهرست ساخته می‌شوند ---- */
    const STEP = 500000;
    /* shortcut: آمار فروش و پسند واقعی نداریم؛ ترتیب «پرفروش» و «محبوب» نمونه است. وقتی داده آمد، p.sold و p.liked را در data.js بگذار */
    const demo = (p, salt) => [...(p.id + salt)].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) % 997, 7);
    const SORTS = {
      cheap: (a, b) => mgStore.price(a) - mgStore.price(b),
      dear: (a, b) => mgStore.price(b) - mgStore.price(a),
      sold: (a, b) => (b.sold ?? demo(b, 's')) - (a.sold ?? demo(a, 's')),
      liked: (a, b) => (b.liked ?? demo(b, 'l')) - (a.liked ?? demo(a, 'l')),
    };
    let listed = [], later;
    function show(list) {
      const fit = list.filter((p) => (state.lo === null || mgStore.price(p) >= state.lo) && (state.hi === null || mgStore.price(p) <= state.hi));
      const all = fit.length === list.length;
      if (state.sort) fit.sort(SORTS[state.sort]);
      $('ctGrid').innerHTML = fit.slice(0, state.shown).map(card).join('');
      $('ctCount').textContent = all ? `${n(list.length)} ${T('محصول', 'products')}` : `${n(fit.length)} ${T('مدل از', 'of')} ${n(list.length)}`;
      $('ctEmpty').hidden = fit.length > 0;
      $('ctMore').hidden = fit.length <= state.shown;
    }
    function priceBar(list) {
      listed = list;
      const prices = list.map((p) => mgStore.price(p));
      const min = Math.floor(Math.min(...prices) / STEP) * STEP, max = Math.ceil(Math.max(...prices) / STEP) * STEP;
      $('ctPrice').hidden = !(max - min > STEP);
      if ($('ctPrice').hidden) return;
      for (const [id, v] of [['ctLo', state.lo ?? min], ['ctHi', state.hi ?? max]]) Object.assign($(id), { min, max, step: STEP, value: v });
      paint();
    }
    function paint() {
      const lo = +$('ctLo').value, hi = +$('ctHi').value, min = +$('ctLo').min, span = $('ctLo').max - min;
      const a = (lo - min) / span, b = (hi - min) / span;
      $('ctSlider').style.setProperty('--a', a);
      $('ctSlider').style.setProperty('--b', b);
      $('ctRangeText').textContent = `${T('از', 'From')} ${money(lo)} ${T('تا', 'to')} ${money(hi)}`;
      $('ctRangeReset').hidden = state.lo === null && state.hi === null;
    }
    function filterPrice() {
      clearTimeout(later);
      later = setTimeout(() => {
        const smooth = document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches;
        smooth ? document.startViewTransition(() => show(listed)) : show(listed);
      }, 160);
    }
    $('ctPrice').addEventListener('input', (e) => {
      const lo = $('ctLo'), hi = $('ctHi');
      if (+lo.value > +hi.value) e.target.value = e.target === lo ? hi.value : lo.value;
      state.lo = lo.value === lo.min ? null : +lo.value;
      state.hi = hi.value === hi.max ? null : +hi.value;
      state.shown = 24; paint(); filterPrice();
    });
    $('ctRangeReset').addEventListener('click', () => { state.lo = state.hi = null; priceBar(listed); filterPrice(); });

    $('ctCol').innerHTML = `<option value="">${T('همه‌ی کالکشن‌ها', 'All collections')}</option>` + C.collections.map((c) => `<option value="${c.id}">${esc(L(c))}</option>`).join('');
    $('ctSort').addEventListener('change', (e) => { state.sort = e.target.value; state.shown = 24; render(); });
    $('ctCol').addEventListener('change', (e) => { state.col = e.target.value; state.shown = 24; render(); });
    $('ctSearch').addEventListener('input', (e) => { state.s = e.target.value; state.shown = 24; render(); });
    $('ctMore').addEventListener('click', () => { state.shown += 24; render(); });
    $('ctFilters').addEventListener('click', (e) => {
      const b = e.target.closest('[data-key]');
      if (!b) return;
      const { key, value } = b.dataset;
      state[key] = value;
      if (key === 'group') state.cat = '';
      if (key !== 'style') state.style = '';
      state.shown = 24;
      render();
      $('ctFilters').querySelector(`[data-key="${key}"][data-value="${value}"]`)?.focus();
    });
    render();
  };

  /* ===================== صفحه‌ی محصول ===================== */
  PAGES['catalog-product'] = function () {
    const p = byId.get(new URLSearchParams(location.search).get('id'));
    if (!p) { $('ctMissing').hidden = false; return; }
    const k = cat(p), c = col(p.col);
    const rules = mgStore.rules(p);
    const sel = {
      capacity: k.capacity ? 6 : 0,
      opts: {},
      parts: Object.fromEntries(rules.map((r) => [r.id, {
        qty: r.def,
        size: r.size ?? 0,
        model: r.ref ? mate(r.ref, p).id : '',
      }])),
    };
    const tableOn = () => !!sel.parts.table?.qty;
    /* صندلیِ میز ناهارخوری: پیش‌فرض برابر ظرفیت میز است ولی می‌شود کمترش کرد (مثلاً میز ۱۰ نفره با ۴ صندلی) */
    const seat = p.cat === 'dining' ? 'chair' : p.cat === 'chair' ? 'self' : '';
    const seated = (r) => r.id === seat && (p.cat === 'dining' || tableOn());
    const qty = (r) => (seated(r) ? Math.min(sel.parts[r.id].qty, sel.capacity) : sel.parts[r.id].qty);
    if (p.cat === 'dining' && sel.parts.chair?.qty) sel.parts.chair.qty = sel.capacity;

    document.title = `${title(p)} | MERGEN`;
    $('ctProduct').hidden = false;
    $('ctCrumb').innerHTML = `<a href="${mgUrl('index.html')}">${T('خانه', 'Home')}</a> / <a href="${link()}">${T('محصولات', 'Products')}</a> / <a href="${link('cat=' + p.cat)}">${esc(L(k, 'plural'))}</a> / <span>${esc(title(p))}</span>`;
    $('ctColLink').href = link('col=' + p.col);
    $('ctColLink').textContent = T('کالکشن ' + c.fa, c.en + ' collection');
    $('ctName').textContent = title(p);
    $('ctDesc').textContent = (mgEN ? p.descEn : p.desc) || T(
      `${c.note}. ساخت سفارشی در کارگاه مرگن؛ ابعاد، رنگ و متریال با سلیقه‌ی شما نهایی می‌شود.`,
      `${c.noteEn}. Made to order in the MERGEN workshop; size, colour and material are finalised with you.`);
    gallery(p);

    const step = (id, q, max, label) => `<span class="ct-step">
      <button type="button" data-k="${id}:-" aria-label="${esc(T('کم کردن ', 'Less ') + label)}"${q <= 0 ? ' disabled' : ''}>−</button><output>${n(q)}</output>
      <button type="button" data-k="${id}:+" aria-label="${esc(T('اضافه کردن ', 'More ') + label)}"${q >= max ? ' disabled' : ''}>+</button></span>`;

    function partRow(r) {
      const s = sel.parts[r.id], q = qty(r), label = L(r);
      const control = step(r.id, q, seated(r) ? sel.capacity : r.max, label);
      const sizes = r.sizes && q ? `<div class="ct-sizes" role="group" aria-label="${esc(T('اندازه', 'Size'))}">${(mgEN ? r.sizesEn : r.sizes).map((v, i) => `<button type="button" class="ct-chip" data-k="${r.id}:size:${i}" aria-pressed="${s.size === i}">${v} ${T('سانت', 'cm')}</button>`).join('')}</div>` : '';
      let model = '';
      if (r.ref && q) {
        const m = byId.get(s.model);
        model = `<div class="ct-model"><a href="${plink(m)}"><img src="${src(m.img[0])}" alt="${esc(title(m))}"></a>
          <label><span>${T('مدل', 'Model')}</span><select data-k="${r.id}:model">${inCat(r.ref).map((x) => `<option value="${x.id}"${x.id === s.model ? ' selected' : ''}>${esc(title(x))}${x.col === p.col ? T(' (هم‌کالکشن)', ' (same collection)') : ''}</option>`).join('')}</select></label></div>`;
      }
      return `<li class="ct-part${q ? '' : ' ct-off'}"><div class="ct-part-head"><span>${esc(label)}</span>${control}</div>${sizes}${model}</li>`;
    }

    function lines() {
      const out = rules.filter((r) => qty(r)).map((r) => {
        const s = sel.parts[r.id];
        let name = L(r);
        if (r.sizes) name += ` ${(mgEN ? r.sizesEn : r.sizes)[s.size]} ${T('سانت', 'cm')}`;
        if (r.ref) name += ` ${T('مدل ', '— ')}${L(byId.get(s.model))}`;
        return `${name} × ${n(qty(r))}`;
      });
      if (sel.capacity && (p.cat === 'dining' || tableOn())) out.push(`${T('ظرفیت میز', 'Table seats')}: ${n(sel.capacity)} ${T('نفره', '')}`.trim());
      for (const key of k.options || ['wood', 'color', 'finish']) {
        if (sel.opts[key] != null) out.push(`${L(C.options[key])}: ${C.options[key].values[sel.opts[key]][mgEN ? 1 : 0]}`);
      }
      return out;
    }

    let total = 0, detail = '';
    function render() {
      const focus = document.activeElement?.dataset?.k;
      const capacity = sel.capacity && (p.cat === 'dining' || tableOn())
        ? `<fieldset class="ct-field"><legend>${T('ظرفیت میز', 'Table seats')}</legend>${k.capacity.map((v) => `<button type="button" class="ct-chip" data-k="cap:${v}" aria-pressed="${sel.capacity === v}">${n(v)} ${T('نفره', 'seats')}</button>`).join('')}</fieldset>` : '';
      const seats = rules.reduce((sum, r) => sum + (r.seats || 0) * qty(r), 0);
      const options = (k.options || ['wood', 'color', 'finish']).map((key) => {
        const o = C.options[key];
        const picked = sel.opts[key] == null ? T('به پیشنهاد کارشناس', 'Advise me') : o.values[sel.opts[key]][mgEN ? 1 : 0];
        return `<fieldset class="ct-field"><legend>${esc(L(o))}: <b>${esc(picked)}</b></legend>${o.values.map(([fa, en, hex], i) => hex
          ? `<button type="button" class="ct-swatch" style="--sw:${hex}" data-k="opt:${key}:${i}" aria-pressed="${sel.opts[key] === i}" aria-label="${esc(T(fa, en))}" title="${esc(T(fa, en))}"></button>`
          : `<button type="button" class="ct-chip mg-btn4" data-k="opt:${key}:${i}" aria-pressed="${sel.opts[key] === i}">${esc(T(fa, en))}</button>`).join('')}</fieldset>`;
      }).join('');
      $('ctConfig').innerHTML = `${capacity}<h2>${T('قطعه‌ها', 'Pieces')}${seats ? ` <small>${n(seats)} ${T('نفر نشیمن', 'seats')}</small>` : ''}</h2><ul class="ct-parts">${rules.map(partRow).join('')}</ul>${options}`;
      if (focus) {
        const el = $('ctConfig').querySelector(`[data-k="${focus}"]`);
        (el && !el.disabled ? el : el?.parentElement.querySelector('button:not(:disabled)'))?.focus();
      }

      const picked = lines();
      const any = rules.some((r) => qty(r));
      total = rules.reduce((sum, r) => {
        const s = sel.parts[r.id], n = qty(r);
        if (!n) return sum;
        const extra = r.self && p.cat === 'dining' ? (sel.capacity - 6) * 3000000 : 0;
        return sum + n * (mgStore.partPrice(p, r, s.size, s.model) + extra);
      }, 0);
      detail = any ? picked.join('، ') : '';
      $('ctTotal').textContent = money(total);
      $('ctAdd').disabled = !any;
      $('ctSummary').innerHTML = any ? picked.map((x) => `<li>${esc(x)}</li>`).join('') : `<li>${T('حداقل یک قطعه انتخاب کنید.', 'Choose at least one piece.')}</li>`;
    }

    function act(key) {
      const [id, what, value] = key.split(':');
      if (id === 'cap') {
        const cap = Number(what), part = sel.parts[seat];
        if (part && (p.cat === 'dining' || tableOn())) part.qty = part.qty === sel.capacity ? cap : Math.min(part.qty, cap);
        sel.capacity = cap;
      }
      else if (id === 'opt') sel.opts[what] = sel.opts[what] === Number(value) ? null : Number(value);
      else if (what === '+' || what === '-') {
        sel.parts[id].qty += what === '+' ? 1 : -1;
        if (p.cat === 'chair' && id === 'table' && sel.parts.table.qty) sel.parts.self.qty = sel.capacity;
      }
      else if (what === 'size') sel.parts[id].size = Number(value);
      render();
    }
    $('ctConfig').addEventListener('click', (e) => {
      const b = e.target.closest('button[data-k]');
      if (b) act(b.dataset.k);
    });
    $('ctConfig').addEventListener('change', (e) => {
      const [id, what] = (e.target.dataset.k || '').split(':');
      if (what === 'model') sel.parts[id].model = e.target.value;
      else return;
      render();
    });
    $('ctAdd').addEventListener('click', () => {
      mgStore.addCart(p, { price: total, detail });
      mgStore.toast(T('به سبد خرید اضافه شد.', 'Added to cart.'), 'cart.html', T('مشاهده‌ی سبد', 'View cart'));
    });
    /* دکمه‌های مقایسه و علاقه‌مندی */
    const flag = (id, key, on, off, max, page, label) => {
      const b = $(id);
      /* مقایسه سه جا دارد؛ چهارمی به بعد در «صف انتظار» می‌ماند */
      const queued = () => key === mgStore.COMPARE && mgStore.known(key).indexOf(p.id) > 2;
      const paint = () => {
        const has = mgStore.known(key).includes(p.id);
        b.setAttribute('aria-pressed', has);
        b.querySelector('span').textContent = queued() ? T('در صف مقایسه', 'Queued') : has ? on : off;
      };
      b.addEventListener('click', () => {
        const added = mgStore.toggle(key, p.id, max);
        paint();
        if (added === null) mgStore.toast(T('فهرست پر است؛ اول چیزی را حذف کنید.', 'The list is full — remove something first.'), page, label);
        else if (added) mgStore.toast(queued() ? T('سه جای مقایسه پر است؛ به صف انتظار رفت. در صفحه‌ی مقایسه می‌توانید جایگزینش کنید.', 'All three slots are taken — added to the waiting queue. Swap it in on the comparison page.') : T('اضافه شد.', 'Added.'), page, label);
      });
      paint();
    };
    flag('ctCompare', mgStore.COMPARE, T('در فهرست مقایسه', 'In comparison'), T('مقایسه', 'Compare'), 12, 'compare.html', T('رفتن به مقایسه', 'Open comparison'));
    flag('ctWish', mgStore.WISH, T('در علاقه‌مندی‌ها', 'In wishlist'), T('علاقه‌مندی', 'Wishlist'), 100, 'wishlist.html', T('مشاهده‌ی لیست', 'View list'));
    render();

    const more = k.match.map((key) => mate(key, p));
    $('ctRelated').innerHTML = more.map(card).join('');
  };
})();
