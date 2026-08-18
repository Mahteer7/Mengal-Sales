'use client';

import React, { use, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { formatDateLong } from '@/lib/utils';
import { staggerContainer, staggerItem } from '@/lib/animations';
import { useToast } from '@/components/ui/Toast';
import Button from '@/components/ui/Button';
import PageWrapper from '@/components/common/PageWrapper';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Order Confirmation Page
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

const orderSteps = [
  'Order Placed',
  'Confirmed',
  'Dispatched',
  'Out for Delivery',
  'Delivered',
];

export default function OrderConfirmationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const toast = useToast();

  // Confetti on mount — loaded dynamically to avoid SSR issues
  useEffect(() => {
    let mounted = true;
    import('canvas-confetti').then((m) => {
      if (!mounted) return;
      const confetti = m.default;
      confetti({
        particleCount: 120,
        spread: 80,
        colors: ['#E8591A', '#F5A623', '#22C55E', '#ffffff'],
        origin: { y: 0.4 },
      });
    });
    return () => { mounted = false; };
  }, []);

  const today = new Date();
  const deliveryDate = new Date(today);
  deliveryDate.setDate(today.getDate() + 4);

  const handleCopyOrderId = () => {
    navigator.clipboard.writeText(`ORD-${id}`);
    toast.success('Order ID copied!');
  };

  return (
    <PageWrapper>
      <div className="max-w-2xl mx-auto py-16 px-4 text-center">
        {/* Success Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', bounce: 0.6, duration: 0.8 }}
          className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mx-auto"
        >
          <CheckCircle2 size={48} className="text-feedback-success" />
        </motion.div>

        {/* Content */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            variants={staggerItem}
            className="font-heading text-[32px] md:text-[40px] font-bold text-brand-black mt-6"
          >
            Order Placed Successfully! 🎉
          </motion.h1>

          <motion.p
            variants={staggerItem}
            className="text-[16px] leading-[1.7] text-brand-gray mt-2 max-w-md mx-auto"
          >
            Thank you for shopping with Mengal Sales! Your order has been confirmed
            and will be dispatched within 24 hours.
          </motion.p>

          {/* Order Details Card */}
          <motion.div
            variants={staggerItem}
            className="bg-white rounded-xl shadow-card p-6 mt-8 text-left"
          >
            <h3 className="font-heading font-semibold text-[18px] text-brand-black mb-4">
              Order Details
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-[12px] text-brand-gray uppercase tracking-wider mb-1">
                  Order ID
                </p>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-semibold text-brand-black text-[14px]">
                    ORD-{id}
                  </span>
                  <button
                    onClick={handleCopyOrderId}
                    className="text-[12px] text-brand-orange hover:underline"
                  >
                    Copy
                  </button>
                </div>
              </div>
              <div>
                <p className="text-[12px] text-brand-gray uppercase tracking-wider mb-1">
                  Date
                </p>
                <p className="font-medium text-brand-black text-[14px]">
                  {formatDateLong(today)}
                </p>
              </div>
              <div>
                <p className="text-[12px] text-brand-gray uppercase tracking-wider mb-1">
                  Payment
                </p>
                <p className="font-medium text-brand-black text-[14px]">
                  Cash on Delivery
                </p>
              </div>
              <div>
                <p className="text-[12px] text-brand-gray uppercase tracking-wider mb-1">
                  Est. Delivery
                </p>
                <p className="font-medium text-brand-black text-[14px]">
                  {formatDateLong(deliveryDate)}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Delivery Progress Stepper */}
          <motion.div
            variants={staggerItem}
            className="mt-8 bg-white rounded-xl shadow-card p-6 text-left"
          >
            <h3 className="font-heading font-semibold text-[18px] text-brand-black mb-6">
              Order Status
            </h3>
            <div className="flex items-start">
              {orderSteps.map((step, idx) => {
                const isFirst = idx === 0;
                const isLast = idx === orderSteps.length - 1;
                return (
                  <React.Fragment key={step}>
                    <div className="flex flex-col items-center flex-shrink-0">
                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center ${
                          isFirst
                            ? 'bg-feedback-success text-white'
                            : 'bg-gray-100 text-gray-400'
                        }`}
                      >
                        {isFirst ? (
                          <CheckCircle2 size={18} />
                        ) : (
                          <span className="text-[12px] font-semibold">{idx + 1}</span>
                        )}
                      </div>
                      <p
                        className={`text-[10px] font-medium mt-2 text-center leading-tight max-w-[56px] ${
                          isFirst ? 'text-feedback-success' : 'text-gray-400'
                        }`}
                      >
                        {step}
                      </p>
                    </div>
                    {!isLast && (
                      <div
                        className={`flex-1 h-0.5 self-start mt-4 mx-1 ${
                          isFirst ? 'bg-feedback-success' : 'bg-gray-200'
                        }`}
                      />
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </motion.div>

          {/* What Happens Next */}
          <motion.div
            variants={staggerItem}
            className="mt-8 bg-orange-50 rounded-xl p-6 text-left"
          >
            <h3 className="font-semibold text-brand-black text-[16px] mb-4">
              What happens next?
            </h3>
            <div className="space-y-3">
              {[
                "You'll receive an SMS confirmation on your phone shortly",
                'Your order will be carefully packed within 24 hours',
                'It will be delivered to your doorstep in 3–5 business days',
              ].map((text, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-7 h-7 bg-brand-orange text-white rounded-full flex items-center justify-center text-[12px] font-bold flex-shrink-0">
                    {idx + 1}
                  </div>
                  <p className="text-[14px] leading-[1.6] text-brand-black">{text}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={staggerItem}
            className="flex gap-3 justify-center mt-8 flex-wrap"
          >
            <Link href={`/track?id=${id}`}>
              <Button variant="outline" size="lg">
                Track My Order
              </Button>
            </Link>
            <Link href="/products">
              <Button variant="primary" size="lg">
                Continue Shopping
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </PageWrapper>
  );
}
