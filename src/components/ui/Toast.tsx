'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';
import { useToastStore } from '@/store/toastStore';
import type { Toast as ToastType } from '@/types';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Toast System — Provider + Individual Toast
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

const icons: Record<ToastType['type'], React.ReactNode> = {
  success: <CheckCircle className="w-5 h-5 text-feedback-success shrink-0" />,
  error: <XCircle className="w-5 h-5 text-feedback-error shrink-0" />,
  info: <Info className="w-5 h-5 text-feedback-info shrink-0" />,
};

const borderColors: Record<ToastType['type'], string> = {
  success: 'border-l-feedback-success',
  error: 'border-l-feedback-error',
  info: 'border-l-feedback-info',
};

const progressColors: Record<ToastType['type'], string> = {
  success: 'bg-feedback-success',
  error: 'bg-feedback-error',
  info: 'bg-feedback-info',
};

function ToastCard({ toast }: { toast: ToastType }) {
  const removeToast = useToastStore((s) => s.removeToast);
  const [progress, setProgress] = useState(100);
  const duration = toast.duration ?? 4000;

  useEffect(() => {
    const start = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const remaining = Math.max(0, 100 - (elapsed / duration) * 100);
      setProgress(remaining);
      if (remaining <= 0) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, [duration]);

  return (
    <motion.div
      layout
      initial={{ x: 60, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 60, opacity: 0, transition: { ease: 'easeOut', duration: 0.2 } }}
      transition={{ type: 'spring', damping: 25, stiffness: 300 }}
      className={`
        relative bg-white rounded-lg shadow-card border-l-4
        ${borderColors[toast.type]}
        overflow-hidden min-w-[320px] max-w-[420px]
      `}
    >
      <div className="flex items-start gap-3 px-4 py-3">
        {icons[toast.type]}
        <div className="flex-1 min-w-0">
          <p className="text-[14px] leading-[1.5] text-brand-black font-medium">
            {toast.message}
          </p>
          {toast.action && (
            <button
              onClick={toast.action.onClick}
              className="text-[12px] font-semibold text-brand-orange hover:underline mt-1"
            >
              {toast.action.label}
            </button>
          )}
        </div>
        <button
          onClick={() => removeToast(toast.id)}
          className="text-brand-gray hover:text-brand-black transition-colors p-0.5 shrink-0"
          aria-label="Dismiss"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Progress bar */}
      <div className="h-[3px] bg-gray-100 w-full">
        <div
          className={`h-full ${progressColors[toast.type]} transition-none`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </motion.div>
  );
}

export function ToastProvider() {
  const toasts = useToastStore((s) => s.toasts);

  return (
    <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2">
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <ToastCard key={toast.id} toast={toast} />
        ))}
      </AnimatePresence>
    </div>
  );
}

/**
 * Hook for convenience access to toast actions
 */
export function useToast() {
  const store = useToastStore();
  return {
    success: store.success,
    error: store.error,
    info: store.info,
    removeToast: store.removeToast,
  };
}
