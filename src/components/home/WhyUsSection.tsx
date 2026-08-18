'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Truck,
  Wallet,
  RotateCcw,
  ShieldCheck,
  Headphones,
  Package,
} from 'lucide-react';
import { scaleIn } from '@/lib/animations';
import SectionHeading from '@/components/common/SectionHeading';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   SECTION 6 — Why Mengal Sales
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

const features = [
  {
    icon: Truck,
    title: 'Nationwide Delivery',
    desc: 'We deliver to all major cities across Pakistan in 3–5 days',
  },
  {
    icon: Wallet,
    title: 'Cash on Delivery',
    desc: 'Pay when your order arrives. No advance payment required',
  },
  {
    icon: RotateCcw,
    title: 'Easy Returns',
    desc: 'Not satisfied? Return within 7 days, no questions asked',
  },
  {
    icon: ShieldCheck,
    title: '100% Genuine',
    desc: 'Every product is quality checked before dispatch',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    desc: 'WhatsApp us anytime. Our team is always ready to help',
  },
  {
    icon: Package,
    title: 'Secure Packaging',
    desc: 'Orders are carefully packed to arrive in perfect condition',
  },
];

export default function WhyUsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <SectionHeading
          tag="WHY CHOOSE US"
          title="The Mengal Sales Promise"
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                variants={scaleIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-brand-light rounded-xl p-6 text-center flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center mb-4">
                  <Icon size={28} className="text-brand-orange" />
                </div>
                <h3 className="font-heading font-semibold text-[20px] leading-[1.4] text-brand-black">
                  {f.title}
                </h3>
                <p className="text-[14px] leading-[1.6] text-brand-gray text-center mt-2 max-w-xs">
                  {f.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
