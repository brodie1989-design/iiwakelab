import { createJSONStorage, type StateStorage } from 'zustand/middleware';
import { STORAGE_SCHEMA_VERSION } from '@/domain/constants';

// Zustand persist にカスタムストレージを差し込むためのラッパ。
// QuotaExceeded 時は呼び出し側ストアの trim を期待する単純実装。
const wrappedStorage: StateStorage = {
  getItem: (name) => {
    try {
      return localStorage.getItem(name);
    } catch {
      return null;
    }
  },
  setItem: (name, value) => {
    try {
      localStorage.setItem(name, value);
    } catch {
      // 容量超過は呼び出し側でハンドルされる前提(historyStore で trim 後にリトライ)
      throw (typeof DOMException !== 'undefined'
        ? new DOMException('Quota exceeded', 'QuotaExceededError')
        : new Error('QuotaExceededError'));
    }
  },
  removeItem: (name) => {
    try {
      localStorage.removeItem(name);
    } catch {
      // ignore
    }
  },
};

export const persistStorage = createJSONStorage(() => wrappedStorage);

export const PERSIST_VERSION = STORAGE_SCHEMA_VERSION;
