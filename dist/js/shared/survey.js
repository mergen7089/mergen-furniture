SHARED.push(function () {
/* ==========================================================
   «اتاق خودت را بساز» — نظرسنجی کشویی با اتاقی که کامل می‌شود و کد هدیه
   پنل از لبه‌ی صفحه کشیده می‌شود؛ مرحله‌ها با Swiper ورق می‌خورند
   ========================================================== */
if (/^(login|register|preview)$/.test(PAGE)) return;
const KEY = 'mergen-gift';
const saved = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
const opt = (name, value, label, inner) => `<button type="button" class="sv-opt" data-q="${name}" data-v="${value}">${inner}<span>${label}</span></button>`;
const step = (title, body) => `<div class="swiper-slide"><h3>${title}</h3>${body}</div>`;
const moods = [['classic', 'کلاسیک و روشن', 'livingroom.jpg'], ['warm', 'گرم و لوکس', 'interior.webp'], ['modern', 'مدرن', 'kitchen.webp'], ['hotel', 'هتلی', 'showroom.webp']];
const woods = [['walnut', 'گردو', '#5b3a24'], ['oak', 'بلوط', '#c59a64'], ['white', 'سفید', '#eee8dc'], ['smoke', 'دودی', '#45423f']];
const pieces = [['sofa', 'مبل', 'fa-couch'], ['bed', 'سرویس خواب', 'fa-bed'], ['dining', 'ناهارخوری', 'fa-utensils'], ['table', 'میز و کنسول', 'fa-table']];
const sources = [['instagram', 'اینستاگرام'], ['friend', 'معرفی دوستان'], ['google', 'گوگل'], ['shop', 'دیدن کارگاه']];

const root = document.createElement('div');
root.className = 'sv';
root.innerHTML = `
<button type="button" class="sv-tab" aria-expanded="false"><i class="fa-solid fa-gift"></i><span>کد هدیه</span></button>
<div class="sv-veil"></div>
<aside class="sv-panel" role="dialog" aria-modal="true" aria-label="اتاق خودت را بساز" inert>
  <header><b>اتاق خودت را بساز</b><button type="button" class="sv-close" aria-label="بستن">×</button></header>
  <div class="sv-room" aria-hidden="true">
    <i class="r-wall"></i><i class="r-floor"></i><i class="r-window"></i>
    <i class="r-piece fa-solid fa-couch"></i><i class="r-lamp fa-solid fa-lightbulb"></i><i class="r-frame fa-solid fa-image"></i>
  </div>
  <div class="sv-bar"><i></i></div>
  <div class="swiper sv-steps"><div class="swiper-wrapper">
    ${step('حال‌وهوای خانه‌ات کدام است؟', `<div class="sv-grid">${moods.map(([v, l, img]) => opt('mood', v, l, `<img loading="lazy" src="img/${img}" alt="">`)).join('')}</div>`)}
    ${step('کدام رنگ چوب؟', `<div class="sv-grid">${woods.map(([v, l, c]) => opt('wood', v, l, `<em style="background:repeating-linear-gradient(100deg,${c} 0 9px,color-mix(in srgb,${c} 82%,#000) 9px 12px)"></em>`)).join('')}</div>`)}
    ${step('اول کدام را عوض می‌کنی؟', `<div class="sv-grid">${pieces.map(([v, l, ic]) => opt('piece', v, l, `<i class="fa-solid ${ic}"></i>`)).join('')}</div>`)}
    ${step('به سایت ما چند می‌دهی؟', `<div class="sv-face">🙂</div><input class="sv-range" type="range" min="1" max="5" value="4" aria-label="امتیاز"><button type="button" class="sv-next">ثبت امتیاز</button>`)}
    ${step('قدم آخر: هدیه‌ات را بگیر', `<form class="sv-form"><div class="sv-chips">${sources.map(([v, l]) => opt('source', v, l, '')).join('')}</div>
      <textarea name="note" rows="2" maxlength="500" placeholder="پیشنهادی داری؟ (اختیاری)"></textarea>
      <input name="phone" inputmode="numeric" autocomplete="tel" required placeholder="شماره موبایل">
      <p class="sv-msg" role="alert"></p><button type="submit" class="sv-next">کشو را باز کن 🎁</button></form>`)}
  </div></div>
  <div class="sv-prize" hidden>
    <div class="sv-drawer"><div class="sv-card"><small>کد تخفیف ۲۰۰ هزار تومانی</small><b dir="ltr" translate="no"></b></div><div class="sv-front"><i></i></div></div>
    <button type="button" class="sv-next sv-copy">کپی کد</button>
    <p>موقع سفارش یا تماس، این کد را به ما بگو. تا ۳۰ روز اعتبار دارد.</p>
  </div>
  <button type="button" class="sv-back" hidden>مرحله‌ی قبل</button>
</aside>`;
document.body.appendChild(root);

const $ = (s) => root.querySelector(s);
const panel = $('.sv-panel'), tab = $('.sv-tab'), back = $('.sv-back'), room = $('.sv-room');
const answers = { rating: 4 };
let swiper, loading;

const lock = () => { swiper.allowSlideNext = !!answers[['mood', 'wood', 'piece', 'rated'][swiper.activeIndex]]; };
const paint = () => {
  const i = swiper.activeIndex;
  back.hidden = i === 0 || !$('.sv-prize').hidden;
  $('.sv-bar i').style.width = (i + 1) * 20 + '%';
  lock();
};
const next = () => { swiper.allowSlideNext = true; swiper.slideNext(); };

/* Swiper فقط وقتی پنل باز شود بارگذاری می‌شود */
const load = () => loading || (loading = new Promise((ok, fail) => {
  const run = () => { swiper = new Swiper($('.sv-steps'), { speed: 600, spaceBetween: 30, autoHeight: true, noSwipingSelector: 'input,textarea,button', on: { slideChange: () => paint() } }); paint(); ok(); };
  if (window.Swiper) return run();
  const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'css/vendor/swiper/swiper-bundle.min.css'; document.head.appendChild(css);
  const js = document.createElement('script'); js.src = 'js/vendor/swiper-bundle.min.js'; js.onload = run; js.onerror = fail; document.head.appendChild(js);
}));

const prize = (code, party) => {
  $('.sv-steps').hidden = true; $('.sv-bar').hidden = true; back.hidden = true;
  const box = $('.sv-prize'); box.hidden = false; box.querySelector('b').textContent = code;
  requestAnimationFrame(() => requestAnimationFrame(() => box.classList.add('open')));
  if (!party || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (let i = 0; i < 60; i++) {
    const c = document.createElement('i'); c.className = 'sv-confetti';
    c.style.cssText = `left:${Math.random() * 100}%;background:hsl(${Math.random() * 360} 85% 60%);animation-delay:${.5 + Math.random() * .8}s;--x:${Math.random() * 120 - 60}px`;
    c.addEventListener('animationend', () => c.remove()); panel.appendChild(c);
  }
};

const open = (on) => {
  root.classList.toggle('open', on); panel.inert = !on; tab.setAttribute('aria-expanded', String(on));
  if (!on) return tab.focus();
  if (saved()) { prize(saved()); room.classList.add('has-wood', 'has-piece', 'has-lamp', 'has-frame'); }
  else load().then(() => swiper.update());
  $('.sv-close').focus();
};
tab.addEventListener('click', () => open(true));
$('.sv-close').addEventListener('click', () => open(false));
$('.sv-veil').addEventListener('click', () => open(false));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && root.classList.contains('open')) open(false); });
back.addEventListener('click', () => swiper.slidePrev());

panel.addEventListener('click', (e) => {
  const b = e.target.closest('.sv-opt');
  if (!b) return;
  const { q, v } = b.dataset;
  answers[q] = v;
  b.parentElement.querySelectorAll('.sv-opt').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  if (q === 'mood') room.dataset.mood = v;
  if (q === 'wood') { room.style.setProperty('--wood', woods.find((w) => w[0] === v)[2]); room.classList.add('has-wood'); }
  if (q === 'piece') { $('.r-piece').className = 'r-piece fa-solid ' + pieces.find((p) => p[0] === v)[2]; room.classList.add('has-piece'); }
  if (q !== 'source') setTimeout(next, 350);
});
$('.sv-range').addEventListener('input', (e) => { answers.rating = +e.target.value; $('.sv-face').textContent = ['😞', '😕', '😐', '🙂', '😍'][answers.rating - 1]; });
$('.sv-steps .sv-next').addEventListener('click', () => { answers.rated = 1; room.classList.add('has-lamp'); next(); });

$('.sv-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const f = e.target, btn = f.querySelector('[type="submit"]'), msg = $('.sv-msg');
  msg.textContent = ''; btn.disabled = true;
  const { rated, ...data } = answers;
  try {
    const r = await mgApi('survey', { ...data, phone: f.phone.value, note: f.note.value });
    try { localStorage.setItem(KEY, r.code); } catch (err) { /* بدون حافظه‌ی مرورگر هم کد نمایش داده می‌شود */ }
    room.classList.add('has-frame');
    prize(r.code, true);
  } catch (err) { msg.textContent = err.message; swiper.updateAutoHeight(); }
  btn.disabled = false;
});
$('.sv-copy').addEventListener('click', (e) => {
  const code = $('.sv-card b').textContent;
  (navigator.clipboard ? navigator.clipboard.writeText(code) : Promise.reject()).then(() => { e.target.textContent = 'کپی شد ✓'; }, () => { e.target.textContent = 'کد را یادداشت کن'; });
});
});
