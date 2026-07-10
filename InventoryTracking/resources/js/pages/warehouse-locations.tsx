import { Form, Head, usePage } from '@inertiajs/react';
import Heading from '@/components/heading';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

type Warehouse = {
  id: number;
  name: string;
  location: string | null;
  capacity: number;
};

type Props = {
  warehouses: Warehouse[];
};

export default function WarehouseLocations({ warehouses }: Props) {
  const [showForm, setShowForm] = useState(false);

  const currentTeam = usePage().props.currentTeam;

  return (
    <>
      <Head title="Warehouse Locations" />
      <div className="flex flex-col gap-6">
        <div className="rounded-[1.25rem] bg-white p-6 shadow-sm ring-1 ring-slate-200/70 dark:bg-slate-950 dark:ring-slate-800">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                Warehouse locations
              </p>
              <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
                Assign and manage warehouse locations
              </h1>
            </div>
            <Button onClick={() => setShowForm((value) => !value)}>
              {showForm ? 'Hide form' : 'Add Warehouse'}
            </Button>
          </div>

          {showForm ? (
            <div className="mt-6 rounded-3xl border border-slate-200 p-6 dark:border-slate-800">
              <Heading variant="small" title="Add warehouse" />
              <Form
                method="post"
                action={`/${currentTeam?.slug}/warehouse-locations`}
                className="grid gap-4 lg:grid-cols-3"
              >
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                  Name
                  <input
                    name="name"
                    required
                    className="mt-2 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                </label>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                  Location
                  <input
                    name="location"
                    className="mt-2 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                </label>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                  Capacity
                  <input
                    name="capacity"
                    type="number"
                    defaultValue={100}
                    className="mt-2 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                </label>
                <div className="lg:col-span-3 flex justify-end">
                  <Button type="submit">Save warehouse</Button>
                </div>
              </Form>
            </div>
          ) : null}
        </div>

        <div className="rounded-[1.25rem] bg-white p-6 shadow-sm ring-1 ring-slate-200/70 dark:bg-slate-950 dark:ring-slate-800">
          <Heading variant="small" title="Warehouse inventory" description="View all warehouses currently configured for your team." />
          <div className="mt-6 grid gap-4 xl:grid-cols-3">
            {warehouses.map((warehouse) => (
              <div key={warehouse.id} className="rounded-3xl border border-slate-200 p-5 dark:border-slate-800">
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{warehouse.name}</p>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{warehouse.location ?? 'No location defined'}</p>
                <p className="mt-4 text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Capacity</p>
                <p className="text-xl font-semibold text-slate-900 dark:text-white">{warehouse.capacity}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

WarehouseLocations.layout = (props: { currentTeam?: { slug: string } | null }) => ({
  breadcrumbs: [
    {
      title: 'Warehouse Locations',
      href: props.currentTeam
        ? `/${props.currentTeam.slug}/warehouse-locations`
        : '/warehouse-locations',
    },
  ],
});
