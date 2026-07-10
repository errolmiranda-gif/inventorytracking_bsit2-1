import { Form, Head, usePage } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import Heading from '@/components/heading';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { inventory } from '@/routes';

type Warehouse = {
  id: number;
  name: string;
};

type InventoryItem = {
  id: number;
  name: string;
  sku: string;
  warehouse: string | null;
  shelf: string | null;
  stock: number;
  status: string;
  category: string | null;
  min_threshold: number;
  max_threshold: number;
  notes: string | null;
  warehouse_id: number;
  warehouse_location_id: number | null;
};

type Props = {
  items: InventoryItem[];
  warehouses: Warehouse[];
  statuses: string[];
  currentTeam?: { slug: string } | null;
};

const statusStyles: Record<string, string> = {
  'In Stock': 'bg-emerald-100 text-emerald-700',
  'Low Stock': 'bg-amber-100 text-amber-700',
  'Out of Stock': 'bg-red-100 text-red-700',
};

export default function Inventory({ items, warehouses, statuses, currentTeam }: Props) {
  const [search, setSearch] = useState('');
  const [warehouseFilter, setWarehouseFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [showForm, setShowForm] = useState(false);

  const filteredItems = useMemo(
    () =>
      items.filter((item) => {
        const searchMatch = `${item.name} ${item.sku}`
          .toLowerCase()
          .includes(search.toLowerCase());

        const warehouseMatch = warehouseFilter
          ? item.warehouse === warehouseFilter
          : true;

        const statusMatch = statusFilter ? item.status === statusFilter : true;

        return searchMatch && warehouseMatch && statusMatch;
      }),
    [items, search, warehouseFilter, statusFilter],
  );

  const activeFilters = [warehouseFilter, statusFilter].filter(Boolean).length;

  const clearFilters = () => {
    setSearch('');
    setWarehouseFilter('');
    setStatusFilter('');
  };

  const openNewItem = () => {
    setSelectedItem(null);
    setShowForm(true);
  };

  const openEditItem = (item: InventoryItem) => {
    setSelectedItem(item);
    setShowForm(true);
  };

  return (
    <>
      <Head title="Warehouse Inventory" />
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4 rounded-[1.25rem] bg-white p-6 shadow-sm ring-1 ring-slate-200/70 dark:bg-slate-950 dark:ring-slate-800">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                Warehouse Inventory
              </p>
              <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
                Manage and track all inventory items
              </h1>
            </div>
            <Button onClick={openNewItem} className="inline-flex items-center gap-2">
              <Plus /> Add Item
            </Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-slate-200 p-5">
              <p className="text-sm text-slate-500">Total Stock</p>
              <p className="mt-3 text-3xl font-semibold text-slate-900">{items.length}</p>
            </div>
            <div className="rounded-3xl border border-slate-200 p-5">
              <p className="text-sm text-slate-500">Low Stock Items</p>
              <p className="mt-3 text-3xl font-semibold text-slate-900">
                {items.filter((item) => item.status === 'Low Stock').length}
              </p>
            </div>
            <div className="rounded-3xl border border-slate-200 p-5">
              <p className="text-sm text-slate-500">Warehouses</p>
              <p className="mt-3 text-3xl font-semibold text-slate-900">{warehouses.length}</p>
            </div>
          </div>
        </div>

        {showForm ? (
          <div className="rounded-[1.25rem] bg-white p-6 shadow-sm ring-1 ring-slate-200/70 dark:bg-slate-950 dark:ring-slate-800">
            <div className="flex items-center justify-between gap-4 mb-6">
              <Heading
                variant="small"
                title={selectedItem ? 'Edit inventory item' : 'Add new inventory item'}
                description="Save product details, location, quantities, and stock thresholds."
              />
              <Button variant="ghost" onClick={() => setShowForm(false)}>
                Cancel
              </Button>
            </div>
            <Form
              method={selectedItem ? 'patch' : 'post'}
              action={`/${currentTeam?.slug}/inventory${selectedItem ? `/${selectedItem.id}` : ''}`}
              className="grid gap-4 lg:grid-cols-2"
            >
              <div className="space-y-4">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                  Product
                  <Input
                    name="name"
                    defaultValue={selectedItem?.name ?? ''}
                    placeholder="Enter product name"
                    className="mt-2"
                  />
                </label>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                  SKU
                  <Input
                    name="sku"
                    defaultValue={selectedItem?.sku ?? ''}
                    placeholder="Product SKU"
                    className="mt-2"
                  />
                </label>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                  Warehouse
                  <select
                    name="warehouse_id"
                    defaultValue={selectedItem?.warehouse_id ?? warehouses[0]?.id}
                    className="mt-2 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  >
                    {warehouses.map((warehouse) => (
                      <option key={warehouse.id} value={warehouse.id}>
                        {warehouse.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                  Category
                  <Input
                    name="category"
                    defaultValue={selectedItem?.category ?? ''}
                    placeholder="Electronics, accessories, etc."
                    className="mt-2"
                  />
                </label>
              </div>

              <div className="space-y-4">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                  Stock
                  <Input
                    name="stock"
                    type="number"
                    defaultValue={selectedItem?.stock ?? 0}
                    placeholder="0"
                    className="mt-2"
                  />
                </label>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                    Min threshold
                    <Input
                      name="min_threshold"
                      type="number"
                      defaultValue={selectedItem?.min_threshold ?? 0}
                      className="mt-2"
                    />
                  </label>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                    Max threshold
                    <Input
                      name="max_threshold"
                      type="number"
                      defaultValue={selectedItem?.max_threshold ?? 0}
                      className="mt-2"
                    />
                  </label>
                </div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                  Notes
                  <textarea
                    name="notes"
                    defaultValue={selectedItem?.notes ?? ''}
                    placeholder="Optional notes"
                    className="mt-2 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    rows={4}
                  />
                </label>
                <div className="flex justify-end gap-2">
                  <Button type="submit">{selectedItem ? 'Update Item' : 'Add Item'}</Button>
                </div>
              </div>
            </Form>
          </div>
        ) : null}

        <div className="rounded-[1.25rem] bg-white p-6 shadow-sm ring-1 ring-slate-200/70 dark:bg-slate-950 dark:ring-slate-800">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex-1 space-y-2">
              <Heading
                variant="small"
                title="Inventory list"
                description="Browse your inventory items and manage stock status."
              />
              <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
                <p>{filteredItems.length} items found</p>
                {activeFilters > 0 ? (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="text-primary underline"
                  >
                    Clear filters
                  </button>
                ) : null}
              </div>
            </div>
            <div className="grid w-full gap-3 md:w-auto md:grid-cols-3">
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search products..."
                className="rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
              <select
                value={warehouseFilter}
                onChange={(event) => setWarehouseFilter(event.target.value)}
                className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              >
                <option value="">All warehouses</option>
                {warehouses.map((warehouse) => (
                  <option key={warehouse.id} value={warehouse.name}>
                    {warehouse.name}
                  </option>
                ))}
              </select>
              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              >
                <option value="">All statuses</option>
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="min-w-full border-separate border-spacing-0 text-left text-sm text-slate-900 dark:text-white">
              <thead className="bg-slate-100 text-slate-700 dark:bg-slate-900 dark:text-slate-200">
                <tr>
                  <th className="px-4 py-3 rounded-tl-2xl">Product</th>
                  <th className="px-4 py-3">SKU</th>
                  <th className="px-4 py-3">Warehouse</th>
                  <th className="px-4 py-3">Shelf</th>
                  <th className="px-4 py-3">Stock</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 rounded-tr-2xl">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredItems.map((item) => (
                  <tr key={item.id} className="border-b border-slate-200 dark:border-slate-800">
                    <td className="px-4 py-4 font-medium">{item.name}</td>
                    <td className="px-4 py-4 text-slate-500 dark:text-slate-400">{item.sku}</td>
                    <td className="px-4 py-4">{item.warehouse ?? '-'}</td>
                    <td className="px-4 py-4">{item.shelf ?? '-'}</td>
                    <td className="px-4 py-4">{item.stock}</td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[item.status] ?? 'bg-slate-100 text-slate-700'}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" onClick={() => openEditItem(item)}>
                          <Pencil className="size-4" />
                        </Button>
                        <Form method="delete" action={`/${currentTeam?.slug}/inventory/${item.id}`}>
                          <Button variant="ghost" size="sm" type="submit">
                            <Trash2 className="size-4" />
                          </Button>
                        </Form>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}

Inventory.layout = (props: { currentTeam?: { slug: string } | null }) => ({
  breadcrumbs: [
    {
      title: 'Inventory',
      href: inventory(props.currentTeam?.slug),
    },
  ],
});
