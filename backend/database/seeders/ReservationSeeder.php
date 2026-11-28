<?php

namespace Database\Seeders;

use App\Models\Reservation;
use App\Models\User;
use App\Models\Vehicle;
use Illuminate\Database\Seeder;
use Carbon\Carbon;

class ReservationSeeder extends Seeder
{
    public function run(): void
    {
        $client1 = User::where('email', 'soukaina@gmail.com')->first();
        $client2 = User::where('email', 'jean@gmail.com')->first();
        $client3 = User::where('email', 'marie@gmail.com')->first();

        $car1 = Vehicle::where('registration_number', '123-A-45')->first(); // Duster
        $car2 = Vehicle::where('registration_number', '456-B-78')->first(); // Clio
        $car3 = Vehicle::where('registration_number', '321-D-34')->first(); // Mercedes

        // 1. Réservation Terminée (Prête pour facturation)
        Reservation::create([
            'user_id' => $client1->id,
            'vehicle_id' => $car1->id,
            'driver_first_name' => 'Soukaina',
            'driver_last_name' => 'Salimi',
            'driver_email' => $client1->email,
            'driver_phone' => $client1->phone,
            'driver_license' => '12AB34567',
            'start_date' => Carbon::now()->subDays(5),
            'end_date' => Carbon::now()->subDays(2),
            'total_price' => 1050,
            'status' => 'completed',
            'start_mileage' => 45000,
            'end_mileage' => 45400,
            'start_fuel' => '100%',
            'end_fuel' => '50%',
            'additional_fees' => 150
        ]);

        // 2. Réservation En cours (Pour le retour)
        Reservation::create([
            'user_id' => $client2->id,
            'vehicle_id' => $car2->id,
            'driver_first_name' => 'Jean',
            'driver_last_name' => 'Dupont',
            'driver_email' => $client2->email,
            'driver_phone' => $client2->phone,
            'driver_license' => '98CD76543',
            'start_date' => Carbon::now()->subDays(1),
            'end_date' => Carbon::now()->addDays(2),
            'total_price' => 750,
            'status' => 'in_progress',
            'start_mileage' => 12000,
            'start_fuel' => '100%'
        ]);

        // 3. Réservation Confirmée (Départ aujourd'hui -> Alimente le dashboard)
        Reservation::create([
            'user_id' => $client3->id,
            'vehicle_id' => $car3->id,
            'driver_first_name' => 'Marie',
            'driver_last_name' => 'Martin',
            'driver_email' => $client3->email,
            'driver_phone' => $client3->phone,
            'driver_license' => '11EF22334',
            'start_date' => Carbon::now()->addHours(2),
            'end_date' => Carbon::now()->addDays(4),
            'total_price' => 4800,
            'status' => 'confirmed'
        ]);

        // 4. Réservation En attente
        Reservation::create([
            'user_id' => $client1->id,
            'vehicle_id' => $car1->id,
            'driver_first_name' => 'Soukaina',
            'driver_last_name' => 'Salimi',
            'driver_email' => $client1->email,
            'driver_phone' => $client1->phone,
            'driver_license' => '12AB34567',
            'start_date' => Carbon::now()->addDays(10),
            'end_date' => Carbon::now()->addDays(15),
            'total_price' => 1750,
            'status' => 'pending'
        ]);
    }
}
