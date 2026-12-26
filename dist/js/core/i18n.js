/* نسخه‌ی انگلیسی در dist/en/ است و <base href="../"> دارد؛ لینک «name.html» باید به en/name.html برود */
const mgEN = document.documentElement.lang === 'en';
const mgUrl = u => mgEN && /^(\.\/)?[\w-]+\.html/.test(u) ? 'en/' + u.replace(/^\.\//, '') : u;
if (mgEN) window.addEventListener('click', e => {
  const a = e.target.closest && e.target.closest('a[href]');
  if (!a || e.defaultPrevented) return;
  const h = a.getAttribute('href');
  if (h.startsWith('#')) {
    /* به خاطر base، لینک «#بخش» باید روی همین صفحه بماند */
    e.preventDefault();
    if (h.length > 1) location.assign(location.pathname + location.search + h);
  } else a.setAttribute('href', mgUrl(h));
});
