import React from 'react';
import Link from 'next/link';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   SectionHeading — Consistent headers for page sections
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  action?: { label: string; href: string };
  tag?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  align = 'left',
  action,
  tag,
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center' : align === 'right' ? 'text-right' : 'text-left';
  const flexAlign = align === 'center' ? 'items-center justify-center' : align === 'right' ? 'items-end justify-end' : 'items-start justify-start';

  return (
    <div className={`flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 md:mb-12 ${alignClass}`}>
      <div className={`flex flex-col gap-2 flex-1 ${align === 'center' ? 'mx-auto' : ''}`}>
        {tag && (
          <div className={`flex items-center gap-3 ${flexAlign}`}>
            {align !== 'center' && <div className="w-10 h-0.5 bg-brand-orange" />}
            <span className="text-[12px] font-semibold tracking-widest uppercase text-brand-orange">
              {tag}
            </span>
            {align === 'center' && <div className="w-10 h-0.5 bg-brand-orange" />}
          </div>
        )}
        <h2 className="font-heading text-[32px] leading-[1.25] font-semibold text-brand-black">
          {title}
        </h2>
        {subtitle && (
          <p className="font-body text-[16px] text-brand-gray mt-1 max-w-2xl">
            {subtitle}
          </p>
        )}
      </div>

      {action && (
        <div className="hidden md:block">
          <Link
            href={action.href}
            className="text-[16px] font-semibold text-brand-orange hover:text-brand-orange-dark transition-colors inline-flex items-center gap-2 group"
          >
            {action.label}
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>
      )}
    </div>
  );
}
