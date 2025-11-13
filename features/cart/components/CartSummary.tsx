'use client';

import { useCartStore } from '@/features/cart/state/store';
import { getTotalItems, getTotalPrice } from '@/features/cart/state/getters';
import { formatPrice } from '@/lib/utils/price';

/**
 * Cart summary component showing total items and price
 */
export function CartSummary() {
  const totalItems = useCartStore(getTotalItems);
  const totalPrice = useCartStore(getTotalPrice);

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 sm:sticky sm:top-24">
      <h2 className="text-xl font-semibold text-slate-900 mb-6">
        Order Summary
      </h2>

      <div className="space-y-3 mb-6">
        <div className="flex items-center justify-between text-slate-600">
          <span>Total Items</span>
          <span className="font-medium">{totalItems}</span>
        </div>

        <div className="border-t border-slate-100 pt-3">
          <div className="flex items-center justify-between">
            <span className="text-lg font-semibold text-slate-900">Total</span>
            <span className="text-xl font-semibold text-slate-900">
              {formatPrice(totalPrice)}
            </span>
          </div>
        </div>
      </div>

      <button className="w-full inline-flex items-center justify-center rounded-full bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-violet-700 transition">
        Proceed to Checkout
      </button>

      <p className="text-xs text-slate-500 text-center mt-4">
        Taxes and shipping calculated at checkout
      </p>
    </div>
  );
}
