import { create } from 'zustand'

export const useCart = create((set) => ({
  items: [],
  add: (product) =>
    set((state) => {
      const found = state.items.find((x) => x.id === product.id)
      if (found) {
        return {
          items: state.items.map((x) =>
            x.id === product.id ? { ...x, qty: x.qty + 1 } : x
          ),
        }
      }
      return {
        items: [
          ...state.items,
          {
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.images?.[0] || '',
            qty: 1,
          },
        ],
      }
    }),
  remove: (id) =>
    set((state) => ({ items: state.items.filter((x) => x.id !== id) })),
  clear: () => set({ items: [] }),
}))