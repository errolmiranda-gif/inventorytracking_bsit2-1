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

class InventoryController extends Controller
{
    public function index(Team $current_team): Response
    {
        $items = InventoryItem::with(['warehouse', 'location'])
            ->where('team_id', $current_team->id)
            ->get()
            ->map(fn (InventoryItem $item) => [
                'id' => $item->id,
                'name' => $item->name,
                'sku' => $item->sku,
                'warehouse' => $item->warehouse?->name,
                'shelf' => $item->location?->shelf,
                'stock' => $item->stock,
                'status' => $item->status,
                'category' => $item->category,
                'min_threshold' => $item->min_threshold,
                'max_threshold' => $item->max_threshold,
                'notes' => $item->notes,
                'warehouse_id' => $item->warehouse_id,
                'warehouse_location_id' => $item->warehouse_location_id,
            ]);

        $warehouses = Warehouse::where('team_id', $current_team->id)
            ->orderBy('name')
            ->get(['id', 'name']);

        $statuses = [
            'In Stock',
            'Low Stock',
            'Out of Stock',
        ];

        return Inertia::render('inventory', [
            'items' => $items,
            'warehouses' => $warehouses,
            'statuses' => $statuses,
            'currentTeam' => $current_team,
        ]);
    }

    public function store(Request $request, Team $current_team)
    {
        $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'sku' => ['required', 'string', 'max:255', 'unique:inventory_items,sku'],
            'warehouse_id' => [
                'required',
                Rule::exists('warehouses', 'id')->where('team_id', $current_team->id),
            ],
            'category' => ['nullable', 'string', 'max:255'],
            'stock' => ['required', 'integer', 'min:0'],
            'min_threshold' => ['nullable', 'integer', 'min:0'],
            'max_threshold' => ['nullable', 'integer', 'min:0'],
            'notes' => ['nullable', 'string'],
        ]);

        $warehouseLocationId = $request->input('warehouse_location_id');

        InventoryItem::create([
            'team_id' => $current_team->id,
            'warehouse_id' => $request->input('warehouse_id'),
            'warehouse_location_id' => $warehouseLocationId,
            'name' => $request->input('name'),
            'sku' => $request->input('sku'),
            'category' => $request->input('category'),
            'stock' => $request->input('stock', 0),
            'min_threshold' => $request->input('min_threshold', 0),
            'max_threshold' => $request->input('max_threshold', 0),
            'status' => $this->getStatus($request->input('stock', 0), $request->input('min_threshold', 0)),
            'notes' => $request->input('notes'),
        ]);

        return Redirect::back()->with('success', 'Item added successfully.');
    }

    public function update(Request $request, Team $current_team, InventoryItem $inventory_item)
    {
        abort_unless($inventory_item->team_id === $current_team->id, 403);

        $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'sku' => ['required', 'string', 'max:255', Rule::unique('inventory_items', 'sku')->ignore($inventory_item->id)],
            'warehouse_id' => [
                'required',
                Rule::exists('warehouses', 'id')->where('team_id', $current_team->id),
            ],
            'category' => ['nullable', 'string', 'max:255'],
            'stock' => ['required', 'integer', 'min:0'],
            'min_threshold' => ['nullable', 'integer', 'min:0'],
            'max_threshold' => ['nullable', 'integer', 'min:0'],
            'notes' => ['nullable', 'string'],
        ]);

        $inventory_item->update([
            'warehouse_id' => $request->input('warehouse_id'),
            'warehouse_location_id' => $request->input('warehouse_location_id'),
            'name' => $request->input('name'),
            'sku' => $request->input('sku'),
            'category' => $request->input('category'),
            'stock' => $request->input('stock'),
            'min_threshold' => $request->input('min_threshold', 0),
            'max_threshold' => $request->input('max_threshold', 0),
            'status' => $this->getStatus($request->input('stock'), $request->input('min_threshold', 0)),
            'notes' => $request->input('notes'),
        ]);

        return Redirect::back()->with('success', 'Item updated successfully.');
    }

    public function destroy(Team $current_team, InventoryItem $inventory_item)
    {
        abort_unless($inventory_item->team_id === $current_team->id, 403);

        $inventory_item->delete();

        return Redirect::back()->with('success', 'Item deleted successfully.');
    }

    public function reports(Team $current_team): Response
    {
        $items = InventoryItem::where('team_id', $current_team->id)
            ->get();

        $totalProducts = $items->count();
        $lowStock = $items->where('status', 'Low Stock')->count();
        $outOfStock = $items->where('status', 'Out of Stock')->count();
        $pendingOrders = 7;

        $byCategory = $items->groupBy('category')->map->count()->toArray();

        return Inertia::render('reports', [
            'totalProducts' => $totalProducts,
            'lowStock' => $lowStock,
            'outOfStock' => $outOfStock,
            'pendingOrders' => $pendingOrders,
            'byCategory' => $byCategory,
            'items' => $items->map(fn (InventoryItem $item) => [
                'id' => $item->id,
                'name' => $item->name,
                'category' => $item->category,
                'current_stock' => $item->stock,
                'min_threshold' => $item->min_threshold,
                'max_threshold' => $item->max_threshold,
                'status' => $item->status,
                'updated_at' => $item->updated_at->toDateString(),
                'po_status' => $item->status === 'Low Stock' ? 'Generated' : ($item->status === 'Out of Stock' ? 'Pending' : '--'),
            ]),
        ]);
    }

    private function getStatus(int $stock, int $minThreshold): string
    {
        if ($stock === 0) {
            return 'Out of Stock';
        }

        if ($stock <= $minThreshold) {
            return 'Low Stock';
        }

        return 'In Stock';
    }
}
