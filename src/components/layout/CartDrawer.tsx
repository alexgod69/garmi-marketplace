'use client';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { formatCurrency } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export function CartDrawer() {
  const { items, isOpen, toggleCart, updateQuantity, removeItem, total } = useCartStore();

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/40 z-50" onClick={toggleCart} />
      <aside className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-200">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <ShoppingBag size={20} className="text-orange-500" /> Your Cart
          </h2>
          <button onClick={toggleCart} className="p-1.5 rounded-lg hover:bg-slate-100">
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-slate-400 gap-3">
              <ShoppingBag size={48} strokeWidth={1} />
              <p className="text-sm">Your cart is empty</p>
              <Button variant="outline" size="sm" onClick={toggleCart}>Continue Shopping</Button>
            </div>
          ) : (
            items.map(({ product, quantity }) => (
              <div key={product.id} className="flex gap-3 p-3 rounded-xl border border-slate-100 hover:border-slate-200 transition-colors">
                <img src={product.images[0]} alt={product.name} className="w-16 h-16 rounded-lg object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 truncate">{product.name}</p>
                  <p className="text-xs text-slate-500 mb-2">{product.vendorName}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 border border-slate-200 rounded-lg">
                      <button onClick={() => updateQuantity(product.id, quantity - 1)} className="p-1 hover:bg-slate-50 rounded-l-lg">
                        <Minus size={14} />
                      </button>
                      <span className="px-2 text-sm font-medium">{quantity}</span>
                      <button onClick={() => updateQuantity(product.id, quantity + 1)} className="p-1 hover:bg-slate-50 rounded-r-lg">
                        <Plus size={14} />
                      </button>
                    </div>
                    <span className="text-sm font-bold text-slate-900">{formatCurrency(product.price * quantity)}</span>
                  </div>
                </div>
                <button onClick={() => removeItem(product.id)} className="p-1 text-slate-400 hover:text-red-500 self-start">
                  <X size={16} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-5 border-t border-slate-200 space-y-3">
            <div className="flex justify-between text-sm text-slate-600">
              <span>Subtotal</span>
              <span className="font-bold text-slate-900 text-base">{formatCurrency(total())}</span>
            </div>
            <p className="text-xs text-slate-400">Shipping calculated at checkout</p>
            <Link href="/checkout" onClick={toggleCart}>
              <Button className="w-full" size="lg">Proceed to Checkout</Button>
            </Link>
          </div>
        )}
      </aside>
    </>
  );
}
