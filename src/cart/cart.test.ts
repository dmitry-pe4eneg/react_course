import {
  type CartItem,
  calculateCartCount,
  calculateCartTotal,
  getCartItems,
  getProductFromId,
} from './cart';
import type { StoreCartItem } from './store';
import { MOCK_CART_ITEM, MOCK_PRODUCT } from '../data/mocks.ts';

function createCartItem(overrides: Partial<CartItem> = {}): CartItem {
  return { ...MOCK_CART_ITEM, ...overrides };
}
describe('cart utilities', () => {
  describe('getProductFromId', () => {
    it('returns the matching product when found', () => {
      expect(getProductFromId(1)).toEqual(MOCK_PRODUCT);
    });

    it('returns null when no product matches the id', () => {
      expect(getProductFromId(999)).toBeNull();
    });
  });

  describe('getCartItems', () => {
    it('hydrates store items with matching product metadata', () => {
      const storeItems: StoreCartItem[] = [{ id: 1, quantity: 2 }];
      expect(getCartItems(storeItems)).toEqual([MOCK_CART_ITEM]);
    });

    it('omits items whose product id does not exist in PRODUCTS', () => {
      const storeItems: StoreCartItem[] = [
        { id: 404, quantity: 1 },
        { id: 1, quantity: 2 },
        { id: 999, quantity: 3 },
      ];

      expect(getCartItems(storeItems)).toEqual([MOCK_CART_ITEM]);
    });

    it('returns an empty array for empty input', () => {
      expect(getCartItems([])).toEqual([]);
    });
  });

  describe('calculateCartTotal', () => {
    it('returns 0 for an empty cart', () => {
      expect(calculateCartTotal([])).toBe(0);
    });

    it('calculates totals using cent rounding to avoid floating-point drift', () => {
      const items: CartItem[] = [
        createCartItem({ id: 1, quantity: 3, price: 0.1 }),
        createCartItem({ id: 2, quantity: 1, price: 0.2 }),
      ];

      expect(calculateCartTotal(items)).toBe(0.5);
    });

    it('rounds each item price to cents before multiplying by quantity', () => {
      const items: CartItem[] = [
        createCartItem({ id: 1, quantity: 2, price: 19.99 }),
        createCartItem({ id: 2, quantity: 1, price: 12.345 }),
      ];
      // (1999 * 2 + 1235 * 1) / 100 = 5233 / 100 = 52.33
      expect(calculateCartTotal(items)).toBe(52.33);
    });
  });

  describe('calculateCartCount', () => {
    it('returns 0 for an empty cart', () => {
      expect(calculateCartCount([])).toBe(0);
    });

    it('sums item quantities across the cart', () => {
      const items: CartItem[] = [
        createCartItem({ id: 1, quantity: 2 }),
        createCartItem({ id: 2, quantity: 5 }),
      ];

      expect(calculateCartCount(items)).toBe(7);
    });

    it('rounds fractional quantity sums to the nearest integer', () => {
      const items: CartItem[] = [
        createCartItem({ id: 1, quantity: 1.4 }),
        createCartItem({ id: 2, quantity: 1.2 }),
      ];

      expect(calculateCartCount(items)).toBe(3);
    });
  });
});
