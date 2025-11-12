'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { ArrowLeft, ShoppingBag, Star } from 'lucide-react';
import { toast } from 'sonner';
import { useCartStore } from '@/features/cart/state/store';
import { Product } from '@/features/products/types/product';
import { formatPrice } from '@/lib/utils/price';
import { useNavigationHistory } from '@/features/navigation/state/history';

interface ProductDetailsContentProps {
  product: Product;
}

export function ProductDetailsContent({ product }: ProductDetailsContentProps) {
  const [selectedImage, setSelectedImage] = useState<string>(product.images[0] || product.thumbnail);
  const addItem = useCartStore((state) => state.addItem);
  const reviewCount = Math.floor(((product.id * 73) % 400) + 120);
  const setLastProduct = useNavigationHistory((state) => state.setLastProduct);
  const handleBack = () => {
    if (typeof window === 'undefined') return;
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = '/';
    }
  };

  useEffect(() => {
    setLastProduct({ id: product.id, title: product.title });
  }, [product.id, product.title, setLastProduct]);

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      title: product.title,
      price: product.price,
      thumbnail: product.thumbnail,
    });

    toast.success('Added to cart!', {
      description: `${product.title} has been added to your cart.`,
    });
  };

  const discountedPrice = product.price * (1 - product.discountPercentage / 100);

  return (
    <div className="max-w-6xl mx-auto px-4 lg:px-6 py-6">
      <button
        type="button"
        onClick={handleBack}
        className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-violet-600 transition mb-6"
      >
        <ArrowLeft size={16} />
        Back
      </button>

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden mb-4">
            <Image
              src={selectedImage}
              alt={product.title}
              width={720}
              height={720}
              priority
              className="h-96 w-full object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>

          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {product.images.map((image, index) => (
                <button
                  key={image}
                  onClick={() => setSelectedImage(image)}
                  className={`rounded-lg border-2 overflow-hidden transition ${
                    selectedImage === image
                      ? 'border-violet-600'
                      : 'border-slate-200 hover:border-violet-300'
                  }`}
                  aria-label={`Select image ${index + 1}`}
                  type="button"
                >
                  <Image
                    src={image}
                    alt={`${product.title} ${index + 1}`}
                    width={120}
                    height={120}
                    loading="lazy"
                    className="h-20 w-full object-cover"
                    sizes="96px"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <div className="flex items-center gap-2 mb-4">
              <span className="inline-flex items-center rounded-full bg-violet-50 px-3 py-1 text-xs font-medium text-violet-700">
                {product.category}
              </span>
              {product.brand && (
                <span className="text-sm text-slate-500">
                  by {product.brand}
                </span>
              )}
            </div>

            <h1 className="text-3xl font-semibold text-slate-900 mb-4">
              {product.title}
            </h1>

            <div className="flex items-center gap-2 mb-6">
              <div className="flex items-center gap-1">
                <Star size={18} className="fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-medium text-slate-900">
                  {product.rating.toFixed(1)}
                </span>
              </div>
              <span className="text-sm text-slate-500">
                ({reviewCount} reviews)
              </span>
            </div>

            <div className="mb-6">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-3xl font-semibold text-slate-900">
                  {formatPrice(discountedPrice)}
                </span>
                {product.discountPercentage > 0 && (
                  <>
                    <span className="text-xl text-slate-400 line-through">
                      {formatPrice(product.price)}
                    </span>
                    <span className="inline-flex items-center rounded-full bg-green-50 px-2.5 py-0.5 text-sm font-semibold text-green-700">
                      -{product.discountPercentage.toFixed(0)}%
                    </span>
                  </>
                )}
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-base font-semibold text-slate-900 mb-2">
                Description
              </h2>
              <p className="text-slate-600 leading-relaxed">
                {product.description}
              </p>
            </div>

            <button
              onClick={handleAddToCart}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-violet-600 px-6 py-3.5 text-base font-semibold text-white hover:bg-violet-700 transition shadow-sm"
              type="button"
            >
              <ShoppingBag size={20} />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

