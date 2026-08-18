'use client';
import { useState, useEffect } from 'react';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';

/**
 * Returns false during SSR and initial hydration, true after client mount.
 * Also triggers Zustand store rehydration from localStorage on mount.
 */
export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    // Trigger Zustand persist rehydration after client mount
    useCartStore.persist.rehydrate();
    useWishlistStore.persist.rehydrate();
    setHydrated(true);
  }, []);

  return hydrated;
}
