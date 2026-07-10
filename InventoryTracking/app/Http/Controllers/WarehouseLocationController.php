<?php

namespace App\Http\Controllers;

use App\Models\InventoryItem;
use App\Models\Team;
use App\Models\Warehouse;
use App\Models\WarehouseLocation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Redirect;
use Illuminate\Support\Facades\Rule;
use Inertia\Inertia;
use Inertia\Response;

class WarehouseLocationController extends Controller
{
    public function index(Team $current_team): Response
    {
        $warehouses = Warehouse::with('locations')
            ->where('team_id', $current_team->id)
            ->orderBy('name')
            ->get();

        $products = InventoryItem::where('team_id', $current_team->id)
            ->orderBy('name')
            ->get();

        return Inertia::render('warehouse-locations-assign', [
            'warehouses' => $warehouses,
            'products' => $products,
        ]);
    }

    public function assign(Request $request, Team $current_team)
    {
        $request->validate([
            'inventory_item_id' => [
                'required',
                Rule::exists('inventory_items', 'id')->where('team_id', $current_team->id),
            ],
            'warehouse_id' => [
                'required',
                Rule::exists('warehouses', 'id')->where('team_id', $current_team->id),
            ],
            'warehouse_location_id' => [
                'nullable',
                Rule::exists('warehouse_locations', 'id')->where('warehouse_id', $request->input('warehouse_id')),
            ],
            'quantity' => ['required', 'integer', 'min:0'],
            'notes' => ['nullable', 'string'],
        ]);

        $item = InventoryItem::where('team_id', $current_team->id)
            ->findOrFail($request->input('inventory_item_id'));

        $item->update([
            'warehouse_id' => $request->input('warehouse_id'),
            'warehouse_location_id' => $request->input('warehouse_location_id'),
            'stock' => $request->input('quantity'),
        ]);

        return Redirect::back()->with('success', 'Item successfully assigned.');
    }
}
