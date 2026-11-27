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
        Schema::table('reservations', function (Blueprint $table) {
            $table->integer('start_mileage')->nullable();
            $table->string('start_fuel')->nullable(); // ex: 100%, 1/2, 1/4
            $table->integer('end_mileage')->nullable();
            $table->string('end_fuel')->nullable();
            $table->decimal('additional_fees', 10, 2)->default(0);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('reservations', function (Blueprint $table) {
            $table->dropColumn('start_mileage');
            $table->dropColumn('start_fuel');
            $table->dropColumn('end_mileage');
            $table->dropColumn('end_fuel');
            $table->dropColumn('additional_fees');
        });
    }
};
