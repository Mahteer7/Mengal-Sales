'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import StarRating from '@/components/product/StarRating';
import Badge from '@/components/ui/Badge';
import SectionHeading from '@/components/common/SectionHeading';
import { mockReviews } from '@/lib/mockData';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   SECTION 9 — Testimonials Carousel
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

// Assign mock cities for display
const locations = ['Lahore', 'Karachi', 'Islamabad', 'Quetta', 'Peshawar', 'Multan', 'Faisalabad', 'Hyderabad'];

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const reviews = mockReviews;
  const totalSlides = reviews.length;

  // Auto-play
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
    }, 5000);
    return () => clearInterval(interval);
  }, [isHovered, totalSlides]);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <SectionHeading tag="REVIEWS" title="What Our Customers Say" align="center" />

        {/* Carousel */}
        <div
          className="mt-12 overflow-hidden"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <motion.div
            className="flex"
            animate={{ x: `-${currentIndex * (100 / 3)}%` }}
            transition={{ type: 'spring', stiffness: 200, damping: 30 }}
            style={{ width: `${(totalSlides / 3) * 100}%` }}
          >
            {reviews.map((review, idx) => (
              <div
                key={review.id}
                className="w-full lg:w-1/3 flex-shrink-0 px-3"
                style={{ width: `${100 / totalSlides}%` }}
              >
                <div className="bg-brand-light rounded-xl p-6 h-full flex flex-col">
                  <StarRating rating={review.rating} size="sm" />

                  <p className="mt-3 text-[16px] leading-[1.7] text-brand-black italic flex-1">
                    &ldquo;{review.comment}&rdquo;
                  </p>

                  <div className="mt-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-brand-orange font-semibold text-[14px]">
                      {review.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-semibold text-brand-black text-[14px] leading-[1.6]">
                        {review.name}
                      </p>
                      <p className="text-[12px] leading-[1.5] text-brand-gray">
                        {locations[idx % locations.length]}
                      </p>
                    </div>
                    <div className="ml-auto">
                      <Badge variant="success" label="✓ Verified" size="sm" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Dot indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {reviews.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to review ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === currentIndex
                  ? 'bg-brand-orange w-6'
                  : 'bg-gray-300 w-2 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
