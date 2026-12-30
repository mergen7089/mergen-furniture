HOME_SECTIONS.push(function () {
/* کتاب کاتالوگ: همین که فایل dist/files/mergen-catalog.pdf را بگذاری، دکمه و کتاب خودشان فعال می‌شوند */
const pdf = 'files/mergen-catalog.pdf';
fetch(pdf, { method: 'HEAD' }).then(r => {
    if (!r.ok) return;
    for (const a of [document.getElementById('bookLink'), document.getElementById('bookCover')]) {
        a.href = pdf; a.setAttribute('download', ''); a.removeAttribute('aria-disabled');
    }
    document.querySelector('#bookLink span').textContent = 'دریافت کاتالوگ (PDF)';
}).catch(() => {});
});
