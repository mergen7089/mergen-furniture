<?php

use App\Http\Controllers\SiteController as C;
use Illuminate\Support\Facades\Route;

Route::redirect('/', '/index.html');
Route::redirect('/en', '/en/index.html');

// In the "web" group on purpose: session login and CSRF protection.
// auth.session logs a session out once the account's password has changed.
Route::prefix('api')->middleware('auth.session')->group(function () {
    Route::get('me', [C::class, 'me']);
    Route::get('track/{code}', [C::class, 'track'])->middleware('throttle:20,1');
    Route::post('register', [C::class, 'register'])->middleware('throttle:5,1,register');
    Route::post('login', [C::class, 'login'])->middleware('throttle:5,1,login');
    Route::post('logout', [C::class, 'logout']);
    Route::post('forgot', [C::class, 'forgot'])->middleware('throttle:3,10,forgot');
    Route::post('reset', [C::class, 'reset'])->middleware('throttle:10,10,reset');
    Route::post('orders', [C::class, 'order'])->middleware(['throttle:5,1,orders', 'throttle:20,1440,orders-day']);
    Route::post('survey', [C::class, 'survey'])->middleware(['throttle:5,1,survey', 'throttle:10,1440,survey-day']);
    Route::post('message', [C::class, 'message'])->middleware(['throttle:3,1,message', 'throttle:10,1440,message-day']);
    Route::post('subscribe', [C::class, 'subscribe'])->middleware('throttle:5,1,subscribe');
});

// AuthenticateSession sends a stale session to route('login'), so it needs a name.
Route::redirect('login', '/login.html')->name('login');
Route::middleware('auth.session')->group(function () {
    Route::get('admin', [C::class, 'admin']);
    Route::post('admin/orders/{id}', [C::class, 'status']);
    Route::post('admin/gifts/{id}', [C::class, 'useGift']);
});

// صفحه‌ی ۴۰۴ سایت؛ base باعث می‌شود در آدرس‌های تو در تو هم فایل‌ها پیدا شوند.
Route::fallback(fn () => response(str_replace(
    '<head>', '<head><base href="/">',
    file_get_contents(public_path(str_starts_with(request()->getRequestUri(), '/en/') ? 'en/404.html' : '404.html'))
), 404));
