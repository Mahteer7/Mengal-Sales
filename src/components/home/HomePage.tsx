'use client';

import React from 'react';
import PageWrapper from '@/components/common/PageWrapper';

import HeroSection from './HeroSection';
import CategoriesSection from './CategoriesSection';
import ShopByGenderSection from './ShopByGenderSection';
import FlashSaleSection from './FlashSaleSection';
import FeaturedSection from './FeaturedSection';
import WhyUsSection from './WhyUsSection';
import NewArrivalsSection from './NewArrivalsSection';
import StatsSection from './StatsSection';
import TestimonialsSection from './TestimonialsSection';
import NewsletterSection from './NewsletterSection';

import TickerBanner from '@/components/common/TickerBanner';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Home Page
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

export default function HomePage() {
  return (
    <PageWrapper noAnimation className="p-0 md:p-0 xl:p-0 max-w-none">
      {/* 1. Hero Carousel */}
      <HeroSection />

      {/* 2. Ticker Banner */}
      <TickerBanner />

      {/* 3. Shop by Gender — Parallax Banners */}
      <ShopByGenderSection />

      {/* 4. Categories Grid (Tabbed by Gender) */}
      <CategoriesSection />

      {/* 5. Flash Sale */}
      <FlashSaleSection />

      {/* 6. Featured Products */}
      <FeaturedSection />

      {/* 7. Why Mengal Sales */}
      <WhyUsSection />

      {/* 8. New Arrivals */}
      <NewArrivalsSection />

      {/* 9. Stats Banner */}
      <StatsSection />

      {/* 10. Testimonials */}
      <TestimonialsSection />

      {/* 11. Newsletter */}
      <NewsletterSection />
    </PageWrapper>
  );
}
