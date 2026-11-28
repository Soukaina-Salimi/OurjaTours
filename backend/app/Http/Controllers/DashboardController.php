<?php

namespace App\Http\Controllers;

use App\Models\Vehicle;
use App\Models\Reservation;
use App\Models\Invoice;
use Illuminate\Http\Request;
use Carbon\Carbon;

class DashboardController extends Controller
{
    public function index()
    {
        $today = Carbon::today();

        // 1. Les KPIs (Indicateurs clés)
        $totalVehicles = Vehicle::where('status', '!=', 'archived')->count();
        $availableVehicles = Vehicle::where('status', 'available')->count();
        $rentedVehicles = Vehicle::where('status', 'rented')->count();
        $maintenanceVehicles = Vehicle::where('status', 'maintenance')->count();

        // Événements du jour
        $todayPickups = Reservation::with(['vehicle', 'user'])
            ->whereDate('start_date', $today)
            ->where('status', 'confirmed')
            ->get();

        $todayReturns = Reservation::with(['vehicle', 'user'])
            ->whereDate('end_date', $today)
            ->where('status', 'in_progress')
            ->get();

        // Revenus du mois
        $monthlyRevenue = Invoice::where('status', 'paid')
            ->whereMonth('issue_date', $today->month)
            ->whereYear('issue_date', $today->year)
            ->sum('amount_ttc');

        // 2. Les Alertes
        $alerts = [];

        // Alerte A : Voitures en maintenance (Curatif)
        if ($maintenanceVehicles > 0) {
            $alerts[] = [
                'type' => 'Maintenance',
                'message' => "$maintenanceVehicles véhicule(s) actuellement immobilisé(s) au garage.",
                'severity' => 'info'
            ];
        }

        // Alerte B : Maintenance préventive (Basée sur le kilométrage)
        $rules = \App\Models\MaintenanceRule::all();
        $allVehicles = Vehicle::where('status', '!=', 'archived')->get();

        foreach ($allVehicles as $vehicle) {
            foreach ($rules as $rule) {
                if (is_null($rule->category) || $rule->category === $vehicle->category) {
                    if ($rule->interval_km > 0) {
                        $nextThreshold = ceil(($vehicle->current_mileage + 1) / $rule->interval_km) * $rule->interval_km;
                        $kmLeft = $nextThreshold - $vehicle->current_mileage;

                        if ($kmLeft <= $rule->alert_threshold_km) {
                            $alerts[] = [
                                'type' => 'Entretien',
                                'message' => "{$vehicle->brand} {$vehicle->model} ({$vehicle->registration_number}) : {$rule->name} dans {$kmLeft} km.",
                                'severity' => 'warning'
                            ];
                        }
                    }
                }
            }
        }

        // Alerte C : Réservations en attente
        $pendingReservations = Reservation::where('status', 'pending')->count();
        if ($pendingReservations > 0) {
            $alerts[] = [
                'type' => 'Réservation',
                'message' => "$pendingReservations réservation(s) en attente de validation.",
                'severity' => 'info'
            ];
        }

        // Alerte D : Factures impayées
        $unpaidInvoices = Invoice::where('status', 'unpaid')->count();
        if ($unpaidInvoices > 0) {
            $alerts[] = [
                'type' => 'Finance',
                'message' => "$unpaidInvoices facture(s) en attente de paiement.",
                'severity' => 'danger'
            ];
        }

        return response()->json([
            'success' => true,
            'data' => [
                'kpis' => [
                    'total_vehicles' => $totalVehicles,
                    'available' => $availableVehicles,
                    'rented' => $rentedVehicles,
                    'monthly_revenue' => $monthlyRevenue,
                ],
                'today_events' => [
                    'pickups' => $todayPickups,
                    'returns' => $todayReturns,
                ],
                'alerts' => $alerts
            ]
        ]);
    }
}
