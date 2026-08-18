'use client';

import React from 'react';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Skeleton — Loading placeholders
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

interface SkeletonBoxProps {
  width?: string;
  height?: string;
  rounded?: string;
  className?: string;
}

export function SkeletonBox({
  width = '100%',
  height = '20px',
  rounded = '8px',
  className = '',
}: SkeletonBoxProps) {
  return (
    <div
      className={`skeleton ${className}`}
      style={{ width, height, borderRadius: rounded }}
    />
  );
}

interface SkeletonTextProps {
  lines?: number;
  className?: string;
}

export function SkeletonText({ lines = 3, className = '' }: SkeletonTextProps) {
  const widths = ['100%', '80%', '60%', '90%', '70%'];
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="skeleton"
          style={{
            height: '14px',
            width: widths[i % widths.length],
            borderRadius: '4px',
          }}
        />
      ))}
    </div>
  );
}

interface SkeletonCardProps {
  className?: string;
}

export function SkeletonCard({ className = '' }: SkeletonCardProps) {
  return (
    <div
      className={`bg-white rounded-card overflow-hidden shadow-card ${className}`}
    >
      {/* Image placeholder */}
      <div className="skeleton aspect-square w-full" style={{ borderRadius: 0 }} />

      {/* Content */}
      <div className="p-3.5 flex flex-col gap-2.5">
        <div className="skeleton" style={{ height: '10px', width: '40%', borderRadius: '4px' }} />
        <div className="skeleton" style={{ height: '14px', width: '85%', borderRadius: '4px' }} />
        <div className="skeleton" style={{ height: '14px', width: '60%', borderRadius: '4px' }} />
        <div className="flex gap-1 mt-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="skeleton"
              style={{ width: '14px', height: '14px', borderRadius: '2px' }}
            />
          ))}
        </div>
        <div className="skeleton mt-1" style={{ height: '20px', width: '45%', borderRadius: '4px' }} />
      </div>
    </div>
  );
}

interface SkeletonProductGridProps {
  count?: number;
  className?: string;
}

export function SkeletonProductGrid({ count = 4, className = '' }: SkeletonProductGridProps) {
  return (
    <div
      className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 ${className}`}
    >
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}

interface SkeletonNavbarProps {
  className?: string;
}

export function SkeletonNavbar({ className = '' }: SkeletonNavbarProps) {
  return (
    <div className={`w-full ${className}`}>
      {/* Announcement bar */}
      <div className="skeleton" style={{ height: '36px', borderRadius: 0 }} />
      {/* Main navbar */}
      <div className="flex items-center justify-between px-6 py-4 bg-white">
        <div className="skeleton" style={{ width: '140px', height: '28px' }} />
        <div className="skeleton hidden md:block" style={{ width: '400px', height: '40px', borderRadius: '9999px' }} />
        <div className="flex gap-4">
          <div className="skeleton" style={{ width: '32px', height: '32px', borderRadius: '50%' }} />
          <div className="skeleton" style={{ width: '32px', height: '32px', borderRadius: '50%' }} />
          <div className="skeleton" style={{ width: '32px', height: '32px', borderRadius: '50%' }} />
        </div>
      </div>
    </div>
  );
}
