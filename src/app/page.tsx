import Link from 'next/link';
import { ArrowRight, ShieldCheck, Truck, Star, Users } from 'lucide-react';
import { MOCK_PRODUCTS, MOCK_VENDORS } from '@/lib/data';
import { ProductCard } from '@/components/customer/ProductCard';
import { VendorCard } from '@/components/customer/VendorCard';

export default function HomePage() {
  const featuredProducts = MOCK_PRODUCTS.slice(0, 4);
  const approvedVendors = MOCK_VENDORS.filter((v) => v.status === 'approved').slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-orange-900 text-white py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block bg-orange-500/20 text-orange-300 text-sm font-medium px-4 py-1.5 rounded-full mb-6 border border-orange-500/30">
            India&apos;s #1 Small Business Marketplace
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
            Shop authentic.<br />
            <span className="text-orange-400">Support small.</span>
          </h1>
          <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Discover handcrafted goods, organic foods, and unique products from India&apos;s finest artisans and small businesses — all in one place.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-xl transition-colors text-lg">
              Shop Now <ArrowRight size={20} />
            </Link>
            <Link href="/vendor/register"
              className="inline-flex items-center gap-2 border border-white/30 hover:bg-white/10 text-white font-semibold px-8 py-4 rounded-xl transition-colors text-lg">
              Start Selling
            </Link>
          </div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="bg-white border-b border-slate-100 py-6">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { icon: <ShieldCheck className="text-green-500" />, label: 'Verified Vendors' },
            { icon: <Truck className="text-blue-500" />, label: 'Pan-India Delivery' },
            { icon: <Star className="text-amber-400" />, label: 'Quality Assured' },
            { icon: <Users className="text-purple-500" />, label: '500+ Small Businesses' },
          ].map(({ icon, label }) => (
            <div key={label} className="flex flex-col items-center gap-2 text-sm text-slate-600 font-medium">
              <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center">{icon}</div>
              {label}
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Featured Products</h2>
            <p className="text-slate-500 mt-1">Hand-picked from our top vendors</p>
          </div>
          <Link href="/products" className="text-orange-500 hover:text-orange-600 font-medium text-sm flex items-center gap-1">
            View all <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {featuredProducts.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Vendor Spotlight */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Vendor Spotlight</h2>
              <p className="text-slate-500 mt-1">Meet the makers behind the products</p>
            </div>
            <Link href="/vendors" className="text-orange-500 hover:text-orange-600 font-medium text-sm flex items-center gap-1">
              All vendors <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {approvedVendors.map((v) => <VendorCard key={v.id} vendor={v} />)}
          </div>
        </div>
      </section>

      {/* CTA – Become a vendor */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl p-10 md:p-14 text-white text-center">
          <h2 className="text-3xl font-extrabold mb-3">Ready to grow your business?</h2>
          <p className="text-orange-100 text-lg mb-8 max-w-xl mx-auto">
            Join 500+ vendors already selling on GarmiBazaar. Set up your store in minutes — no tech skills needed.
          </p>
          <Link href="/vendor/register"
            className="inline-flex items-center gap-2 bg-white text-orange-600 font-bold px-8 py-4 rounded-xl hover:bg-orange-50 transition-colors">
            Open Your Store <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
