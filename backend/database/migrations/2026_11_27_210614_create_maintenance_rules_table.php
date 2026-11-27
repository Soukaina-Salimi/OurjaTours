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
        Schema::create('maintenance_rules', function (Blueprint $table) {
            $table->id();
            $table->string('name'); // Ex: Vidange moteur
            $table->string('category')->nullable(); // Ex: SUV (null = toutes les voitures)
            $table->integer('interval_km')->nullable(); // Ex: 10000
            $table->integer('interval_days')->nullable(); // Ex: 365
            $table->integer('alert_threshold_km')->default(1000); // Alerte 1000km avant
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('maintenance_rules');
    }
};
