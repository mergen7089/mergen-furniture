/*
 * MERGEN — JavaScript entry point
 * این فایل فقط رفتارهای عمومی را بارگذاری می‌کند و ماژول صفحه جاری را به‌صورت تنبل اجرا می‌کند.
 * منطق صفحه‌ها و سکشن‌ها در فایل‌های مستقل modules نگهداری می‌شود.
 */
import './modules/core/boot.js';
import { PAGE, PAGES } from './modules/core/registry.js';

// هر صفحه فقط فایل خودش را دریافت می‌کند؛ کد صفحات دیگر دانلود و اجرا نمی‌شود.
const pageModules = {
    home: () => import('./modules/pages/home.js'),
    'footer-links': () => import('./modules/pages/footer-links.js'),
    login: () => import('./modules/pages/login.js'),
    register: () => import('./modules/pages/register.js'),
    preview: () => import('./modules/pages/preview.js'),
    wishlist: () => import('./modules/pages/wishlist.js'),
    cart: () => import('./modules/pages/cart.js'),
    compare: () => import('./modules/pages/compare.js'),
    collection: () => import('./modules/pages/collection.js'),
    product: () => import('./modules/pages/product.js'),
    'baby-collection': () => import('./modules/pages/baby-collection.js'),
};

// ابتدا ماژول صفحه بارگذاری می‌شود تا راه‌اندازش در رجیستری ثبت شود؛ سپس اجرا می‌شود.
const runCurrentPage = async () => {
    const loadPage = pageModules[PAGE];

    if (typeof loadPage !== 'function') {
        return;
    }

    try {
        await loadPage();
        const initialize = PAGES[PAGE];

        if (typeof initialize === 'function') {
            initialize();
        }
    } catch (error) {
        console.error(`MERGEN JS [${PAGE}]:`, error);
    }
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', runCurrentPage, { once: true });
} else {
    runCurrentPage();
}
