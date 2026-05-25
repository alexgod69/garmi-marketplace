'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Store, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function VendorRegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: '', email: '', phone: '', storeName: '', category: '', description: '', address: '',
  });

  const CATEGORIES = ['Food & Beverages', 'Fashion & Textiles', 'Arts & Crafts', 'Home Décor', 'Health & Wellness', 'Electronics', 'Books & Stationery', 'Other'];

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) setStep(step + 1);
    else { router.push('/login'); }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-orange-100 rounded-2xl mb-3">
            <Store className="text-orange-500" size={28} />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Open your store</h1>
          <p className="text-slate-500 text-sm mt-1">Join 500+ vendors selling on GarmiBazaar</p>
        </div>

        {/* Step indicator */}
        <div className="flex items-center gap-2 mb-8">
          {['Account', 'Store Details', 'Done'].map((label, i) => {
            const n = i + 1;
            return (
              <div key={label} className="flex-1 flex flex-col items-center gap-1">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  n < step ? 'bg-green-500 text-white' : n === step ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-400'
                }`}>
                  {n < step ? <CheckCircle size={16} /> : n}
                </div>
                <span className={`text-xs ${n === step ? 'text-orange-500 font-medium' : 'text-slate-400'}`}>{label}</span>
                {i < 2 && <div className={`absolute h-0.5 w-16 ${n < step ? 'bg-green-400' : 'bg-slate-200'}`} style={{ marginLeft: '2.5rem', marginTop: '-1.2rem' }} />}
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
          <form onSubmit={handleNext} className="space-y-4">
            {step === 1 && (
              <>
                <h2 className="font-bold text-slate-800 mb-2">Your Account</h2>
                {[
                  { key: 'name', label: 'Full Name', type: 'text' },
                  { key: 'email', label: 'Email Address', type: 'email' },
                  { key: 'phone', label: 'Phone Number', type: 'tel' },
                ].map(({ key, label, type }) => (
                  <div key={key}>
                    <label className="block text-sm font-medium text-slate-700 mb-1">{label}</label>
                    <input type={type} required
                      value={form[key as keyof typeof form]}
                      onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                    />
                  </div>
                ))}
              </>
            )}

            {step === 2 && (
              <>
                <h2 className="font-bold text-slate-800 mb-2">Store Details</h2>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Store Name</label>
                  <input type="text" required
                    value={form.storeName}
                    onChange={(e) => setForm({ ...form, storeName: e.target.value })}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
                  <select required value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 bg-white">
                    <option value="">Select a category</option>
                    {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Store Description</label>
                  <textarea required rows={3}
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    placeholder="Tell customers what makes your store special..."
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 resize-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Business Address</label>
                  <input type="text" required
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                  />
                </div>
              </>
            )}

            {step === 3 && (
              <div className="text-center py-4">
                <CheckCircle size={48} className="text-green-500 mx-auto mb-3" />
                <h2 className="text-xl font-bold text-slate-900 mb-2">Application Submitted!</h2>
                <p className="text-slate-500 text-sm">
                  Your vendor application is under review. We&apos;ll approve it within 24 hours. In the meantime, sign in to explore your dashboard.
                </p>
              </div>
            )}

            <Button type="submit" size="lg" className="w-full mt-2">
              {step === 2 ? 'Submit Application' : step === 3 ? 'Go to Sign In' : 'Continue'}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
