// راه‌انداز مستقل این بخش از صفحه اصلی مرگن.
export function initHomeHorizontalLayered() {
   SECTION 05 HORIZONTAL LAYERED
   ========================================================== */
try {
(() => {
  const section  = document.getElementById('horizontal-layered');
  if (!section) return;
  const sticky   = section.querySelector('.mg-hlayer-sticky');
  const track    = section.querySelector('.mg-hlayer-track');
  const cards    = [...section.querySelectorAll('.mg-hlayer-track > .mg-hlayer')];
  const progress = section.querySelector('.mg-hlayer-progress i');
  if (!sticky || !track || !cards.length) return;

  const mobile = window.matchMedia('(max-width: 700px)');
  let travel = 0, raf = 0;

  /* مسافت کل حرکت = مجموع عرض کارت‌ها + فاصله‌ها + پدینگ - عرض صفحه */
  function layout() {
    if (mobile.matches) {            /* موبایل: چیدمان عمودی با CSS */
      section.style.height = '';
      track.style.transform = '';
      if (progress) progress.style.width = '100%';
      return;
    }
    const cs  = getComputedStyle(track);
    const gap = parseFloat(cs.columnGap) || 24;
    const pad = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
    const total = cards.reduce((s, c) => s + c.offsetWidth, 0) + gap * (cards.length - 1) + pad;
    travel = Math.max(0, total - window.innerWidth);
    section.style.height = (window.innerHeight + travel) + 'px';
    update();
  }
  function update() {
    if (mobile.matches) return;
    const range  = Math.max(section.offsetHeight - window.innerHeight, 1);
    const passed = Math.max(0, Math.min(range, -section.getBoundingClientRect().top));
    const ratio  = passed / range;
    track.style.transform = 'translate3d(' + (travel * ratio) + 'px,0,0)';
    if (progress) progress.style.width = (ratio * 100) + '%';
  }
  window.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; update(); }); }, { passive: true });
  window.addEventListener('resize', layout);
  window.addEventListener('load', layout);
  layout();
})();

} catch (e) { console.error('MERGEN JS [SECTION 05 HORIZONTAL LAYERED]:', e); }

/* ==========================================================
}
