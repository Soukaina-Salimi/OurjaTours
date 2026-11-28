<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        // Admin
        User::create([
            'name' => 'Admin Ourja',
            'email' => 'admin@ourjatours.com',
            'phone' => '0661537213',
            'password' => Hash::make('password123'),
            'role' => 'admin'
        ]);

        // Clients
        $clients = [
            ['name' => 'Salimi Soukaina', 'email' => 'soukaina@gmail.com', 'phone' => '0687878787'],
            ['name' => 'Jean Dupont', 'email' => 'jean@gmail.com', 'phone' => '0612345678'],
            ['name' => 'Marie Martin', 'email' => 'marie@gmail.com', 'phone' => '0698765432'],
            ['name' => 'Paul Bernard', 'email' => 'paul@gmail.com', 'phone' => '0611223344'],
            ['name' => 'Sophie Leroy', 'email' => 'sophie@gmail.com', 'phone' => '0655667788'],
        ];

        foreach ($clients as $c) {
            User::create([
                'name' => $c['name'],
                'email' => $c['email'],
                'phone' => $c['phone'],
                'password' => Hash::make('password123'),
                'role' => 'client'
            ]);
        }
    }
}
