'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { staggerContainer, staggerItem } from '@/lib/animations';
import SectionHeading from '@/components/common/SectionHeading';
import { menCategories, womenCategories } from '@/lib/mockData';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   SECTION 3 — Categories by Gender (Tabbed)
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

export default function CategoriesSection() {
  const [activeGender, setActiveGender] = useState<'women' | 'men'>('women');
  const cats = activeGender === 'men' ? menCategories : womenCategories;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <SectionHeading tag="BROWSE BY" title="Shop by Category" />

        {/* Gender Toggle */}
        <div className="flex justify-center mt-6 mb-10">
          <div className="inline-flex bg-gray-100 rounded-full p-1 gap-1">
            {(['women', 'men'] as const).map((g) => (
              <button
                key={g}
                onClick={() => setActiveGender(g)}
                className={`relative px-6 py-2.5 rounded-full text-[14px] font-semibold transition-colors ${
                  activeGender === g
                    ? 'text-white'
                    : 'text-brand-gray hover:text-brand-black'
                }`}
              >
                {activeGender === g && (
                  <motion.div
                    layoutId="gender-tab-bg"
                    className={`absolute inset-0 rounded-full ${
                      g === 'women'
                        ? 'bg-gradient-to-r from-rose-500 to-pink-500'
                        : 'bg-gradient-to-r from-slate-700 to-slate-900'
                    }`}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10 capitalize">
                  {g === 'women' ? "Women's" : "Men's"}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Category Cards */}
        <motion.div
          key={activeGender}
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5"
        >
          {cats.map((cat) => (
            <motion.div
              key={cat.id}
              variants={staggerItem}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25 }}
            >
              <Link
                href={`/products?gender=${activeGender}&category=${cat.slug}`}
                className="relative overflow-hidden rounded-xl aspect-square cursor-pointer group block"
              >
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-108"
                />
                {/* Gradient overlay */}
                <div
                  className="absolute inset-0 transition-opacity group-hover:opacity-90"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(0,0,0,0.70) 0%, rgba(0,0,0,0.1) 50%, transparent 100%)',
                  }}
                />
                {/* Shimmer border on hover */}
                <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-brand-orange/30 transition-colors" />
                {/* Content */}
                <div className="absolute bottom-4 left-4 z-10">
                  <h3 className="text-white font-heading font-bold text-[20px] leading-[1.4]">
                    {cat.name}
                  </h3>
                  <p className="text-white/70 text-[12px] leading-[1.5] mt-0.5">
                    {cat.productCount} Products
                  </p>
                </div>
                {/* Gender badge */}
                <div className="absolute top-3 right-3 z-10">
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-white ${
                    activeGender === 'women'
                      ? 'bg-rose-500/80 backdrop-blur-sm'
                      : 'bg-slate-700/80 backdrop-blur-sm'
                  }`}>
                    {activeGender === 'women' ? 'Her' : 'Him'}
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}

          {/* "Shop All" card */}
          <motion.div variants={staggerItem} whileHover={{ y: -6 }} transition={{ duration: 0.25 }}>
            <Link
              href={`/products?gender=${activeGender}`}
              className={`relative overflow-hidden rounded-xl aspect-square cursor-pointer group block flex items-center justify-center ${
                activeGender === 'women'
                  ? 'bg-gradient-to-br from-rose-100 to-pink-50'
                  : 'bg-gradient-to-br from-slate-100 to-gray-50'
              }`}
            >
              <div className="text-center p-6">
                <div className={`w-16 h-16 rounded-full mx-auto flex items-center justify-center text-2xl ${
                  activeGender === 'women'
                    ? 'bg-rose-200/60'
                    : 'bg-slate-200/60'
                }`}>
                  →
                </div>
                <h3 className="font-heading font-bold text-[18px] text-brand-black mt-4">
                  View All {activeGender === 'women' ? "Women's" : "Men's"}
                </h3>
                <p className="text-brand-gray text-[13px] mt-1">Browse the collection</p>
              </div>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
