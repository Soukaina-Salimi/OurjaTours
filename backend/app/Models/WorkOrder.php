<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class WorkOrder extends Model
{
    use HasFactory;

    // Ajoute cette partie :
    protected $fillable = [
        'reference',
        'vehicle_id',
        'supplier_id',
        'type',
        'description',
        'scheduled_date',
        'cost',
        'status',
    ];

    // (Optionnel) Les relations pour récupérer les infos
    public function vehicle()
    {
        return $this->belongsTo(Vehicle::class);
    }

    public function supplier()
    {
        return $this->belongsTo(Supplier::class);
    }
}
