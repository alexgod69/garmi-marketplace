'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Store, LogIn } from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';
import { Button } from '@/components/ui/Button';

const DEMO_ACCOUNTS = [
  { label: 'Admin', email: 'admin@garmi.in' },
  { label: 'Vendor (Tea House)', email: 'ravi@teahouse.in' },
  { label: 'Vendor (Silk Route)', email: 'priya@silkroute.in' },
  { label: 'Customer', email: 'sneha@customer.in' },
];

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuthStore();
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const result = login(email, 'password');
    if (result.success) {
      router.push('/');
    } else {
      setError(result.error ?? 'Login failed');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 font-bold text-2xl text-slate-900 mb-2">
            <Store className="text-orange-500" size={28} />
            GarmiBazaar
          </Link>
          <p className="text-slate-500 text-sm">Sign in to continue</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
          {/* Demo accounts */}
          <div className="mb-6">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Demo Accounts</p>
            <div className="grid grid-cols-2 gap-2">
              {DEMO_ACCOUNTS.map((acc) => (
                <button
                  key={acc.email}
                  onClick={() => setEmail(acc.email)}
                  className="text-left p-2.5 rounded-lg border border-slate-200 hover:border-orange-300 hover:bg-orange-50 transition-colors text-xs"
                >
                  <span className="font-semibold text-slate-700 block">{acc.label}</span>
                  <span className="text-slate-400 truncate block">{acc.email}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="relative my-5">
            <hr className="border-slate-200" />
            <span className="absolute left-1/2 -translate-x-1/2 -top-2.5 bg-white px-3 text-xs text-slate-400">or enter manually</span>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError(''); }}
                placeholder="you@example.com"
                required
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
              <input
                type="password"
                defaultValue="password"
                placeholder="Any password works (demo)"
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 text-sm"
              />
            </div>
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <Button type="submit" className="w-full" size="lg">
              <LogIn size={18} /> Sign In
            </Button>
          </form>
        </div>

        <p className="text-center text-sm text-slate-500 mt-4">
          Want to sell?{' '}
          <Link href="/vendor/register" className="text-orange-500 hover:underline font-medium">Open a store</Link>
        </p>
      </div>
    </div>
  );
}
