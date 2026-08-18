import React from 'react';
import { formatPrice } from '@/lib/utils';

interface PriceBadgeProps {
  price: number;
  salePrice?: number;
  size?: 'sm' | 'md';
  className?: string;
}

export default function PriceBadge({ price, salePrice, size = 'sm', className = '' }: PriceBadgeProps) {
  const mainClass = size === 'md' ? 'text-[24px] font-bold' : 'text-[18px] font-bold';
  const discount = salePrice ? Math.round(((price - salePrice) / price) * 100) : 0;

  return (
    <div className={`flex items-center gap-2 flex-wrap ${className}`}>
      {salePrice ? (
        <>
          <span className={`text-brand-orange font-heading leading-none ${mainClass}`}>
            {formatPrice(salePrice)}
          </span>
          <span className="text-brand-gray line-through text-sm">
            {formatPrice(price)}
          </span>
          <span className="inline-flex items-center px-1.5 py-0.5 rounded-full bg-brand-orange/10 text-brand-orange text-[11px] font-semibold">
            -{discount}%
          </span>
        </>
      ) : (
        <span className={`text-brand-black font-heading leading-none ${mainClass}`}>
          {formatPrice(price)}
        </span>
      )}
    </div>
  );
}
