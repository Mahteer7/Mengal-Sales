'use client';
import { create } from 'zustand';
import type { Toast } from '@/types';

interface ToastState {
  toasts: Toast[];
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
  success: (message: string, action?: Toast['action']) => void;
  error: (message: string, action?: Toast['action']) => void;
  info: (message: string, action?: Toast['action']) => void;
}

let toastId = 0;

export const useToastStore = create<ToastState>()((set, get) => ({
  toasts: [],

  addToast: (toast) => {
    const id = `toast-${++toastId}`;
    const newToast: Toast = { ...toast, id, duration: toast.duration ?? 4000 };

    set((state) => {
      // Max 4 toasts at once — remove oldest if exceeded
      const updated = [...state.toasts, newToast];
      return { toasts: updated.length > 4 ? updated.slice(-4) : updated };
    });

    // Auto-remove after duration
    setTimeout(() => {
      get().removeToast(id);
    }, newToast.duration);
  },

  removeToast: (id) => {
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    }));
  },

  success: (message, action) => {
    get().addToast({ message, type: 'success', action });
  },

  error: (message, action) => {
    get().addToast({ message, type: 'error', action });
  },

  info: (message, action) => {
    get().addToast({ message, type: 'info', action });
  },
}));
