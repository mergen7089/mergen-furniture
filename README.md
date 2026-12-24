# MERGEN — فروشگاه مبلمان و سرویس خواب

سایت استاتیک فارسی (راست‌چین) با Tailwind 4. مرحله‌ی بعدی: انتقال به Laravel + Vue.js.

## ساخت CSS

    npm install
    npm run dev      # حین کار؛ خروجی: dist/css/style.css (با --watch)
    npm run build    # بعد از تکمیل سایت؛ خروجی فشرده: dist/css/style.min.css

`dist/css/style.css` خروجی ساخته‌شده است؛ دستی ویرایشش نکن.
`luxe.css` و `luxe.js` فقط مال صفحه‌های سه‌بعدی‌اند و از این مسیر ساخته نمی‌شوند (سورسشان فعلاً در ریپو نیست).

## ساختار

    src/
      input.css            فقط فهرست import ها (ترتیب مهم است)
      css/
        config/            تنظیمات Tailwind (variant ها، رنگ‌ها، فونت‌ها)
        global/            ریست‌ها، متغیرهای رنگ، کلاس‌های مشترک
        home/              هر بخش index.html یک فایل (02-hero … 21-footer)
        shared/            کد مشترک هدر/فوتر/جستجو (روی چند صفحه اجرا می‌شود)
        pages/             هر صفحه یک فایل؛ همه با [data-page="..."] اسکوپ شده‌اند
    dist/
      *.html               صفحه‌ها (روی <html data-page="..."> مشخص می‌شوند؛ home = index.html)
      css/  js/  img/  fonts/
      js/
        core/              theme-init.js (در <head>) · boot.js (اول) · start.js (آخر)
        home/              هر بخش index.html یک فایل، هم‌نام فایل CSS همان بخش
        pages/             هر صفحه یک فایل (login.js, cart.js, …)
        vendor/            jQuery و Owl Carousel

## ترتیب لود اسکریپت‌ها (پایین <body>)

    core/boot.js → (home/00-home.js + home/*.js)  یا  pages/<صفحه>.js → core/start.js

`start.js` بعد از آماده‌شدن DOM فقط کد همین صفحه را اجرا می‌کند. هر بخش از `home/` خودش را در `HOME_SECTIONS` ثبت می‌کند؛ اگر بخشی خطا بدهد در کنسول با نام همان بخش دیده می‌شود.

## صفحه‌ها

| صفحه | data-page | CSS | JS |
|---|---|---|---|
| index.html | home | css/home/* | js/home/* |
| collection.html (ساده) | collection | (فقط Tailwind در HTML) | pages/collection.js |
| product.html (ساده) | product | pages/product.css | — |
| collection-3d / product-3d / custom-order-3d | — | luxe.css | luxe.js |
| cart · wishlist · compare · login · register · preview · footer-links · baby-collection | هم‌نام | pages/<نام>.css | pages/<نام>.js |

## اضافه‌کردن صفحه یا بخش

1. صفحه: `<html data-page="x">` + فایل `src/css/pages/x.css` (قوانین با `[data-page="x"]` اسکوپ شود) + یک خط `@import` در `src/input.css` + `js/pages/x.js` (با `PAGES.x = function () {…}`).
2. بخش جدید صفحه‌ی اصلی: `src/css/home/NN-نام.css` و `js/home/NN-نام.js` (با `HOME_SECTIONS.push(function () {…})`)، هر دو را در `input.css` و `index.html` اضافه کن.
3. نام کلاس‌های اختصاصی صفحه را با پیشوند صفحه بنویس (`col-…`، `prd-…`) تا با CSS سراسری قاطی نشوند.

## مشکلات شناخته‌شده

- عکس‌ها فعلاً از اینترنت لینک شده‌اند (Unsplash, Pinterest, Shopify, …)؛ قبل از راه‌اندازی با عکس‌های خودت جایگزین شوند.
- فایل‌های گم‌شده: `fonts/cormorant/cormorant.css` (صفحه‌های ۳بعدی)، `swiper-bundle` (custom-order.html)، `img/about-mergen.jpg` و `img/logo.svg` (footer-links.html)، `assets/products/aura-01.webp` (cart.html)، `IMG/mergenco.jpg` (CSS).
- collection.html و product.html هنوز انگلیسی و چپ‌چین‌اند و CSS دستی دارند؛ قرار است با Tailwind و فارسی بازنویسی شوند.
- custom-order.html اسکریپت درون‌خطی دارد و به CSS و JS دیگری نیاز دارد که در ریپو نیست.
