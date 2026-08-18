'use client';

import React from 'react';
import { CheckCircle2 } from 'lucide-react';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Shared Auth Layout — Split panel design
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
}

const features = [
  'Cash on Delivery — pay when it arrives',
  'Easy returns within 7 days',
  '100% genuine products, quality checked',
];

export default function AuthLayout({ children, title, subtitle }: AuthLayoutProps) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      {/* ── LEFT PANEL ── */}
      <div
        className="hidden lg:flex flex-col items-center justify-center p-12 text-center bg-brand-black relative overflow-hidden"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      >
        {/* Logo */}
        <div className="w-20 h-20 rounded-2xl bg-brand-orange flex items-center justify-center mx-auto">
          <span className="text-white font-heading font-bold text-[40px] leading-none">M</span>
        </div>
        <h2 className="text-white font-heading font-bold text-[28px] mt-4">MENGAL SALES</h2>
        <p className="text-gray-400 text-[16px] mt-2">Fast Delivery. Trusted Store.</p>

        {/* Divider */}
        <div className="w-16 h-0.5 bg-brand-orange mx-auto my-8" />

        {/* Features */}
        <div className="space-y-4 text-left max-w-xs">
          {features.map((feature) => (
            <div key={feature} className="flex items-center gap-3">
              <CheckCircle2 size={20} className="text-brand-orange flex-shrink-0" />
              <span className="text-gray-300 text-[14px] leading-[1.6]">{feature}</span>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <p className="text-gray-500 text-[12px] mt-auto pt-12">
          Delivering across Pakistan 🇵🇰
        </p>
      </div>

      {/* ── RIGHT PANEL ── */}
      <div className="flex flex-col items-center justify-center p-6 md:p-8 bg-brand-light min-h-screen">
        {/* Mobile logo */}
        <div className="flex items-center gap-2 mb-6 lg:hidden">
          <div className="w-10 h-10 rounded-xl bg-brand-orange flex items-center justify-center">
            <span className="text-white font-heading font-bold text-[20px] leading-none">M</span>
          </div>
          <span className="font-heading font-bold text-[20px] text-brand-black">
            MENGAL SALES
          </span>
        </div>

        <div className="bg-white rounded-2xl shadow-card p-8 w-full max-w-sm">
          <h1 className="font-heading font-bold text-[28px] text-brand-black leading-tight">
            {title}
          </h1>
          <p className="text-brand-gray text-[14px] mt-1 mb-6">{subtitle}</p>
          {children}
        </div>
      </div>
    </div>
  );
}
