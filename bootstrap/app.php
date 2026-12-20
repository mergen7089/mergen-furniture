<?php

use Illuminate\\Foundation\\Application;
use Illuminate\\Foundation\\Configuration\\Exceptions;
use Illuminate\\Foundation\\Configuration\\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        // تنظیمات میان‌افزارهای سراسری در این بخش قرار می‌گیرند.
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        // تنظیمات مدیریت خطا در این بخش قرار می‌گیرند.
    })
    ->create();
