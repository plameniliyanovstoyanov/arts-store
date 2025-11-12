import { CartState } from '@/features/cart/state/types';

/**
 * Get total number of items in cart
 */
export function getTotalItems(state: CartState): number {
  return state.items.reduce((total, item) => total + item.quantity, 0);
}

/**
 * Get total price of all items in cart
 */
export function getTotalPrice(state: CartState): number {
  return state.items.reduce((total, item) => total + item.price * item.quantity, 0);
}

/**
 * Get a specific cart item by ID
 */
export function getCartItemById(state: CartState, id: number) {
  return state.items.find((item) => item.id === id);
}
