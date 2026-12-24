/* =============================================================================
   PAGE · PRODUCT — فایل: product.html
   گالری Swiper (اسلاید اصلی + تصاویر کوچک هم‌گام) و انتخاب رنگ
   ============================================================================= */
PAGES.product = function () {
  if (typeof Swiper !== 'undefined') {
    const thumbs = new Swiper('#prdThumbs', { slidesPerView: 'auto', spaceBetween: 10, watchSlidesProgress: true });
    new Swiper('#prdMain', { zoom: { maxRatio: 3 }, thumbs: { swiper: thumbs }, navigation: { prevEl: '.prd-prev', nextEl: '.prd-next' }, keyboard: true });
  }

  /* انتخاب رنگ: نام رنگ را نشان می‌دهد و دکمه‌ی فعال را علامت می‌زند */
  const name = document.getElementById('prdColorName');
  const sws = [...document.querySelectorAll('.prd-sw')];
  const pick = b => { sws.forEach(x => x.toggleAttribute('data-active', x === b)); if (name) name.textContent = b.dataset.color; };
  sws.forEach(b => b.addEventListener('click', () => pick(b)));
  if (sws[0]) pick(sws[0]);

  /* افزودن به سبد: همان ساختار cart.html (کلید mergen-cart) — هر رنگ یک ردیف جدا */
  const add = document.getElementById('prdAdd');
  add.addEventListener('click', () => {
    const d = add.dataset, color = name.textContent, id = d.id + '-' + color;
    let cart = [];
    try { cart = JSON.parse(localStorage.getItem('mergen-cart')) || []; } catch (e) {}
    if (!Array.isArray(cart)) cart = [];
    const hit = cart.find(i => i.id === id);
    if (hit) hit.qty = Number(hit.qty || 1) + 1;
    else cart.push({ id, name: d.name, color, price: Number(d.price), qty: 1, image: d.image });
    try { localStorage.setItem('mergen-cart', JSON.stringify(cart)); } catch (e) {}
    const t = document.getElementById('toast');
    t.setAttribute('data-show', '');
    setTimeout(() => t.removeAttribute('data-show'), 3500);
  });

  /* ست کامل اتاق: افکت cards؛ شمارنده و دکمه‌ی «تکه‌ی بعدی» */
  if (typeof Swiper !== 'undefined') {
    const cnt = document.getElementById('setCount'), fa = n => n.toLocaleString('fa');
    const set = new Swiper('#prdSet', {
      effect: 'cards', grabCursor: true, cardsEffect: { perSlideOffset: 10, perSlideRotate: 3, slideShadows: false },
      on: { slideChange: s => { cnt.textContent = fa(s.activeIndex + 1); } },
    });
    document.getElementById('setNext').addEventListener('click', () => (set.isEnd ? set.slideTo(0) : set.slideNext()));
  }
};
