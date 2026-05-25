'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuthStore } from '@/store/useAuthStore';
import { MOCK_VENDORS, MOCK_PRODUCTS, MOCK_ORDERS, MOCK_USERS } from '@/lib/data';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Card, CardBody } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Store, Package, ShoppingBag, Users, CheckCircle, XCircle } from 'lucide-react';

export default function AdminPage() {
  const { user } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!user || user.role !== 'admin') router.push('/login');
  }, [user, router]);

  if (!user || user.role !== 'admin') return null;

  const pendingVendors = MOCK_VENDORS.filter((v) => v.status === 'pending');
  const totalRevenue = MOCK_ORDERS.reduce((s, o) => s + o.total, 0);

  const stats = [
    { label: 'Total Vendors', value: MOCK_VENDORS.length, icon: <Store className="text-orange-500" />, color: 'bg-orange-50' },
    { label: 'Total Products', value: MOCK_PRODUCTS.length, icon: <Package className="text-blue-500" />, color: 'bg-blue-50' },
    { label: 'Total Orders', value: MOCK_ORDERS.length, icon: <ShoppingBag className="text-green-500" />, color: 'bg-green-50' },
    { label: 'Platform Users', value: MOCK_USERS.length, icon: <Users className="text-purple-500" />, color: 'bg-purple-50' },
  ];

  const statusColor: Record<string, 'success' | 'warning' | 'danger'> = {
    approved: 'success', pending: 'warning', suspended: 'danger',
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Admin Panel</h1>
        <p className="text-slate-500 text-sm mt-0.5">Platform overview and management</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        {stats.map(({ label, value, icon, color }) => (
          <Card key={label}>
            <CardBody className="flex items-center gap-4">
              <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center`}>{icon}</div>
              <div>
                <p className="text-2xl font-extrabold text-slate-900">{value}</p>
                <p className="text-xs text-slate-500">{label}</p>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Pending vendor approvals */}
        <Card>
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <h2 className="font-bold text-slate-800">Pending Vendor Approvals</h2>
            <Badge variant="warning">{pendingVendors.length} pending</Badge>
          </div>
          <CardBody className="space-y-3">
            {pendingVendors.length === 0 ? (
              <p className="text-slate-400 text-sm text-center py-4">All vendors approved</p>
            ) : (
              pendingVendors.map((v) => (
                <div key={v.id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                  <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-orange-500 font-bold flex-shrink-0">
                    {v.storeName[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-800 truncate">{v.storeName}</p>
                    <p className="text-xs text-slate-500">{v.category} · {formatDate(v.joinedAt)}</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-1.5 bg-green-100 hover:bg-green-200 text-green-600 rounded-lg transition-colors">
                      <CheckCircle size={16} />
                    </button>
                    <button className="p-1.5 bg-red-100 hover:bg-red-200 text-red-600 rounded-lg transition-colors">
                      <XCircle size={16} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </CardBody>
        </Card>

        {/* All vendors */}
        <Card>
          <div className="p-5 border-b border-slate-100">
            <h2 className="font-bold text-slate-800">All Vendors</h2>
          </div>
          <CardBody className="divide-y divide-slate-100">
            {MOCK_VENDORS.map((v) => (
              <div key={v.id} className="flex items-center gap-3 py-3">
                <div className="w-9 h-9 rounded-lg bg-orange-100 flex items-center justify-center text-orange-500 font-bold text-sm flex-shrink-0">
                  {v.storeName[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 truncate">{v.storeName}</p>
                  <p className="text-xs text-slate-400">{v.totalProducts} products · {v.totalSales} sales</p>
                </div>
                <Badge variant={statusColor[v.status]}>{v.status}</Badge>
              </div>
            ))}
          </CardBody>
        </Card>

        {/* Recent orders */}
        <Card className="lg:col-span-2">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <h2 className="font-bold text-slate-800">All Orders</h2>
            <span className="text-sm font-bold text-slate-900">Total: {formatCurrency(totalRevenue)}</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50">
                <tr>
                  {['Order ID', 'Customer', 'Vendor', 'Items', 'Total', 'Status', 'Date'].map((h) => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {MOCK_ORDERS.map((o) => (
                  <tr key={o.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-mono text-xs text-slate-500">#{o.id}</td>
                    <td className="px-4 py-3 font-medium text-slate-800">{o.customerName}</td>
                    <td className="px-4 py-3 text-slate-600">{o.vendorName}</td>
                    <td className="px-4 py-3 text-slate-600">{o.items.length} items</td>
                    <td className="px-4 py-3 font-bold text-slate-900">{formatCurrency(o.total)}</td>
                    <td className="px-4 py-3">
                      <Badge variant={o.status === 'delivered' ? 'success' : o.status === 'cancelled' ? 'danger' : 'info'}>
                        {o.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-slate-500 whitespace-nowrap">{formatDate(o.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
