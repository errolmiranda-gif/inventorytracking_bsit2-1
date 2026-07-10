import { Form, Head, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import Heading from '@/components/heading';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

type Warehouse = {
  id: number;
  name: string;
};

type Product = {
  id: number;
  name: string;
};

type Transfer = {
  id: number;
  product: string;
  from: string;
  to: string;
  quantity: number;
  status: string;
  created_at: string;
};

type Props = {
  warehouses: Warehouse[];
  products: Product[];
  transfers: Transfer[];
};

export default function Transfers({ warehouses, products, transfers }: Props) {
  const [showForm, setShowForm] = useState(false);

  const currentTeam = usePage().props.currentTeam;

  return (
    <>
      <Head title="Transfers" />
      <div className="flex flex-col gap-6">
        <div className="rounded-[1.25rem] bg-white p-6 shadow-sm ring-1 ring-slate-200/70 dark:bg-slate-950 dark:ring-slate-800">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                Transfer inventory
              </p>
              <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
                Move inventory between warehouse locations
              </h1>
            </div>
            <Button onClick={() => setShowForm((value) => !value)}>
              <Plus /> New transfer
            </Button>
          </div>

          {showForm ? (
            <div className="mt-6 rounded-3xl border border-slate-200 p-6 dark:border-slate-800">
              <Heading variant="small" title="Transfer inventory" />
              <Form method="post" action={`${prefix}/transfers`} className="grid gap-4 lg:grid-cols-2">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                  Product
                  <select
                    name="inventory_item_id"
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
                  Current Warehouse
                  <select
                    name="from_warehouse_id"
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
                  Destination Warehouse
                  <select
                    name="to_warehouse_id"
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
                  Quantity
                  <Input name="quantity" type="number" defaultValue={1} className="mt-2" />
                </label>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 lg:col-span-2">
                  Reason
                  <textarea
                    name="reason"
                    className="mt-2 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    rows={4}
                  />
                </label>
                <div className="flex justify-end lg:col-span-2">
                  <Button type="submit">Transfer</Button>
                </div>
              </Form>
            </div>
          ) : null}
        </div>

        <div className="rounded-[1.25rem] bg-white p-6 shadow-sm ring-1 ring-slate-200/70 dark:bg-slate-950 dark:ring-slate-800">
          <Heading variant="small" title="Transfer history" />
          <div className="mt-6 overflow-x-auto">
            <table className="min-w-full text-left text-sm text-slate-900 dark:text-white">
              <thead className="bg-slate-100 text-slate-700 dark:bg-slate-900 dark:text-slate-200">
                <tr>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Product</th>
                  <th className="px-4 py-3">From → To</th>
                  <th className="px-4 py-3">Qty</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {transfers.map((transfer) => (
                  <tr key={transfer.id} className="border-b border-slate-200 dark:border-slate-800">
                    <td className="px-4 py-4 text-slate-500 dark:text-slate-400">{transfer.created_at}</td>
                    <td className="px-4 py-4 font-medium">{transfer.product}</td>
                    <td className="px-4 py-4">{transfer.from} → {transfer.to}</td>
                    <td className="px-4 py-4">{transfer.quantity}</td>
                    <td className="px-4 py-4 text-emerald-700">{transfer.status}</td>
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

Transfers.layout = (props: { currentTeam?: { slug: string } | null }) => ({
  breadcrumbs: [
    {
      title: 'Transfers',
      href: props.currentTeam ? `/${props.currentTeam.slug}/transfers` : '/transfers',
    },
  ],
});
