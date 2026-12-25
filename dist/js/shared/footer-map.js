SHARED.push(function () {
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
            /* Keep the +12 label and button footprint stable while the panel toggles. */
        });

        /* آکاردئون لینک‌ها (فقط موبایل/تبلت؛ در دسکتاپ همیشه باز است) */
        qa('[data-acc] > button').forEach(b => b.addEventListener('click', () => {
            if (window.innerWidth > 900) return;
            const col = b.parentElement;
            col.dataset.open = col.dataset.open !== 'true';
        }));

        /* فرم عضویت */
        q('[data-join]')?.addEventListener('submit', async e => {
            e.preventDefault();
            const form = e.target, button = form.querySelector('button');
            try {
                await mgApi('subscribe', { phone: form.phone.value, email: form.email.value });
                button.textContent = 'ثبت شد ✓';
                form.reset();
            } catch (err) { button.textContent = err.message; }
        });
    })();
} catch (e) { console.error('MERGEN JS [SECTION 18b FOOTER]:', e); }
});
