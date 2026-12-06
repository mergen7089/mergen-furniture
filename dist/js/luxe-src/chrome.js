/* هدر و فوتر ایندکس روی صفحه‌های جدید: منوی کناری، تم، لینک‌های data-href / data-call، شمارنده‌ی سبد و نقشه/آکاردئون فوتر. */
import { $, $$, THEME_KEY, updateBadge } from './shared.js';

export function initSiteChrome() {
  const html = document.documentElement, only = document.body.dataset.theme === 'dark-only';
  try { html.classList.toggle('dark', only || localStorage.getItem(THEME_KEY) !== 'light'); } catch (e) { /* ignore */ }
  $$('#themeToggle, #themeToggleSide').forEach((b) => {
    if (only) { b.hidden = true; return; } // صفحه‌های همیشه‌تاریک: دکمه‌ی تم معنی ندارد
    b.addEventListener('click', () => {
      html.classList.toggle('dark');
      try { localStorage.setItem(THEME_KEY, html.classList.contains('dark') ? 'dark' : 'light'); } catch (e) { /* ignore */ }
    });
  });

  const side = $('#sideMenu'), ov = $('#sideOverlay');
  if (side && ov) {
    const set = (v) => { side.classList.toggle('open', v); ov.classList.toggle('open', v); side.setAttribute('aria-hidden', String(!v)); html.style.overflow = v ? 'hidden' : ''; };
    ['#menuButton', '#mobileToggle'].forEach((s) => $(s)?.addEventListener('click', () => set(!side.classList.contains('open'))));
    $('#sideClose')?.addEventListener('click', () => set(false));
    ov.addEventListener('click', () => set(false));
    $$('nav a, .side-cta', side).forEach((a) => a.addEventListener('click', () => set(false)));
    addEventListener('keydown', (e) => e.key === 'Escape' && set(false));
  }

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-href]');
    if (el) { e.preventDefault(); el.hasAttribute('data-blank') ? window.open(el.dataset.href, '_blank', 'noopener') : (location.href = el.dataset.href); }
    const call = e.target.closest('[data-call]');
    if (call) { e.preventDefault(); if (confirm(`تماس با ${call.dataset.call}؟`)) location.href = 'tel:' + call.dataset.call; }
  });

  /* فوتر: هاور نقشه‌ی اتاق‌ها، تب نقشه، شبکه‌های بیشتر، آکاردئون موبایل، فرم عضویت (همان رفتار ایندکس) */
  const f = $('.mergen-footer');
  if (f) {
    const plan = $('.plan', f), rooms = $$('.room', f);
    rooms.forEach((r) => {
      r.addEventListener('mouseenter', () => { f.classList.add('room-focus'); rooms.forEach((x) => x.classList.toggle('is-hovered', x === r)); });
      r.addEventListener('mouseleave', () => { f.classList.remove('room-focus'); rooms.forEach((x) => x.classList.remove('is-hovered')); });
    });
    plan?.addEventListener('mousemove', (e) => {
      const b = plan.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5;
      rooms.forEach((r, i) => { r.style.transform = `translate3d(${x * (i % 3 - 1) * 10}px,${y * (i % 2 - 0.5) * 8}px,0)`; });
    });
    plan?.addEventListener('mouseleave', () => rooms.forEach((r) => { r.style.transform = ''; }));
    const map = $('[data-map]'), addr = $('[data-map-addr]'), go = $('[data-map-go]');
    $$('[data-map-tab]').forEach((tab) => tab.addEventListener('click', () => {
      $$('[data-map-tab]').forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
      const place = encodeURIComponent(tab.dataset.q);
      map.src = `https://maps.google.com/maps?q=${place}&output=embed`;
      go.href = `https://www.google.com/maps/search/?api=1&query=${place}`;
      addr.textContent = tab.dataset.t;
    }));
    const more = $('[data-social-more]'), btn = $('[data-social-btn]');
    btn?.addEventListener('click', () => { const open = more.dataset.open !== 'true'; more.dataset.open = open; btn.setAttribute('aria-expanded', open); btn.textContent = open ? '−' : '+۱۲'; });
    $$('[data-acc] > button').forEach((b) => b.addEventListener('click', () => { if (innerWidth <= 900) b.parentElement.dataset.open = b.parentElement.dataset.open !== 'true'; }));
    $('[data-join]')?.addEventListener('submit', (e) => { e.preventDefault(); e.target.querySelector('button').textContent = 'ثبت شد ✓'; e.target.reset(); });
  }
  updateBadge();
}
