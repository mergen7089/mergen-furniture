<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Str;

class SiteController extends Controller
{
    private const MESSAGES = [
        'required' => 'همه‌ی فیلدهای لازم را پر کنید.',
        'email' => 'ایمیل معتبر نیست.',
        'regex' => 'شماره موبایل باید مثل 09123456789 باشد.',
        'unique' => 'این شماره یا ایمیل قبلاً ثبت شده است.',
        'min' => 'رمز عبور حداقل ۸ کاراکتر باشد.',
        'max' => 'متن واردشده بیش از حد طولانی است.',
    ];

    private const PHONE = ['required', 'regex:/^09\d{9}$/'];

    private const TOO_MANY = 'تلاش زیاد بود؛ کمی بعد دوباره امتحان کنید.';

    /** Counts one hit on $key and answers 429 once more than $max happen inside $seconds. */
    private function limit(string $key, int $max, int $seconds): void
    {
        abort_if(RateLimiter::hit($key, $seconds) > $max, 429, self::TOO_MANY);
    }

    /** Validates input after turning Persian/Arabic digits in the phone into Latin ones. */
    private function input(Request $r, array $rules): array
    {
        if (is_string($r->input('phone'))) {
            $r->merge(['phone' => $this->digits($r->string('phone'))]);
        }

        return $r->validate($rules, self::MESSAGES);
    }

    private function digits(string $s): string
    {
        $map = [];
        foreach (mb_str_split('۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩') as $i => $c) {
            $map[$c] = (string) ($i % 10);
        }

        return preg_replace('/[\s-]/', '', strtr($s, $map));
    }

    public function me()
    {
        $u = Auth::user();

        return ['user' => $u ? ['name' => $u->name, 'admin' => (bool) $u->is_admin] : null];
    }

    public function register(Request $r)
    {
        $d = $this->input($r, [
            'name' => 'required|string|max:100',
            'phone' => [...self::PHONE, 'unique:users,phone'],
            'email' => 'required|email|max:255|unique:users,email',
            'password' => 'required|string|min:8|max:100',
        ]);
        $u = new User;
        $u->forceFill([...$d, 'password' => Hash::make($d['password'])])->save();
        Auth::login($u);
        $r->session()->regenerate();

        return $this->me();
    }

    public function login(Request $r)
    {
        $d = $this->input($r, ['id' => 'required|string|max:255', 'password' => 'required|string|max:100']);
        $field = str_contains($d['id'], '@') ? 'email' : 'phone';
        $id = $field === 'phone' ? $this->digits($d['id']) : $d['id'];
        // Per account, so changing IP does not give more guesses.
        $tries = 'login:'.Str::lower($id);
        abort_if(RateLimiter::tooManyAttempts($tries, 10), 429, self::TOO_MANY);
        if (! Auth::attempt([$field => $id, 'password' => $d['password']], $r->boolean('remember'))) {
            RateLimiter::hit($tries, 900);

            return response(['message' => 'اطلاعات ورود درست نیست.'], 422);
        }
        RateLimiter::clear($tries);
        $r->session()->regenerate();

        return $this->me();
    }

    public function logout(Request $r)
    {
        Auth::logout();
        $r->session()->invalidate();
        $r->session()->regenerateToken();

        return ['ok' => true];
    }

    public function forgot(Request $r)
    {
        $phone = $this->input($r, ['phone' => self::PHONE])['phone'];
        $key = config('kavenegar.key');
        if (! $key) {
            return response(['message' => 'ارسال پیامک هنوز فعال نیست؛ لطفاً با ما تماس بگیرید.'], 503);
        }
        // Counted before looking the number up, so the reply never shows whether it is registered.
        $this->limit("sms:$phone", 3, 3600);
        // Same reply whether or not the number is registered, so accounts cannot be probed.
        if (User::where('phone', $phone)->exists()) {
            // Silent when the day's budget is spent: a different reply would reveal the account.
            if (RateLimiter::hit('sms-total', 86400) > config('kavenegar.daily_limit')) {
                Log::warning('Kavenegar daily SMS limit reached');

                return ['ok' => true];
            }
            $code = (string) random_int(100000, 999999);
            Cache::put("reset:$phone", Hash::make($code), now()->addMinutes(10));
            RateLimiter::clear("reset-try:$phone");
            // A failed SMS must not answer differently, or it reveals which numbers are registered.
            try {
                Http::timeout(10)->get("https://api.kavenegar.com/v1/$key/verify/lookup.json", [
                    'receptor' => $phone,
                    'token' => $code,
                    'template' => config('kavenegar.template'),
                ])->throw();
            } catch (\Throwable $e) {
                // Not the exception itself: its message holds the URL with the API key and the code.
                Log::error('Kavenegar SMS failed', ['type' => $e::class]);
            }
        }

        return ['ok' => true];
    }

    public function reset(Request $r)
    {
        $d = $this->input($r, [
            'phone' => self::PHONE,
            'code' => 'required|string|max:12',
            'password' => 'required|string|min:8|max:100',
        ]);
        $k = "reset:{$d['phone']}";
        $hash = Cache::get($k);
        // Counted before checking, so parallel guesses cannot share one try.
        if (! is_string($hash) || RateLimiter::hit("reset-try:{$d['phone']}", 600) > 5
            || ! Hash::check($this->digits($d['code']), $hash)) {
            return response(['message' => 'کد درست نیست یا منقضی شده است.'], 422);
        }
        $u = User::where('phone', $d['phone'])->firstOrFail();
        $u->forceFill(['password' => Hash::make($d['password']), 'remember_token' => Str::random(60)])->save();
        Cache::forget($k);

        return ['ok' => true];
    }

    public function order(Request $r)
    {
        $d = $this->input($r, [
            'type' => 'required|in:cart,custom',
            'name' => 'required|string|max:100',
            'phone' => self::PHONE,
            'details' => 'required|string|max:4000',
        ]);
        $this->limit("order:{$d['phone']}", 5, 86400);
        // shortcut: prices inside details come from the browser; compute them on the server before adding online payment.
        $code = 'MG-'.Str::upper(Str::random(8));
        DB::table('orders')->insert([...$d, 'code' => $code, 'user_id' => Auth::id(), 'created_at' => now(), 'updated_at' => now()]);

        return ['code' => $code];
    }

    /** Public: returns status only, never the customer's details. */
    public function track(string $code)
    {
        $o = DB::table('orders')->where('code', Str::upper($code))->first(['code', 'type', 'status']);

        return $o ? (array) $o : response(['message' => 'سفارشی با این کد پیدا نشد.'], 404);
    }

    /** One survey and one gift code per phone number. */
    public function survey(Request $r)
    {
        $d = $this->input($r, [
            'phone' => self::PHONE,
            'mood' => 'required|in:classic,warm,modern,hotel',
            'wood' => 'required|in:walnut,oak,white,smoke',
            'piece' => 'required|in:sofa,bed,dining,table',
            'rating' => 'required|integer|between:1,5',
            'source' => 'nullable|in:instagram,friend,google,shop',
            'note' => 'nullable|string|max:500',
        ]);
        $code = 'MG-'.Str::upper(Str::random(8));
        // insertOrIgnore on the unique phone: two parallel requests cannot both get a code.
        $added = DB::table('surveys')->insertOrIgnore([...$d, 'code' => $code,
            'expires_at' => now()->addDays(30), 'created_at' => now(), 'updated_at' => now()]);
        if (! $added) {
            return response(['message' => 'با این شماره قبلاً کد هدیه گرفته شده است.'], 422);
        }

        return ['code' => $code];
    }

    public function useGift(Request $r, int $id)
    {
        abort_unless($r->user()?->is_admin, 403);
        DB::table('surveys')->where('id', $id)->whereNull('used_at')->update(['used_at' => now(), 'updated_at' => now()]);

        return back();
    }

    public function message(Request $r)
    {
        $d = $this->input($r, ['phone' => self::PHONE, 'message' => 'required|string|max:1000']);
        DB::table('messages')->insert([...$d, 'created_at' => now(), 'updated_at' => now()]);

        return ['ok' => true];
    }

    public function subscribe(Request $r)
    {
        $d = $this->input($r, ['phone' => self::PHONE, 'email' => 'required|email|max:255']);
        // Never overwrite: anyone who knows a phone number could change its email.
        DB::table('subscribers')->insertOrIgnore([...$d, 'created_at' => now(), 'updated_at' => now()]);

        return ['ok' => true];
    }

    public function admin()
    {
        abort_unless(Auth::user()?->is_admin, 403);

        return response()->view('admin', [
            'orders' => DB::table('orders')->latest('id')->paginate(50),
            'users' => User::latest('id')->limit(100)->get(),
            'subscribers' => DB::table('subscribers')->latest('id')->limit(100)->get(),
            'messages' => DB::table('messages')->latest('id')->limit(200)->get(),
            'surveys' => DB::table('surveys')->latest('id')->limit(200)->get(),
        ])->withHeaders(['X-Frame-Options' => 'DENY', 'X-Content-Type-Options' => 'nosniff']);
    }

    public function status(Request $r, int $id)
    {
        abort_unless(Auth::user()?->is_admin, 403);
        $d = $r->validate(['status' => 'required|integer|between:0,5']);
        DB::table('orders')->where('id', $id)->update([...$d, 'updated_at' => now()]);

        return back();
    }
}
