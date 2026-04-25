import { create } from 'zustand';

export type ToastVariant = 'info' | 'success' | 'error';

export interface Toast {
  id: string;
  message: string;
  variant: ToastVariant;
  ttlMs: number;
}

export type ModalKind = 'remoteConsent' | null;

interface UiState {
  toasts: Toast[];
  generating: boolean;
  modal: ModalKind;
  pushToast: (message: string, variant?: ToastVariant, ttlMs?: number) => void;
  dismissToast: (id: string) => void;
  setGenerating: (g: boolean) => void;
  openModal: (kind: Exclude<ModalKind, null>) => void;
  closeModal: () => void;
}

let _counter = 0;
function nextId() {
  _counter++;
  return `t-${Date.now()}-${_counter}`;
}

export const useUiStore = create<UiState>((set, get) => ({
  toasts: [],
  generating: false,
  modal: null,
  pushToast: (message, variant = 'info', ttlMs = 2000) => {
    const t: Toast = { id: nextId(), message, variant, ttlMs };
    set({ toasts: [...get().toasts, t] });
  },
  dismissToast: (id) => {
    set({ toasts: get().toasts.filter((t) => t.id !== id) });
  },
  setGenerating: (g) => set({ generating: g }),
  openModal: (kind) => set({ modal: kind }),
  closeModal: () => set({ modal: null }),
}));
