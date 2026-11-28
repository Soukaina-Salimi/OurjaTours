<?php

namespace Database\Seeders;

use App\Models\WorkOrder;
use App\Models\Vehicle;
use Illuminate\Database\Seeder;
use Carbon\Carbon;

class WorkOrderSeeder extends Seeder
{
    public function run(): void
    {
        $car = Vehicle::where('registration_number', '789-C-12')->first(); // Tucson
        $car->update(['status' => 'maintenance']); // On l'immobilise

        WorkOrder::create([
            'reference' => 'WO-' . date('Y') . '-001',
            'vehicle_id' => $car->id,
            'type' => 'Vidange',
            'description' => 'Vidange classique + changement filtre à huile',
            'scheduled_date' => Carbon::now()->addDays(1),
            'cost' => 1200,
            'status' => 'planned'
        ]);
    }
}
