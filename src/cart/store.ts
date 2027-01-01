import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { LOCAL_STORAGE_CART_KEY } from '../constants.ts';

export type StoreCartItem = {
  id: number;
  quantity: number;
};

type StoreCart = {
  items: StoreCartItem[];
  addItem: (id: number) => void;
  reduceItem: (id: number) => void;
};

export const useCart = create<StoreCart>()(
  persist(
    (set) => ({
      items: [],

      addItem: (id) =>
        set((state) => {
          const existing = state.items.find((i) => i.id === id);
          if (existing) {
            return {
              items: state.items.map((i) => (i.id === id ? { ...i, quantity: i.quantity + 1 } : i)),
            };
          }
          return { items: [...state.items, { id, quantity: 1 }] };
        }),

      reduceItem: (id) =>
        set((state) => {
          const item = state.items.find((i) => i.id === id);
          if (item && item.quantity === 1) {
            return { items: state.items.filter((i) => i.id !== id) };
          }
          if (item && item.quantity > 1) {
            return {
              items: state.items.map((i) => (i.id === id ? { ...i, quantity: i.quantity - 1 } : i)),
            };
          }
          return state;
        }),
    }),
    {
      name: LOCAL_STORAGE_CART_KEY,
      partialize: (state) => ({ items: state.items }),
    },
  ),
);
