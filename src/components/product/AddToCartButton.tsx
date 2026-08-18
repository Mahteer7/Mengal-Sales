'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Check } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useToast } from '@/components/ui/Toast';

interface AddToCartButtonProps {
  productId: string;
  name: string;
  price: number;
  image: string;
  slug: string;
  disabled?: boolean;
  fullWidth?: boolean;
  className?: string;
}

type BtnState = 'idle' | 'loading' | 'success';

export default function AddToCartButton({
  productId, name, price, image, slug,
  disabled = false, fullWidth = true, className = '',
}: AddToCartButtonProps) {
  const [state, setState] = useState<BtnState>('idle');
  const addItem = useCartStore((s) => s.addItem);
  const toast = useToast();

  const handleClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (state !== 'idle' || disabled) return;

    setState('loading');

    // Simulate slight delay for UX feel
    await new Promise((r) => setTimeout(r, 400));

    addItem({ productId, name, price, image, slug });
    toast.success(`${name} added to cart`, {
      label: 'View Cart',
      onClick: () => useCartStore.getState().openDrawer(),
    });

    setState('success');
    setTimeout(() => setState('idle'), 1500);
  };

  return (
    <button
      onClick={handleClick}
      disabled={disabled || state !== 'idle'}
      className={`
        inline-flex items-center justify-center gap-2
        font-heading font-semibold text-[14px]
        px-5 py-2.5 rounded-btn
        transition-all cursor-pointer
        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange
        ${state === 'success'
          ? 'bg-feedback-success text-white'
          : 'bg-brand-orange text-white hover:bg-[#D14E16] shadow-orange hover:shadow-orange-lg active:scale-[0.97]'
        }
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      style={{ transitionDuration: 'var(--dur-base)', transitionTimingFunction: 'var(--ease-out)' }}
    >
      <AnimatePresence mode="wait">
        {state === 'idle' && (
          <motion.span
            key="idle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="inline-flex items-center gap-2"
          >
            <ShoppingCart className="w-4 h-4" /> Add to Cart
          </motion.span>
        )}
        {state === 'loading' && (
          <motion.span
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="inline-flex items-center gap-2"
          >
            <span className="animate-spin border-2 border-white/30 border-t-white rounded-full w-4 h-4" />
            Adding...
          </motion.span>
        )}
        {state === 'success' && (
          <motion.span
            key="success"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ type: 'spring', bounce: 0.5 }}
            className="inline-flex items-center gap-2"
          >
            <Check className="w-4 h-4" /> Added!
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
