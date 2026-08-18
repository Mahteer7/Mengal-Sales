'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, staggerItem } from '@/lib/animations';
import SectionHeading from '@/components/common/SectionHeading';
import ProductCard from '@/components/product/ProductCard';
import { mockProducts } from '@/lib/mockData';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   SECTION 7 — New Arrivals
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

export default function NewArrivalsSection() {
  const newProducts = mockProducts.filter((p) => p.isNew);

  return (
    <section className="py-20 bg-brand-light">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <SectionHeading
          tag="JUST LANDED"
          title="New Arrivals"
          action={{ label: 'View All New', href: '/products?filter=new' }}
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mt-8"
        >
          {newProducts.map((p) => (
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
      </div>
    </section>
  );
}
