<?php

namespace Database\Seeders;

use App\Models\Invoice;
use App\Models\Payment;
use App\Models\Expense;
use App\Models\Reservation;
use Illuminate\Database\Seeder;

class FinanceSeeder extends Seeder
{
    public function run(): void
    {
        // Facture pour la résa terminée
        $completedRes = Reservation::where('status', 'completed')->first();
        if ($completedRes) {
            $invoice = Invoice::create([
                'invoice_number' => 'FAC-2026-001',
                'reservation_id' => $completedRes->id,
                'amount_ttc' => $completedRes->total_price + $completedRes->additional_fees,
                'status' => 'paid',
                'issue_date' => now()
            ]);

            // Paiement lié
            Payment::create([
                'invoice_id' => $invoice->id,
                'amount' => $invoice->amount_ttc,
                'method' => 'Espèces',
                'payment_date' => now()
            ]);
        }

        // Dépenses
        Expense::create(['category' => 'Carburant', 'description' => 'Plein Clio 5', 'amount' => 500, 'expense_date' => now()->subDays(2)]);
        Expense::create(['category' => 'Salaires', 'description' => 'Salaire Agent', 'amount' => 6000, 'expense_date' => now()->subDays(5)]);
    }
}
