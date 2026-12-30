<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('surveys', function (Blueprint $t) {
            $t->id();
            $t->string('phone', 11)->unique();
            $t->string('code', 16)->unique();
            $t->string('mood', 10);
            $t->string('wood', 10);
            $t->string('piece', 10);
            $t->unsignedTinyInteger('rating');
            $t->string('source', 10)->nullable();
            $t->string('note', 500)->nullable();
            $t->timestamp('expires_at');
            $t->timestamp('used_at')->nullable();
            $t->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('surveys');
    }
};
