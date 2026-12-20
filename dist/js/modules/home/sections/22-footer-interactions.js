// راه‌انداز مستقل این بخش از صفحه اصلی مرگن.
export function initHomeFooterInteractions() {
/* =========================================================
   SECTION 18b FOOTER — نقشه تب‌دار، شبکه‌های بیشتر، آکاردئون موبایل، فرم عضویت
   (این بلاک را بعد از بسته شدن try/catch مربوط به SECTION 18 در انتهای main.js بچسبان)
   ========================================================= */
try {
    (() => {
        const q = s => document.querySelector(s);
        const qa = s => document.querySelectorAll(s);

        /* نقشه: تب دفتر / فروشگاه / کارگاه */
        const map = q('[data-map]'), addr = q('[data-map-addr]'), go = q('[data-map-go]');
        qa('[data-map-tab]').forEach(tab => tab.addEventListener('click', () => {
            qa('[data-map-tab]').forEach(t => t.setAttribute('aria-selected', t === tab));
            const place = encodeURIComponent(tab.dataset.q);
            map.src = `https://maps.google.com/maps?q=${place}&output=embed`;
            go.href = `https://www.google.com/maps/search/?api=1&query=${place}`;
            addr.textContent = tab.dataset.t;
        }));

        /* شبکه‌های اجتماعی بیشتر */
        const more = q('[data-social-more]'), btn = q('[data-social-btn]');
        btn?.addEventListener('click', () => {
            const open = more.dataset.open !== 'true';
            more.dataset.open = open;
            btn.setAttribute('aria-expanded', open);
            btn.textContent = open ? '−' : '+۱۲';
        });

        /* آکاردئون لینک‌ها (فقط موبایل/تبلت؛ در دسکتاپ همیشه باز است) */
        qa('[data-acc] > button').forEach(b => b.addEventListener('click', () => {
            if (window.innerWidth > 900) return;
            const col = b.parentElement;
            col.dataset.open = col.dataset.open !== 'true';
        }));

        /* فرم عضویت — فعلاً نمایشی؛ بعداً به API / Google Form وصل کن */
        q('[data-join]')?.addEventListener('submit', e => {
            e.preventDefault();
            e.target.querySelector('button').textContent = 'ثبت شد ✓';
            e.target.reset();
        });
    })();
} catch (e) { console.error('MERGEN JS [SECTION 18b FOOTER]:', e); }

}
