'use client';
import { use } from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ShoppingCart, ArrowLeft, Store } from 'lucide-react';
import { MOCK_PRODUCTS } from '@/lib/data';
import { formatCurrency, discount } from '@/lib/utils';
import { StarRating } from '@/components/ui/StarRating';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useCartStore } from '@/store/useCartStore';

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const product = MOCK_PRODUCTS.find((p) => p.id === id);
  if (!product) notFound();

  const addItem = useCartStore((s) => s.addItem);
  const toggleCart = useCartStore((s) => s.toggleCart);
  const pct = product.comparePrice ? discount(product.price, product.comparePrice) : 0;

  const related = MOCK_PRODUCTS
    .filter((p) => p.vendorId === product.vendorId && p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <Link href="/products" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-orange-500 mb-6">
        <ArrowLeft size={16} /> Back to products
      </Link>

      <div className="grid md:grid-cols-2 gap-10 mb-14">
        {/* Image */}
        <div className="aspect-square rounded-2xl overflow-hidden bg-slate-100">
          <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <Link href={`/vendors/${product.vendorId}`}
            className="inline-flex items-center gap-1.5 text-orange-500 text-sm font-medium hover:underline mb-2">
            <Store size={14} /> {product.vendorName}
          </Link>

          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">{product.name}</h1>

          <div className="flex items-center gap-3 mb-4">
            <StarRating rating={product.rating} count={product.reviewCount} size="md" />
            {product.stock < 20 && product.stock > 0 && (
              <Badge variant="warning">Only {product.stock} left</Badge>
            )}
            {product.stock === 0 && <Badge variant="danger">Out of Stock</Badge>}
          </div>

          <div className="flex items-baseline gap-3 mb-5">
            <span className="text-3xl font-extrabold text-slate-900">{formatCurrency(product.price)}</span>
            {product.comparePrice && (
              <>
                <span className="text-lg text-slate-400 line-through">{formatCurrency(product.comparePrice)}</span>
                <span className="bg-orange-100 text-orange-600 text-sm font-bold px-2 py-0.5 rounded-full">{pct}% OFF</span>
              </>
            )}
          </div>

          <p className="text-slate-600 leading-relaxed mb-6">{product.description}</p>

          <div className="flex flex-wrap gap-2 mb-8">
            {product.tags.map((t) => (
              <span key={t} className="text-xs bg-slate-100 text-slate-500 px-3 py-1 rounded-full">#{t}</span>
            ))}
          </div>

          <div className="flex gap-3 mt-auto">
            <Button
              size="lg"
              onClick={() => { addItem(product); toggleCart(); }}
              disabled={product.stock === 0}
              className="flex-1"
            >
              <ShoppingCart size={18} /> Add to Cart
            </Button>
          </div>
        </div>
      </div>

      {/* Related from same vendor */}
      {related.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-slate-900 mb-5">More from {product.vendorName}</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {related.map((p) => (
              <Link key={p.id} href={`/products/${p.id}`}
                className="flex gap-3 bg-white p-3 rounded-xl border border-slate-200 hover:border-orange-300 transition-colors">
                <img src={p.images[0]} alt={p.name} className="w-16 h-16 rounded-lg object-cover flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-slate-800 line-clamp-2">{p.name}</p>
                  <p className="text-sm font-bold text-orange-600 mt-1">{formatCurrency(p.price)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
