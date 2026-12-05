import { discountedPrice } from '@/lib/discounts';
import { formatPrice } from '@/lib/boxes';

export function BoxPrice({ price, discountPercent, className = '' }: { price: number; discountPercent: number; className?: string }) {
  if (discountPercent <= 0) return <span className={`text-primary font-medium ${className}`}>{formatPrice(price)}</span>;
  return <span className={`flex flex-wrap items-center gap-2 ${className}`}>
    <span className="text-sm text-muted-foreground line-through">{formatPrice(price)}</span>
    <span className="font-medium text-primary">{formatPrice(discountedPrice(price, discountPercent))}</span>
    <span className="rounded-full bg-secondary px-2 py-0.5 text-xs text-secondary-foreground">−{discountPercent}%</span>
  </span>;
}
