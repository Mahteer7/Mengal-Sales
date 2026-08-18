'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { fadeUp } from '@/lib/animations';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   SECTION 10 — Newsletter
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const toast = useToast();

  const handleSubscribe = async () => {
    if (!email || submitted) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
    toast.success('🎉 Subscribed! Check your inbox.');
  };

  return (
    <section className="bg-gradient-to-br from-brand-black to-gray-900 py-16">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-xl mx-auto px-4 text-center"
      >
        <Mail size={40} className="text-brand-orange mx-auto mb-4" />

        <h2 className="font-heading text-[32px] leading-[1.25] text-white font-bold">
          Get Exclusive Deals
        </h2>

        <p className="text-gray-400 text-[16px] leading-[1.7] mt-3 max-w-md mx-auto">
          Subscribe and be the first to know about flash sales, new arrivals,
          and exclusive member-only discounts.
        </p>

        {/* Email form */}
        <div className="mt-8 flex max-w-md mx-auto">
          <Input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-r-none border-r-0 flex-1 py-3.5"
          />
          <Button
            variant="primary"
            className="rounded-l-none px-8"
            loading={loading}
            onClick={handleSubscribe}
          >
            {submitted ? '✓ Subscribed!' : 'Subscribe'}
          </Button>
        </div>

        <p className="text-gray-500 text-[12px] leading-[1.5] mt-3">
          No spam, ever. Unsubscribe anytime.
        </p>
      </motion.div>
    </section>
  );
}
