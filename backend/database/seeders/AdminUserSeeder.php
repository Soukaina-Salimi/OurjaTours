<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        User::create([
            'name' => 'Admin Ourja',
            'email' => 'admin@ourjatours.com',
            'phone' => '+212661537213',
            'password' => Hash::make('password123'),
            'role' => 'admin',
        ]);
    }
}
