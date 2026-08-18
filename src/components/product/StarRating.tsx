'use client';

import React from 'react';

interface StarRatingProps {
  rating: number;
  reviewCount?: number;
  interactive?: boolean;
  size?: 'sm' | 'md' | 'lg';
  onChange?: (rating: number) => void;
}

const sizeMap = { sm: 14, md: 18, lg: 24 };

function StarIcon({ filled, half, size, color }: { filled: boolean; half: boolean; size: number; color: string }) {
  const id = `half-${Math.random().toString(36).slice(2)}`;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {half && (
        <defs>
          <clipPath id={id}>
            <rect x="0" y="0" width="12" height="24" />
          </clipPath>
        </defs>
      )}
      {/* Background star (empty) */}
      <path
        d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z"
        fill={filled ? color : 'none'}
        stroke={filled ? color : '#D1D5DB'}
        strokeWidth={1.5}
      />
      {/* Half-fill overlay */}
      {half && (
        <path
          d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z"
          fill={color}
          clipPath={`url(#${id})`}
        />
      )}
    </svg>
  );
}

export default function StarRating({ rating, reviewCount, interactive = false, size = 'sm', onChange }: StarRatingProps) {
  const px = sizeMap[size];
  const color = '#F5A623';

  return (
    <div className="inline-flex items-center gap-1">
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = star <= Math.floor(rating);
          const half = !filled && star === Math.ceil(rating) && rating % 1 >= 0.25;

          return interactive ? (
            <button
              key={star}
              type="button"
              onClick={() => onChange?.(star)}
              className="cursor-pointer hover:scale-110 transition-transform focus-visible:outline-none"
              aria-label={`Rate ${star} star${star !== 1 ? 's' : ''}`}
            >
              <StarIcon filled={filled || (interactive && star <= Math.floor(rating))} half={half} size={px} color={color} />
            </button>
          ) : (
            <StarIcon key={star} filled={filled} half={half} size={px} color={color} />
          );
        })}
      </div>
      {reviewCount !== undefined && (
        <span className="text-[12px] leading-[1.5] text-brand-gray ml-0.5">({reviewCount})</span>
      )}
    </div>
  );
}
