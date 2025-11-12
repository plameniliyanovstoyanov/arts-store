import Link from 'next/link';
import { fetchProducts } from '@/features/products/api';
import { ProductGrid } from '@/features/products/components/ProductGrid';

export const revalidate = 0;

export default async function ProductsPage() {
  try {
    const products = await fetchProducts();

    return (
      <div className="max-w-6xl mx-auto px-4 lg:px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-slate-900 mb-2">
            Discover Our Products
          </h1>
          <p className="text-slate-500">
            Browse our collection of high-quality products
          </p>
        </div>

        <ProductGrid products={products} />
      </div>
    );
  } catch (error) {
    console.error(error);

    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <h1 className="text-2xl font-semibold text-slate-900 mb-4">
            Failed to load products. Please try again.
          </h1>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full bg-violet-600 px-6 py-3 text-sm font-semibold text-white hover:bg-violet-700 transition"
          >
            Reload Page
          </Link>
        </div>
      </div>
    );
  }
}


