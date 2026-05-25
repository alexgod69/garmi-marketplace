'use client';
import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { Product } from '@/types';
import { formatCurrency, discount } from '@/lib/utils';
import { StarRating } from '@/components/ui/StarRating';
import { Badge } from '@/components/ui/Badge';
import { useCartStore } from '@/store/useCartStore';

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);
  const pct = product.comparePrice ? discount(product.price, product.comparePrice) : 0;

  return (
    <div className="group bg-white rounded-xl border border-slate-200 hover:border-orange-300 hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col">
      <Link href={`/products/${product.id}`} className="relative block aspect-square overflow-hidden bg-slate-50">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {pct > 0 && (
          <span className="absolute top-2 left-2 bg-orange-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
            -{pct}%
          </span>
        )}
      </Link>

      <div className="p-4 flex flex-col gap-2 flex-1">
        <Link href={`/vendors/${product.vendorId}`} className="text-xs text-orange-500 font-medium hover:underline">
          {product.vendorName}
        </Link>
        <Link href={`/products/${product.id}`}>
          <h3 className="text-sm font-semibold text-slate-800 line-clamp-2 leading-snug hover:text-orange-600 transition-colors">
            {product.name}
          </h3>
        </Link>
        <StarRating rating={product.rating} count={product.reviewCount} />

        <div className="flex items-center gap-2 mt-auto pt-2">
          <span className="text-base font-bold text-slate-900">{formatCurrency(product.price)}</span>
          {product.comparePrice && (
            <span className="text-sm text-slate-400 line-through">{formatCurrency(product.comparePrice)}</span>
          )}
        </div>

        <button
          onClick={() => addItem(product)}
          className="w-full flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium py-2 rounded-lg transition-colors"
        >
          <ShoppingCart size={15} /> Add to Cart
        </button>
      </div>
    </div>
  );
}
