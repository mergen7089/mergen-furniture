/* JavaScript اختصاصی صفحه custom-order؛ از HTML جدا شده تا ساختار صفحه سبک بماند. */
(() => {
      const root = document.documentElement;
      const savedTheme = localStorage.getItem('mergen-theme');
      if (savedTheme === 'light') root.classList.remove('dark');
      else root.classList.add('dark');

      const themeButton = document.getElementById('themeToggle');
      const paintThemeIcon = () => {
        themeButton.innerHTML = root.classList.contains('dark')
          ? '<i class="fa-regular fa-sun"></i>'
          : '<i class="fa-regular fa-moon"></i>';
      };
      paintThemeIcon();
      themeButton.addEventListener('click', () => {
        root.classList.toggle('dark');
        localStorage.setItem('mergen-theme', root.classList.contains('dark') ? 'dark' : 'light');
        paintThemeIcon();
      });

      if (window.Swiper) {
        new Swiper('.co-category-swiper', {
          slidesPerView: 1.15, spaceBetween: 14, speed: 750,
          navigation: { nextEl: '.co-next', prevEl: '.co-prev' },
          breakpoints: { 600: { slidesPerView: 2, spaceBetween: 18 }, 900: { slidesPerView: 3, spaceBetween: 22 }, 1200: { slidesPerView: 3.25, spaceBetween: 24 } }
        });
      }

      const projectRadios = [...document.querySelectorAll('input[name="project"]')];
      document.querySelectorAll('[data-project]').forEach(card => {
        card.addEventListener('click', () => {
          const value = card.dataset.project;
          const radio = projectRadios.find(item => item.value === value);
          if (radio) radio.checked = true;
          document.querySelectorAll('.co-category-card').forEach(item => {
            const active = item === card;
            item.classList.toggle('is-selected', active);
            item.setAttribute('aria-pressed', String(active));
          });
        });
      });
      projectRadios.forEach(radio => radio.addEventListener('change', () => {
        document.querySelectorAll('.co-category-card').forEach(card => {
          const active = card.dataset.project === radio.value;
          card.classList.toggle('is-selected', active);
          card.setAttribute('aria-pressed', String(active));
        });
      }));

      let currentStep = 1;
      const steps = [...document.querySelectorAll('.co-step')];
      const progress = document.getElementById('progressBar');
      const prev = document.getElementById('prevStep');
      const next = document.getElementById('nextStep');
      const submit = document.getElementById('submitBrief');
      const error = document.getElementById('formError');
      const form = document.getElementById('customOrderForm');
      const renderStep = () => {
        steps.forEach(step => step.classList.toggle('active', Number(step.dataset.step) === currentStep));
        progress.style.width = `${currentStep / 3 * 100}%`;
        document.getElementById('stepLabel').textContent = `مرحله ${currentStep} از ۳`;
        document.getElementById('stepPercent').textContent = `${Math.round(currentStep / 3 * 100)}٪`;
        prev.disabled = currentStep === 1;
        next.hidden = currentStep === 3;
        submit.hidden = currentStep !== 3;
        error.textContent = '';
      };
      next.addEventListener('click', () => {
        if (currentStep < 3) { currentStep++; renderStep(); }
      });
      prev.addEventListener('click', () => {
        if (currentStep > 1) { currentStep--; renderStep(); }
      });
      const fileInput = document.getElementById('referenceFile');
      fileInput.addEventListener('change', () => {
        const file = fileInput.files[0];
        if (!file) { document.getElementById('fileName').textContent = ''; return; }
        if (file.size > 8 * 1024 * 1024) {
          fileInput.value = '';
          document.getElementById('fileName').textContent = '';
          error.textContent = 'حجم فایل نباید بیشتر از ۸ مگابایت باشد.';
          return;
        }
        document.getElementById('fileName').textContent = file.name;
        error.textContent = '';
      });
      form.addEventListener('submit', event => {
        event.preventDefault();
        const name = document.getElementById('fullName').value.trim();
        const phone = document.getElementById('phone').value.trim();
        if (!name || !phone) {
          error.textContent = 'لطفاً نام و شماره تماس را وارد کن.';
          return;
        }
        if (!/^[0-9۰-۹+\-\s()]{8,20}$/.test(phone)) {
          error.textContent = 'شماره تماس واردشده معتبر به نظر نمی‌رسد.';
          return;
        }
        const toast = document.getElementById('toast');
        toast.classList.add('show');
        window.setTimeout(() => toast.classList.remove('show'), 4200);
        form.reset();
        currentStep = 1;
        renderStep();
        document.getElementById('fileName').textContent = '';
      });
      renderStep();
    })();
