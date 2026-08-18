'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { staggerContainer, staggerItem } from '@/lib/animations';
import SectionHeading from '@/components/common/SectionHeading';
import ProductCard from '@/components/product/ProductCard';
import { mockProducts } from '@/lib/mockData';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   SECTION 6 — Featured Products with gender tabs
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

const tabs = ['All', "Men's Picks", "Women's Picks", 'Perfumes', 'Skin Care'];

export default function FeaturedSection() {
  const [activeTab, setActiveTab] = useState('All');

  const filtered = (() => {
    const featured = mockProducts.filter((p) => p.isFeatured);
    switch (activeTab) {
      case "Men's Picks":
        return featured.filter((p) => p.gender === 'men').slice(0, 8);
      case "Women's Picks":
        return featured.filter((p) => p.gender === 'women').slice(0, 8);
      case 'Perfumes':
        return featured.filter((p) => p.category === 'Perfumes').slice(0, 8);
      case 'Skin Care':
        return featured.filter((p) => p.category === 'Skin Care').slice(0, 8);
      default:
        return featured.slice(0, 8);
    }
  })();

  return (
    <section className="py-20 bg-brand-light">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <SectionHeading
          tag="HANDPICKED FOR YOU"
          title="Featured Products"
          subtitle="Top picks from our most popular categories"
          action={{ label: 'View All', href: '/products' }}
        />

        {/* Tab bar */}
        <div className="mt-8 flex gap-6 border-b border-gray-200 overflow-x-auto hide-scrollbar">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative px-1 pb-3 text-[14px] leading-[1.6] font-medium cursor-pointer transition-colors whitespace-nowrap ${
                activeTab === tab ? 'text-brand-orange' : 'text-brand-gray hover:text-brand-black'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <motion.div
                  layoutId="featured-tab-indicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-orange"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Product grid with AnimatePresence */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mt-8"
            >
              {filtered.map((p) => (
                <motion.div key={p.id} variants={staggerItem}>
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
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
