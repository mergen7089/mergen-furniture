<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('users', function (Blueprint $t) {
            $t->string('phone', 11)->nullable()->unique();
            $t->boolean('is_admin')->default(false);
        });
        Schema::create('orders', function (Blueprint $t) {
            $t->id();
            $t->string('code', 12)->unique();
            $t->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
            $t->string('type', 10);
            $t->string('name', 100);
            $t->string('phone', 11);
            $t->text('details');
            $t->unsignedTinyInteger('status')->default(0);
            $t->timestamps();
        });
        Schema::create('subscribers', function (Blueprint $t) {
            $t->id();
            $t->string('phone', 11)->unique();
            $t->string('email');
            $t->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('subscribers');
        Schema::dropIfExists('orders');
        Schema::table('users', function (Blueprint $t) {
            $t->dropUnique(['phone']);
            $t->dropColumn(['phone', 'is_admin']);
        });
    }
};
