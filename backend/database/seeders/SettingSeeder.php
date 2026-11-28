<?php

namespace Database\Seeders;

use App\Models\Setting;
use Illuminate\Database\Seeder;

class SettingSeeder extends Seeder
{
    public function run(): void
    {
        $settings = [
            'agency_name' => 'Ourja Tours',
            'agency_phone' => '0661-537213',
            'agency_email' => 'Ourja.tours2017@gmail.com',
            'agency_address' => 'Avenue My Slimane Hassan, Rabat, Maroc',
            'currency' => 'MAD',
            'service_fee' => '150',
            'insurance_fee' => '200',
            'vat_rate' => '20',
            'deposit_amount' => '5000',
        ];

        foreach ($settings as $key => $value) {
            Setting::create(['key' => $key, 'value' => $value]);
        }
    }
}
