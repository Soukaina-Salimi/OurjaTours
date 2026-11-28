<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;

class ClientController extends Controller
{
    public function index()
    {
        // On récupère uniquement les utilisateurs qui sont des clients
        // On compte aussi le nombre de réservations (withCount) pour l'afficher
        $clients = User::where('role', 'client')
            ->withCount('reservations')
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $clients
        ]);
    }
    public function history($id)
    {
        $client = User::with(['reservations.vehicle'])->find($id);

        if (!$client || $client->role !== 'client') {
            return response()->json(['success' => false, 'message' => 'Client introuvable'], 404);
        }

        return response()->json([
            'success' => true,
            'data' => [
                'client' => $client,
                'reservations' => $client->reservations->sortByDesc('created_at')->values()
            ]
        ]);
    }
    // 1. Récupérer les données du Dashboard Client
    public function dashboard(Request $request)
    {
        $user = $request->user();

        // La réservation en cours ou confirmée
        $currentBooking = \App\Models\Reservation::with('vehicle')
            ->where('user_id', $user->id)
            ->whereIn('status', ['confirmed', 'in_progress'])
            ->orderBy('start_date', 'asc')
            ->first();

        // L'historique (terminées ou annulées)
        $pastBookings = \App\Models\Reservation::with('vehicle')
            ->where('user_id', $user->id)
            ->whereIn('status', ['completed', 'cancelled'])
            ->orderBy('created_at', 'desc')
            ->take(5) // On prend les 5 plus récentes pour le dashboard
            ->get();

        // Statistiques
        $totalBookings = \App\Models\Reservation::where('user_id', $user->id)->count();

        return response()->json([
            'success' => true,
            'data' => [
                'user' => $user,
                'currentBooking' => $currentBooking,
                'pastBookings' => $pastBookings,
                'totalBookings' => $totalBookings,
            ]
        ]);
    }

    // 2. Mettre à jour le profil du client
    public function updateProfile(Request $request)
    {
        $user = $request->user();

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255|unique:users,email,' . $user->id,
            'phone' => 'nullable|string|max:20',
        ]);

        $user->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Profil mis à jour avec succès',
            'data' => $user
        ]);
    }
}
