/* =============================================================================
   PAGE · COLLECTION — فایل: collection.html
   اسلایدر hero با Swiper: محو‌شدن + پارالکس + اتوپلی؛ تب‌های پایین بنر هم‌زمان با اسلاید فعال
   می‌شوند و نوار پیشرفت هر تب با رویداد autoplayTimeLeft پر می‌شود.
   ============================================================================= */
PAGES.collection = function () {
  if (typeof Swiper === 'undefined') return;
  const tabs = [...document.querySelectorAll('.col-tab')];
  const bars = [...document.querySelectorAll('.col-bar')];

  /* تب فعال را مشخص می‌کند و نوار تب‌های دیگر را خالی نگه می‌دارد */
  const mark = i => tabs.forEach((t, k) => {
    t.toggleAttribute('data-active', k === i);
    if (k !== i) bars[k].style.transform = '';
  });

  const hero = new Swiper('#colHero', {
    loop: true, effect: 'fade', fadeEffect: { crossFade: true }, speed: 900, parallax: true,
    autoplay: { delay: 5500, disableOnInteraction: false, pauseOnMouseEnter: true },
    navigation: { prevEl: '.col-prev', nextEl: '.col-next' },
    keyboard: true,
    on: {
      init: s => mark(s.realIndex),
      slideChange: s => mark(s.realIndex),
      autoplayTimeLeft: (s, ms, p) => { const b = bars[s.realIndex]; if (b) b.style.transform = `scaleX(${1 - p})`; },
    },
  });
  tabs.forEach((t, i) => t.addEventListener('click', () => hero.slideToLoop(i)));

  /* ---- خرید از روی اتاق: اسلایدر creative + نقطه‌های داغ ---- */
  const pins = [...document.querySelectorAll('.col-pin')];
  const closePins = () => pins.forEach(p => p.removeAttribute('data-open'));
  const roomTabs = [...document.querySelectorAll('.room-tab')];
  const rooms = new Swiper('#colRooms', {
    effect: 'creative', speed: 800, grabCursor: true,
    creativeEffect: { prev: { shadow: true, translate: ['-25%', 0, -1] }, next: { translate: ['100%', 0, 0] } },
    on: { slideChange: s => { closePins(); roomTabs.forEach((b, k) => b.toggleAttribute('data-active', k === s.activeIndex)); } },
  });
  roomTabs.forEach((b, i) => b.addEventListener('click', () => rooms.slideTo(i)));
  pins.forEach(p => p.querySelector('.col-dot').addEventListener('click', e => {
    e.stopPropagation();
    const open = p.hasAttribute('data-open');
    closePins();
    p.toggleAttribute('data-open', !open);
  }));
  document.addEventListener('click', e => { if (!e.target.closest('.col-pin')) closePins(); });
};
