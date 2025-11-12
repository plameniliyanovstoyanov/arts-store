import { networkClient } from '@/api/networkClient';
import { Product } from '@/features/products/types/product';

const API_BASE_URL = 'https://dummyjson.com';

/**
 * Fetch all products from DummyJSON API
 */
export async function fetchProducts(): Promise<Product[]> {
  const data = await networkClient.get<{ products: Product[] }>(`${API_BASE_URL}/products?limit=30`, {
    cache: 'no-store',
  });

  return data.products;
}

/**
 * Fetch a single product by ID from DummyJSON API
 */
export async function fetchProductById(id: number): Promise<Product> {
  return networkClient.get<Product>(`${API_BASE_URL}/products/${id}`, {
    cache: 'no-store',
  });
}
