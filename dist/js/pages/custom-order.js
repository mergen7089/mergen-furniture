/* =============================================================================
   PAGE · CUSTOM-ORDER — فایل: custom-order.html
   اسلایدر انتخاب نوع پروژه (Swiper)، فرم سه‌مرحله‌ای و پیام موفقیت (فقط نمایشی).
   وضعیت‌ها با attribute نشان داده می‌شوند: data-selected (کارت)، data-active (مرحله)، data-show (پیام).
   ============================================================================= */
PAGES['custom-order'] = function () {
  const $ = (id) => document.getElementById(id);
  const cards = [...document.querySelectorAll('[data-project]')];
  const radios = [...document.querySelectorAll('input[name="project"]')];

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

  /* ---- ثبت فرم (نمایشی: اطلاعات به جایی ارسال نمی‌شود) ---- */
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('fullName').value.trim(), phone = $('phone').value.trim();
    if (!name || !phone) { error.textContent = 'لطفاً نام و شماره تماس را وارد کن.'; return; }
    if (!/^[0-9۰-۹+\-\s()]{8,20}$/.test(phone)) { error.textContent = 'شماره تماس واردشده معتبر به نظر نمی‌رسد.'; return; }
    const toast = $('toast');
    toast.setAttribute('data-show', '');
    setTimeout(() => toast.removeAttribute('data-show'), 4200);
    form.reset(); step = 1; render(); $('fileName').textContent = '';
    select(radios.find((r) => r.checked).value);
  });
  render();
};
