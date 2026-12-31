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
/* نسخه‌ی فارسی: همه‌ی اعداد صفحه (حتی آن‌هایی که بعداً ساخته می‌شوند) فارسی نمایش داده می‌شوند */
if (!mgEN) {
  /* عددِ چسبیده به حروف لاتین (مثل 3D یا ایمیل) دست نمی‌خورد */
  const fa = s => s.replace(/(?<![A-Za-z\d@._])\d+(?![A-Za-z\d@])/g, m => /^(19|20)\d\d$/.test(m) ? m : m.replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d])); /* سال میلادی لاتین می‌ماند */
  const fix = node => {
    if (node.nodeType === 3) {
      if (node.parentElement && !node.parentElement.closest('script,style,textarea,[contenteditable],[data-latin]')) {
        const v = fa(node.data);
        if (v !== node.data) node.data = v;
      }
    } else if (node.nodeType === 1) {
      const p = node.getAttribute('placeholder');
      if (p && fa(p) !== p) node.setAttribute('placeholder', fa(p));
      node.childNodes.forEach(fix);
    }
  };
  new MutationObserver(list => {
    for (const m of list) if (m.type === 'childList') m.addedNodes.forEach(fix); else fix(m.target);
  }).observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['placeholder'] });
}
