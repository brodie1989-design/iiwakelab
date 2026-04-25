import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Excuse } from '@/domain/types';
import { HISTORY_LIMIT, STORAGE_KEYS } from '@/domain/constants';
import { persistStorage, PERSIST_VERSION } from './persistStorage';

interface HistoryState {
  items: Excuse[];
  append: (newItems: Excuse[]) => void;
  remove: (id: string) => void;
  trimOldest: (n: number) => void;
  clear: () => void;
}

function sortDescAndTrim(items: Excuse[]): Excuse[] {
  return [...items]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, HISTORY_LIMIT);
}

export const useHistoryStore = create<HistoryState>()(
  persist(
    (set, get) => ({
      items: [],
      append: (newItems) => {
        const merged = sortDescAndTrim([...newItems, ...get().items]);
        set({ items: merged });
      },
      remove: (id) => {
        set({ items: get().items.filter((i) => i.id !== id) });
      },
      trimOldest: (n) => {
        const items = get().items;
        const next = items.slice(0, Math.max(0, items.length - n));
        set({ items: next });
      },
      clear: () => set({ items: [] }),
    }),
    {
      name: STORAGE_KEYS.history,
      version: PERSIST_VERSION,
      storage: persistStorage,
    },
  ),
);
