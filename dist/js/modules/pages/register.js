import { PAGES } from '../core/registry.js';

   PAGE · REGISTER  —  فایل: register.html
   ---------------------------------------------------------------------------- */
PAGES['register'] = function () {
try {
    // Theme follows the website/system; there is intentionally no theme toggle.
    const root = document.documentElement;
    const saved = localStorage.getItem('mergen-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const dark = saved ? saved === 'dark' : true;
    root.classList.toggle('dark', dark);
    root.classList.toggle('light', !dark);

    document.querySelectorAll('[data-toggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        const input = document.getElementById(btn.dataset.toggle);
        input.type = input.type === 'password' ? 'text' : 'password';
        btn.textContent = input.type === 'password' ? 'نمایش' : 'مخفی';
      });
    });

    const password = document.getElementById('password');
    const bars = document.querySelectorAll('.strength');
    password.addEventListener('input', () => {
      const v = password.value;
      let score = 0;
      if (v.length >= 6) score++;
      if (/[A-Z]/.test(v) && /[a-z]/.test(v)) score++;
      if (/\d/.test(v)) score++;
      if (/[^A-Za-z0-9]/.test(v)) score++;
      bars.forEach((b,i)=> b.style.background = i < score ? '#79D6AA' : 'rgba(255,255,255,.10)');
    });

    document.getElementById('registerForm').addEventListener('submit', e => {
      e.preventDefault();
      const toast = document.getElementById('toast');
      if (password.value !== document.getElementById('confirmPassword').value) {
        toast.textContent = 'رمز عبور و تکرار آن یکسان نیست.';
      } else {
        toast.textContent = 'این نسخه نمایشی است؛ فرم آماده اتصال به بک‌اند مرگن است.';
      }
      toast.classList.remove('opacity-0','translate-y-8');
      setTimeout(()=>toast.classList.add('opacity-0','translate-y-8'),3200);
    });

} catch (e) { console.error('MERGEN JS [PAGE register]:', e); }
};

/* ----------------------------------------------------------------------------
