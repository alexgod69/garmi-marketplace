import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

export function StarRating({ rating, count, size = 'sm' }: { rating: number; count?: number; size?: 'sm' | 'md' }) {
  const starSize = size === 'sm' ? 14 : 18;
  return (
    <div className="flex items-center gap-1">
      <div className="flex">
        {[1, 2, 3, 4, 5].map((s) => (
          <Star
            key={s}
            size={starSize}
            className={cn(s <= Math.round(rating) ? 'text-amber-400 fill-amber-400' : 'text-slate-200 fill-slate-200')}
          />
        ))}
      </div>
      {count !== undefined && (
        <span className={cn('text-slate-500', size === 'sm' ? 'text-xs' : 'text-sm')}>({count})</span>
      )}
    </div>
  );
}
