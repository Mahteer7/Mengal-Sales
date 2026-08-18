'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { fadeUp } from '@/lib/animations';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   PageWrapper — Consistent page layout and entrance animation
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

interface PageWrapperProps {
  children: React.ReactNode;
  className?: string;
  noAnimation?: boolean;
}

export default function PageWrapper({ children, className = '', noAnimation = false }: PageWrapperProps) {
  const content = (
    <main className={`flex-1 w-full max-w-[1400px] mx-auto px-4 md:px-8 xl:px-16 min-h-screen py-8 md:py-12 ${className}`}>
      {children}
    </main>
  );

  if (noAnimation) return content;

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeUp}
      className="flex flex-col min-h-screen w-full"
    >
      {content}
    </motion.div>
  );
}
