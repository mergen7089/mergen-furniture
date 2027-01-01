<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class SecurityTest extends TestCase
{
    use RefreshDatabase;

    private const PHONE = '09120000001';

    private function user(string $phone = self::PHONE, bool $admin = false): User
    {
        $u = new User;
        $u->forceFill(['name' => 'x', 'phone' => $phone, 'email' => "u$phone@example.com",
            'password' => Hash::make('password123'), 'is_admin' => $admin])->save();

        return $u;
    }

    /** A new IP each time, so only the per-phone / per-account limits can stop the request. */
    private function fromNewIp(): static
    {
        static $n = 0;
        $n++;

        return $this->withServerVariables(['REMOTE_ADDR' => '10.'.intdiv($n, 250).'.0.'.($n % 250 + 1)]);
    }

    private function fakeSms(): void
    {
        config(['kavenegar.key' => 'test']);
        Http::fake();
    }

    public function test_sms_is_limited_per_phone_even_from_many_ips(): void
    {
        $this->fakeSms();
        $this->user();
        foreach (range(1, 3) as $i) {
            $this->fromNewIp()->postJson('/api/forgot', ['phone' => self::PHONE])->assertOk();
        }
        $this->fromNewIp()->postJson('/api/forgot', ['phone' => self::PHONE])->assertStatus(429);
        Http::assertSentCount(3);
    }

    public function test_unregistered_phone_answers_the_same(): void
    {
        $this->fakeSms();
        foreach (range(1, 3) as $i) {
            $this->fromNewIp()->postJson('/api/forgot', ['phone' => self::PHONE])->assertOk();
        }
        $this->fromNewIp()->postJson('/api/forgot', ['phone' => self::PHONE])->assertStatus(429);
        Http::assertNothingSent();
    }

    public function test_sms_has_a_daily_total_cap(): void
    {
        $this->fakeSms();
        config(['kavenegar.daily_limit' => 2]);
        foreach (['09120000001', '09120000002', '09120000003'] as $p) {
            $this->user($p);
            $this->fromNewIp()->postJson('/api/forgot', ['phone' => $p])->assertOk();
        }
        Http::assertSentCount(2);
    }

    public function test_reset_code_works_once_and_dies_after_five_wrong_guesses(): void
    {
        $this->fakeSms();
        $this->user();
        $code = function () {
            $this->fromNewIp()->postJson('/api/forgot', ['phone' => self::PHONE]);

            return Http::recorded()->last()[0]['token'];
        };
        $reset = fn (string $c) => $this->fromNewIp()->postJson('/api/reset',
            ['phone' => self::PHONE, 'code' => $c, 'password' => 'newpassword1']);

        $good = $code();
        foreach (range(1, 5) as $i) {
            $reset('000000')->assertStatus(422);
        }
        $reset($good)->assertStatus(422);

        $good = $code(); // a new code gets new tries
        $reset($good)->assertOk();
        $reset($good)->assertStatus(422);
    }

    public function test_login_is_limited_per_account(): void
    {
        $this->user();
        $try = fn (string $pw) => $this->fromNewIp()->postJson('/api/login', ['id' => self::PHONE, 'password' => $pw]);
        foreach (range(1, 10) as $i) {
            $try('wrong-password')->assertStatus(422);
        }
        $try('password123')->assertStatus(429);
        $this->travel(16)->minutes();
        $try('password123')->assertOk();
    }

    public function test_password_change_ends_other_sessions(): void
    {
        $u = $this->user();
        $this->postJson('/api/login', ['id' => self::PHONE, 'password' => 'password123'])->assertOk();
        Auth::forgetGuards();
        $this->getJson('/api/me')->assertJsonPath('user.name', 'x');

        $u->forceFill(['password' => Hash::make('changed-elsewhere')])->save();
        Auth::forgetGuards();
        $this->getJson('/api/me')->assertStatus(401);
        Auth::forgetGuards();
        $this->getJson('/api/me')->assertOk()->assertJsonPath('user', null);
    }

    public function test_stale_admin_session_is_sent_to_login(): void
    {
        $u = $this->user(admin: true);
        $this->postJson('/api/login', ['id' => self::PHONE, 'password' => 'password123'])->assertOk();
        Auth::forgetGuards();
        $this->get('/admin')->assertOk()->assertHeader('X-Frame-Options', 'DENY');

        $u->forceFill(['password' => Hash::make('changed-elsewhere')])->save();
        Auth::forgetGuards();
        $this->get('/admin')->assertRedirect(route('login'));
        $this->get('/login')->assertRedirect('/login.html');
    }

    private function order(string $phone)
    {
        return $this->fromNewIp()->postJson('/api/orders',
            ['type' => 'custom', 'name' => 'x', 'phone' => $phone, 'details' => 'x']);
    }

    public function test_orders_are_limited_per_phone_and_per_ip_per_day(): void
    {
        foreach (range(1, 5) as $i) {
            $this->order(self::PHONE)->assertOk();
        }
        $this->order(self::PHONE)->assertStatus(429);

        foreach (range(1, 21) as $i) {
            $this->travel(2)->minutes();
            $r = $this->withServerVariables(['REMOTE_ADDR' => '10.9.9.9'])->postJson('/api/orders',
                ['type' => 'custom', 'name' => 'x', 'phone' => sprintf('0913000%04d', $i), 'details' => 'x']);
            $r->assertStatus($i <= 20 ? 200 : 429);
        }
    }

    public function test_subscribing_again_does_not_overwrite_the_email(): void
    {
        foreach (['first@example.com', 'attacker@example.com'] as $email) {
            $this->fromNewIp()->postJson('/api/subscribe', ['phone' => self::PHONE, 'email' => $email])->assertOk();
        }
        $this->assertSame(['first@example.com'], DB::table('subscribers')->pluck('email')->all());
    }

    public function test_unknown_address_shows_the_site_404(): void
    {
        $this->get('/nope/deeper')->assertNotFound()->assertSee('<base href="/">', false)->assertSee('js/pages/404.js', false);
        $this->get('/en/nope')->assertNotFound()->assertSee('lang="en"', false);
    }

    public function test_one_gift_code_per_phone_and_only_admin_can_spend_it(): void
    {
        $send = fn () => $this->fromNewIp()->postJson('/api/survey',
            ['phone' => self::PHONE, 'mood' => 'warm', 'wood' => 'oak', 'piece' => 'sofa', 'rating' => 5]);
        $this->assertMatchesRegularExpression('/^MG-[A-Z0-9]{8}$/', $send()->assertOk()->json('code'));
        $send()->assertStatus(422);

        $id = DB::table('surveys')->value('id');
        $this->post("/admin/gifts/$id")->assertForbidden();
        $this->actingAs($this->user('09120000009', admin: true));
        $this->get('/admin')->assertOk()->assertSee('MG-');
        $this->post("/admin/gifts/$id");
        $this->assertNotNull(DB::table('surveys')->value('used_at'));
    }

    public function test_array_phone_is_a_validation_error_not_a_crash(): void
    {
        $this->postJson('/api/subscribe', ['phone' => ['a'], 'email' => 'a@example.com'])->assertStatus(422);
    }

    public function test_support_message_is_stored_escaped_and_seen_only_by_admin(): void
    {
        $this->postJson('/api/message', ['phone' => self::PHONE])->assertStatus(422);
        $this->postJson('/api/message', ['phone' => self::PHONE, 'message' => '<script>x</script>'])->assertOk();
        $this->get('/admin')->assertForbidden();
        $this->actingAs($this->user('09120000009', admin: true));
        $this->get('/admin')->assertOk()->assertDontSee('<script>x</script>', false)->assertSee('&lt;script&gt;', false);
    }
}
