import { act } from '@testing-library/react';
import { LOCAL_STORAGE_CART_KEY } from '../constants';
import { useCart } from './store';

describe('store utilities', () => {
  beforeEach(() => {
    localStorage.clear();
    useCart.setState({ items: [] });
  });

  it('starts with an empty cart', () => {
    expect(useCart.getState().items).toEqual([]);
  });

  describe('addItem', () => {
    it('adds a one new item', () => {
      act(() => {
        useCart.getState().addItem(1);
      });

      expect(useCart.getState().items).toEqual([{ id: 1, quantity: 1 }]);
    });

    it('increments quantity', () => {
      act(() => {
        useCart.getState().addItem(1);
        useCart.getState().addItem(2);
        useCart.getState().addItem(1);
      });

      expect(useCart.getState().items).toEqual([
        { id: 1, quantity: 2 },
        { id: 2, quantity: 1 },
      ]);
    });
  });

  describe('reduceItem', () => {
    it('decrements quantity when quantity is greater than 1', () => {
      useCart.setState({
        items: [
          { id: 1, quantity: 3 },
          { id: 2, quantity: 2 },
        ],
      });

      act(() => {
        useCart.getState().reduceItem(1);
      });

      expect(useCart.getState().items).toEqual([
        { id: 1, quantity: 2 },
        { id: 2, quantity: 2 },
      ]);
    });

    it('removes the item when quantity is 1', () => {
      useCart.setState({
        items: [
          { id: 1, quantity: 1 },
          { id: 2, quantity: 2 },
        ],
      });

      act(() => {
        useCart.getState().reduceItem(1);
      });

      expect(useCart.getState().items).toEqual([{ id: 2, quantity: 2 }]);
    });

    it('do not reduce items when reducing an item not in the cart', () => {
      const initialItems = [{ id: 1, quantity: 2 }];
      useCart.setState({ items: initialItems });

      act(() => {
        useCart.getState().reduceItem(999);
      });

      expect(useCart.getState().items).toBe(initialItems);
      expect(useCart.getState().items).toEqual([{ id: 1, quantity: 2 }]);
    });
  });

  describe('persist middleware', () => {
    it('persists items to localStorage', () => {
      act(() => {
        useCart.getState().addItem(1);
        useCart.getState().addItem(1);
        useCart.getState().addItem(5);
      });

      const raw = localStorage.getItem(LOCAL_STORAGE_CART_KEY);
      expect(raw).not.toBeNull();

      const parsed = JSON.parse(raw!) as { state: Record<string, unknown> };
      expect(parsed.state).toEqual({
        items: [
          { id: 1, quantity: 2 },
          { id: 5, quantity: 1 },
        ],
      });
      expect(parsed.state).not.toHaveProperty('addItem');
      expect(parsed.state).not.toHaveProperty('reduceItem');
    });

    it('rehydrates items from localStorage', async () => {
      localStorage.setItem(
        LOCAL_STORAGE_CART_KEY,
        JSON.stringify({
          state: { items: [{ id: 7, quantity: 4 }] },
          version: 0,
        }),
      );

      await act(async () => {
        await useCart.persist.rehydrate();
      });

      expect(useCart.getState().items).toEqual([{ id: 7, quantity: 4 }]);
    });
  });
});
