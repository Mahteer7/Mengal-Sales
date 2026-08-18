/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   MENGAL SALES — AUTH STORE (Zustand)
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

import { create } from 'zustand';
import { api } from '@/lib/api';

interface User {
  id: string;
  name: string;
  email: string | null;
  phone: string;
  role: string;
  createdAt: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  login: (identifier: string, password: string) => Promise<void>;
  register: (data: { name: string; phone: string; email?: string; password: string }) => Promise<void>;
  logout: () => Promise<void>;
  getMe: () => Promise<void>;
  clearUser: () => void;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,

  login: async (identifier, password) => {
    const res = await api.post<ApiResponse<{ user: User }>>('/auth/login', {
      identifier,
      password,
    });
    set({ user: res.data.user, isAuthenticated: true });
  },

  register: async (data) => {
    const res = await api.post<ApiResponse<{ user: User }>>('/auth/register', data);
    set({ user: res.data.user, isAuthenticated: true });
  },

  logout: async () => {
    try {
      await api.post('/auth/logout');
    } catch {
      // Clear local state even if API fails
    }
    set({ user: null, isAuthenticated: false });
  },

  getMe: async () => {
    try {
      const res = await api.get<ApiResponse<{ user: User }>>('/auth/me');
      set({ user: res.data.user, isAuthenticated: true, isLoading: false });
    } catch {
      set({ user: null, isAuthenticated: false, isLoading: false });
    }
  },

  clearUser: () => set({ user: null, isAuthenticated: false }),
}));
