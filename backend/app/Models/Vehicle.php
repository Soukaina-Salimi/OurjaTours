<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Vehicle extends Model
{
    protected $fillable = [
        'registration_number',
        'brand',
        'model',
        'category',
        'year',
        'fuel_type',
        'transmission',
        'seats',
        'price_per_day',
        'image_url',
        'status',
        'current_mileage'
    ];
    public function reservations()
    {
        return $this->hasMany(Reservation::class);
    }
}
