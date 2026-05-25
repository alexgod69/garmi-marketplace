import { notFound } from 'next/navigation';
import { MOCK_VENDORS, MOCK_PRODUCTS } from '@/lib/data';
import { ProductCard } from '@/components/customer/ProductCard';
import { StarRating } from '@/components/ui/StarRating';
import { Badge } from '@/components/ui/Badge';
import { MapPin, Phone, Mail, Package, TrendingUp } from 'lucide-react';

export default async function VendorPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const vendor = MOCK_VENDORS.find((v) => v.id === id);
  if (!vendor) notFound();

  const products = MOCK_PRODUCTS.filter((p) => p.vendorId === vendor.id && p.status === 'active');

  return (
    <div>
      {/* Banner */}
      <div className="relative h-48 md:h-64 bg-slate-200 overflow-hidden">
        {vendor.banner && <img src={vendor.banner} alt="" className="w-full h-full object-cover" />}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        {/* Header card */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 -mt-14 relative z-10 mb-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="w-20 h-20 rounded-2xl border-4 border-white shadow-md overflow-hidden bg-white flex-shrink-0">
              {vendor.logo
                ? <img src={vendor.logo} alt={vendor.storeName} className="w-full h-full object-cover" />
                : <div className="w-full h-full bg-orange-100 flex items-center justify-center text-orange-500 font-bold text-2xl">{vendor.storeName[0]}</div>
              }
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-1">
                <h1 className="text-2xl font-bold text-slate-900">{vendor.storeName}</h1>
                <Badge variant="success">{vendor.category}</Badge>
              </div>
              {vendor.rating > 0 && <StarRating rating={vendor.rating} size="md" />}
              <p className="text-slate-600 mt-2 text-sm max-w-2xl">{vendor.description}</p>
            </div>
            <div className="flex flex-col gap-2 text-sm text-slate-500 min-w-[160px]">
              <span className="flex items-center gap-1.5"><Package size={14} /> {vendor.totalProducts} products</span>
              <span className="flex items-center gap-1.5"><TrendingUp size={14} /> {vendor.totalSales} sales</span>
              <span className="flex items-center gap-1.5"><MapPin size={14} /> {vendor.address}</span>
            </div>
          </div>
        </div>

        {/* Products */}
        <h2 className="text-xl font-bold text-slate-900 mb-6">Products ({products.length})</h2>
        {products.length === 0 ? (
          <p className="text-slate-400 py-10 text-center">No active products yet.</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 pb-16">
            {products.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}
