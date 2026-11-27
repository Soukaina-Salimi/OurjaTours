<?php

namespace App\Http\Controllers;

use App\Models\Vehicle;
use Illuminate\Http\Request;

class VehicleController extends Controller
{
    public function index()
    {
        return response()->json([
            'success' => true,
            'data' => Vehicle::orderBy('created_at', 'desc')->get()
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'registration_number' => 'required|string|unique:vehicles',
            'brand' => 'required|string',
            'model' => 'required|string',
            'category' => 'required|string',
            'year' => 'required|integer',
            'fuel_type' => 'required|string',
            'transmission' => 'required|string',
            'seats' => 'required|integer',
            'price_per_day' => 'required|numeric',
            'image_url' => 'nullable|string',
        ]);

        $vehicle = Vehicle::create($validated);

        return response()->json(['success' => true, 'data' => $vehicle], 201);
    }
    public function adminShow($id)
    {
        // On charge le véhicule avec ses réservations et les clients associés
        $vehicle = Vehicle::with(['reservations.user'])->find($id);

        if (!$vehicle) {
            return response()->json(['success' => false, 'message' => 'Véhicule introuvable'], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $vehicle
        ]);
    }
    public function show($id)
    {
        $vehicle = Vehicle::find($id);

        if (!$vehicle) {
            return response()->json(['success' => false, 'message' => 'Véhicule introuvable'], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $vehicle
        ]);
    }
    public function update(Request $request, $id)
    {
        $vehicle = Vehicle::find($id);

        if (!$vehicle) {
            return response()->json(['success' => false, 'message' => 'Véhicule introuvable'], 404);
        }

        // On valide les données, en ignorant l'immatriculation actuelle pour la règle "unique"
        $validated = $request->validate([
            'registration_number' => 'required|string|unique:vehicles,registration_number,' . $id,
            'brand' => 'required|string',
            'model' => 'required|string',
            'category' => 'required|string',
            'year' => 'required|integer',
            'fuel_type' => 'required|string',
            'transmission' => 'required|string',
            'seats' => 'required|integer',
            'price_per_day' => 'required|numeric',
            'image_url' => 'nullable|string',
        ]);

        $vehicle->update($validated);

        return response()->json(['success' => true, 'data' => $vehicle]);
    }
    public function updateStatus(Request $request, $id)
    {
        $request->validate([
            'status' => 'required|in:available,rented,maintenance,archived'
        ]);

        $vehicle = Vehicle::findOrFail($id);
        $vehicle->update(['status' => $request->status]);

        return response()->json(['success' => true, 'data' => $vehicle]);
    }
    public function destroy($id)
    {
        $vehicle = Vehicle::findOrFail($id);
        $vehicle->delete();

        return response()->json(['success' => true, 'message' => 'Véhicule supprimé']);
    }
    public function archive($id)
    {
        $vehicle = Vehicle::find($id);

        if (!$vehicle) {
            return response()->json(['success' => false, 'message' => 'Véhicule introuvable'], 404);
        }

        // On change juste le statut, on ne supprime pas la ligne
        $vehicle->update(['status' => 'archived']);

        return response()->json([
            'success' => true,
            'message' => 'Véhicule archivé avec succès'
        ]);
    }
}
