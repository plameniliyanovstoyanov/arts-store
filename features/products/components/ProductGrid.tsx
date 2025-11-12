import { Product } from '@/features/products/types/product';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
}

/**
 * Grid component displaying multiple product cards
 */
export function ProductGrid({ products }: ProductGridProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          id={product.id}
          title={product.title}
          price={product.price}
          rating={product.rating}
          thumbnail={product.thumbnail}
        />
      ))}
    </div>
  );
}
