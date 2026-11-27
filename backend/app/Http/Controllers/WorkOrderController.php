<?php

namespace App\Http\Controllers;

use App\Models\WorkOrder;
use App\Models\Vehicle;
use Illuminate\Http\Request;

class WorkOrderController extends Controller
{
    public function index()
    {
        // On récupère les ordres avec les infos du véhicule et du garage
        $orders = WorkOrder::with(['vehicle', 'supplier'])->orderBy('created_at', 'desc')->get();
        return response()->json(['success' => true, 'data' => $orders]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'vehicle_id' => 'required|exists:vehicles,id',
            'type' => 'required|string',
            'scheduled_date' => 'required|date',
            'cost' => 'required|numeric',
            'supplier_id' => 'nullable|exists:suppliers,id',
            'description' => 'nullable|string'
        ]);

        // Générer une référence unique (ex: WO-2024-005)
        $year = date('Y');
        $count = WorkOrder::whereYear('created_at', $year)->count() + 1;
        $validated['reference'] = 'WO-' . $year . '-' . str_pad($count, 3, '0', STR_PAD_LEFT);
        $validated['status'] = 'planned';

        $order = WorkOrder::create($validated);

        // IMMOBILISATION : On passe la voiture en maintenance
        Vehicle::where('id', $request->vehicle_id)->update(['status' => 'maintenance']);

        return response()->json(['success' => true, 'data' => $order], 201);
    }

    public function updateStatus(Request $request, $id)
    {
        $request->validate(['status' => 'required|in:planned,in_progress,completed']);

        $order = WorkOrder::findOrFail($id);
        $order->update(['status' => $request->status]);

        // Si l'intervention est terminée, on libère le véhicule
        if ($request->status === 'completed') {
            $order->vehicle->update(['status' => 'available']);
        }

        return response()->json(['success' => true, 'data' => $order]);
    }
}
