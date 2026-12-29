/* =============================================================================
   MERGEN — js/catalog/store.js  (بعد از data.js لود می‌شود)
   ابزارهای مشترک فروشگاه: نام و قیمت محصول، سبد خرید، علاقه‌مندی‌ها، مقایسه
   ============================================================================= */
const mgStore = (() => {
  const byId = new Map(CATALOG.products.map((p) => [p.id, p]));
  const cat = (p) => CATALOG.categories[p.cat];
  const col = (p) => CATALOG.collections.find((c) => c.id === p.col);
  const title = (p) => (mgEN ? `${p.en} ${cat(p).en.toLowerCase()}` : `${cat(p).fa} ${p.fa}`);
  const money = (v) => v.toLocaleString('fa-IR') + ' تومان'; /* در نسخه‌ی انگلیسی en.js آن را دلار می‌کند */
  const rules = (p) => (p.parts || cat(p).parts || [['self', 1]]).map(([id, def, over]) => {
    const base = id === 'self' ? { fa: cat(p).fa, en: cat(p).en, max: 12, self: true } : CATALOG.parts[id];
    return { id, ...base, ...over, def };
  });
  /* قیمت خود محصول کمی با کالکشن فرق می‌کند (قیمت‌ها نمونه‌اند) */
  const unit = (p) => p.price ?? Math.round((cat(p).price || 0) * (1 + (CATALOG.collections.indexOf(col(p)) % 5) * 0.05) / 1e5) * 1e5;
  /* قیمت یک عدد از قطعه؛ size اندازه‌ی انتخابی و model محصولِ انتخابیِ قطعه‌ی ref است */
  const partPrice = (p, r, size, model) => {
    if (r.self) return unit(p);
    if (r.ref === 'sofa') return price(byId.get(model) || CATALOG.products.find((x) => x.cat === 'sofa'));
    if (r.ref) return unit(byId.get(model) || CATALOG.products.find((x) => x.cat === r.ref));
    return r.price + (r.sizePrice?.[size] || 0);
  };
  /* قیمت ترکیب پیش‌فرض */
  const price = (p) => rules(p).reduce((sum, r) => {
    const qty = p.cat === 'dining' && r.id === 'chair' ? (r.def ? cat(p).capacity[0] : 0) : r.def;
    return sum + (qty ? qty * partPrice(p, r, r.size ?? 0) : 0);
  }, 0);

  const read = (key, fallback = []) => {
    try { const v = JSON.parse(localStorage.getItem(key)); return Array.isArray(v) ? v : fallback; } catch (e) { return fallback; }
  };
  const write = (key, v) => { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) {} };

  /* ساختار ردیف سبد همان چیزی است که cart.js می‌خواند */
  const cartId = (p, detail = '') => p.id + (detail ? '|' + detail : '');
  function addCart(p, { price: total = price(p), detail = '', qty = 1, color, colorHex } = {}) {
    const cart = read('mergen-cart');
    const id = cartId(p, detail);
    const hit = cart.find((i) => i.id === id);
    if (hit) hit.qty = Number(hit.qty || 1) + qty;
    else cart.push({ id, name: `${cat(p).fa} ${p.fa}`, nameEn: `${p.en} ${cat(p).en.toLowerCase()}`, englishName: p.en, category: cat(p).fa, material: detail || 'ساخت سفارشی', color: color || col(p).fa, colorHex, price: total, qty, image: 'img/' + p.img[0] });
    write('mergen-cart', cart);
  }

  function toast(text, link, label) {
    let box = document.getElementById('mgToast');
    if (!box) { box = document.createElement('div'); box.id = 'mgToast'; box.setAttribute('role', 'status'); document.body.append(box); }
    box.textContent = text + ' ';
    if (link) { const a = document.createElement('a'); a.href = mgUrl(link); a.textContent = label; box.append(a); }
    box.classList.add('show');
    clearTimeout(box.timer);
    box.timer = setTimeout(() => box.classList.remove('show'), 4000);
  }

  const WISH = 'mergen-wishlist', COMPARE = 'mergen-compare-items';
  const known = (key) => read(key).filter((id) => byId.has(id));
  /* true = اضافه شد ، false = حذف شد ، null = فهرست پر است */
  function toggle(key, id, max = Infinity) {
    const list = known(key);
    const on = !list.includes(id);
    if (on && list.length >= max) return null;
    write(key, on ? [...list, id] : list.filter((x) => x !== id));
    return on;
  }
  return { byId, cat, col, title, money, rules, unit, partPrice, price, read, write, known, cartId, addCart, toggle, toast, WISH, COMPARE };
})();
