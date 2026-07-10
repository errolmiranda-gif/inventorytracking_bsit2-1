import { Form, Head, usePage } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import Heading from '@/components/heading';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

type Warehouse = {
  id: number;
  name: string;
  locations: { id: number; zone: string; shelf: string }[];
};

type Product = {
  id: number;
  name: string;
};

type Props = {
  warehouses: Warehouse[];
  products: Product[];
};

export default function WarehouseLocationsAssign({ warehouses, products }: Props) {
  const currentTeam = usePage().props.currentTeam;
  const prefix = currentTeam?.slug ? `/${currentTeam.slug}` : '';
  const [selectedWarehouseId, setSelectedWarehouseId] = useState(
    warehouses[0]?.id ?? 0,
  );
  const [selectedLocationId, setSelectedLocationId] = useState(
    warehouses[0]?.locations[0]?.id ?? 0,
  );
  const [selectedProductId, setSelectedProductId] = useState(
    products[0]?.id ?? 0,
  );
  const [selectedQuantity, setSelectedQuantity] = useState(20);

  const selectedWarehouse = useMemo(
    () => warehouses.find((warehouse) => warehouse.id === selectedWarehouseId),
    [warehouses, selectedWarehouseId],
  );

  const locations = selectedWarehouse?.locations ?? [];

  return (
    <>
      <Head title="Assign Item" />
      <div className="flex flex-col gap-6">
        <div className="rounded-[1.25rem] bg-white p-6 shadow-sm ring-1 ring-slate-200/70 dark:bg-slate-950 dark:ring-slate-800">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                Warehouse Locations
              </p>
              <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
                Assign product to a warehouse location
              </h1>
            </div>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[1.25rem] bg-white p-6 shadow-sm ring-1 ring-slate-200/70 dark:bg-slate-950 dark:ring-slate-800">
            <Heading variant="small" title="Assign Product to Location" />
            <Form
              method="post"
              action={`/${currentTeam?.slug}/warehouse-locations/assign`}
              className="grid gap-4"
            >
              <div className="grid gap-4">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                  Product
                  <select
                    name="inventory_item_id"
                    value={selectedProductId}
                    onChange={(event) => setSelectedProductId(Number(event.target.value))}
                    className="mt-2 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  >
                    {products.map((product) => (
                      <option key={product.id} value={product.id}>
                        {product.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                  Warehouse
                  <select
                    name="warehouse_id"
                    value={selectedWarehouseId}
                    onChange={(event) => setSelectedWarehouseId(Number(event.target.value))}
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
                  Zone / Shelf
                  <select
                    name="warehouse_location_id"
                    value={selectedLocationId}
                    onChange={(event) => setSelectedLocationId(Number(event.target.value))}
                    className="mt-2 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  >
                    {locations.map((location) => (
                      <option key={location.id} value={location.id}>
                        {location.zone} — {location.shelf}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                  Quantity
                  <Input
                    name="quantity"
                    type="number"
                    value={selectedQuantity}
                    onChange={(event) => setSelectedQuantity(Number(event.target.value))}
                    className="mt-2"
                  />
                </label>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                  Notes
                  <textarea
                    name="notes"
                    className="mt-2 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    rows={4}
                  />
                </label>
              </div>

              <div className="flex justify-end">
                <Button type="submit">Assign Item</Button>
              </div>
            </Form>
          </div>

          <div className="rounded-[1.25rem] bg-white p-6 shadow-sm ring-1 ring-slate-200/70 dark:bg-slate-950 dark:ring-slate-800">
            <Heading variant="small" title="Warehouse Preview" />
            <div className="mt-6 grid gap-3">
              {selectedWarehouse ? (
                <>
                  <div className="rounded-3xl border border-slate-200 p-4 dark:border-slate-800">
                    <p className="text-sm text-slate-500">Warehouse</p>
                    <p className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">{selectedWarehouse.name}</p>
                  </div>
                  <div className="rounded-3xl border border-slate-200 p-4 dark:border-slate-800">
                    <p className="text-sm text-slate-500">Selected location</p>
                    <p className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
                      {locations.find((location) => location.id === selectedLocationId)?.zone ?? 'Zone A'} — {locations.find((location) => location.id === selectedLocationId)?.shelf ?? 'A-01'}
                    </p>
                  </div>
                </>
              ) : (
                <p className="text-sm text-slate-500">Select a warehouse to preview its locations.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

WarehouseLocationsAssign.layout = (props: { currentTeam?: { slug: string } | null }) => ({
  breadcrumbs: [
    {
      title: 'Warehouse Locations',
      href: props.currentTeam ? `/${props.currentTeam.slug}/warehouse-locations` : '/warehouse-locations',
    },
    {
      title: 'Assign Item',
      href: props.currentTeam ? `/${props.currentTeam.slug}/warehouse-locations/assign` : '/warehouse-locations/assign',
    },
  ],
});
