'use client';

import Link from 'next/link';
import { ShoppingBag, ArrowLeft } from 'lucide-react';
import { useCartStore } from '@/features/cart/state/store';
import { CartItemRow } from '@/features/cart/components/CartItemRow';
import { CartSummary } from '@/features/cart/components/CartSummary';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { useNavigationHistory } from '@/features/navigation/state/history';

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const hasHydrated = useCartStore((state) => state.hasHydrated);
  const lastProduct = useNavigationHistory((state) => state.lastProduct);
  const clearLastProduct = useNavigationHistory((state) => state.clearLastProduct);

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    ...(lastProduct ? [{ label: lastProduct.title, href: `/products/${lastProduct.id}` }] : []),
    { label: 'Cart' },
  ];

  if (!hasHydrated) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
        <div className="h-10 w-10 rounded-full border-2 border-violet-200 border-t-violet-600 animate-spin" />
      </div>
    );
  }

  const emptyStateHref = '/products';
  const emptyStateLabel = 'Back to Products';

  if (items.length === 0) {
    clearLastProduct();
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-violet-50 text-violet-600 mb-6">
            <ShoppingBag size={40} />
          </div>
          <h1 className="text-3xl font-semibold text-slate-900 mb-4">
            Your cart is empty
          </h1>
          <p className="text-slate-500 mb-8">
            Looks like you haven&apos;t added any products to your cart yet.
          </p>
          <Link
            href={emptyStateHref}
            className="inline-flex items-center gap-2 rounded-full bg-violet-600 px-6 py-3 text-sm font-semibold text-white hover:bg-violet-700 transition shadow-sm"
          >
            <ArrowLeft size={18} />
            {emptyStateLabel}
          </Link>
        </div>
      </div>
    );
  }

  clearLastProduct();

  return (
    <div className="max-w-6xl mx-auto px-4 lg:px-6 py-8">
      <div className="mb-6">
        <div className="mb-4">
          <Breadcrumbs items={breadcrumbItems} />
        </div>
        <h1 className="text-3xl font-semibold text-slate-900">
          Shopping Cart
        </h1>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <CartItemRow key={item.id} item={item} />
          ))}
        </div>
        <div className="lg:col-span-1">
          <CartSummary />
        </div>
      </div>
    </div>
  );
}

