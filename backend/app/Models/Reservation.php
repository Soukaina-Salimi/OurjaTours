<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Reservation extends Model
{
    protected $fillable = [
        'user_id',
        'vehicle_id',
        'driver_first_name',
        'driver_last_name',
        'driver_email',
        'driver_phone',
        'driver_license',
        'start_date',
        'end_date',
        'total_price',
        'status',
        'start_mileage',
        'start_fuel',
        'end_mileage',
        'end_fuel',
        'additional_fees'
    ];
    public function vehicle()
    {
        return $this->belongsTo(Vehicle::class);
    }
    public function user()
    {
        return $this->belongsTo(User::class);
    }
    public function invoices()
    {
        return $this->hasMany(Invoice::class);
    }
}
