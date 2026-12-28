<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Log;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Http;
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

    /** Validates input after turning Persian/Arabic digits in the phone into Latin ones. */
    private function input(Request $r, array $rules): array
    {
        if ($r->filled('phone')) {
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
        if (! Auth::attempt([$field => $id, 'password' => $d['password']], $r->boolean('remember'))) {
            return response(['message' => 'اطلاعات ورود درست نیست.'], 422);
        }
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
        // Same reply whether or not the number is registered, so accounts cannot be probed.
        if (User::where('phone', $phone)->exists()) {
            $code = (string) random_int(100000, 999999);
            $until = now()->addMinutes(10);
            Cache::put("reset:$phone", ['hash' => Hash::make($code), 'tries' => 0, 'until' => $until->timestamp], $until);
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
        $saved = Cache::get($k);
        if (! $saved || $saved['tries'] >= 5 || ! Hash::check($this->digits($d['code']), $saved['hash'])) {
            if ($saved) {
                // Keep the original expiry; a wrong guess must not extend the code.
                Cache::put($k, [...$saved, 'tries' => $saved['tries'] + 1], Carbon::createFromTimestamp($saved['until'] ?? now()->timestamp));
            }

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

    public function subscribe(Request $r)
    {
        $d = $this->input($r, ['phone' => self::PHONE, 'email' => 'required|email|max:255']);
        DB::table('subscribers')->updateOrInsert(['phone' => $d['phone']], ['email' => $d['email'], 'updated_at' => now()]);

        return ['ok' => true];
    }

    public function admin()
    {
        abort_unless(Auth::user()?->is_admin, 403);

        return view('admin', [
            'orders' => DB::table('orders')->latest('id')->paginate(50),
            'users' => User::latest('id')->limit(100)->get(),
            'subscribers' => DB::table('subscribers')->latest('id')->limit(100)->get(),
        ]);
    }

    public function status(Request $r, int $id)
    {
        abort_unless(Auth::user()?->is_admin, 403);
        $d = $r->validate(['status' => 'required|integer|between:0,5']);
        DB::table('orders')->where('id', $id)->update([...$d, 'updated_at' => now()]);

        return back();
    }
}
