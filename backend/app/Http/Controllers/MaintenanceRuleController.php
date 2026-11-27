<?php

namespace App\Http\Controllers;

use App\Models\MaintenanceRule;
use Illuminate\Http\Request;

class MaintenanceRuleController extends Controller
{
    public function index()
    {
        return response()->json(['success' => true, 'data' => MaintenanceRule::all()]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string',
            'category' => 'nullable|string',
            'interval_km' => 'nullable|integer',
            'interval_days' => 'nullable|integer',
            'alert_threshold_km' => 'nullable|integer',
        ]);

        $rule = MaintenanceRule::create($validated);
        return response()->json(['success' => true, 'data' => $rule], 201);
    }
    // Supprimer une règle
    public function destroy($id)
    {
        MaintenanceRule::findOrFail($id)->delete();
        return response()->json(['success' => true]);
    }

    // Générer les alertes basées sur le kilométrage des voitures
    public function getAlerts()
    {
        // On récupère toutes les voitures qui ne sont pas archivées et toutes les règles
        $vehicles = \App\Models\Vehicle::where('status', '!=', 'archived')->get();
        $rules = MaintenanceRule::all();
        $alerts = [];

        foreach ($vehicles as $vehicle) {
            foreach ($rules as $rule) {
                // Si la règle s'applique à la catégorie de la voiture (ou à toutes)
                if (is_null($rule->category) || $rule->category === $vehicle->category) {
                    if ($rule->interval_km > 0) {
                        // Calcul du prochain palier (ex: si 45 000 km et vidange tous les 10 000, prochain palier = 50 000)
                        $nextThreshold = ceil(($vehicle->current_mileage + 1) / $rule->interval_km) * $rule->interval_km;
                        $kmLeft = $nextThreshold - $vehicle->current_mileage;

                        // Si la voiture est dans le seuil d'alerte (ex: moins de 1000 km avant la vidange)
                        if ($kmLeft <= $rule->alert_threshold_km) {
                            $alerts[] = [
                                'id' => $vehicle->id . '-' . $rule->id,
                                'vehicle_name' => $vehicle->brand . ' ' . $vehicle->model,
                                'plate' => $vehicle->registration_number,
                                'current_km' => $vehicle->current_mileage,
                                'rule_name' => $rule->name,
                                'next_threshold' => $nextThreshold,
                                'km_left' => $kmLeft
                            ];
                        }
                    }
                }
            }
        }

        return response()->json(['success' => true, 'data' => $alerts]);
    }
}
