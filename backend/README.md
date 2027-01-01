# بک‌اند مرگن (Laravel)

نیاز: PHP 8.2 به بالا و Composer.

```bash
composer create-project laravel/laravel mergen-app
cp -r backend/app backend/config backend/database backend/resources backend/routes mergen-app/
cp -r dist/. mergen-app/public/
cd mergen-app
php artisan migrate
php artisan serve      # http://127.0.0.1:8000
```

مدیر شدن: اول در سایت ثبت‌نام کنید، بعد:

```bash
php artisan tinker --execute="App\Models\User::where('phone','09XXXXXXXXX')->update(['is_admin'=>true]);"
```

پنل مدیریت: `/admin` (بعد از ورود در سایت).

پیامک بازیابی رمز (کاوه‌نگار، قالبی با یک توکن) در `.env`:

```
KAVENEGAR_KEY=...
KAVENEGAR_TEMPLATE=verify
KAVENEGAR_DAILY_LIMIT=100
```

سقف‌ها: برای هر شماره ۳ پیامک در ساعت و در کل ۱۰۰ پیامک در روز؛ ۱۰ ورود ناموفق برای هر حساب در ۱۵ دقیقه؛ ۵ سفارش در روز برای هر شماره و ۲۰ برای هر IP.

تست‌های امنیتی: فایل `backend/tests/Feature/SecurityTest.php` را در `mergen-app/tests/Feature/` بگذارید و `php artisan test` بزنید.

روی هاست: ریشه‌ی دامنه باید پوشه‌ی `public` باشد، `APP_ENV=production`، `APP_DEBUG=false`، `SESSION_SECURE_COOKIE=true` و HTTPS روشن (HTTP به HTTPS منتقل شود).

## پیام پشتیبانی
پیام‌های پنل پشتیبانی در جدول `messages` می‌مانند و در `/admin` دیده می‌شوند. بعد از به‌روزرسانی `php artisan migrate` لازم است.

## فرم «اتاق خودت را بساز» و کارت هدیه (داخل footer-links.html#survey)
پاسخ‌ها و کدها در جدول `surveys` می‌مانند (یک کد برای هر شماره، اعتبار ۳۰ روز) و در پنل مدیریت دیده می‌شوند. بعد از به‌روزرسانی `php artisan migrate` لازم است.
کاتالوگ: فایل PDF را در `dist/files/mergen-catalog.pdf` بگذارید تا دکمه‌ی دانلود فعال شود.

## نسخه‌ی انگلیسی

صفحه‌های فارسی `dist/*.html` هستند. نسخه‌ی انگلیسی `dist/en/` از روی آن‌ها ساخته می‌شود: `npm run en` (در پوشه‌ی اصلی پروژه).
فایل‌های `dist/en/` را دستی ویرایش نکنید. ترجمه‌ها در `dist/js/core/en.js` هستند (کلید = متن فارسی، عددها `{n}`).
