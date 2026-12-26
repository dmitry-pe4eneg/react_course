import { type Product, PRODUCTS } from '../data/products.ts';
import type { StoreCartItem } from './store.ts';

export type CartItem = {
  id: number;
  quantity: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
};

export function getProductFromId(id: number): Product | null {
  return PRODUCTS.filter((product) => product.id === id)[0] || null;
}
export function getCartItems(items: StoreCartItem[]): CartItem[] {
  return items.flatMap((i) => {
    const product: Product | null = getProductFromId(i.id);
    if (!product) return [];
    return {
      id: i.id,
      quantity: i.quantity,
      title: product.title,
      price: product.price,
      description: product.description,
      category: product.category,
      image: product.image,
    };
  });
}

export function calculateCartTotal(items: CartItem[]): number {
  const totalInCents = items.reduce((sum, item) => {
    const priceInCents = Math.round(item.price * 100);
    return sum + priceInCents * item.quantity;
  }, 0);
  return totalInCents / 100;
}

export function calculateCartCount(items: CartItem[]): number {
  return (Math.round(items.reduce((sum, i) => sum + i.quantity, 0)) * 100) / 100;
}
