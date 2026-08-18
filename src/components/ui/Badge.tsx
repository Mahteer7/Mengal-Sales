'use client';

import React from 'react';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Badge — Status / label pills
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

type BadgeVariant =
  | 'cod' | 'sale' | 'new' | 'hot' | 'free-ship'
  | 'out-stock' | 'low-stock' | 'success' | 'info' | 'custom';
type BadgeSize = 'sm' | 'md';

interface BadgeProps {
  variant: BadgeVariant;
  label?: string;
  size?: BadgeSize;
  className?: string;
}

const presets: Record<Exclude<BadgeVariant, 'custom'>, { bg: string; text: string; defaultLabel: string }> = {
  cod:        { bg: 'bg-green-100',      text: 'text-green-800',   defaultLabel: 'COD Available' },
  sale:       { bg: 'bg-brand-orange',   text: 'text-white',       defaultLabel: 'SALE' },
  new:        { bg: 'bg-brand-black',    text: 'text-white',       defaultLabel: 'NEW' },
  hot:        { bg: 'bg-red-500',        text: 'text-white',       defaultLabel: '🔥 HOT' },
  'free-ship': { bg: 'bg-blue-100',     text: 'text-blue-800',    defaultLabel: 'Free Shipping' },
  'out-stock': { bg: 'bg-gray-100',     text: 'text-gray-500',    defaultLabel: 'Out of Stock' },
  'low-stock': { bg: 'bg-yellow-100',   text: 'text-yellow-800',  defaultLabel: 'Only a few left' },
  success:    { bg: 'bg-green-100',      text: 'text-green-800',   defaultLabel: '' },
  info:       { bg: 'bg-blue-100',       text: 'text-blue-800',    defaultLabel: '' },
};

const sizeClasses: Record<BadgeSize, string> = {
  sm: 'px-2 py-0.5 text-[10px]',
  md: 'px-2.5 py-1 text-[12px]',
};

export default function Badge({
  variant,
  label,
  size = 'sm',
  className = '',
}: BadgeProps) {
  const preset = variant !== 'custom' ? presets[variant] : null;
  const displayLabel = label || preset?.defaultLabel || '';

  return (
    <span
      className={`
        inline-flex items-center
        rounded-full
        font-heading font-semibold
        uppercase tracking-wide leading-none
        ${sizeClasses[size]}
        ${preset ? `${preset.bg} ${preset.text}` : ''}
        ${className}
      `}
    >
      {displayLabel}
    </span>
  );
}
