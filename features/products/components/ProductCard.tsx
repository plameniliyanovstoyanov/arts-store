'use client';

import Image from 'next/image';
import type { MouseEvent } from 'react';
import Link from 'next/link';
import { Star, ShoppingBag } from 'lucide-react';
import { toast } from 'sonner';
import { useCartStore } from '@/features/cart/state/store';
import { formatPrice } from '@/lib/utils/price';

interface ProductCardProps {
  id: number;
  title: string;
  price: number;
  rating: number;
  thumbnail: string;
}

/**
 * Product card component displaying product info and add to cart button
 */
export function ProductCard({ id, title, price, rating, thumbnail }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    addItem({ id, title, price, thumbnail });
    
    toast.success('Added to cart!', {
      description: `${title} has been added to your cart.`,
    });
  };

  return (
    <Link
      href={`/products/${id}`}
      className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition p-4 flex flex-col justify-between group"
    >
      <div>
        <div className="relative overflow-hidden rounded-xl mb-4">
          <Image
            src={thumbnail}
            alt={title}
            width={400}
            height={300}
            loading="lazy"
            className="h-48 w-full object-cover transition duration-300 group-hover:scale-105"
            sizes="(min-width: 1024px) 31%, (min-width: 640px) 45%, 100%"
          />
        </div>

        <h3 className="text-base font-semibold text-slate-900 mb-2 line-clamp-2">
          {title}
        </h3>

        <div className="flex items-center gap-1 mb-3">
          <Star size={16} className="fill-yellow-400 text-yellow-400" />
          <span className="text-sm text-slate-500 font-medium">{rating.toFixed(1)}</span>
        </div>

        <p className="text-lg font-semibold text-slate-900">
          {formatPrice(price)}
        </p>
      </div>

      <button
        onClick={handleAddToCart}
        className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-full bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-700 transition shadow-sm"
      >
        <ShoppingBag size={18} />
        Add to Cart
      </button>
    </Link>
  );
}
