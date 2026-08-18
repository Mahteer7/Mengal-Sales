'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import ProductCard from '@/components/product/ProductCard';
import CountdownTimer from '@/components/common/CountdownTimer';
import Button from '@/components/ui/Button';
import { mockProducts, FLASH_SALE_END } from '@/lib/mockData';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   SECTION 4 — Flash Sale
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

export default function FlashSaleSection() {
  const saleProducts = mockProducts.filter((p) => p.salePrice);

  return (
    <section className="bg-gradient-to-r from-brand-black to-gray-900 py-16 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
          <div className="flex items-center gap-3">
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="text-3xl"
            >
              🔥
            </motion.span>
            <div>
              <h2 className="font-heading text-[32px] leading-[1.25] text-white font-bold">
                Flash Sale
              </h2>
              <p className="text-brand-gray text-[14px] leading-[1.6] mt-1">
                Hurry! Limited time offers — grab yours now
              </p>
            </div>
          </div>
          <CountdownTimer targetDate={FLASH_SALE_END} label="Ends in" variant="orange" />
        </div>

        {/* Horizontal scroll products */}
        <div className="flex gap-5 overflow-x-auto hide-scrollbar pb-4">
          {saleProducts.map((p) => (
            <div key={p.id} className="flex-shrink-0 w-60">
              <ProductCard
                id={p.id}
                name={p.name}
                slug={p.slug}
                price={p.price}
                salePrice={p.salePrice}
                images={p.images}
                rating={p.rating}
                reviewCount={p.reviewCount}
                stock={p.stock}
                isNew={p.isNew}
                isFeatured={p.isFeatured}
                badge={p.badge}
                category={p.category}
              />
            </div>
          ))}
        </div>

        {/* View All button */}
        <div className="mt-10 flex justify-center">
          <Link href="/products?filter=sale">
            <Button
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-brand-black"
            >
              View All Deals →
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
