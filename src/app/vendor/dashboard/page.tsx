'use client';
import { useAuthStore } from '@/store/useAuthStore';
import { MOCK_PRODUCTS, MOCK_ORDERS } from '@/lib/data';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Card, CardBody } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Package, ShoppingBag, TrendingUp, Star } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function VendorDashboardPage() {
  const { user, vendor } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!user || user.role === 'customer') router.push('/login');
  }, [user, router]);

  if (!user) return null;

  const myProducts = MOCK_PRODUCTS.filter((p) => p.vendorId === (vendor?.id ?? 'v1'));
  const myOrders = MOCK_ORDERS.filter((o) => o.vendorId === (vendor?.id ?? 'v1'));
  const revenue = myOrders.reduce((s, o) => s + o.total, 0);

  const stats = [
    { label: 'Total Revenue', value: formatCurrency(revenue), icon: <TrendingUp className="text-green-500" />, color: 'bg-green-50' },
    { label: 'Total Orders', value: myOrders.length, icon: <ShoppingBag className="text-blue-500" />, color: 'bg-blue-50' },
    { label: 'Products Listed', value: myProducts.length, icon: <Package className="text-orange-500" />, color: 'bg-orange-50' },
    { label: 'Store Rating', value: vendor?.rating ? `${vendor.rating} / 5` : 'N/A', icon: <Star className="text-amber-400" />, color: 'bg-amber-50' },
  ];

  const statusColor: Record<string, 'default' | 'success' | 'warning' | 'info' | 'danger'> = {
    pending: 'warning', confirmed: 'info', shipped: 'info', delivered: 'success', cancelled: 'danger',
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Vendor Dashboard</h1>
          <p className="text-slate-500 text-sm mt-0.5">Welcome back, {user.name}</p>
        </div>
        <div className="flex gap-3">
          <Link href="/vendor/products" className="inline-flex items-center gap-1.5 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium rounded-lg transition-colors">
            <Package size={15} /> Manage Products
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        {stats.map(({ label, value, icon, color }) => (
          <Card key={label}>
            <CardBody className="flex items-center gap-4">
              <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center flex-shrink-0`}>{icon}</div>
              <div>
                <p className="text-2xl font-extrabold text-slate-900">{value}</p>
                <p className="text-xs text-slate-500">{label}</p>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Recent orders */}
        <Card>
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <h2 className="font-bold text-slate-800">Recent Orders</h2>
            <Link href="/vendor/orders" className="text-xs text-orange-500 hover:underline">View all</Link>
          </div>
          <CardBody className="divide-y divide-slate-100">
            {myOrders.length === 0
              ? <p className="text-slate-400 text-sm text-center py-6">No orders yet</p>
              : myOrders.map((o) => (
                <div key={o.id} className="flex items-center justify-between py-3">
                  <div>
                    <p className="text-sm font-medium text-slate-800">#{o.id}</p>
                    <p className="text-xs text-slate-400">{o.customerName} · {formatDate(o.createdAt)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-slate-900">{formatCurrency(o.total)}</span>
                    <Badge variant={statusColor[o.status]}>{o.status}</Badge>
                  </div>
                </div>
              ))
            }
          </CardBody>
        </Card>

        {/* Products overview */}
        <Card>
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <h2 className="font-bold text-slate-800">Your Products</h2>
            <Link href="/vendor/products" className="text-xs text-orange-500 hover:underline">Manage</Link>
          </div>
          <CardBody className="divide-y divide-slate-100">
            {myProducts.slice(0, 5).map((p) => (
              <div key={p.id} className="flex items-center gap-3 py-3">
                <img src={p.images[0]} alt={p.name} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 truncate">{p.name}</p>
                  <p className="text-xs text-slate-400">Stock: {p.stock}</p>
                </div>
                <span className="text-sm font-bold text-slate-900">{formatCurrency(p.price)}</span>
                <Badge variant={p.status === 'active' ? 'success' : 'warning'}>{p.status}</Badge>
              </div>
            ))}
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
