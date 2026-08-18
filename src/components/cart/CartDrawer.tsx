'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useHydrated } from '@/hooks/useHydrated';
import Link from 'next/link';
import { formatPrice } from '@/lib/utils';

export default function CartDrawer() {
  const hydrated = useHydrated();
  const { items, isOpen, toggleDrawer, closeDrawer, updateQuantity, removeItem, totalPrice } = useCartStore();
  const total = hydrated ? totalPrice() : 0;

  if (!hydrated) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
            onClick={() => closeDrawer()}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white z-50 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-mengal-border">
              <div className="flex items-center gap-2">
                <ShoppingBag size={20} className="text-mengal-orange" />
                <h3 className="font-heading font-bold text-lg">Your Cart</h3>
                <span className="text-xs text-mengal-text-secondary">({items.length} items)</span>
              </div>
              <button onClick={() => closeDrawer()} className="p-1.5 rounded-full hover:bg-gray-100 transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingBag size={48} className="text-gray-300 mb-4" />
                  <p className="text-mengal-text-secondary font-medium mb-2">Your cart is empty</p>
                  <p className="text-sm text-gray-400 mb-6">Add some products to get started!</p>
                  <Link
                    href="/products"
                    onClick={() => closeDrawer()}
                    className="px-6 py-2.5 bg-mengal-orange text-white rounded-xl font-semibold text-sm hover:bg-mengal-orange-dark transition-colors"
                  >
                    Browse Products
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <motion.div
                      key={item.productId}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 50 }}
                      className="flex gap-4 p-3 rounded-xl bg-gray-50"
                    >
                      <div className="w-20 h-20 rounded-lg bg-gray-200 overflow-hidden shrink-0 flex items-center justify-center">
                        <ShoppingBag size={24} className="text-gray-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold truncate">{item.name}</h4>
                        <p className="text-xs text-mengal-text-secondary mt-0.5">
                          {formatPrice(item.price)}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-2 bg-white rounded-lg border border-mengal-border">
                            <button
                              onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                              className="p-1.5 hover:text-mengal-orange transition-colors"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="text-sm font-semibold w-6 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                              className="p-1.5 hover:text-mengal-orange transition-colors"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                          <button
                            onClick={() => removeItem(item.productId)}
                            className="p-1.5 text-gray-400 hover:text-red-500 transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-mengal-border px-6 py-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-mengal-text-secondary text-sm">Subtotal</span>
                  <span className="font-heading font-bold text-lg">{formatPrice(total)}</span>
                </div>
                <p className="text-xs text-mengal-text-secondary">Shipping calculated at checkout · COD Available</p>
                <Link
                  href="/checkout"
                  onClick={() => closeDrawer()}
                  className="block w-full text-center py-3.5 bg-mengal-orange text-white rounded-xl font-semibold text-sm hover:bg-mengal-orange-dark transition-colors shadow-[var(--shadow-orange)]"
                >
                  Proceed to Checkout — {formatPrice(total)}
                </Link>
                <Link
                  href="/cart"
                  onClick={() => closeDrawer()}
                  className="block w-full text-center py-3 border-2 border-mengal-border rounded-xl font-semibold text-sm text-mengal-dark hover:border-mengal-orange hover:text-mengal-orange transition-all"
                >
                  View Full Cart
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
