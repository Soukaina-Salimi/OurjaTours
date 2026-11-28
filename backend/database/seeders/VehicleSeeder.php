<?php

namespace Database\Seeders;

use App\Models\Vehicle;
use Illuminate\Database\Seeder;

class VehicleSeeder extends Seeder
{
    public function run(): void
    {
        $vehicles = [
            ['brand' => 'Dacia', 'model' => 'Duster', 'reg' => '123-A-45', 'cat' => 'SUV', 'price' => 350, 'km' => 45000, 'img' => 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=800'],
            ['brand' => 'Renault', 'model' => 'Clio 5', 'reg' => '456-B-78', 'cat' => 'Citadine', 'price' => 250, 'km' => 12000, 'img' => 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?q=80&w=800'],
            ['brand' => 'Hyundai', 'model' => 'Tucson', 'reg' => '789-C-12', 'cat' => 'SUV', 'price' => 600, 'km' => 58000, 'img' => 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?q=80&w=800'],
            ['brand' => 'Mercedes', 'model' => 'Classe C', 'reg' => '321-D-34', 'cat' => 'Luxe', 'price' => 1200, 'km' => 15000, 'img' => 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=800'],
            ['brand' => 'Volkswagen', 'model' => 'Golf 8', 'reg' => '654-E-56', 'cat' => 'Compacte', 'price' => 450, 'km' => 30000, 'img' => 'https://images.unsplash.com/photo-1542362567-b07e54358753?q=80&w=800'],
            ['brand' => 'Range Rover', 'model' => 'Evoque', 'reg' => '987-F-89', 'cat' => 'SUV', 'price' => 1500, 'km' => 62000, 'img' => 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?q=80&w=800'],
        ];

        foreach ($vehicles as $v) {
            Vehicle::create([
                'registration_number' => $v['reg'],
                'brand' => $v['brand'],
                'model' => $v['model'],
                'category' => $v['cat'],
                'year' => 2023,
                'fuel_type' => 'Diesel',
                'transmission' => 'Automatique',
                'seats' => 5,
                'price_per_day' => $v['price'],
                'current_mileage' => $v['km'],
                'image_url' => $v['img'],
                'status' => 'available'
            ]);
        }
    }
}
