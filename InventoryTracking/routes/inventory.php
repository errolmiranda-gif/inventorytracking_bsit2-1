<?php

use App\Http\Controllers\InventoryController;
use App\Http\Controllers\StockTransactionController;
use App\Http\Controllers\WarehouseController;
use App\Http\Controllers\WarehouseLocationController;
use App\Http\Controllers\TransferController;
use App\Http\Middleware\EnsureTeamMembership;
use Illuminate\Support\Facades\Route;

Route::prefix('{current_team}')
    ->middleware(['auth', 'verified', EnsureTeamMembership::class])
    ->group(function () {
        Route::get('inventory', [InventoryController::class, 'index'])->name('inventory.index');
        Route::post('inventory', [InventoryController::class, 'store'])->name('inventory.store');
        Route::patch('inventory/{inventory_item}', [InventoryController::class, 'update'])->name('inventory.update');
        Route::delete('inventory/{inventory_item}', [InventoryController::class, 'destroy'])->name('inventory.destroy');

        Route::get('warehouse-locations', [WarehouseController::class, 'index'])->name('warehouses.index');
        Route::post('warehouse-locations', [WarehouseController::class, 'store'])->name('warehouses.store');

        Route::get('warehouse-locations/assign', [WarehouseLocationController::class, 'index'])->name('warehouse-locations.assign');
        Route::post('warehouse-locations/assign', [WarehouseLocationController::class, 'assign'])->name('warehouse-locations.assign.store');

        Route::get('transfers', [TransferController::class, 'index'])->name('transfers.index');
        Route::post('transfers', [TransferController::class, 'store'])->name('transfers.store');

        Route::get('stock-transactions', [StockTransactionController::class, 'index'])->name('stock-transactions.index');
        Route::post('stock-transactions', [StockTransactionController::class, 'store'])->name('stock-transactions.store');

        Route::get('reports', [InventoryController::class, 'reports'])->name('reports.index');
    });
