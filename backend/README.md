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
```

روی هاست: ریشه‌ی دامنه باید پوشه‌ی `public` باشد، `APP_ENV=production`، `APP_DEBUG=false` و HTTPS روشن.
