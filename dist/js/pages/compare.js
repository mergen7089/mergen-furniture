/* ----------------------------------------------------------------------------
   PAGE · COMPARE  —  فایل: compare.html
   داده از کاتالوگ؛ فهرست از دکمه‌ی «مقایسه» در صفحه‌ی محصول پر می‌شود (حداکثر سه تا)
   ---------------------------------------------------------------------------- */
PAGES['compare'] = function () {
try {
  const $ = (id) => document.getElementById(id);
  const S = mgStore, C = CATALOG, KEY = S.COMPARE;
  const T = (fa, en) => (mgEN ? en : fa);
  const L = (o) => (mgEN ? o.en : o.fa);
  const n = (v) => Number(v).toLocaleString(mgEN ? 'en-US' : 'fa-IR');
  const link = (p) => mgUrl('catalog-product.html?id=' + p.id);
  const list = () => S.known(KEY).slice(0, 3).map((id) => S.byId.get(id));

  const pieces = (p) => S.rules(p).reduce((s, r) => s + (p.cat === 'dining' && r.id === 'chair' ? S.cat(p).capacity[0] : r.def), 0);
  const choices = (p) => S.cat(p).options || [];
  const variety = (p) => choices(p).reduce((s, k) => s + C.options[k].values.length, 0);

  /* معیارهای داور: low یعنی کمتر بهتر است */
  const CRITERIA = [
    { id: 'price', fa: 'قیمت مناسب', en: 'Good price', get: S.price, low: true, w: 70 },
    { id: 'days', fa: 'تحویل سریع', en: 'Fast delivery', get: (p) => S.cat(p).days, low: true, w: 40 },
    { id: 'war', fa: 'گارانتی بلند', en: 'Long warranty', get: (p) => S.cat(p).warranty, w: 50 },
    { id: 'pieces', fa: 'قطعه‌ی بیشتر', en: 'More pieces', get: pieces, w: 40 },
    { id: 'variety', fa: 'انتخاب بیشتر', en: 'More options', get: variety, w: 30 },
  ];
  const ratio = (c, p, all) => {
    const v = all.map(c.get), x = c.get(p);
    return c.low ? Math.min(...v) / (x || 1) : x / (Math.max(...v) || 1);
  };
  const score = (p, all) => {
    const total = CRITERIA.reduce((s, c) => s + c.w, 0);
    return Math.round(CRITERIA.reduce((s, c) => s + (total ? c.w : 1) * ratio(c, p, all), 0) / (total || CRITERIA.length) * 100);
  };

  const inCart = (p) => S.read('mergen-cart').some((x) => x.id === p.id);

  /* ---- کارت‌ها ---- */
  function arena() {
    const all = list();
    $('cpArena').innerHTML = [0, 1, 2].map((i) => {
      const p = all[i];
      if (!p) return `<button type="button" class="cp-card cp-empty" data-add style="--c:var(--c${i + 1})"><span>+</span>${T('افزودن محصول', 'Add a product')}</button>`;
      return `<article class="cp-card" data-id="${p.id}" style="--c:var(--c${i + 1})">
        <span class="cp-crown" aria-hidden="true">♛</span>
        <button type="button" class="cp-x" data-rm aria-label="${T('حذف از مقایسه', 'Remove from comparison')}">✕</button>
        <a href="${link(p)}" class="cp-img"><img src="img/${p.img[0]}" alt="${S.title(p)}"></a>
        <h3><a href="${link(p)}">${S.title(p)}</a></h3>
        <p class="cp-money">${S.money(S.price(p))}</p>
        <div class="cp-score"><i></i><b>۰</b><small>${T('امتیاز داور', 'Judge score')}</small></div>
        <button type="button" class="mg-soft" data-cart>${inCart(p) ? T('✓ در سبد — مشاهده', '✓ In cart — view') : T('افزودن به سبد', 'Add to cart')}</button>
      </article>`;
    }).join('<span class="cp-vs" aria-hidden="true">VS</span>');
  }

  /* ---- امتیاز، برنده و نمودار ---- */
  const point = (i, r) => {
    const a = (Math.PI * 2 * i) / CRITERIA.length - Math.PI / 2;
    return [Math.cos(a) * r, Math.sin(a) * r];
  };
  const shape = (rs) => 'M' + rs.map((r, i) => point(i, r).map((v) => v.toFixed(1)).join(' ')).join(' L') + ' Z';
  function radarFrame() {
    $('cpRadar').innerHTML = [30, 60, 90].map((r) => `<path class="cp-grid" d="${shape(CRITERIA.map(() => r))}"/>`).join('') +
      CRITERIA.map((c, i) => {
        const [x, y] = point(i, 112);
        return `<text x="${x.toFixed(0)}" y="${y.toFixed(0)}" text-anchor="middle">${L(c)}</text>`;
      }).join('') + [1, 2, 3].map((i) => `<path class="cp-shape" style="--c:var(--c${i})"/>`).join('');
  }
  function judge() {
    const all = list();
    const scores = all.map((p) => score(p, all));
    const best = Math.max(...scores);
    const winners = all.filter((p, i) => scores[i] === best);
    document.querySelectorAll('.cp-card[data-id]').forEach((card, i) => {
      card.classList.toggle('cp-win', all.length > 1 && scores[i] === best);
      card.querySelector('.cp-score b').textContent = n(scores[i]);
      card.querySelector('.cp-score i').style.width = scores[i] + '%';
    });
    document.querySelectorAll('.cp-shape').forEach((path, i) => {
      const p = all[i];
      const d = shape(CRITERIA.map((c) => (p ? Math.max(12, ratio(c, p, all) * 90) : 0)));
      path.setAttribute('d', d);
      path.style.d = `path("${d}")`;
      path.style.opacity = p ? 1 : 0;
    });
    $('cpVerdict').textContent = all.length < 2
      ? T('برای داوری حداقل دو محصول لازم است.', 'Add at least two products to judge.')
      : winners.length > 1 ? T('فعلاً مساوی‌اند؛ اولویت‌ها را جابه‌جا کن.', 'It is a tie — move the sliders.')
        : T(`با اولویت‌های تو، «${S.title(winners[0])}» برنده است.`, `With your priorities, ${S.title(winners[0])} wins.`);
    $('cpJudge').classList.toggle('cp-idle', all.length < 2);
  }

  /* ---- جدول ---- */
  const options = (p, key) => {
    if (!choices(p).includes(key)) return '—';
    return C.options[key].values.map((v) => v[2] ? `<i class="cp-dot" style="background:${v[2]}" title="${mgEN ? v[1] : v[0]}"></i>` : `<span class="cp-tag">${mgEN ? v[1] : v[0]}</span>`).join('');
  };
  const ROWS = [
    [['دسته', 'Category'], (p) => L(S.cat(p))],
    [['کالکشن', 'Collection'], (p) => L(S.col(p))],
    [['قیمت', 'Price'], (p) => S.money(S.price(p)), S.price, 'low'],
    [['تعداد قطعه', 'Pieces'], (p) => n(pieces(p)), pieces, 'high'],
    [['میانگین قیمت هر قطعه', 'Price per piece'], (p) => S.money(Math.round(S.price(p) / pieces(p))), (p) => Math.round(S.price(p) / pieces(p)), 'low'],
    [['اجزا', 'What is included'], (p) => S.rules(p).filter((r) => r.def).map((r) => `<span class="cp-tag">${L(r)}</span>`).join('')],
    [['متریال', 'Material'], (p) => options(p, choices(p).includes('wood') ? 'wood' : 'fabric')],
    [['رنگ‌ها', 'Colours'], (p) => options(p, choices(p).includes('color') ? 'color' : 'fabricColor')],
    [['پرداخت سطح', 'Finish'], (p) => options(p, 'finish')],
    [['گارانتی', 'Warranty'], (p) => T(`${n(S.cat(p).warranty)} سال`, `${n(S.cat(p).warranty)} years`), (p) => S.cat(p).warranty, 'high'],
    [['زمان ساخت', 'Build time'], (p) => T(`${n(S.cat(p).days)} روز`, `${n(S.cat(p).days)} days`), (p) => S.cat(p).days, 'low'],
  ];
  function table() {
    const all = list(), box = $('cpTable');
    if (all.length < 2) { box.innerHTML = `<p class="cp-none">${T('برای مقایسه حداقل دو محصول انتخاب کن.', 'Choose at least two products to compare.')}</p>`; return; }
    const rows = ROWS.map(([label, show, value, rule]) => {
      const cells = all.map(show), values = value && all.map(value);
      const same = (values || cells).every((v) => v === (values || cells)[0]);
      if ($('cpOnly').checked && same) return '';
      const best = rule && !same ? Math[rule === 'low' ? 'min' : 'max'](...values) : null;
      return `<tr><th scope="row">${label[mgEN ? 1 : 0]}</th>${cells.map((c, i) => `<td${values && values[i] === best ? ' class="cp-best"' : ''}>${c}</td>`).join('')}</tr>`;
    }).join('');
    box.innerHTML = `<table><thead><tr><td></td>${all.map((p, i) => `<th scope="col" style="--c:var(--c${i + 1})">${S.title(p)}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table>`;
  }

  /* ---- جستجو ---- */
  function search() {
    const q = $('cpSearch').value.trim().toLowerCase();
    const found = q ? C.products.filter((p) => !S.known(KEY).includes(p.id) && `${S.cat(p).fa} ${p.fa} ${p.en} ${S.cat(p).en}`.toLowerCase().includes(q)).slice(0, 8) : [];
    $('cpResults').innerHTML = found.map((p) => `<button type="button" data-pick="${p.id}"><img src="img/${p.img[0]}" alt=""><span>${S.title(p)}</span><small>${S.money(S.price(p))}</small></button>`).join('')
      || (q ? `<p>${T('چیزی پیدا نشد.', 'Nothing found.')}</p>` : '');
  }

  /* ---- صف انتظار: چهارمی به بعد ---- */
  function queue() {
    const all = S.known(KEY).map((id) => S.byId.get(id)), wait = all.slice(3), box = $('cpQueue');
    box.hidden = !wait.length;
    box.innerHTML = wait.length ? `<h2>${T('صف انتظار', 'Waiting queue')} <small>${n(wait.length)}</small></h2>` + wait.map((p) => `<div class="cp-wait" data-id="${p.id}">
      <img src="img/${p.img[0]}" alt=""><a href="${link(p)}">${S.title(p)}</a>
      <div>${all.slice(0, 3).map((q, i) => `<button type="button" data-swap="${i}" style="--c:var(--c${i + 1})">${T('به‌جای', 'Replace')} «${S.title(q)}»</button>`).join('')}<button type="button" data-drop aria-label="${T('حذف از صف', 'Remove from queue')}">×</button></div>
    </div>`).join('') : '';
  }
  $('cpQueue').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const ids = S.known(KEY), at = ids.indexOf(b.closest('.cp-wait').dataset.id), [item] = ids.splice(at, 1);
    if (b.dataset.swap) ids[+b.dataset.swap] = item;
    S.write(KEY, ids);
    render();
  });

  function render() { arena(); judge(); table(); queue(); }

  $('cpWeights').innerHTML = CRITERIA.map((c) => `<label><span>${L(c)}</span><input type="range" min="0" max="100" value="${c.w}" data-w="${c.id}"></label>`).join('');
  $('cpWeights').addEventListener('input', (e) => { CRITERIA.find((c) => c.id === e.target.dataset.w).w = +e.target.value; judge(); });
  $('cpArena').addEventListener('click', (e) => {
    const card = e.target.closest('.cp-card');
    if (!card) return;
    if (card.hasAttribute('data-add')) { $('cpSearch').scrollIntoView({ behavior: 'smooth', block: 'center' }); $('cpSearch').focus({ preventScroll: true }); return; }
    const p = S.byId.get(card.dataset.id);
    if (e.target.closest('[data-rm]')) { S.toggle(KEY, p.id); render(); }
    if (e.target.closest('[data-cart]')) {
      if (inCart(p)) { location.href = mgUrl('cart.html'); return; }
      S.addCart(p);
      render();
      S.toast(T('به سبد خرید اضافه شد. می‌توانی محصول دیگری هم اضافه کنی.', 'Added to cart. You can add another one.'), 'cart.html', T('مشاهده‌ی سبد', 'View cart'));
    }
  });
  $('cpOnly').addEventListener('change', table);
  $('cpSearch').addEventListener('input', search);
  $('cpResults').addEventListener('click', (e) => {
    const b = e.target.closest('[data-pick]');
    if (!b) return;
    if (!S.known(KEY).includes(b.dataset.pick)) {
      if (S.toggle(KEY, b.dataset.pick, 12) === null) { S.toast(T('فهرست پر است؛ اول چیزی را حذف کن.', 'The list is full — remove something first.')); return; }
      if (S.known(KEY).length > 3) S.toast(T('به صف انتظار اضافه شد.', 'Added to the waiting queue.'));
    }
    $('cpSearch').value = '';
    search();
    render();
    $('cpArena').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  radarFrame();
  render();
} catch (e) { console.error('MERGEN JS [PAGE compare]:', e); }
};
