import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { fetchProductById } from '@/features/products/api';
import { ProductDetailsContent } from '@/features/products/components/ProductDetailsContent';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';

export const dynamic = 'force-dynamic';

interface ProductPageProps {
  params: { id: string };
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const productId = Number(params.id);
  if (Number.isNaN(productId)) {
    return {
      title: 'Product Not Found | Sunny Shop Shine',
    };
  }

  try {
    const product = await fetchProductById(productId);
    return {
      title: `${product.title} | Sunny Shop Shine`,
      description: product.description,
    };
  } catch {
    return {
      title: 'Product Not Found | Sunny Shop Shine',
    };
  }
}

export default async function ProductDetailsPage({ params }: ProductPageProps) {
  const productId = Number(params.id);

  if (Number.isNaN(productId)) {
    notFound();
  }

  try {
    const product = await fetchProductById(productId);
    return (
      <>
        <div className="max-w-6xl mx-auto px-4 lg:px-6 pt-6">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: product.title },
            ]}
          />
        </div>
        <ProductDetailsContent product={product} />
      </>
    );
  } catch (error) {
    console.error(error);
    notFound();
  }
}

