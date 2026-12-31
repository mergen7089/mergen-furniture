SHARED.push(function () {
/* ==========================================================
   «پرونده‌ی سلیقه» — نظرسنجی صفحه‌ی footer-links.
   هدیه تا بعد از ثبت هیچ‌جا گفته نمی‌شود؛ پاکت مهرشده باز می‌شود و کارت بیرون می‌آید.
   ========================================================== */
const host = document.getElementById('survey');
if (!host) return;
const KEY = 'mergen-gift';
const saved = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
const opt = (name, value, label, inner = '') => `<button type="button" class="sv-opt" data-q="${name}" data-v="${value}" aria-pressed="false">${inner}<span>${label}</span></button>`;
const step = (kind, title, body) => `<fieldset class="sv-step sv-${kind}" hidden><legend>${title}</legend>${body}</fieldset>`;
const moods = [['classic', 'کلاسیک و روشن', 'livingroom.jpg'], ['warm', 'گرم و اشرافی', 'interior.webp'], ['modern', 'مدرن و خلوت', 'kitchen.webp'], ['hotel', 'هتلی و عمیق', 'showroom.webp']];
const woods = [['walnut', 'گردو', '#4a2c19'], ['oak', 'بلوط', '#b8894f'], ['white', 'سفید', '#e9e2d4'], ['smoke', 'دودی', '#3c3936']];
const pieces = [['sofa', 'مبلمان نشیمن', 'fa-couch'], ['bed', 'سرویس خواب', 'fa-bed'], ['dining', 'میز ناهارخوری', 'fa-utensils'], ['table', 'میز و کنسول', 'fa-table']];
const rates = [[1, 'ضعیف'], [2, 'معمولی'], [3, 'خوب'], [4, 'خیلی خوب'], [5, 'درخشان']];
const sources = [['instagram', 'اینستاگرام'], ['friend', 'معرفی دوستان'], ['google', 'گوگل'], ['shop', 'دیدن کارگاه']];
const chapters = [['mood', 'حال‌وهوا'], ['wood', 'چوب'], ['piece', 'اولویت'], ['rating', 'داوری'], ['sign', 'امضا']];

const root = document.createElement('div');
root.className = 'sv';
root.innerHTML = `
<div class="sv-panel">
  <aside class="sv-file">
    <b dir="ltr" data-latin>MERGEN</b><small>پرونده‌ی سلیقه‌ی شما</small>
    <ol>${chapters.map(([k, l]) => `<li data-ch="${k}"><span>${l}</span><em></em></li>`).join('')}</ol>
  </aside>
  <div class="sv-main">
    ${step('mood', 'خانه‌ای که دوست دارید چه حالی دارد؟', `<div class="sv-grid">${moods.map(([v, l, img]) => opt('mood', v, l, `<img loading="lazy" src="img/${img}" alt="">`)).join('')}</div>`)}
    ${step('wood', 'کدام چوب به دلتان می‌نشیند؟', `<div class="sv-grid">${woods.map(([v, l, c]) => opt('wood', v, l, `<i style="--w:${c}"></i>`)).join('')}</div>`)}
    ${step('piece', 'اگر امروز یک چیز را نو کنید؟', `<div class="sv-list">${pieces.map(([v, l, ic]) => opt('piece', v, l, `<i class="fa-solid ${ic}" aria-hidden="true"></i>`)).join('')}</div>`)}
    ${step('rating', 'کار مرگن را چطور دیدید؟', `<div class="sv-rate">${rates.map(([v, l]) => opt('rating', v, l, `<i aria-hidden="true"></i>`)).join('')}</div>`)}
    ${step('sign', 'پرونده را امضا کنید', `<form class="sv-form">
      <p>از کجا با ما آشنا شدید؟</p><div class="sv-chips">${sources.map(([v, l]) => opt('source', v, l)).join('')}</div>
      <label>یادداشت برای استادکار (اختیاری)<textarea name="note" rows="2" maxlength="500"></textarea></label>
      <label>شماره موبایل<input name="phone" inputmode="numeric" autocomplete="tel" required dir="ltr"></label>
      <p class="sv-msg" role="alert"></p><button type="submit" class="sv-send">ثبت پرونده</button></form>`)}
    <button type="button" class="sv-back" hidden>پرسش قبلی</button>
  </div>
  <div class="sv-prize" hidden>
    <h3>یک چیز برای شما کنار گذاشته بودیم</h3>
    <div class="sv-envelope">
      <div class="sv-card"><small>کارت هدیه‌ی مرگن</small><strong>۲۰۰٬۰۰۰ تومان</strong><b dir="ltr" translate="no"></b></div>
      <i class="sv-pocket"></i><i class="sv-flap"></i><i class="sv-seal" aria-hidden="true">M</i>
    </div>
    <button type="button" class="sv-send sv-copy">کپی کد</button>
    <p>هنگام سفارش این کد را بگویید. تا ۳۰ روز معتبر است.</p>
  </div>
</div>`;
host.appendChild(root);

const $ = (s) => root.querySelector(s);
const steps = [...root.querySelectorAll('.sv-step')], back = $('.sv-back');
const answers = {};
let at = 0;

const go = (i) => {
  at = i;
  steps.forEach((s, n) => { s.hidden = n !== i; });
  root.querySelectorAll('[data-ch]').forEach((li, n) => li.classList.toggle('on', n === i));
  back.hidden = i === 0;
};
const prize = (code) => {
  $('.sv-main').hidden = true; $('.sv-file').hidden = true;
  const box = $('.sv-prize'); box.hidden = false; box.querySelector('b').textContent = code;
  $('.sv-panel').classList.add('done');
  setTimeout(() => box.classList.add('open'), 500);
};
if (saved()) prize(saved()); else go(0);
back.addEventListener('click', () => go(at - 1));

root.addEventListener('click', (e) => {
  const b = e.target.closest('.sv-opt');
  if (!b) return;
  const { q, v } = b.dataset;
  answers[q] = q === 'rating' ? +v : v;
  b.parentElement.querySelectorAll('.sv-opt').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  if (q === 'source') return;
  $(`[data-ch="${q}"] em`).textContent = b.textContent.trim();
  const n = at + 1;
  setTimeout(() => { if (at === n - 1) go(n); }, 420);
});

$('.sv-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const f = e.target, btn = f.querySelector('[type="submit"]'), msg = $('.sv-msg');
  msg.textContent = ''; btn.disabled = true;
  try {
    const r = await mgApi('survey', { ...answers, phone: f.phone.value, note: f.note.value });
    try { localStorage.setItem(KEY, r.code); } catch (err) { /* بدون حافظه‌ی مرورگر هم کد نمایش داده می‌شود */ }
    prize(r.code);
  } catch (err) { msg.textContent = err.message; }
  btn.disabled = false;
});
$('.sv-copy').addEventListener('click', (e) => {
  const code = $('.sv-card b').textContent;
  (navigator.clipboard ? navigator.clipboard.writeText(code) : Promise.reject()).then(() => { e.target.textContent = 'کپی شد ✓'; }, () => { e.target.textContent = 'کد را یادداشت کنید'; });
});
});
