<?php

use Illuminate\\Support\\Facades\\Route;

// فعلاً هر مسیر فقط پوسته Vue را با شناسه صفحه موردنظر نمایش می‌دهد.
// منطق و محتوای هر صفحه در resources/js/pages نگهداری می‌شود.
Route::view('/', 'app', ['page' => 'collection']);
Route::view('/collection', 'app', ['page' => 'collection']);
Route::view('/collection-3d', 'app', ['page' => 'collection-3d']);
Route::view('/product', 'app', ['page' => 'product']);
Route::view('/product-3d', 'app', ['page' => 'product-3d']);
