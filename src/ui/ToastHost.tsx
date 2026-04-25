import { useEffect } from 'react';
import { useUiStore } from '@/state/useUiStore';

export function ToastHost() {
  const toasts = useUiStore((s) => s.toasts);
  const dismiss = useUiStore((s) => s.dismissToast);

  useEffect(() => {
    const timers = toasts.map((t) =>
      setTimeout(() => dismiss(t.id), t.ttlMs),
    );
    return () => timers.forEach(clearTimeout);
  }, [toasts, dismiss]);

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex flex-col items-center gap-2 px-4"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          className={
            'pointer-events-auto rounded-full px-4 py-2 text-sm font-medium shadow-md ' +
            (t.variant === 'success'
              ? 'bg-emerald-600 text-white'
              : t.variant === 'error'
              ? 'bg-rose-600 text-white'
              : 'bg-slate-800 text-white')
          }
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}
