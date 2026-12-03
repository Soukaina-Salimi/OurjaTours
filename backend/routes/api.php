<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\ClientController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\FinanceController;
use App\Http\Controllers\MaintenanceRuleController;
use App\Http\Controllers\ReservationController;
use App\Http\Controllers\VehicleController;
use App\Http\Controllers\WorkOrderController;

// ==========================================
// 1. ROUTES PUBLIQUES (Accessibles sans token)
// ==========================================
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Le catalogue est visible par tous les visiteurs
Route::get('/vehicles', [VehicleController::class, 'index']);
Route::get('/vehicles/{id}', [VehicleController::class, 'show']);

// ==========================================
// 2. ROUTES PROTÉGÉES (Nécessitent d'être connecté)
// ==========================================
Route::middleware('auth:sanctum')->group(function () {

    // --- Auth ---
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

    // --- Réservations (Client) ---
    Route::post('/reservations', [ReservationController::class, 'store']);

    // --- Réservations (Admin) ---
    Route::get('/admin/reservations', [ReservationController::class, 'adminIndex']);


    Route::post('/vehicles', [VehicleController::class, 'store']);
    Route::put('/vehicles/{id}', [VehicleController::class, 'update']);
    Route::delete('/vehicles/{id}', [VehicleController::class, 'destroy']);
    Route::patch('/vehicles/{id}/archive', [VehicleController::class, 'archive']);
    Route::patch('/vehicles/{id}/status', [VehicleController::class, 'updateStatus']);
    Route::post('/admin/reservations/{id}/confirm', [ReservationController::class, 'confirm']);
    Route::get('/admin/clients', [ClientController::class, 'index']);
    Route::get('/admin/clients/{id}/history', [ClientController::class, 'history']);
    Route::get('/admin/reservations/{id}', [ReservationController::class, 'show']);
    Route::post('/admin/reservations/{id}/cancel', [ReservationController::class, 'cancel']);
    Route::get('/admin/vehicles/{id}', [VehicleController::class, 'adminShow']);

    // Maintenance
    Route::get('/admin/work-orders', [WorkOrderController::class, 'index']);
    Route::post('/admin/work-orders', [WorkOrderController::class, 'store']);
    Route::patch('/admin/work-orders/{id}/status', [WorkOrderController::class, 'updateStatus']);
    // Plan de maintenance
    Route::get('/admin/maintenance-rules', [MaintenanceRuleController::class, 'index']);
    Route::delete('/admin/maintenance-rules/{id}', [MaintenanceRuleController::class, 'destroy']);
    Route::get('/admin/maintenance-alerts', [MaintenanceRuleController::class, 'getAlerts']);
    Route::post('/admin/maintenance-rules', [MaintenanceRuleController::class, 'store']);
    Route::post('/admin/reservations/{id}/pickup', [ReservationController::class, 'pickup']);
    Route::post('/admin/reservations/{id}/return', [ReservationController::class, 'returnVehicle']);

    // Finance
    Route::get('/admin/finance', [FinanceController::class, 'index']);
    Route::post('/admin/finance/invoices', [FinanceController::class, 'generateInvoice']);
    Route::post('/admin/finance/payments', [FinanceController::class, 'storePayment']);
    Route::post('/admin/finance/expenses', [FinanceController::class, 'storeExpense']);
    Route::get('/admin/finance/invoices/{id}/pdf', [FinanceController::class, 'downloadPdf']);

    Route::get('/admin/dashboard', [DashboardController::class, 'index']);
    Route::get('/admin/settings', [App\Http\Controllers\SettingController::class, 'index']);
    Route::post('/admin/settings', [App\Http\Controllers\SettingController::class, 'update']);

    Route::get('/client/reservations', [ReservationController::class, 'index']);
    Route::get('/client/dashboard', [ClientController::class, 'dashboard']);
    Route::put('/client/profile', [ClientController::class, 'updateProfile']);
    Route::get('/admin/reservations/{id}/contract', [ReservationController::class, 'downloadContract']);
    Route::get('/client/reservations/{id}/contract', [ReservationController::class, 'downloadClientContract']);
});
