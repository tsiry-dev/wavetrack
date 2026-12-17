<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('technos', function (Blueprint $table) {
            $table->id();
            
            $table->foreignId('student_id')
                  ->constrained('users')
                  ->cascadeOnDelete();

            $table->string('logo');
            $table->string('title');
            $table->string('slug')->unique();
            $table->text('description');

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('technos');
    }
};
