'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { PackageX } from 'lucide-react';
import { staggerContainer, staggerItem } from '@/lib/animations';
import Button from '@/components/ui/Button';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   404 — Not Found
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="text-center py-32 max-w-lg mx-auto relative"
      >
        {/* Giant background 404 */}
        <motion.p
          variants={staggerItem}
          className="font-heading text-[160px] font-bold leading-none text-brand-orange opacity-10 select-none relative z-0"
        >
          404
        </motion.p>

        {/* Overlaid content */}
        <motion.div
          variants={staggerItem}
          className="relative z-10 -mt-28 flex flex-col items-center"
        >
          <PackageX className="w-16 h-16 text-brand-orange" />

          <h1 className="text-[32px] leading-[1.25] font-heading font-bold text-brand-black mt-4">
            Page Not Found
          </h1>

          <p className="text-[16px] leading-[1.7] text-brand-gray text-center mt-2 max-w-sm">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>

          {/* Buttons */}
          <div className="flex items-center gap-3 mt-8">
            <Link href="/">
              <Button variant="primary" size="lg">
                Go Home
              </Button>
            </Link>
            <Link href="/products">
              <Button variant="outline" size="lg">
                Browse Products
              </Button>
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
