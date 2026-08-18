'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Package,
  Search,
  CheckCircle2,
  Truck,
  Circle,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { formatDateLong } from '@/lib/utils';
import { fadeUp } from '@/lib/animations';
import PageWrapper from '@/components/common/PageWrapper';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Order Tracking Page
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

type StepStatus = 'done' | 'current' | 'upcoming';

interface TrackStep {
  title: string;
  subtitle: string;
  time: string | null;
  status: StepStatus;
}

function TrackContent() {
  const searchParams = useSearchParams();
  const prefilledId = searchParams.get('id') || '';

  const [inputVal, setInputVal] = useState(prefilledId);
  const [tracked, setTracked] = useState(false);
  const [loading, setLoading] = useState(false);

  const today = new Date();

  const steps: TrackStep[] = [
    {
      title: 'Order Placed',
      subtitle: 'Your order was received',
      time: formatDateLong(today),
      status: 'done',
    },
    {
      title: 'Order Confirmed',
      subtitle: 'Payment and details verified',
      time: formatDateLong(today),
      status: 'done',
    },
    {
      title: 'Packed & Dispatched',
      subtitle: 'Shipped via Leopards Courier',
      time: null,
      status: 'current',
    },
    {
      title: 'Out for Delivery',
      subtitle: 'Your rider is on the way',
      time: null,
      status: 'upcoming',
    },
    {
      title: 'Delivered',
      subtitle: 'Package delivered successfully',
      time: null,
      status: 'upcoming',
    },
  ];

  const handleTrack = async () => {
    if (!inputVal.trim()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setTracked(true);
  };

  return (
    <PageWrapper>
      {/* Header */}
      <div className="text-center mb-10">
        <Package size={40} className="text-brand-orange mx-auto" />
        <h1 className="font-heading text-[36px] font-bold text-brand-black mt-3">
          Track Your Order
        </h1>
        <p className="text-brand-gray text-[16px] leading-[1.7] mt-2">
          Enter your Order ID or phone number to see the status
        </p>
      </div>

      {/* Search Form */}
      <div className="max-w-2xl mx-auto">
        <div className="flex gap-3">
          <div className="flex-1">
            <Input
              placeholder="Order ID (e.g. ORD-A7X2K9BM) or Phone Number"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              iconPrefix={<Search size={16} />}
              onKeyDown={(e) => e.key === 'Enter' && handleTrack()}
            />
          </div>
          <Button variant="primary" size="lg" loading={loading} onClick={handleTrack}>
            Track Order
          </Button>
        </div>

        {/* Tracking Result */}
        <AnimatePresence>
          {tracked && (
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="mt-8"
            >
              {/* Order Summary Bar */}
              <div className="bg-white rounded-xl shadow-card p-5 mb-6 flex justify-between items-center flex-wrap gap-3">
                <div>
                  <p className="font-semibold text-brand-black text-[16px]">
                    Order {inputVal.startsWith('ORD-') ? inputVal : `ORD-${inputVal}`}
                  </p>
                  <p className="text-[13px] text-brand-gray mt-0.5">
                    Placed {formatDateLong(today)}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[14px] text-brand-gray">3 items · ₨ 4,497</span>
                  <span className="bg-green-100 text-green-700 text-[12px] font-medium px-3 py-1 rounded-full">
                    COD
                  </span>
                </div>
              </div>

              {/* Vertical Timeline */}
              <div className="bg-white rounded-xl shadow-card p-6">
                <h3 className="font-heading font-semibold text-[18px] text-brand-black mb-6">
                  Shipment Status
                </h3>
                <div className="space-y-0">
                  {steps.map((step, idx) => {
                    const isLast = idx === steps.length - 1;
                    return (
                      <div key={step.title} className="flex gap-4">
                        {/* Left: Circle + Line */}
                        <div className="flex flex-col items-center flex-shrink-0">
                          <div className="relative">
                            {step.status === 'done' && (
                              <div className="w-10 h-10 rounded-full bg-feedback-success text-white flex items-center justify-center">
                                <CheckCircle2 size={20} />
                              </div>
                            )}
                            {step.status === 'current' && (
                              <div className="relative w-10 h-10">
                                <div className="absolute inset-0 rounded-full border-2 border-brand-orange opacity-50 animate-pulse" />
                                <div className="w-10 h-10 rounded-full bg-brand-orange text-white flex items-center justify-center relative z-10">
                                  <motion.div
                                    animate={{ x: [0, 4, 0] }}
                                    transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut' }}
                                  >
                                    <Truck size={18} />
                                  </motion.div>
                                </div>
                              </div>
                            )}
                            {step.status === 'upcoming' && (
                              <div className="w-10 h-10 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center">
                                <Circle size={20} />
                              </div>
                            )}
                          </div>
                          {!isLast && (
                            <div
                              className={`w-0.5 flex-1 min-h-[40px] mx-auto mt-1 ${
                                step.status === 'done' || step.status === 'current'
                                  ? 'bg-brand-orange'
                                  : 'bg-gray-200'
                              }`}
                            />
                          )}
                        </div>

                        {/* Right: Content */}
                        <div className={`pb-8 ${isLast ? 'pb-0' : ''} flex-1`}>
                          <p
                            className={`font-semibold text-[15px] ${
                              step.status === 'current'
                                ? 'text-brand-orange'
                                : step.status === 'done'
                                ? 'text-brand-black'
                                : 'text-gray-400'
                            }`}
                          >
                            {step.title}
                          </p>
                          <p className="text-[13px] text-brand-gray mt-0.5">{step.subtitle}</p>
                          {step.time && (
                            <p className="text-[12px] text-brand-gray mt-1">{step.time}</p>
                          )}
                          {step.status === 'current' && (
                            <div className="bg-orange-50 rounded-lg p-3 mt-2">
                              <p className="text-[13px] leading-[1.6] text-brand-black">
                                📦 Your order has been dispatched and is on its way. Expected
                                delivery in 2–3 business days.
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Contact Section */}
              <div className="mt-8 bg-brand-light rounded-xl p-6 text-center">
                <h3 className="font-heading text-[20px] font-semibold text-brand-black">
                  Need help with your order?
                </h3>
                <p className="text-brand-gray text-[14px] mt-1">
                  Our team is ready to assist you
                </p>
                <div className="flex gap-3 justify-center mt-4 flex-wrap">
                  <Button
                    variant="primary"
                    icon={<MessageCircle size={16} />}
                    onClick={() => window.open('https://wa.me/923001234567')}
                  >
                    WhatsApp Us
                  </Button>
                  <Button variant="outline" icon={<Phone size={16} />}>
                    Call Us
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageWrapper>
  );
}

export default function TrackPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <TrackContent />
    </Suspense>
  );
}
