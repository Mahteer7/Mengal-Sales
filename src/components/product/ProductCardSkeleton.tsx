import React from 'react';
import { SkeletonCard } from '@/components/ui/Skeleton';

interface ProductCardSkeletonProps {
  className?: string;
}

export default function ProductCardSkeleton({ className = '' }: ProductCardSkeletonProps) {
  return <SkeletonCard className={className} />;
}
