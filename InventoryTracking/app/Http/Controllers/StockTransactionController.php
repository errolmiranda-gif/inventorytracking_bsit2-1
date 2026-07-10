<?php

namespace App\Http\Controllers;

use App\Models\InventoryItem;
use App\Models\StockTransaction;
use App\Models\Team;
use App\Models\Warehouse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Redirect;
use Illuminate\Support\Facades\Rule;
use Inertia\Inertia;
use Inertia\Response;

class StockTransactionController extends Controller
{
    public function index(Team $current_team): Response
    {
        $stockTransactions = StockTransaction::with(['inventoryItem', 'warehouse'])
            ->where('team_id', $current_team->id)
            ->latest()
            ->get()
            ->map(fn (StockTransaction $transaction) => [
                'id' => $transaction->id,
                'type' => $transaction->type,
                'inventory_item' => $transaction->inventoryItem->name,
                'warehouse' => $transaction->warehouse->name,
                'quantity' => $transaction->quantity,
                'status' => $transaction->status,
                'expiry_date' => $transaction->expiry_date?->toDateString(),
                'notes' => $transaction->notes,
                'created_at' => $transaction->created_at->toDateString(),
            ]);

        $warehouses = Warehouse::where('team_id', $current_team->id)->get();
        $products = InventoryItem::where('team_id', $current_team->id)->get();

        return Inertia::render('stock-transactions', [
            'stockTransactions' => $stockTransactions,
            'warehouses' => $warehouses,
            'products' => $products,
        ]);
    }

    public function store(Request $request, Team $current_team)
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
            'type' => ['required', 'in:stock-in,stock-out'],
            'quantity' => ['required', 'integer', 'min:1'],
            'expiry_date' => ['nullable', 'date'],
            'notes' => ['nullable', 'string'],
        ]);

        $item = InventoryItem::where('team_id', $current_team->id)
            ->findOrFail($request->input('inventory_item_id'));

        if ($request->input('type') === 'stock-in') {
            $item->increment('stock', $request->input('quantity'));
        } else {
            $item->decrement('stock', $request->input('quantity'));
        }

        $item->status = $item->stock === 0 ? 'Out of Stock' : ($item->stock <= $item->min_threshold ? 'Low Stock' : 'In Stock');
        $item->save();

        StockTransaction::create([
            'team_id' => $current_team->id,
            'inventory_item_id' => $item->id,
            'warehouse_id' => $request->input('warehouse_id'),
            'type' => $request->input('type'),
            'quantity' => $request->input('quantity'),
            'status' => 'Completed',
            'expiry_date' => $request->input('expiry_date'),
            'notes' => $request->input('notes'),
        ]);

        return Redirect::back()->with('success', 'Stock transaction recorded successfully.');
    }
}
