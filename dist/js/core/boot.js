/* =============================================================================
   MERGEN — core/boot.js   ←  باید اولین فایل JS هر صفحه باشد
   متغیرهای مشترک (PAGE, PAGES, SHARED, HOME_URL) + رفتارهای عمومی: data-href، تماس تلفنی، data-prevent
   ============================================================================= */
const PAGE = document.documentElement.dataset.page || 'home';
const PAGES = {};
/* کدهای مشترک بین چند صفحه (هدر، فوتر، جستجو) که از js/shared ثبت می‌شوند و قبل از کد خود صفحه اجرا می‌شوند */
const SHARED = [];
/* آدرس صفحه‌ی اصلی برای لینک به بخش‌های آن (#بخش) از صفحه‌های دیگر */
const HOME_URL = PAGE === 'home' ? '' : mgUrl('index.html');

/* دکمه‌ها / المنت‌هایی که data-href دارند (آیکن علاقه‌مندی، ورود، سبد خرید) به آن صفحه می‌روند */
document.addEventListener('click', e => {
  const el = e.target.closest && e.target.closest('[data-href]');
  if (el) { e.preventDefault(); if (el.dataset.href[0] === '#') document.querySelector(el.dataset.href)?.scrollIntoView({ behavior: 'smooth' }); else if (el.hasAttribute('data-blank')) window.open(el.dataset.href, '_blank', 'noopener'); else location.href = mgUrl(el.dataset.href); }
  const call = e.target.closest && e.target.closest('[data-call]');
  if (call) { e.preventDefault(); mgConfirmCall(call.dataset.call); }
  const p = e.target.closest && e.target.closest('a[data-prevent]');
  if (p) e.preventDefault();
});
/* «مطمئن هستید؟» قبل از تماس تلفنی */
function mgConfirmCall(num) {
  let box = document.querySelector('.mg-callbox');
  if (!box) {
    box = document.createElement('div'); box.className = 'mg-callbox';
    box.innerHTML = '<div role="dialog" aria-modal="true"><h4>تماس تلفنی</h4><p>می‌خواهید با شماره <bdi></bdi> تماس بگیرید؟</p><div class="row"><button class="no" type="button">انصراف</button><button class="yes" type="button">بله، تماس بگیر</button></div></div>';
    document.body.appendChild(box);
    box.addEventListener('click', ev => { if (ev.target === box || ev.target.classList.contains('no')) box.classList.remove('open'); });
    document.addEventListener('keydown', ev => { if (ev.key === 'Escape') box.classList.remove('open'); });
    box.querySelector('.yes').addEventListener('click', () => { box.classList.remove('open'); location.href = 'tel:' + box.dataset.num; });
  }
  box.dataset.num = num; box.querySelector('bdi').textContent = num;
  requestAnimationFrame(() => box.classList.add('open'));
}
document.addEventListener('submit', e => { if (e.target.matches('[data-prevent]')) e.preventDefault(); });

/* درخواست به بک‌اند؛ خطا با پیام فارسی سرور پرتاب می‌شود */
async function mgApi(path, body) {
  const token = () => decodeURIComponent((document.cookie.match(/XSRF-TOKEN=([^;]+)/) || [])[1] || '');
  const headers = { Accept: 'application/json' };
  if (body) {
    if (!token()) await fetch('/api/me', { headers });
    headers['Content-Type'] = 'application/json';
    headers['X-XSRF-TOKEN'] = token();
  }
  const r = await fetch('/api/' + path, body ? { method: 'POST', headers, body: JSON.stringify(body) } : { headers });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(r.status === 429 ? 'تلاش زیاد بود؛ کمی بعد دوباره امتحان کنید.' : data.message || 'ارتباط با سرور برقرار نشد.');
  return data;
}
