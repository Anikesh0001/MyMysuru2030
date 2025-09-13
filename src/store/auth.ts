import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '@/types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  language: 'en' | 'kn';
  login: (user: User) => void;
  logout: () => void;
  updateTokens: (tokens: number) => void;
  setLanguage: (lang: 'en' | 'kn') => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      language: 'en',
      login: (user) => set({ user, isAuthenticated: true }),
      logout: () => set({ user: null, isAuthenticated: false }),
      updateTokens: (tokens) =>
        set((state) => ({
          user: state.user ? { ...state.user, tokens } : null,
        })),
      setLanguage: (language) => set({ language }),
    }),
    {
      name: 'greenchain-auth',
    }
  )
);