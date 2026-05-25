'use client';
import { useState } from 'react';
import { useAuthStore } from '@/store/useAuthStore';
import { MOCK_PRODUCTS } from '@/lib/data';
import { formatCurrency } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Plus, Pencil, Trash2, Package } from 'lucide-react';

export default function VendorProductsPage() {
  const { vendor } = useAuthStore();
  const products = MOCK_PRODUCTS.filter((p) => p.vendorId === (vendor?.id ?? 'v1'));
  const [search, setSearch] = useState('');

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const statusColor: Record<string, 'default' | 'success' | 'warning' | 'danger'> = {
    active: 'success', draft: 'warning', out_of_stock: 'danger',
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Products</h1>
          <p className="text-slate-500 text-sm">{products.length} products in your store</p>
        </div>
        <Button>
          <Plus size={16} /> Add Product
        </Button>
      </div>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full max-w-sm px-4 py-2.5 border border-slate-200 rounded-xl text-sm mb-6 focus:outline-none focus:ring-2 focus:ring-orange-400"
      />

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              {['Product', 'Category', 'Price', 'Stock', 'Status', 'Actions'].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.length === 0 ? (
              <tr><td colSpan={6} className="text-center py-12 text-slate-400">
                <Package size={32} className="mx-auto mb-2 opacity-40" />
                No products found
              </td></tr>
            ) : (
              filtered.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img src={p.images[0]} alt={p.name} className="w-10 h-10 rounded-lg object-cover" />
                      <div>
                        <p className="font-medium text-slate-800 max-w-[180px] truncate">{p.name}</p>
                        <p className="text-xs text-slate-400">{p.tags.slice(0, 2).join(', ')}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{p.category}</td>
                  <td className="px-4 py-3 font-semibold text-slate-900">{formatCurrency(p.price)}</td>
                  <td className="px-4 py-3">
                    <span className={p.stock < 20 ? 'text-orange-500 font-medium' : 'text-slate-700'}>{p.stock}</span>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={statusColor[p.status]}>{p.status}</Badge>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button className="p-1.5 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors">
                        <Pencil size={15} />
                      </button>
                      <button className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
