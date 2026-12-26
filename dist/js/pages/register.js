/* ----------------------------------------------------------------------------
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

    const form = document.getElementById('registerForm');
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const toast = document.getElementById('toast');
      const show = text => {
        toast.textContent = text;
        toast.classList.remove('opacity-0','translate-y-8');
        setTimeout(()=>toast.classList.add('opacity-0','translate-y-8'),3200);
      };
      if (password.value !== document.getElementById('confirmPassword').value) return show('رمز عبور و تکرار آن یکسان نیست.');
      const value = type => form.querySelector(`input[type="${type}"]`).value;
      try {
        await mgApi('register', { name: value('text'), phone: value('tel'), email: value('email'), password: password.value });
        location.href = mgUrl('index.html');
      } catch (err) { show(err.message); }
    });

} catch (e) { console.error('MERGEN JS [PAGE register]:', e); }
};
