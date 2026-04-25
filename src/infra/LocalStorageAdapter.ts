import { STORAGE_SCHEMA_VERSION } from '@/domain/constants';

export type WriteResult =
  | { ok: true }
  | { ok: false; error: 'QuotaExceeded' | 'SerializationError' | 'StorageFull' };

export interface LocalStorageAdapter {
  read<T>(key: string, defaults: T): T;
  write<T>(key: string, value: T): WriteResult;
  remove(key: string): void;
}

export interface AdapterOptions {
  trimCallback?: () => boolean; // 返り値: トリムが効いたか
  maxRetries?: number;
}

function isQuotaExceeded(e: unknown): boolean {
  if (!(e instanceof Error)) return false;
  return (
    e.name === 'QuotaExceededError' ||
    e.name === 'NS_ERROR_DOM_QUOTA_REACHED' ||
    /quota/i.test(e.message)
  );
}

export function createLocalStorageAdapter(opts: AdapterOptions = {}): LocalStorageAdapter {
  const maxRetries = opts.maxRetries ?? 3;

  return {
    read<T>(key: string, defaults: T): T {
      try {
        const raw = localStorage.getItem(key);
        if (raw === null) return defaults;
        const parsed = JSON.parse(raw) as { schemaVersion?: number; payload?: unknown };
        if (parsed.schemaVersion !== STORAGE_SCHEMA_VERSION) {
          return defaults;
        }
        return (parsed.payload as T) ?? defaults;
      } catch {
        return defaults;
      }
    },

    write<T>(key: string, value: T): WriteResult {
      let serialized: string;
      try {
        serialized = JSON.stringify({
          schemaVersion: STORAGE_SCHEMA_VERSION,
          payload: value,
        });
      } catch {
        return { ok: false, error: 'SerializationError' };
      }

      let attempt = 0;
      while (attempt <= maxRetries) {
        try {
          localStorage.setItem(key, serialized);
          return { ok: true };
        } catch (e) {
          if (!isQuotaExceeded(e)) {
            return { ok: false, error: 'SerializationError' };
          }
          // QuotaExceeded: トリム試行
          const trimmed = opts.trimCallback?.() ?? false;
          if (!trimmed) {
            return { ok: false, error: 'StorageFull' };
          }
          attempt++;
        }
      }
      return { ok: false, error: 'StorageFull' };
    },

    remove(key: string): void {
      try {
        localStorage.removeItem(key);
      } catch {
        // ignore
      }
    },
  };
}

export const defaultAdapter = createLocalStorageAdapter();
