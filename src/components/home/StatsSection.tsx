'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   SECTION 8 — Stats Banner with count-up
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

const stats = [
  { number: 10000, suffix: '+', label: 'Happy Customers' },
  { number: 50000, suffix: '+', label: 'Orders Delivered' },
  { number: 100, suffix: '+', label: 'Products Available' },
  { number: 4.8, suffix: '★', label: 'Average Rating' },
];

function easeOutQuad(t: number) {
  return t * (2 - t);
}

function AnimatedNumber({ target, suffix, inView }: { target: number; suffix: string; inView: boolean }) {
  const [value, setValue] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!inView || hasAnimated.current) return;
    hasAnimated.current = true;

    const duration = 2000;
    const start = performance.now();
    const isFloat = target % 1 !== 0;

    function tick(now: number) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutQuad(progress);
      const current = eased * target;
      setValue(isFloat ? parseFloat(current.toFixed(1)) : Math.floor(current));
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }, [inView, target]);

  const display = target % 1 !== 0 ? value.toFixed(1) : value.toLocaleString();

  return (
    <span className="font-heading text-[56px] leading-[1.1] font-bold text-white">
      {display}
      <span>{suffix}</span>
    </span>
  );
}

export default function StatsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="bg-brand-orange py-16">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`text-center py-6 ${
                idx < 3 ? 'lg:border-r border-white/20' : ''
              }`}
            >
              <AnimatedNumber target={stat.number} suffix={stat.suffix} inView={inView} />
              <p className="text-white/80 text-[14px] leading-[1.6] font-medium uppercase tracking-wider mt-2">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
