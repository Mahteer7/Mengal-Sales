'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   AnnouncementBar — Rotating messages strip above navbar
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

const messages = [
  '✨ Free delivery on beauty orders above ₨ 2,000',
  '✅ 100% Original cosmetics — Cash on Delivery nationwide',
  '🧴 New skincare arrivals — Same day dispatch before 2 PM',
  '💄 Easy 7-day returns on all beauty products',
];

export default function AnnouncementBar() {
  const [current, setCurrent] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  // Check cookie/localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const hidden = localStorage.getItem('announcement-dismissed');
      if (hidden === 'true') setDismissed(true);
    }
  }, []);

  // Rotate messages every 4 seconds
  useEffect(() => {
    if (dismissed) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % messages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [dismissed]);

  const handleDismiss = () => {
    setDismissed(true);
    if (typeof window !== 'undefined') {
      localStorage.setItem('announcement-dismissed', 'true');
    }
  };

  if (dismissed) return null;

  return (
    <div className="bg-brand-orange text-white text-[12px] leading-[1.5] text-center py-2 px-4 relative">
      <AnimatePresence mode="wait">
        <motion.p
          key={current}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
          className="font-medium"
        >
          {messages[current]}
        </motion.p>
      </AnimatePresence>
      <button
        onClick={handleDismiss}
        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-white/20 rounded transition-colors"
        aria-label="Dismiss announcement"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
