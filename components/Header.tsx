'use client';

import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { useCartStore } from '@/features/cart/state/store';
import { getTotalItems } from '@/features/cart/state/getters';

/**
 * Main header component with logo and cart button
 */
export function Header() {
  const totalItems = useCartStore(getTotalItems);

  return (
    <header suppressHydrationWarning className="sticky top-0 z-50 bg-white border-b border-slate-100 shadow-sm p-4">
      <div className="max-w-6xl mx-auto px-4 lg:px-6">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-lg font-semibold text-slate-900 hover:text-violet-600 transition">
            Arts Store
          </Link>
          <Link
            href="/cart"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-violet-600 text-white px-6 py-3 text-sm font-semibold hover:bg-violet-700 transition shadow-sm min-w-[130px]"
          >
            <ShoppingCart size={18} />
            <span>Cart</span>
            {totalItems > 0 && (
              <span className="bg-white/20 text-white text-xs px-2 py-0.5 rounded-full font-semibold">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
