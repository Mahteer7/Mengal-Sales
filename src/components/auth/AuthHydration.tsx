'use client';

import { useEffect } from 'react';
import { useAuthStore } from '@/store/authStore';

/**
 * Hydrates the auth state on mount by calling /auth/me.
 * Placed in the root layout so it runs on every page load.
 */
export default function AuthHydration() {
  const getMe = useAuthStore((s) => s.getMe);

  useEffect(() => {
    getMe();
  }, [getMe]);

  return null;
}
