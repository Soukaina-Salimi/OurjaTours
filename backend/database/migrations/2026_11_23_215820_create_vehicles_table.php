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
        Schema::create('vehicles', function (Blueprint $table) {
            $table->id();
            $table->string('registration_number')->unique(); // Immatriculation
            $table->string('brand'); // Marque
            $table->string('model'); // Modèle
            $table->string('category'); // SUV, Citadine...
            $table->integer('year'); // Année
            $table->string('fuel_type'); // Diesel, Essence...
            $table->string('transmission'); // Manuelle, Automatique
            $table->integer('seats'); // Nombre de places
            $table->decimal('price_per_day', 8, 2); // Prix par jour
            $table->string('image_url')->nullable(); // Lien de l'image
            $table->string('status')->default('available'); // available, rented, maintenance
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('vehicles');
    }
};
