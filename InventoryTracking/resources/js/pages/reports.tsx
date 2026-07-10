import { Head } from '@inertiajs/react';
import Heading from '@/components/heading';
import { Button } from '@/components/ui/button';
import { useMemo } from 'react';

type ItemRow = {
  id: number;
  name: string;
  category: string | null;
  current_stock: number;
  min_threshold: number;
  max_threshold: number;
  status: string;
  updated_at: string;
  po_status: string;
};

type Props = {
  totalProducts: number;
  lowStock: number;
  outOfStock: number;
  pendingOrders: number;
  byCategory: Record<string, number>;
  items: ItemRow[];
};

export default function Reports({ totalProducts, lowStock, outOfStock, pendingOrders, byCategory, items }: Props) {
  const categories = useMemo(() => Object.entries(byCategory), [byCategory]);

  return (
    <>
      <Head title="Reports" />
      <div className="flex flex-col gap-6">
        <div className="rounded-[1.25rem] bg-white p-6 shadow-sm ring-1 ring-slate-200/70 dark:bg-slate-950 dark:ring-slate-800">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                Inventory reports
              </p>
              <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
                Real-time stock monitoring and threshold alerts
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline">Notifications</Button>
              <Button>Export</Button>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-4">
            <div className="rounded-3xl border border-slate-200 p-5 dark:border-slate-800">
              <p className="text-sm text-slate-500">Total Products</p>
              <p className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">{totalProducts}</p>
            </div>
            <div className="rounded-3xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-500/20 dark:bg-amber-950/20">
              <p className="text-sm text-amber-600">Low Stock Items</p>
              <p className="mt-3 text-3xl font-semibold text-amber-700 dark:text-amber-200">{lowStock}</p>
            </div>
            <div className="rounded-3xl border border-red-200 bg-red-50 p-5 dark:border-red-500/20 dark:bg-red-950/20">
              <p className="text-sm text-red-600">Out of Stock</p>
              <p className="mt-3 text-3xl font-semibold text-red-700 dark:text-red-200">{outOfStock}</p>
            </div>
            <div className="rounded-3xl border border-slate-200 p-5 dark:border-slate-800">
              <p className="text-sm text-slate-500">Pending Orders</p>
              <p className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">{pendingOrders}</p>
            </div>
          </div>
        </div>

        <div className="grid gap-4 xl:grid-cols-[320px_minmax(0,1fr)]">
          <section className="rounded-[1.25rem] bg-white p-6 shadow-sm ring-1 ring-slate-200/70 dark:bg-slate-950 dark:ring-slate-800">
            <Heading variant="small" title="Stock status overview" />
            <div className="mt-6 grid gap-4">
              <div className="rounded-3xl border border-slate-200 p-5 dark:border-slate-800">
                <p className="text-sm text-slate-500">Total in stock</p>
                <p className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">{totalProducts}</p>
              </div>
              <div className="rounded-3xl border border-slate-200 p-5 dark:border-slate-800">
                <p className="text-sm text-slate-500">Low stock</p>
                <p className="mt-3 text-3xl font-semibold text-amber-700 dark:text-amber-200">{lowStock}</p>
              </div>
              <div className="rounded-3xl border border-slate-200 p-5 dark:border-slate-800">
                <p className="text-sm text-slate-500">Out of stock</p>
                <p className="mt-3 text-3xl font-semibold text-red-700 dark:text-red-200">{outOfStock}</p>
              </div>
            </div>
          </section>

          <section className="rounded-[1.25rem] bg-white p-6 shadow-sm ring-1 ring-slate-200/70 dark:bg-slate-950 dark:ring-slate-800">
            <Heading variant="small" title="Stock by category" />
            <div className="mt-6 grid gap-3">
              {categories.map(([category, count]) => (
                <div key={category} className="rounded-3xl border border-slate-200 p-4 dark:border-slate-800">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{category || 'Uncategorized'}</p>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">{count}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className="rounded-[1.25rem] bg-white p-6 shadow-sm ring-1 ring-slate-200/70 dark:bg-slate-950 dark:ring-slate-800">
          <div className="flex items-center justify-between gap-4">
            <Heading variant="small" title="Inventory table" />
            <Button variant="outline">Configure</Button>
          </div>
          <div className="mt-6 overflow-x-auto">
            <table className="min-w-full text-left text-sm text-slate-900 dark:text-white">
              <thead className="bg-slate-100 text-slate-700 dark:bg-slate-900 dark:text-slate-200">
                <tr>
                  <th className="px-4 py-3">Item name</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Current stock</th>
                  <th className="px-4 py-3">Min threshold</th>
                  <th className="px-4 py-3">Max threshold</th>
                  <th className="px-4 py-3">Stock status</th>
                  <th className="px-4 py-3">Last updated</th>
                  <th className="px-4 py-3">PO status</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id} className="border-b border-slate-200 dark:border-slate-800">
                    <td className="px-4 py-4 font-medium">{item.name}</td>
                    <td className="px-4 py-4 text-slate-500 dark:text-slate-400">{item.category ?? '—'}</td>
                    <td className="px-4 py-4">{item.current_stock}</td>
                    <td className="px-4 py-4">{item.min_threshold}</td>
                    <td className="px-4 py-4">{item.max_threshold}</td>
                    <td className="px-4 py-4">{item.status}</td>
                    <td className="px-4 py-4">{item.updated_at}</td>
                    <td className="px-4 py-4">{item.po_status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </>
  );
}

Reports.layout = {
  breadcrumbs: [
    {
      title: 'Reports',
      href: '/reports',
    },
  ],
};
