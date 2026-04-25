import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Category, GeneratorSource, Settings, Tone } from '@/domain/types';
import { STORAGE_KEYS } from '@/domain/constants';
import { nowIso } from '@/domain/ids';
import { persistStorage, PERSIST_VERSION } from './persistStorage';

interface SettingsState extends Settings {
  setApiKey: (key: string) => void;
  deleteApiKey: () => void;
  setDefaultCategory: (cat: Category | null) => void;
  setDefaultTone: (tone: Tone | null) => void;
  setGeneratorMode: (mode: GeneratorSource) => void;
  grantRemoteConsent: () => void;
  revokeRemoteConsent: () => void;
}

const initialState: Settings = {
  apiKey: null,
  defaultCategory: null,
  defaultTone: null,
  generatorMode: 'local',
  remoteConsent: false,
  createdAt: nowIso(),
  updatedAt: nowIso(),
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      ...initialState,
      setApiKey: (key) =>
        set(() => ({ apiKey: key, updatedAt: nowIso() })),
      deleteApiKey: () =>
        set(() => ({
          apiKey: null,
          generatorMode: 'local',
          updatedAt: nowIso(),
        })),
      setDefaultCategory: (cat) =>
        set(() => ({ defaultCategory: cat, updatedAt: nowIso() })),
      setDefaultTone: (tone) =>
        set(() => ({ defaultTone: tone, updatedAt: nowIso() })),
      setGeneratorMode: (mode) =>
        set(() => ({ generatorMode: mode, updatedAt: nowIso() })),
      grantRemoteConsent: () =>
        set(() => ({ remoteConsent: true, updatedAt: nowIso() })),
      revokeRemoteConsent: () =>
        set(() => ({ remoteConsent: false, updatedAt: nowIso() })),
    }),
    {
      name: STORAGE_KEYS.settings,
      version: PERSIST_VERSION,
      storage: persistStorage,
    },
  ),
);
