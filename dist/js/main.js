/*
 * MERGEN — JavaScript entry point
 * این فایل فقط ماژول‌های موردنیاز را بارگذاری می‌کند و راه‌انداز صفحه را اجرا می‌کند.
 * منطق هر صفحه در modules/pages و داده‌های مشترک در modules/data قرار دارد.
 */
import './modules/core/boot.js';

import './modules/pages/home.js';
import './modules/pages/footer-links.js';
import './modules/pages/login.js';
import './modules/pages/register.js';
import './modules/pages/preview.js';
import './modules/pages/wishlist.js';
import './modules/pages/cart.js';
import './modules/pages/compare.js';
import './modules/pages/collection.js';
import './modules/pages/product.js';
import './modules/pages/baby-collection.js';

import { PAGE, PAGES } from './modules/core/registry.js';

// کد صفحه پس از آماده‌شدن DOM اجرا می‌شود؛ هر صفحه فقط راه‌انداز خودش را دارد.
const runCurrentPage = () => {
    const initialize = PAGES[PAGE];

    if (typeof initialize !== 'function') {
        return;
    }

    try {
        initialize();
    } catch (error) {
        console.error(`MERGEN JS [${PAGE}]:`, error);
    }
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', runCurrentPage, { once: true });
} else {
    runCurrentPage();
}
