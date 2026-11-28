<?php

namespace App\Http\Controllers;

use App\Models\Invoice;
use App\Models\Payment;
use App\Models\Expense;
use App\Models\Reservation;
use App\Models\Setting;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;

class FinanceController extends Controller
{
    public function index()
    {
        $invoices = Invoice::with(['reservation.vehicle', 'reservation.user'])->orderBy('created_at', 'desc')->get();
        $payments = Payment::with('invoice')->orderBy('created_at', 'desc')->get();
        $expenses = Expense::orderBy('created_at', 'desc')->get();

        // 👇 NOUVEAU : On récupère les réservations "completed" qui n'ont PAS de facture
        $eligibleReservations = Reservation::with(['vehicle', 'user'])
            ->where('status', 'completed')
            ->whereDoesntHave('invoices')
            ->orderBy('updated_at', 'desc')
            ->get();

        // Calcul des KPIs
        $revenue = $invoices->where('status', 'paid')->sum('amount_ttc');
        $totalExpenses = $expenses->sum('amount');
        $netProfit = $revenue - $totalExpenses;

        return response()->json([
            'success' => true,
            'data' => [
                'invoices' => $invoices,
                'payments' => $payments,
                'expenses' => $expenses,
                'eligibleReservations' => $eligibleReservations, // 👈 On l'ajoute à la réponse
                'kpis' => [
                    'revenue' => $revenue,
                    'expenses' => $totalExpenses,
                    'profit' => $netProfit
                ]
            ]
        ]);
    }

    // Générer une facture à partir d'une réservation terminée
    public function generateInvoice(Request $request)
    {
        $request->validate(['reservation_id' => 'required|exists:reservations,id']);

        $reservation = Reservation::findOrFail($request->reservation_id);

        // Vérifier si une facture existe déjà
        if ($reservation->invoices()->exists()) {
            return response()->json(['success' => false, 'message' => 'Facture déjà générée pour cette réservation'], 400);
        }

        $year = date('Y');
        $count = Invoice::whereYear('created_at', $year)->count() + 1;

        $invoice = Invoice::create([
            'invoice_number' => 'FAC-' . $year . '-' . str_pad($count, 3, '0', STR_PAD_LEFT),
            'reservation_id' => $reservation->id,
            'amount_ttc' => $reservation->total_price + $reservation->additional_fees,
            'status' => 'unpaid',
            'issue_date' => now()
        ]);

        return response()->json(['success' => true, 'data' => $invoice], 201);
    }

    // Enregistrer un paiement
    public function storePayment(Request $request)
    {
        $validated = $request->validate([
            'invoice_id' => 'required|exists:invoices,id',
            'amount' => 'required|numeric',
            'method' => 'required|string',
        ]);

        $validated['payment_date'] = now();
        $payment = Payment::create($validated);

        // Mettre à jour le statut de la facture
        $invoice = Invoice::find($request->invoice_id);
        $totalPaid = $invoice->payments()->sum('amount');

        if ($totalPaid >= $invoice->amount_ttc) {
            $invoice->update(['status' => 'paid']);
        }

        return response()->json(['success' => true, 'data' => $payment], 201);
    }

    // Ajouter une dépense
    public function storeExpense(Request $request)
    {
        $validated = $request->validate([
            'category' => 'required|string',
            'description' => 'required|string',
            'amount' => 'required|numeric',
        ]);

        $validated['expense_date'] = now();
        $expense = Expense::create($validated);

        return response()->json(['success' => true, 'data' => $expense], 201);
    }

    public function downloadPdf($id)
    {
        $invoice = Invoice::with(['reservation.vehicle', 'reservation.user'])->findOrFail($id);

        // 👇 NOUVEAU : On récupère les paramètres de l'agence
        $settings = Setting::all()->pluck('value', 'key');

        // 👇 On passe $settings à la vue
        $pdf = \Barryvdh\DomPDF\Facade\Pdf::loadView('pdf.invoice', compact('invoice', 'settings'));

        return $pdf->download('Facture-' . $invoice->invoice_number . '.pdf');
    }
}
