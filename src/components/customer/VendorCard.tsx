import Link from 'next/link';
import { Vendor } from '@/types';
import { StarRating } from '@/components/ui/StarRating';
import { Badge } from '@/components/ui/Badge';
import { Package, TrendingUp } from 'lucide-react';

export function VendorCard({ vendor }: { vendor: Vendor }) {
  return (
    <Link href={`/vendors/${vendor.id}`}>
      <div className="group bg-white rounded-xl border border-slate-200 hover:border-orange-300 hover:shadow-md transition-all duration-200 overflow-hidden">
        {/* Banner */}
        <div className="relative h-28 bg-slate-100 overflow-hidden">
          {vendor.banner && (
            <img src={vendor.banner} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <Badge variant="success" className="absolute top-2 right-2">
            {vendor.category}
          </Badge>
        </div>

        <div className="p-4">
          {/* Logo + info */}
          <div className="flex items-start gap-3 -mt-8 mb-3">
            <div className="w-14 h-14 rounded-xl border-2 border-white shadow-md overflow-hidden bg-white flex-shrink-0">
              {vendor.logo
                ? <img src={vendor.logo} alt={vendor.storeName} className="w-full h-full object-cover" />
                : <div className="w-full h-full bg-orange-100 flex items-center justify-center text-orange-500 font-bold text-lg">
                    {vendor.storeName[0]}
                  </div>
              }
            </div>
            <div className="pt-6">
              <h3 className="font-bold text-slate-900 text-sm leading-tight group-hover:text-orange-600 transition-colors">
                {vendor.storeName}
              </h3>
              {vendor.rating > 0 && <StarRating rating={vendor.rating} />}
            </div>
          </div>

          <p className="text-xs text-slate-500 line-clamp-2 mb-3">{vendor.description}</p>

          <div className="flex items-center gap-4 text-xs text-slate-500">
            <span className="flex items-center gap-1"><Package size={12} /> {vendor.totalProducts} products</span>
            <span className="flex items-center gap-1"><TrendingUp size={12} /> {vendor.totalSales} sales</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
