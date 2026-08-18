'use client';

import React, { useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, ShoppingBag, Trash2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useCartStore } from '@/store/cartStore';
import { useHydrated } from '@/hooks/useHydrated';
import Button from '@/components/ui/Button';
import { formatPrice } from '@/lib/utils';

export default function CartDrawer() {
  const hydrated = useHydrated();
  const isOpen = useCartStore((s) => s.isOpen);
  const closeDrawer = useCartStore((s) => s.closeDrawer);
  const items = useCartStore((s) => s.items);
  const removeItem = useCartStore((s) => s.removeItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const totalPrice = useCartStore((s) => s.totalPrice);
  const totalItems = useCartStore((s) => s.totalItems);

  const itemCount = hydrated ? totalItems() : 0;
  const subtotal = hydrated ? totalPrice() : 0;
  const cartItems = hydrated ? items : [];

  // Close on Escape
  const handleEsc = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') closeDrawer();
  }, [closeDrawer]);

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [isOpen, handleEsc]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black z-[70]"
            onClick={closeDrawer}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white z-[71] flex flex-col shadow-card-hover"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-brand-gray/10">
              <h2 className="font-heading font-semibold text-[18px] text-brand-black">
                My Cart ({itemCount} {itemCount === 1 ? 'item' : 'items'})
              </h2>
              <button
                onClick={closeDrawer}
                className="p-1.5 text-brand-gray hover:text-brand-black transition-colors rounded-md hover:bg-gray-100"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            {cartItems.length === 0 ? (
              /* Empty state */
              <div className="flex-1 flex flex-col items-center justify-center gap-4 px-6">
                <div className="w-20 h-20 rounded-full bg-brand-gray/5 flex items-center justify-center">
                  <ShoppingBag className="w-10 h-10 text-brand-gray/40" />
                </div>
                <h3 className="font-heading font-semibold text-[18px] text-brand-black">Your cart is empty</h3>
                <p className="text-[14px] text-brand-gray text-center">Discover our products and add items to your cart</p>
                <Button variant="primary" size="md" onClick={closeDrawer}>
                  <Link href="/products">Discover Products</Link>
                </Button>
              </div>
            ) : (
              <>
                {/* Items list */}
                <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex gap-3">
                      {/* Image */}
                      <div className="w-16 h-16 rounded-md overflow-hidden bg-gray-100 shrink-0 relative">
                        <Image
                          src={item.image || '/placeholder.jpg'}
                          alt={item.name}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>

                      {/* Details */}
                      <div className="flex-1 min-w-0">
                        <p className="text-[14px] font-medium text-brand-black truncate">{item.name}</p>
                        <p className="text-[14px] font-semibold text-brand-orange mt-0.5">
                          {formatPrice(item.price)}
                        </p>

                        {/* Quantity stepper */}
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                            className="w-7 h-7 rounded border border-brand-gray/20 flex items-center justify-center text-brand-gray hover:text-brand-black hover:border-brand-gray/40 transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-[14px] font-semibold text-brand-black w-6 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                            className="w-7 h-7 rounded border border-brand-gray/20 flex items-center justify-center text-brand-gray hover:text-brand-black hover:border-brand-gray/40 transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Remove */}
                      <button
                        onClick={() => removeItem(item.productId)}
                        className="p-1.5 text-brand-gray/50 hover:text-feedback-error transition-colors self-start"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div className="border-t border-brand-gray/10 px-5 py-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[14px] text-brand-gray">Subtotal</span>
                    <span className="text-[18px] font-bold text-brand-black font-heading">
                      {formatPrice(subtotal)}
                    </span>
                  </div>
                  <div className="h-px bg-brand-gray/10" />
                  <Link href="/checkout" onClick={closeDrawer}>
                    <Button variant="primary" size="xl" fullWidth>
                      Proceed to Checkout
                    </Button>
                  </Link>
                  <button
                    onClick={closeDrawer}
                    className="w-full text-center text-[14px] font-medium text-brand-gray hover:text-brand-orange transition-colors py-2"
                  >
                    Continue Shopping
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
