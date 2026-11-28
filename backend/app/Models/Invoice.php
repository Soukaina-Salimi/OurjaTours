<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Invoice extends Model
{
    protected $fillable = ['invoice_number', 'reservation_id', 'amount_ttc', 'status', 'issue_date'];
    public function reservation()
    {
        return $this->belongsTo(Reservation::class);
    }
    public function payments()
    {
        return $this->hasMany(Payment::class);
    }
}
