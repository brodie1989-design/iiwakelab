import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Excuse, FavoriteEntry } from '@/domain/types';
import { STORAGE_KEYS } from '@/domain/constants';
import { nowIso } from '@/domain/ids';
import { persistStorage, PERSIST_VERSION } from './persistStorage';

interface FavoritesState {
  items: FavoriteEntry[];
  add: (excuse: Excuse) => { added: boolean };
  remove: (id: string) => void;
  clear: () => void;
  has: (id: string) => boolean;
}

function sortDesc(items: FavoriteEntry[]): FavoriteEntry[] {
  return [...items].sort((a, b) => b.favoritedAt.localeCompare(a.favoritedAt));
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      items: [],
      add: (excuse) => {
        if (get().items.some((i) => i.id === excuse.id)) {
          return { added: false };
        }
        const entry: FavoriteEntry = { ...excuse, favoritedAt: nowIso() };
        set({ items: sortDesc([entry, ...get().items]) });
        return { added: true };
      },
      remove: (id) => {
        set({ items: get().items.filter((i) => i.id !== id) });
      },
      clear: () => set({ items: [] }),
      has: (id) => get().items.some((i) => i.id === id),
    }),
    {
      name: STORAGE_KEYS.favorites,
      version: PERSIST_VERSION,
      storage: persistStorage,
    },
  ),
);
