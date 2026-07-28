import { create } from 'zustand';

export const useCartStore = create((set, get) => ({
  items: [],
  loading: false,

  setItems: (items) => set({ items }),
  addItem: (item) => set((s) => ({ items: [...s.items, item] })),
  removeItem: (id) => set((s) => ({ items: s.items.filter((i) => i._id !== id) })),
  clearCart: () => set({ items: [] }),
  setLoading: (loading) => set({ loading }),

  total: () => get().items.reduce((sum, i) => sum + i.productId.coinsRequired * i.quantity, 0),
  count: () => get().items.length,
}));
