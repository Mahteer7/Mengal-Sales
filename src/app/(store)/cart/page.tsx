'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Trash2, ArrowLeft } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useToast } from '@/components/ui/Toast';
import { formatPrice } from '@/lib/utils';
import { scaleIn } from '@/lib/animations';

import PageWrapper from '@/components/common/PageWrapper';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalItems, totalPrice } = useCartStore();
  const toast = useToast();

  const [coupon, setCoupon] = useState('');
  const [couponError, setCouponError] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);

  const handleCoupon = () => {
    if (couponApplied) return;
    if (coupon.toUpperCase() === 'MENGAL10') {
      setDiscount(totalPrice() * 0.1);
      setCouponApplied(true);
      setCouponError('');
      toast.success('🎉 10% discount applied!');
    } else {
      setCouponError('Invalid coupon code');
    }
  };

  const finalTotal = totalPrice() - discount + (totalPrice() >= 2000 ? 0 : 200);

  if (items.length === 0) {
    return (
      <PageWrapper>
        <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 py-20">
          <motion.div variants={scaleIn} initial="hidden" animate="visible">
            <ShoppingCart size={80} className="text-gray-200" />
          </motion.div>
          <h2 className="font-heading text-[32px] font-bold text-brand-black">
            Your cart is empty
          </h2>
          <p className="text-brand-gray text-[16px] text-center max-w-sm">
            Looks like you haven&apos;t added anything to your cart yet.
          </p>
          <Link href="/products" className="mt-4">
            <Button variant="primary" size="lg">
              Start Shopping
            </Button>
          </Link>
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <div className="flex items-center gap-3 mt-6 mb-8">
        <h1 className="font-heading text-[32px] font-bold text-brand-black">My Cart</h1>
        <Badge variant="info" label={`${totalItems()} items`} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT COL: Items */}
        <div className="lg:col-span-2">
          <AnimatePresence>
            {items.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="bg-white rounded-xl shadow-card p-5 mb-4 flex gap-4 items-start">
                  <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 bg-gray-50 border border-gray-100">
                    <Image
                      src={item.image || '/placeholder.jpg'}
                      alt={item.name}
                      width={96}
                      height={96}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        {/* Assuming category can be extracted or left generic if not in store. The instructions just say "Category" so we'll omit or use a placeholder if not present. Let's just use the product link. */}
                        <Link href={`/products/${item.slug}`} className="block">
                          <h3 className="font-heading font-semibold text-brand-black text-[16px] line-clamp-2 hover:text-brand-orange transition-colors">
                            {item.name}
                          </h3>
                        </Link>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-gray-400 hover:text-feedback-error transition-colors p-1"
                        aria-label="Remove item"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          className="w-8 h-8 rounded-md border border-gray-200 flex items-center justify-center text-brand-black hover:bg-gray-50 disabled:opacity-40 transition-colors"
                        >
                          -
                        </button>
                        <div className="w-10 text-center font-semibold text-[14px]">
                          {item.quantity}
                        </div>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 rounded-md border border-gray-200 flex items-center justify-center text-brand-black hover:bg-gray-50 transition-colors"
                        >
                          +
                        </button>
                      </div>

                      <motion.span
                        key={item.quantity}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="font-heading font-bold text-[20px] text-brand-orange"
                      >
                        {formatPrice(item.price * item.quantity)}
                      </motion.span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-brand-gray hover:text-brand-orange text-[14px] font-medium mt-4 transition-colors"
          >
            <ArrowLeft size={16} /> Continue Shopping
          </Link>
        </div>

        {/* RIGHT COL: Order Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <div className="bg-white rounded-xl shadow-card p-6">
              <h3 className="font-heading text-[20px] font-bold text-brand-black mb-5">
                Order Summary
              </h3>

              {/* Coupon */}
              <div className="mb-5">
                <div className="flex gap-2 relative">
                  <motion.div
                    animate={couponError ? { x: [0, -8, 8, -8, 8, 0] } : {}}
                    transition={{ duration: 0.4 }}
                    className="flex-1"
                  >
                    <Input
                      placeholder="Coupon code (try MENGAL10)"
                      value={coupon}
                      onChange={(e) => {
                        setCoupon(e.target.value);
                        setCouponError('');
                      }}
                      error={couponError}
                      className="py-2 h-[40px] text-[14px]"
                      disabled={couponApplied}
                    />
                  </motion.div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleCoupon}
                    disabled={couponApplied || !coupon}
                    className="h-[40px] px-4"
                  >
                    Apply
                  </Button>
                </div>
                {couponApplied && (
                  <motion.div
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-feedback-success text-[14px] flex items-center gap-1 mt-2 font-medium"
                  >
                    ✓ MENGAL10 applied — 10% off
                  </motion.div>
                )}
              </div>

              {/* Line Items */}
              <div className="space-y-3">
                <div className="flex justify-between text-[14px]">
                  <span className="text-brand-gray">Subtotal ({totalItems()} items)</span>
                  <span className="text-brand-black font-medium">{formatPrice(totalPrice())}</span>
                </div>

                {totalPrice() >= 2000 ? (
                  <AnimatePresence>
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex justify-between text-[14px]"
                    >
                      <span className="text-feedback-success flex items-center gap-1">
                        🎉 Free shipping applied!
                      </span>
                      <span className="text-feedback-success font-medium">Free</span>
                    </motion.div>
                  </AnimatePresence>
                ) : (
                  <div className="flex justify-between text-[14px]">
                    <span className="text-brand-gray">Shipping</span>
                    <span className="text-brand-black font-medium">₨ 200</span>
                  </div>
                )}

                {discount > 0 && (
                  <AnimatePresence>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex justify-between text-[14px]"
                    >
                      <span className="text-feedback-success">Discount (MENGAL10)</span>
                      <span className="text-feedback-success font-medium">
                        -{formatPrice(discount)}
                      </span>
                    </motion.div>
                  </AnimatePresence>
                )}
              </div>

              <hr className="my-4 border-t border-gray-100" />

              <div className="flex justify-between items-baseline mt-2">
                <span className="font-heading font-bold text-brand-black text-[18px]">Total</span>
                <span className="font-heading font-bold text-[24px] text-brand-orange">
                  {formatPrice(finalTotal)}
                </span>
              </div>

              <Link href="/checkout" className="block mt-6">
                <Button variant="primary" size="xl" fullWidth>
                  Proceed to Checkout
                </Button>
              </Link>

              <div className="mt-4 flex flex-col items-center gap-2">
                <span className="text-[12px] text-brand-gray">Secure payment via</span>
                <div className="flex items-center justify-center gap-2 flex-wrap">
                  {['COD', 'JazzCash', 'EasyPaisa', 'Visa'].map((method) => (
                    <span
                      key={method}
                      className="bg-gray-100 text-brand-gray text-[12px] font-medium px-2 py-0.5 rounded-full"
                    >
                      {method}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
