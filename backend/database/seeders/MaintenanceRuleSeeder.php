<?php

namespace Database\Seeders;

use App\Models\MaintenanceRule;
use Illuminate\Database\Seeder;

class MaintenanceRuleSeeder extends Seeder
{
    public function run(): void
    {
        MaintenanceRule::create(['name' => 'Vidange moteur', 'category' => null, 'interval_km' => 10000, 'alert_threshold_km' => 1000]);
        MaintenanceRule::create(['name' => 'Changement plaquettes de frein', 'category' => 'SUV', 'interval_km' => 20000, 'alert_threshold_km' => 2000]);
        MaintenanceRule::create(['name' => 'Contrôle technique', 'category' => null, 'interval_days' => 365, 'interval_km' => 0, 'alert_threshold_km' => 0]);
    }
}
