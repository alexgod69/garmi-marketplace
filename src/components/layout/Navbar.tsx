'use client';
import Link from 'next/link';
import { ShoppingCart, Store, User, ChevronDown, LogOut, LayoutDashboard } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { useAuthStore } from '@/store/useAuthStore';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

export function Navbar() {
  const { itemCount, toggleCart } = useCartStore();
  const { user, logout } = useAuthStore();
  const count = itemCount();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-slate-900">
          <Store className="text-orange-500" size={24} />
          <span>Garmi<span className="text-orange-500">Bazaar</span></span>
        </Link>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          <Link href="/products" className="hover:text-orange-500 transition-colors">Products</Link>
          <Link href="/vendors" className="hover:text-orange-500 transition-colors">Vendors</Link>
          <Link href="/vendor/dashboard" className="hover:text-orange-500 transition-colors">Sell</Link>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          {/* Cart */}
          <button
            onClick={toggleCart}
            className="relative p-2 rounded-lg hover:bg-slate-100 transition-colors"
            aria-label="Open cart"
          >
            <ShoppingCart size={20} className="text-slate-700" />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {count}
              </span>
            )}
          </button>

          {/* Auth */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setMenuOpen((v) => !v)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-slate-100 transition-colors text-sm font-medium text-slate-700"
              >
                <User size={18} />
                <span className="hidden sm:block">{user.name.split(' ')[0]}</span>
                <ChevronDown size={14} />
              </button>
              {menuOpen && (
                <div className="absolute right-0 mt-1 w-48 bg-white rounded-xl border border-slate-200 shadow-lg py-1 z-50">
                  {user.role === 'vendor' && (
                    <Link href="/vendor/dashboard" onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">
                      <LayoutDashboard size={15} /> Vendor Dashboard
                    </Link>
                  )}
                  {user.role === 'admin' && (
                    <Link href="/admin" onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">
                      <LayoutDashboard size={15} /> Admin Panel
                    </Link>
                  )}
                  <Link href="/orders" onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">
                    <ShoppingCart size={15} /> My Orders
                  </Link>
                  <hr className="my-1 border-slate-100" />
                  <button
                    onClick={() => { logout(); setMenuOpen(false); }}
                    className="flex w-full items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                  >
                    <LogOut size={15} /> Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link href="/login">
              <Button size="sm">Sign In</Button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
