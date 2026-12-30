import { create } from 'zustand'

export const useFavorites = create((set, get) => ({
  ids: [],
  toggle: (id) =>
    set((state) => ({
      ids: state.ids.includes(id)
        ? state.ids.filter((x) => x !== id)
        : [...state.ids, id],
    })),
  isFavorite: (id) => get().ids.includes(id),
  clear: () => set({ ids: [] }),
}))