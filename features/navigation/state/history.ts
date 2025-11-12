'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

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
      storage: createJSONStorage(() => sessionStorage),
      partialize: (state) => ({ lastProduct: state.lastProduct }),
    },
  ),
);

