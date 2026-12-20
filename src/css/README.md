# ساختار CSS سایت MERGEN

- `../input.css`: ورودی Tailwind و manifest ترتیب importها.
- `foundation.css`: custom variants، theme tokens و قواعد پایه Tailwind.
- `global.css`: reset، متغیرهای عمومی، فونت و استایل‌های مشترک.
- `home/`: هر سکشن صفحه اصلی یک فایل مستقل دارد؛ `home/index.css` ترتیب بارگذاری را کنترل می‌کند.
- `overrides.css`: اصلاحات نهایی صفحه اصلی؛ باید بعد از فایل‌های سکشن خانه بارگذاری شود.
- `pages/`: استایل هر صفحه داخلی؛ `pages/index.css` ترتیب را کنترل می‌کند.

## قواعد
1. استایل جدید صفحه اصلی را در فایل همان سکشن قرار بده.
2. استایل صفحه داخلی را فقط در فایل همان صفحه قرار بده.
3. استایل عمومی فقط در `global.css` قرار بگیرد.
4. اصلاحات وابسته به ترتیب cascade را در `overrides.css` قرار بده.
5. `input.css` را به محل انباشتن CSS تبدیل نکن.
6. `dist/css/style.css` خروجی build است؛ دستی ویرایش نشود.

برای تولید خروجی:

```bash
npm run legacy:build
```
