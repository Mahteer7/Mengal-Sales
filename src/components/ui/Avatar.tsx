import React from 'react';
import Image from 'next/image';

interface AvatarProps {
  src?: string;
  alt?: string;
  initials?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeMap = { sm: 'w-8 h-8 text-[11px]', md: 'w-10 h-10 text-[13px]', lg: 'w-14 h-14 text-[16px]' };

export default function Avatar({ src, alt = '', initials, size = 'md', className = '' }: AvatarProps) {
  if (src) {
    return (
      <div className={`relative rounded-full overflow-hidden shrink-0 ${sizeMap[size]} ${className}`}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 56px, 56px"
          className="object-cover"
        />
      </div>
    );
  }
  return (
    <div
      className={`rounded-full bg-brand-orange/10 text-brand-orange font-heading font-semibold flex items-center justify-center ${sizeMap[size]} ${className}`}
    >
      {initials || alt?.charAt(0)?.toUpperCase() || '?'}
    </div>
  );
}
