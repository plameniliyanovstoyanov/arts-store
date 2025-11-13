'use client';

import { create } from 'zustand';
import { persist, createJSONStorage, StateStorage } from 'zustand/middleware';

interface LastProduct {
  id: number;
  title: string;
}

interface NavigationState {
  lastProduct: LastProduct | null;
  setLastProduct: (product: LastProduct) => void;
  clearLastProduct: () => void;
}

export const useNavigationHistory = create<NavigationState>()(
  persist(
    (set) => ({
      lastProduct: null,
      setLastProduct: (product) => set({ lastProduct: product }),
      clearLastProduct: () => set({ lastProduct: null }),
    }),
    {
      name: 'navigation-history',
      storage: createJSONStorage(() =>
        typeof window !== 'undefined' ? sessionStorage : createNoopStorage(),
      ),
      partialize: (state) => ({ lastProduct: state.lastProduct }),
    },
  ),
);

function createNoopStorage(): StateStorage {
  return {
    getItem: () => null,
    setItem: () => undefined,
    removeItem: () => undefined,
  };
}

