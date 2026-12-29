/* ----------------------------------------------------------------------------
   PAGE · PASSWORD RECOVERY (preview)  —  فایل: preview.html
   ---------------------------------------------------------------------------- */
PAGES['preview'] = function () {
try {
    const form = document.getElementById('form'), $ = id => document.getElementById(id);
    let sent = false;
    form.addEventListener('submit', async e => {
      e.preventDefault();
      /* کاربر بدون صفر می‌نویسد؛ سرور 09… می‌خواهد */
      const phone = '0' + form.querySelector('input[type="tel"]').value.replace(/^[0۰]/, '');
      try {
        if (!sent) {
          await mgApi('forgot', { phone });
          sent = true;
          $('step2').classList.remove('hidden');
          form.querySelector('.send span').textContent = 'ثبت رمز جدید';
          $('resetNote').textContent = 'اگر این شماره ثبت شده باشد، کد برای آن پیامک می‌شود.';
          return;
        }
        await mgApi('reset', { phone, code: $('code').value, password: $('newpass').value });
        $('success').classList.remove('hidden');
        form.classList.add('hidden');
      } catch (err) { $('resetNote').textContent = err.message; }
    });
} catch (e) { console.error('MERGEN JS [PAGE preview]:', e); }
};
