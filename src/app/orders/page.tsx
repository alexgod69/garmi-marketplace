'use client';
import { useAuthStore } from '@/store/useAuthStore';
import { MOCK_ORDERS } from '@/lib/data';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';
import { Card, CardBody } from '@/components/ui/Card';
import { ShoppingBag } from 'lucide-react';
import Link from 'next/link';

export default function OrdersPage() {
  const { user } = useAuthStore();
  const orders = user ? MOCK_ORDERS.filter((o) => o.customerId === user.id) : [];

  const statusColor: Record<string, 'default' | 'success' | 'warning' | 'info' | 'danger'> = {
    pending: 'warning', confirmed: 'info', shipped: 'info', delivered: 'success', cancelled: 'danger',
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold text-slate-900 mb-8">My Orders</h1>

      {!user ? (
        <div className="text-center py-16">
          <p className="text-slate-500 mb-4">Please sign in to view your orders</p>
          <Link href="/login" className="text-orange-500 font-medium hover:underline">Sign In</Link>
        </div>
      ) : orders.length === 0 ? (
        <div className="text-center py-16 text-slate-400">
          <ShoppingBag size={48} className="mx-auto mb-3 opacity-40" />
          <p>No orders yet. Start shopping!</p>
          <Link href="/products" className="mt-3 inline-block text-orange-500 font-medium hover:underline">Browse Products</Link>
        </div>
      ) : (
        <div className="space-y-5">
          {orders.map((order) => (
            <Card key={order.id}>
              <div className="p-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-mono text-slate-400">#{order.id}</span>
                  <p className="font-semibold text-slate-800 text-sm">{order.vendorName}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-slate-500">{formatDate(order.createdAt)}</span>
                  <Badge variant={statusColor[order.status]}>{order.status}</Badge>
                </div>
              </div>
              <CardBody>
                <div className="space-y-3 mb-4">
                  {order.items.map(({ product, quantity }) => (
                    <div key={product.id} className="flex gap-3">
                      <img src={product.images[0]} alt={product.name} className="w-12 h-12 rounded-lg object-cover" />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-slate-800">{product.name}</p>
                        <p className="text-xs text-slate-400">Qty: {quantity}</p>
                      </div>
                      <span className="text-sm font-bold">{formatCurrency(product.price * quantity)}</span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between text-sm font-bold text-slate-900 pt-3 border-t border-slate-100">
                  <span>Total</span>
                  <span>{formatCurrency(order.total)}</span>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
