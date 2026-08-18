'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { fadeUp } from '@/lib/animations';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Shop by Gender — Side-by-Side Lifestyle Banners
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

const genderBanners = [
  {
    gender: 'men' as const,
    title: 'For Him',
    tagline: 'Bold & Refined',
    description: 'Perfumes • Body Sprays • Skin Care',
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&h=1000&fit=crop',
    gradient: 'from-slate-900/80 via-slate-900/40 to-transparent',
    accentColor: 'bg-slate-700',
    href: '/products?gender=men',
    links: [
      { label: 'Perfumes', href: '/products?gender=men&category=men-perfumes' },
      { label: 'Body Sprays', href: '/products?gender=men&category=men-body-sprays' },
      { label: 'Skin Care', href: '/products?gender=men&category=men-skin-care' },
    ],
  },
  {
    gender: 'women' as const,
    title: 'For Her',
    tagline: 'Elegant & Radiant',
    description: 'Perfumes • Body Sprays • Makeups • Skin Care',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&h=1000&fit=crop',
    gradient: 'from-rose-900/80 via-rose-900/40 to-transparent',
    accentColor: 'bg-rose-500',
    href: '/products?gender=women',
    links: [
      { label: 'Perfumes', href: '/products?gender=women&category=women-perfumes' },
      { label: 'Body Sprays', href: '/products?gender=women&category=women-body-sprays' },
      { label: 'Makeups', href: '/products?gender=women&category=women-makeups' },
      { label: 'Skin Care', href: '/products?gender=women&category=women-skin-care' },
    ],
  },
];

export default function ShopByGenderSection() {
  return (
    <section className="py-20 bg-brand-light">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        {/* Section heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-10 h-0.5 bg-brand-orange" />
            <span className="text-[12px] font-semibold tracking-widest uppercase text-brand-orange">
              COLLECTIONS
            </span>
            <div className="w-10 h-0.5 bg-brand-orange" />
          </div>
          <h2 className="font-heading text-[32px] leading-[1.25] font-semibold text-brand-black">
            Shop by Collection
          </h2>
        </motion.div>

        {/* Two Banners */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {genderBanners.map((banner, idx) => (
            <motion.div
              key={banner.gender}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
            >
              <div className="relative rounded-2xl overflow-hidden group cursor-pointer h-[420px] md:h-[480px]">
                {/* Background image with parallax-like scale */}
                <Image
                  src={banner.image}
                  alt={banner.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t ${banner.gradient}`} />

                {/* Decorative border glow */}
                <div className="absolute inset-0 rounded-2xl border border-white/10 group-hover:border-white/25 transition-colors" />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8 z-10">
                  {/* Tag */}
                  <span className={`${banner.accentColor} text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full w-fit mb-3`}>
                    {banner.tagline}
                  </span>

                  {/* Title */}
                  <h3 className="text-white font-heading text-[32px] md:text-[40px] leading-[1.1] font-bold">
                    {banner.title}
                  </h3>

                  {/* Sub-category links — revealed on hover */}
                  <div className="flex flex-wrap gap-2 mt-4 max-h-0 group-hover:max-h-[200px] overflow-hidden transition-all duration-500">
                    {banner.links.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="px-4 py-2 bg-white/15 backdrop-blur-md text-white text-[13px] font-medium rounded-full hover:bg-white/30 transition-colors border border-white/20"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>

                  {/* CTA */}
                  <Link
                    href={banner.href}
                    className="inline-flex items-center gap-2 mt-5 text-white font-semibold text-[15px] group/cta"
                  >
                    Shop {banner.title}
                    <ArrowRight size={16} className="group-hover/cta:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
