import React from 'react';
import Badge from '@/components/ui/Badge';

interface StockBadgeProps {
  stock: number;
  className?: string;
}

export default function StockBadge({ stock, className = '' }: StockBadgeProps) {
  if (stock <= 0) return <Badge variant="out-stock" size="sm" className={className} />;
  if (stock <= 5) return <Badge variant="low-stock" size="sm" className={className} />;
  return null;
}
