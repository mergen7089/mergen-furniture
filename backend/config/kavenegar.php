<?php

return ['key' => env('KAVENEGAR_KEY'), 'template' => env('KAVENEGAR_TEMPLATE', 'verify'), 'daily_limit' => (int) env('KAVENEGAR_DAILY_LIMIT', 100)];
