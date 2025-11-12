'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCartStore } from '@/features/cart/state/store';
import { CartItem } from '@/features/cart/state/types';
import { formatPrice } from '@/lib/utils/price';

interface CartItemRowProps {
  item: CartItem;
}

/**
 * Cart item row component with quantity controls and remove button
 */
export function CartItemRow({ item }: CartItemRowProps) {
  const { updateQuantity, removeItem } = useCartStore();

  const handleDecrease = () => {
    updateQuantity(item.id, item.quantity - 1);
  };

  const handleIncrease = () => {
    updateQuantity(item.id, item.quantity + 1);
  };

  const handleRemove = () => {
    removeItem(item.id);
  };

  const lineTotal = item.price * item.quantity;

  return (
    <div className="flex items-center gap-4 bg-white rounded-xl border border-slate-100 p-4 shadow-sm">
      {/* Product Image */}
      <Link href={`/products/${item.id}`} className="flex-shrink-0">
        <Image
          src={item.thumbnail}
          alt={item.title}
          width={80}
          height={80}
          className="h-20 w-20 rounded-lg object-cover transition hover:opacity-90"
        />
      </Link>

      {/* Product Info */}
      <div className="flex-1 min-w-0">
        <Link
          href={`/products/${item.id}`}
          className="text-base font-semibold text-slate-900 truncate mb-1 hover:text-violet-600 transition"
        >
          {item.title}
        </Link>
        <p className="text-sm text-slate-500">
          {formatPrice(item.price)} each
        </p>
      </div>

      {/* Quantity Controls */}
      <div className="flex items-center gap-3">
        <button
          onClick={handleDecrease}
          className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-violet-200 bg-white text-violet-700 hover:bg-violet-50 transition"
          aria-label="Decrease quantity"
        >
          <Minus size={16} />
        </button>
        
        <span className="text-base font-semibold text-slate-900 min-w-[2rem] text-center">
          {item.quantity}
        </span>
        
        <button
          onClick={handleIncrease}
          className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-violet-200 bg-white text-violet-700 hover:bg-violet-50 transition"
          aria-label="Increase quantity"
        >
          <Plus size={16} />
        </button>
      </div>

      {/* Line Total */}
      <div className="text-right min-w-[6rem]">
        <p className="text-lg font-semibold text-slate-900">
          {formatPrice(lineTotal)}
        </p>
      </div>

      {/* Remove Button */}
      <button
        onClick={handleRemove}
        className="inline-flex items-center justify-center w-8 h-8 rounded-full text-slate-400 hover:text-red-600 hover:bg-red-50 transition"
        aria-label="Remove item"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
}
