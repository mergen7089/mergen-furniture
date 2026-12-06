/* ============================================================================
   MERGEN — بخش‌های مشترک دو صفحه‌ی لوکس (هدر، تم، سبد، علاقه‌مندی، توست)
   ============================================================================ */
import { PHONE } from './data.js';

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const fa = (n) => Number(n).toLocaleString('fa-IR');
export const money = (n) => fa(n) + ' تومان';
export const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const canHover = matchMedia('(hover: hover) and (pointer: fine)').matches;

export const ls = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch (e) { return d; } };
export const sv = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } };

export const CART_KEY = 'mergen-cart';
export const FAV_KEY = 'mergen-favorites';
export const THEME_KEY = 'mergen-theme';

export function cartCount() {
  const c = ls(CART_KEY, []);
  return Array.isArray(c) ? c.reduce((s, i) => s + Number(i.qty || 0), 0) : 0;
}

/* افزودن به سبد با همان ساختاری که cart.html می‌خواند */
export function addToCart(p, finish, qty = 1) {
  const cart = ls(CART_KEY, []);
  const list = Array.isArray(cart) ? cart : [];
  const id = `${p.id}:${finish.id}`;
  const hit = list.find((i) => i.id === id);
  if (hit) hit.qty = Number(hit.qty || 0) + qty;
  else {
    list.push({
      id,
      name: p.name,
      englishName: p.en,
      category: p.tag,
      material: p.materials[0],
      color: finish.fa,
      colorHex: finish.swatch,
      price: p.price,
      qty,
      image: 'img/' + p.photos[0].src,
    });
  }
  sv(CART_KEY, list);
  updateBadge();
}

export const favs = () => new Set(ls(FAV_KEY, []));
export function toggleFav(id) {
  const s = favs();
  s.has(id) ? s.delete(id) : s.add(id);
  sv(FAV_KEY, [...s]);
  return s.has(id);
}

export function updateBadge() {
  const n = cartCount();
  $$('[data-cart-badge]').forEach((b) => { b.textContent = fa(n); b.hidden = n === 0; });
}

let toastT;
export function toast(msg) {
  let t = $('#toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; t.setAttribute('role', 'status'); t.setAttribute('aria-live', 'polite'); document.body.appendChild(t); }
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove('on'), 2400);
}

export function waLink(text) {
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
}

/* هدر: تم، اسکرول، منوی موبایل، شمارنده‌ی سبد */
export function initChrome() {
  try { document.documentElement.classList.toggle('dark', localStorage.getItem(THEME_KEY) !== 'light'); } catch (e) { /* ignore */ }
  const html = document.documentElement;
  $$('[data-theme-toggle]').forEach((b) => b.addEventListener('click', () => {
    html.classList.toggle('dark');
    try { localStorage.setItem(THEME_KEY, html.classList.contains('dark') ? 'dark' : 'light'); } catch (e) { /* ignore */ }
    window.dispatchEvent(new Event('mergen-theme'));
  }));
  const hdr = $('.hdr');
  const onScroll = () => hdr && hdr.classList.toggle('solid', scrollY > 40);
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });

  const menu = $('#menu'), open = $('#menuBtn');
  if (menu && open) {
    const set = (v) => {
      menu.classList.toggle('open', v);
      open.setAttribute('aria-expanded', String(v));
      document.body.classList.toggle('lock', v);
      if (v) $('a', menu)?.focus();
    };
    open.addEventListener('click', () => set(!menu.classList.contains('open')));
    $$('[data-menu-close], #menu a', menu).forEach((a) => a.addEventListener('click', () => set(false)));
    addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
  }
  updateBadge();
  addEventListener('storage', updateBadge);
}

/* ظاهر شدن آرام با اسکرول */
export function initReveal(root = document) {
  const els = $$('[data-reveal]:not(.in)', root);
  if (reduceMotion || !('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  els.forEach((e) => io.observe(e));
}

/* پنل عکس با دو حالت: کنتینر روی پس‌زمینه‌ی روشن برای عکس‌های سفید */
export function photoHTML(ph, alt, eager = false) {
  return `<img src="./img/${ph.src}" alt="${alt}" ${eager ? '' : 'loading="lazy"'} decoding="async" class="${ph.studio ? 'studio' : 'cover'}">`;
}
