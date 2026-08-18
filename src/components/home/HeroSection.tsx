'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, MapPin, CheckCircle2, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import Button from '@/components/ui/Button';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   SECTION 1 — Premium Hero Carousel
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

const slides = [
  {
    id: 0,
    badge: '🇵🇰 Pakistan\'s Trusted Online Store',
    headline: ['Premium Beauty', 'Delivered to You', 'Across Pakistan'],
    highlightLine: 2,
    subtitle: 'Shop premium perfumes, body sprays, makeups & skin care with Cash on Delivery available nationwide.',
    cta: { label: 'Shop Now', href: '/products', icon: true },
    ctaSecondary: { label: 'Track Order', href: '/track' },
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=700&h=700&fit=crop',
    gradient: 'radial-gradient(ellipse at 0% 100%, rgba(232,89,26,0.08) 0%, transparent 60%)',
  },
  {
    id: 1,
    badge: '👨 For Him — Bold & Refined',
    headline: ['Men\'s Premium', 'Grooming &', 'Fragrances'],
    highlightLine: 0,
    subtitle: 'Discover our curated collection of men\'s perfumes, body sprays, and skin care essentials.',
    cta: { label: 'Shop Men', href: '/products?gender=men', icon: true },
    ctaSecondary: { label: 'View Perfumes', href: '/products?gender=men&category=men-perfumes' },
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=700&h=700&fit=crop',
    gradient: 'radial-gradient(ellipse at 0% 100%, rgba(30,41,59,0.08) 0%, transparent 60%)',
  },
  {
    id: 2,
    badge: '👩 For Her — Elegant & Radiant',
    headline: ['Women\'s Luxury', 'Beauty &', 'Cosmetics'],
    highlightLine: 0,
    subtitle: 'Explore perfumes, makeups, body sprays & skin care designed for the modern Pakistani woman.',
    cta: { label: 'Shop Women', href: '/products?gender=women', icon: true },
    ctaSecondary: { label: 'View Makeups', href: '/products?gender=women&category=women-makeups' },
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=700&h=700&fit=crop',
    gradient: 'radial-gradient(ellipse at 0% 100%, rgba(225,29,72,0.06) 0%, transparent 60%)',
  },
];

const wordReveal = {
  hidden: { y: 60, opacity: 0 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.7, delay: 0.15 + i * 0.1, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

const fadeSlide = {
  enter: { opacity: 0, scale: 1.05 },
  center: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.98 },
};

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  // Auto-play
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(next, 6000);
    return () => clearInterval(interval);
  }, [isPaused, next]);

  const slide = slides[current];

  return (
    <section
      className="min-h-screen flex items-center bg-brand-light overflow-hidden relative"
      style={{ background: slide.gradient }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Subtle animated shimmer overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          background: 'linear-gradient(105deg, transparent 40%, rgba(232,89,26,0.04) 50%, transparent 60%)',
          backgroundSize: '200% 100%',
          animation: 'shimmer 8s ease-in-out infinite',
        }}
      />

      <div className="max-w-[1400px] mx-auto px-4 md:px-8 w-full py-12 md:py-0 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-8 lg:gap-16 items-center">
          {/* LEFT CONTENT */}
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col order-2 lg:order-1"
            >
              {/* Pill badge */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100/80 backdrop-blur-sm text-brand-orange rounded-full text-[14px] leading-[1.6] font-semibold w-fit border border-orange-200/50">
                  {slide.badge}
                </span>
              </motion.div>

              {/* Main headline */}
              <div className="mt-6">
                {slide.headline.map((line, i) => (
                  <div key={`${slide.id}-${i}`} className="overflow-hidden">
                    <motion.span
                      className={`block font-heading text-[42px] md:text-[56px] leading-[1.1] font-bold ${
                        i === slide.highlightLine ? 'text-brand-orange' : 'text-brand-black'
                      }`}
                      custom={i}
                      variants={wordReveal}
                      initial="hidden"
                      animate="visible"
                    >
                      {line}
                    </motion.span>
                  </div>
                ))}
              </div>

              {/* Subheadline */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-[16px] md:text-[18px] leading-[1.7] text-brand-gray max-w-lg mt-4"
              >
                {slide.subtitle}
              </motion.p>

              {/* CTA buttons */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex gap-3 mt-8 flex-wrap"
              >
                <Link href={slide.cta.href}>
                  <Button
                    variant="primary"
                    size="xl"
                    icon={slide.cta.icon ? <ShoppingBag size={20} /> : undefined}
                    className="shadow-orange hover:shadow-orange-lg"
                  >
                    {slide.cta.label}
                  </Button>
                </Link>
                <Link href={slide.ctaSecondary.href}>
                  <Button variant="outline" size="xl" icon={<MapPin size={20} />}>
                    {slide.ctaSecondary.label}
                  </Button>
                </Link>
              </motion.div>

              {/* Trust badges */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="flex gap-6 mt-6 flex-wrap"
              >
                {['COD Available', 'Free Returns', 'Genuine Products'].map((t) => (
                  <span key={t} className="flex items-center gap-1.5">
                    <CheckCircle2 size={16} className="text-feedback-success" />
                    <span className="text-[14px] leading-[1.6] text-brand-gray">{t}</span>
                  </span>
                ))}
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* RIGHT IMAGE */}
          <div className="relative flex items-center justify-center order-1 lg:order-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                variants={fadeSlide}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <Image
                  src={slide.image}
                  alt={slide.headline.join(' ')}
                  width={600}
                  height={600}
                  priority
                  className="w-full max-w-lg rounded-2xl object-cover"
                  style={{ boxShadow: '0 24px 64px rgba(0,0,0,0.12)' }}
                />

                {/* Decorative ring */}
                <div className="absolute -inset-3 rounded-2xl border border-brand-orange/10 pointer-events-none hidden md:block" />
              </motion.div>
            </AnimatePresence>

            {/* Floating Card 1 — top-left */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
              className="absolute top-8 -left-6 bg-white/90 backdrop-blur-md rounded-xl shadow-card p-3 w-44 hidden md:block border border-white/60"
            >
              <div className="flex items-center gap-1 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} className="fill-brand-amber text-brand-amber" />
                ))}
              </div>
              <p className="text-[14px] leading-[1.6] font-semibold text-brand-black">
                10,000+ Happy Customers
              </p>
            </motion.div>

            {/* Floating Card 2 — bottom-right */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut', delay: 0.5 }}
              className="absolute bottom-8 -right-6 bg-white/90 backdrop-blur-md rounded-xl shadow-card p-3 w-52 hidden md:block border border-white/60"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 size={20} className="text-feedback-success shrink-0" />
                <div>
                  <p className="text-[14px] leading-[1.6] font-semibold text-brand-black">
                    Order Placed! 🎉
                  </p>
                  <p className="text-[12px] leading-[1.5] text-brand-gray">Arriving in 3 days</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Carousel controls */}
        <div className="flex items-center justify-center gap-4 mt-10 lg:mt-6">
          {/* Prev/Next */}
          <button
            onClick={prev}
            className="w-9 h-9 rounded-full border border-brand-gray/20 flex items-center justify-center hover:border-brand-orange hover:text-brand-orange transition-colors"
            aria-label="Previous slide"
          >
            <ChevronLeft size={18} />
          </button>

          {/* Dots */}
          <div className="flex items-center gap-2">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => setCurrent(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className="relative"
              >
                <div
                  className={`h-2 rounded-full transition-all duration-500 ${
                    idx === current
                      ? 'bg-brand-orange w-8'
                      : 'bg-gray-300 w-2 hover:bg-gray-400'
                  }`}
                />
                {/* Progress bar for active dot */}
                {idx === current && !isPaused && (
                  <motion.div
                    className="absolute top-0 left-0 h-2 rounded-full bg-brand-orange/40"
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 6, ease: 'linear' }}
                    key={`progress-${current}`}
                  />
                )}
              </button>
            ))}
          </div>

          <button
            onClick={next}
            className="w-9 h-9 rounded-full border border-brand-gray/20 flex items-center justify-center hover:border-brand-orange hover:text-brand-orange transition-colors"
            aria-label="Next slide"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Shimmer keyframes */}
      <style jsx>{`
        @keyframes shimmer {
          0%, 100% { background-position: -200% 0; }
          50% { background-position: 200% 0; }
        }
      `}</style>
    </section>
  );
}
