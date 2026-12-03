<?php

namespace App\Http\Controllers;

use App\Models\Reservation;
use App\Models\Setting;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;

class ReservationController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'vehicle_id' => 'required|exists:vehicles,id',
            'driver_first_name' => 'required|string',
            'driver_last_name' => 'required|string',
            'driver_email' => 'required|email',
            'driver_phone' => 'required|string',
            'driver_license' => 'required|string',
            'start_date' => 'required|date',
            'end_date' => 'required|date|after:start_date',
            'total_price' => 'required|numeric',
        ]);

        // On associe la réservation au client connecté (s'il y en a un)
        $validated['user_id'] = $request->user() ? $request->user()->id : null;
        $validated['status'] = 'pending';

        $reservation = Reservation::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Réservation créée avec succès',
            'data' => $reservation
        ], 201);
    }
    public function index(Request $request)
    {
        // On récupère les réservations de l'utilisateur connecté, avec les infos du véhicule
        $reservations = Reservation::with('vehicle')
            ->where('user_id', $request->user()->id)
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $reservations
        ]);
    }
    public function adminIndex()
    {
        // On récupère toutes les réservations avec les infos du client ET du véhicule
        $reservations = Reservation::with(['user', 'vehicle'])
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $reservations
        ]);
    }

    public function confirm($id)
    {
        $reservation = Reservation::findOrFail($id);

        // 1. On confirme la réservation
        $reservation->update(['status' => 'confirmed']);

        // 2. On passe le véhicule en "Loué"
        if ($reservation->vehicle) {
            $reservation->vehicle->update(['status' => 'rented']);
        }

        return response()->json(['success' => true, 'message' => 'Réservation confirmée, véhicule marqué comme loué.']);
    }
    // 1. Annuler une réservation
    public function cancel($id)
    {
        $reservation = Reservation::findOrFail($id);

        // On annule la réservation
        $reservation->update(['status' => 'cancelled']);

        // Si le véhicule était marqué comme "loué", on le repasse en "disponible"
        if ($reservation->vehicle && $reservation->vehicle->status === 'rented') {
            $reservation->vehicle->update(['status' => 'available']);
        }

        return response()->json(['success' => true, 'message' => 'Réservation annulée, véhicule libéré.']);
    }

    // 2. Voir les détails d'une réservation (pour la modal)
    public function show($id)
    {
        $reservation = Reservation::with(['user', 'vehicle'])->find($id);

        if (!$reservation) {
            return response()->json(['success' => false, 'message' => 'Réservation introuvable'], 404);
        }

        return response()->json(['success' => true, 'data' => $reservation]);
    }

    // Valider le départ du client (Check-out)
    public function pickup(Request $request, $id)
    {
        $request->validate([
            'start_mileage' => 'required|integer',
            'start_fuel' => 'required|string',
        ]);

        $reservation = Reservation::findOrFail($id);

        $reservation->update([
            'status' => 'in_progress', // Nouveau statut
            'start_mileage' => $request->start_mileage,
            'start_fuel' => $request->start_fuel,
        ]);

        return response()->json(['success' => true, 'message' => 'Départ validé, bonne route !']);
    }

    // Valider le retour du client (Check-in)
    public function returnVehicle(Request $request, $id)
    {
        $request->validate([
            'end_mileage' => 'required|integer',
            'end_fuel' => 'required|string',
            'additional_fees' => 'nullable|numeric',
        ]);

        $reservation = Reservation::findOrFail($id);

        $reservation->update([
            'status' => 'completed',
            'end_mileage' => $request->end_mileage,
            'end_fuel' => $request->end_fuel,
            'additional_fees' => $request->additional_fees ?? 0,
        ]);

        // On libère le véhicule ET on met à jour son kilométrage actuel !
        if ($reservation->vehicle) {
            $reservation->vehicle->update([
                'status' => 'available',
                'current_mileage' => $request->end_mileage // <-- AJOUT IMPORTANT
            ]);
        }

        return response()->json(['success' => true, 'message' => 'Retour validé, kilométrage mis à jour.']);
    }

    public function downloadContract($id)
    {
        $reservation = Reservation::with(['vehicle', 'user'])->findOrFail($id);
        $settings = Setting::all()->pluck('value', 'key');

        $pdf = Pdf::loadView('pdf.contract', compact('reservation', 'settings'));

        return $pdf->download('Contrat-RES-' . $reservation->id . '.pdf');
    }
    public function downloadClientContract(Request $request, $id)
    {
        $reservation = Reservation::with(['vehicle', 'user'])->findOrFail($id);

        // SÉCURITÉ : On vérifie que la réservation appartient bien au client connecté
        if ($reservation->user_id !== $request->user()->id) {
            return response()->json(['success' => false, 'message' => 'Non autorisé'], 403);
        }

        $settings = Setting::all()->pluck('value', 'key');
        $pdf = Pdf::loadView('pdf.contract', compact('reservation', 'settings'));

        return $pdf->download('Contrat-RES-' . $reservation->id . '.pdf');
    }
}
