/* =============================================================================
   PAGE · CUSTOM-ORDER — فایل: custom-order.html
   اسلایدر انتخاب نوع پروژه (Swiper)، فرم سه‌مرحله‌ای و پیام موفقیت (فقط نمایشی).
   وضعیت‌ها با attribute نشان داده می‌شوند: data-selected (کارت)، data-active (مرحله)، data-show (پیام).
   ============================================================================= */
PAGES['custom-order'] = function () {
  const $ = (id) => document.getElementById(id);
  const cards = [...document.querySelectorAll('[data-project]')];
  const radios = [...document.querySelectorAll('input[name="project"]')];

  /* ---- ترکیب انتخاب‌شده در کاتالوگ: نوع پروژه و توضیحات را پر می‌کند ---- */
  const q = new URLSearchParams(location.search);
  if (q.get('summary')) {
    $('description').value = q.get('summary').slice(0, 2000);
    const r = radios.find((x) => x.value === q.get('type'));
    if (r) {
      r.checked = true;
      cards.forEach((c) => c.toggleAttribute('data-selected', c.dataset.project === r.value));
    }
  }

  /* ---- اسلایدر نوع پروژه ---- */
  if (window.Swiper) {
    new Swiper('.co-category-swiper', {
      slidesPerView: 1.15, spaceBetween: 14, speed: 750,
      navigation: { nextEl: '.co-next', prevEl: '.co-prev' },
      breakpoints: { 600: { slidesPerView: 2, spaceBetween: 18 }, 900: { slidesPerView: 3, spaceBetween: 22 }, 1200: { slidesPerView: 3.25, spaceBetween: 24 } },
    });
  }

  /* ---- هم‌گام‌سازی کارت‌ها و رادیوها ---- */
  const select = (value) => cards.forEach((c) => {
    const on = c.dataset.project === value;
    c.toggleAttribute('data-selected', on);
    c.setAttribute('aria-pressed', String(on));
  });
  cards.forEach((c) => c.addEventListener('click', () => {
    const r = radios.find((x) => x.value === c.dataset.project);
    if (r) r.checked = true;
    select(c.dataset.project);
  }));
  radios.forEach((r) => r.addEventListener('change', () => select(r.value)));

  /* ---- فرم سه‌مرحله‌ای ---- */
  let step = 1;
  const steps = [...document.querySelectorAll('[data-step]')];
  const prev = $('prevStep'), next = $('nextStep'), submit = $('submitBrief'), error = $('formError'), form = $('customOrderForm');
  const render = () => {
    steps.forEach((s) => s.toggleAttribute('data-active', Number(s.dataset.step) === step));
    $('progressBar').style.width = `${step / 3 * 100}%`;
    $('stepLabel').textContent = `مرحله ${step} از ۳`;
    $('stepPercent').textContent = `${Math.round(step / 3 * 100)}٪`;
    prev.disabled = step === 1;
    next.hidden = step === 3;
    submit.hidden = step !== 3;
    error.textContent = '';
  };
  next.addEventListener('click', () => { if (step < 3) { step++; render(); } });
  prev.addEventListener('click', () => { if (step > 1) { step--; render(); } });

  /* ---- تصویر مرجع (حداکثر ۸ مگابایت) ---- */
  const file = $('referenceFile');
  file.addEventListener('change', () => {
    const f = file.files[0];
    if (f && f.size > 8 * 1024 * 1024) {
      file.value = ''; $('fileName').textContent = '';
      error.textContent = 'حجم فایل نباید بیشتر از ۸ مگابایت باشد.';
      return;
    }
    $('fileName').textContent = f ? f.name : '';
    error.textContent = '';
  });

  /* ---- ثبت فرم (ارسال از طریق واتساپ) ---- */
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = $('fullName').value.trim(), phone = $('phone').value.trim();
    if (!name || !phone) { error.textContent = 'لطفاً نام و شماره تماس را وارد کن.'; return; }
    if (!/^[0-9۰-۹+\-\s()]{8,20}$/.test(phone)) { error.textContent = 'شماره تماس واردشده معتبر به نظر نمی‌رسد.'; return; }
    const checked = (n) => document.querySelector(`input[name="${n}"]:checked`)?.value;
    const lines = [
      'سلام، درخواست سفارش اختصاصی:',
      ...[['نوع پروژه', checked('project')], ['سبک', $('style').value], ['ابعاد', $('dimensions').value],
        ['متریال/رنگ', $('material').value], ['بودجه', checked('budget')], ['توضیحات', $('description').value],
        ['نام', name], ['تلفن', phone], ['شهر', $('city').value], ['زمان تماس', $('contactTime').value], ['ایمیل', $('email').value]]
        .filter(([, v]) => v && v.trim()).map(([k, v]) => `${k}: ${v.trim()}`),
      file.files[0] && 'تصویر مرجع را در همین چت می‌فرستم.',
    ];
    try {
      const { code } = await mgApi('orders', { type: 'custom', name, phone, details: lines.slice(1).filter(Boolean).join('\n') });
      lines.splice(1, 0, `کد رهگیری: ${code}`);
    } catch (err) {
      if (!confirm(`درخواست در سایت ثبت نشد: ${err.message}\nاز طریق واتساپ ارسال شود؟`)) return;
    }
    location.href = 'https://wa.me/989119725419?text=' + encodeURIComponent(lines.filter(Boolean).join('\n'));
  });
  render();
  document.querySelectorAll('.faq-q').forEach((q) => q.addEventListener('click', () => {
    const item = q.parentElement;
    document.querySelectorAll('.faq-item').forEach((x) => { if (x !== item) x.classList.remove('open'); });
    item.classList.toggle('open');
  }));
};
