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
}
