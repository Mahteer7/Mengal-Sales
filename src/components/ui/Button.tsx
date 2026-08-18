'use client';

import React from 'react';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Button — Primary UI component
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg' | 'xl';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
  fullWidth?: boolean;
  children: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-brand-orange text-white hover:bg-[#D14E16] shadow-orange hover:shadow-orange-lg active:scale-[0.97]',
  secondary:
    'bg-brand-black text-white hover:bg-[#333333]',
  ghost:
    'bg-transparent text-brand-orange hover:bg-orange-50 border border-transparent hover:border-brand-orange',
  outline:
    'bg-transparent border border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-white',
  danger:
    'bg-feedback-error text-white hover:bg-red-600',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-sm rounded-md',
  md: 'px-5 py-2.5 text-[14px] rounded-btn',
  lg: 'px-7 py-3 text-[16px] rounded-btn',
  xl: 'px-10 py-4 text-[18px] rounded-btn',
};

export default function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  icon,
  iconRight,
  fullWidth = false,
  children,
  className = '',
  ...rest
}: ButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <button
      disabled={isDisabled}
      className={`
        inline-flex items-center justify-center gap-2
        font-heading font-semibold
        transition-all
        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${fullWidth ? 'w-full' : ''}
        ${isDisabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}
        ${loading ? 'opacity-80' : ''}
        ${className}
      `}
      style={{
        transitionDuration: 'var(--dur-base)',
        transitionTimingFunction: 'var(--ease-out)',
      }}
      {...rest}
    >
      {loading && (
        <span className="animate-spin border-2 border-white/30 border-t-white rounded-full w-4 h-4 shrink-0" />
      )}
      {!loading && icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
      {iconRight && <span className="shrink-0">{iconRight}</span>}
    </button>
  );
}
