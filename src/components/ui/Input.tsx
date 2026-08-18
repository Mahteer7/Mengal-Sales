'use client';

import React, { forwardRef } from 'react';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Input — Form input with label, error, prefix/suffix
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  success?: string;
  hint?: string;
  iconPrefix?: React.ReactNode;
  suffix?: React.ReactNode;
  fullWidth?: boolean;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      success,
      hint,
      iconPrefix,
      suffix,
      fullWidth = true,
      className = '',
      id,
      ...rest
    },
    ref
  ) => {
    const inputId = id || `input-${label?.toLowerCase().replace(/\s+/g, '-')}`;

    const borderClass = error
      ? 'border-feedback-error focus:ring-feedback-error/30'
      : success
        ? 'border-feedback-success focus:ring-feedback-success/30'
        : 'border-brand-gray/30 focus:border-brand-orange focus:ring-brand-orange/30';

    return (
      <div className={`flex flex-col gap-1.5 ${fullWidth ? 'w-full' : ''}`}>
        {label && (
          <label
            htmlFor={inputId}
            className="text-[14px] leading-[1.6] font-medium text-brand-black font-body"
          >
            {label}
          </label>
        )}

        <div className="relative">
          {iconPrefix && (
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-gray">
              {iconPrefix}
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            className={`
              w-full px-4 py-3 rounded-md border
              text-[14px] leading-[1.6] bg-white font-body text-brand-black
              placeholder:text-brand-gray/60
              focus:outline-none focus:ring-2
              transition-all
              ${borderClass}
              ${iconPrefix ? 'pl-10' : ''}
              ${suffix ? 'pr-10' : ''}
              ${className}
            `}
            style={{ transitionDuration: 'var(--dur-fast)' }}
            {...rest}
          />

          {suffix && (
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-gray">
              {suffix}
            </span>
          )}
        </div>

        {error && (
          <p className="text-[12px] leading-[1.5] text-feedback-error mt-0.5">{error}</p>
        )}
        {success && !error && (
          <p className="text-[12px] leading-[1.5] text-feedback-success mt-0.5">{success}</p>
        )}
        {hint && !error && !success && (
          <p className="text-[12px] leading-[1.5] text-brand-gray mt-0.5">{hint}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
export default Input;
