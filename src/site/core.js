/* MERGEN — هسته‌ی مشترک همه‌ی صفحه‌ها: تم، لینک‌های data-href / data-call، فرم‌های data-prevent، داده‌ی محصولات. */

/* ============================================================================
   PART 0 · BOOT
   ============================================================================ */

/* تم: همین الان (قبل از رندر) اجرا می‌شود تا فلش رنگی نداشته باشیم. پیش‌فرض سایت = تاریک */
try { document.documentElement.classList.toggle('dark', localStorage.getItem('mergen-theme') !== 'light'); } catch (e) {}

/* دکمه‌ها / المنت‌هایی که data-href دارند (آیکن علاقه‌مندی، ورود، سبد خرید) به آن صفحه می‌روند */
document.addEventListener('click', e => {
  const el = e.target.closest && e.target.closest('[data-href]');
  if (el) { e.preventDefault(); if (el.hasAttribute('data-blank')) window.open(el.dataset.href, '_blank', 'noopener'); else location.href = el.dataset.href; }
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

/* داده‌ی محصولات (قبلاً js/products.js) — برای collection / product / cart */
export const products = {
  "aura-console": {
    id: "aura-console",
    name: "میز کنسول آورا",
    englishName: "AURA CONSOLE",
    category: "میز کنسول",
    collection: "Living Collection",

    description:
      "میز کنسول آورا با ترکیب خطوط مینیمال، تناسبات ظریف و جزئیات دقیق طراحی شده است؛ محصولی که می‌تواند به‌عنوان نقطه کانونی ورودی، نشیمن یا فضای پذیرایی استفاده شود.",

    images: [
      "assets/products/aura-01.webp",
      "assets/products/aura-02.webp",
      "assets/products/aura-03.webp",
      "assets/products/aura-04.webp",
      "assets/products/aura-05.webp"
    ],

    colors: [
      {
        name: "سبز تیره",
        value: "#17251F"
      },
      {
        name: "مشکی",
        value: "#111111"
      },
      {
        name: "گردویی",
        value: "#5A4030"
      }
    ],

    dimensions: {
      width: "180 cm",
      depth: "42 cm",
      height: "78 cm"
    },

    materials: [
      "MDF",
      "روکش چوب طبیعی",
      "رنگ پلی‌اورتان"
    ],

    features: [
      "طراحی اختصاصی مرگن",
      "ساخت سفارشی",
      "قابلیت انتخاب رنگ",
      "اجرای دقیق جزئیات CNC"
    ],

    related: [
      "aura-coffee-table",
      "nora-console",
      "line-side-table"
    ]
  }
};

/* اجرای کد هر صفحه بعد از آماده‌شدن DOM */
export function start(page, name) {
  const run = () => { try { page(); } catch (e) { console.error('MERGEN JS [' + name + ']:', e); } };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', run) : run();
}
