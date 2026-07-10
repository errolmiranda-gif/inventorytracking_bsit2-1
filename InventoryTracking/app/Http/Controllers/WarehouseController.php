<?php

namespace App\Http\Controllers;

use App\Models\Warehouse;
use App\Models\Team;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Redirect;
use Illuminate\Support\Facades\Rule;
use Inertia\Inertia;
use Inertia\Response;

class WarehouseController extends Controller
{
    public function index(Team $current_team): Response
    {
        $warehouses = Warehouse::where('team_id', $current_team->id)
            ->orderBy('name')
            ->get();

        return Inertia::render('warehouse-locations', [
            'warehouses' => $warehouses,
        ]);
    }

    public function store(Request $request, Team $current_team)
    {
        $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'location' => ['nullable', 'string', 'max:255'],
            'capacity' => ['required', 'integer', 'min:1'],
        ]);

        Warehouse::create([
            'team_id' => $current_team->id,
            'name' => $request->input('name'),
            'location' => $request->input('location'),
            'capacity' => $request->input('capacity'),
        ]);

        return Redirect::back()->with('success', 'Warehouse added successfully.');
    }
}
