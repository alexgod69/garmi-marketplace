'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/useCartStore';
import { formatCurrency } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { CheckCircle } from 'lucide-react';

export default function CheckoutPage() {
  const { items, total, clearCart } = useCartStore();
  const router = useRouter();
  const [placed, setPlaced] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', street: '', city: '', state: '', zip: '', payment: 'upi' });

  if (items.length === 0 && !placed) {
    router.push('/products');
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPlaced(true);
    clearCart();
  };

  if (placed) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
        <CheckCircle size={64} className="text-green-500 mb-4" />
        <h1 className="text-2xl font-bold text-slate-900 mb-2">Order Placed!</h1>
        <p className="text-slate-500 mb-6 max-w-sm">
          Thank you for supporting small businesses. You'll receive a confirmation email shortly.
        </p>
        <Button onClick={() => router.push('/')}>Continue Shopping</Button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold text-slate-900 mb-8">Checkout</h1>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Form */}
        <form onSubmit={handleSubmit} className="md:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="font-bold text-slate-800 mb-4">Contact Information</h2>
            <div className="grid grid-cols-2 gap-4">
              {[
                { key: 'name', label: 'Full Name', colSpan: 'col-span-2' },
                { key: 'email', label: 'Email', type: 'email' },
                { key: 'phone', label: 'Phone' },
              ].map(({ key, label, type, colSpan }) => (
                <div key={key} className={colSpan ?? ''}>
                  <label className="block text-sm font-medium text-slate-700 mb-1">{label}</label>
                  <input type={type ?? 'text'} required
                    value={form[key as keyof typeof form]}
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="font-bold text-slate-800 mb-4">Shipping Address</h2>
            <div className="space-y-3">
              {[
                { key: 'street', label: 'Street Address' },
                { key: 'city', label: 'City' },
                { key: 'state', label: 'State' },
                { key: 'zip', label: 'PIN Code' },
              ].map(({ key, label }) => (
                <div key={key}>
                  <label className="block text-sm font-medium text-slate-700 mb-1">{label}</label>
                  <input required
                    value={form[key as keyof typeof form]}
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="font-bold text-slate-800 mb-4">Payment Method</h2>
            <div className="grid grid-cols-3 gap-3">
              {[
                { value: 'upi', label: 'UPI' },
                { value: 'card', label: 'Credit/Debit Card' },
                { value: 'cod', label: 'Cash on Delivery' },
              ].map(({ value, label }) => (
                <label key={value}
                  className={`flex flex-col items-center gap-2 p-3 rounded-xl border cursor-pointer transition-colors ${
                    form.payment === value ? 'border-orange-500 bg-orange-50' : 'border-slate-200 hover:border-slate-300'
                  }`}>
                  <input type="radio" name="payment" value={value}
                    checked={form.payment === value}
                    onChange={() => setForm({ ...form, payment: value })}
                    className="sr-only"
                  />
                  <span className="text-sm font-medium text-slate-700">{label}</span>
                </label>
              ))}
            </div>
          </div>

          <Button type="submit" size="lg" className="w-full">
            Place Order — {formatCurrency(total())}
          </Button>
        </form>

        {/* Order summary */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 h-fit sticky top-20">
          <h2 className="font-bold text-slate-800 mb-4">Order Summary</h2>
          <div className="space-y-3 mb-4">
            {items.map(({ product, quantity }) => (
              <div key={product.id} className="flex gap-2 text-sm">
                <img src={product.images[0]} alt={product.name} className="w-10 h-10 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-slate-700 truncate">{product.name}</p>
                  <p className="text-slate-400 text-xs">×{quantity}</p>
                </div>
                <span className="font-semibold text-slate-900">{formatCurrency(product.price * quantity)}</span>
              </div>
            ))}
          </div>
          <hr className="border-slate-100 my-3" />
          <div className="flex justify-between text-sm text-slate-500 mb-1">
            <span>Subtotal</span><span>{formatCurrency(total())}</span>
          </div>
          <div className="flex justify-between text-sm text-slate-500 mb-3">
            <span>Shipping</span><span className="text-green-600">FREE</span>
          </div>
          <div className="flex justify-between font-bold text-slate-900">
            <span>Total</span><span>{formatCurrency(total())}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
