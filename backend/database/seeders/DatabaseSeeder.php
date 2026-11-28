<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call([
            UserSeeder::class,         // 1. Les utilisateurs
            SettingSeeder::class,      // 2. Paramètres de l'agence
            VehicleSeeder::class,      // 3. Les voitures
            MaintenanceRuleSeeder::class, // 4. Les règles
            ReservationSeeder::class,  // 5. Les réservations
            FinanceSeeder::class,      // 6. Factures/Paiements/Dépenses
            WorkOrderSeeder::class,    // 7. Maintenance en cours
        ]);
    }
}
