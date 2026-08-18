'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useWishlistStore } from '@/store/wishlistStore';
import { useHydrated } from '@/hooks/useHydrated';

interface WishlistButtonProps {
  productId: string;
  className?: string;
}

export default function WishlistButton({ productId, className = '' }: WishlistButtonProps) {
  const hydrated = useHydrated();
  const toggle = useWishlistStore((s) => s.toggle);
  const isWishlisted = useWishlistStore((s) => s.isWishlisted);
  const active = hydrated && isWishlisted(productId);

  return (
    <motion.button
      whileTap={{ scale: [1, 1.35, 1] }}
      transition={{ type: 'spring', stiffness: 400, damping: 15 }}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(productId);
      }}
      className={`
        w-8 h-8 rounded-full flex items-center justify-center
        bg-white/80 backdrop-blur-sm
        hover:scale-110 transition-transform
        focus-visible:outline-2 focus-visible:outline-brand-orange
        ${className}
      `}
      aria-label={active ? 'Remove from wishlist' : 'Add to wishlist'}
    >
      <Heart
        className={`w-4 h-4 transition-colors ${
          active ? 'fill-brand-orange text-brand-orange' : 'text-brand-gray'
        }`}
      />
    </motion.button>
  );
}
