<?php

namespace App\Http\Controllers;

use App\Models\InventoryItem;
use App\Models\InventoryTransfer;
use App\Models\Team;
use App\Models\Warehouse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Redirect;
use Illuminate\Support\Facades\Rule;
use Inertia\Inertia;
use Inertia\Response;

class TransferController extends Controller
{
    public function index(Team $current_team): Response
    {
        $warehouses = Warehouse::where('team_id', $current_team->id)->get();
        $products = InventoryItem::where('team_id', $current_team->id)->get();
        $transfers = InventoryTransfer::with(['inventoryItem', 'fromWarehouse', 'toWarehouse'])
            ->where('team_id', $current_team->id)
            ->latest()
            ->get()
            ->map(fn (InventoryTransfer $transfer) => [
                'id' => $transfer->id,
                'product' => $transfer->inventoryItem->name,
                'from' => $transfer->fromWarehouse->name,
                'to' => $transfer->toWarehouse->name,
                'quantity' => $transfer->quantity,
                'status' => $transfer->status,
                'created_at' => $transfer->created_at->toDateString(),
            ]);

        return Inertia::render('transfers', [
            'warehouses' => $warehouses,
            'products' => $products,
            'transfers' => $transfers,
        ]);
    }

    public function store(Request $request, Team $current_team)
    {
        $request->validate([
            'inventory_item_id' => [
                'required',
                Rule::exists('inventory_items', 'id')->where('team_id', $current_team->id),
            ],
            'from_warehouse_id' => [
                'required',
                Rule::exists('warehouses', 'id')->where('team_id', $current_team->id),
            ],
            'to_warehouse_id' => [
                'required',
                Rule::exists('warehouses', 'id')->where('team_id', $current_team->id),
            ],
            'quantity' => ['required', 'integer', 'min:1'],
            'reason' => ['nullable', 'string'],
        ]);

        $item = InventoryItem::where('team_id', $current_team->id)
            ->findOrFail($request->input('inventory_item_id'));

        $item->decrement('stock', $request->input('quantity'));
        $item->status = $item->stock === 0 ? 'Out of Stock' : ($item->stock <= $item->min_threshold ? 'Low Stock' : 'In Stock');
        $item->save();

        InventoryTransfer::create([
            'team_id' => $current_team->id,
            'inventory_item_id' => $item->id,
            'from_warehouse_id' => $request->input('from_warehouse_id'),
            'to_warehouse_id' => $request->input('to_warehouse_id'),
            'quantity' => $request->input('quantity'),
            'status' => 'Completed',
            'reason' => $request->input('reason'),
        ]);

        return Redirect::back()->with('success', 'Transfer completed successfully.');
    }
}
