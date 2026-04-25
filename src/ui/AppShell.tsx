import { useEffect, useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { ToastHost } from './ToastHost';
import { RemoteConsentDialog } from './RemoteConsentDialog';
import { useUiStore } from '@/state/useUiStore';
import { useSettingsStore } from '@/state/useSettingsStore';

const navItems: { to: string; label: string }[] = [
  { to: '/', label: '生成' },
  { to: '/history', label: '履歴' },
  { to: '/favorites', label: 'お気に入り' },
  { to: '/settings', label: '設定' },
];

export function AppShell() {
  const [open, setOpen] = useState(false);
  const openModal = useUiStore((s) => s.openModal);
  const mode = useSettingsStore((s) => s.generatorMode);
  const consent = useSettingsStore((s) => s.remoteConsent);

  // Remote モードで未同意のときにダイアログを出す
  useEffect(() => {
    if (mode === 'remote' && !consent) {
      openModal('remoteConsent');
    }
  }, [mode, consent, openModal]);

  return (
    <div className="min-h-full">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-brand-600 text-sm font-bold text-white">
              言
            </div>
            <h1 className="text-base font-semibold tracking-tight text-slate-900 sm:text-lg">
              言い訳ラボ
            </h1>
            <span className="hidden text-xs text-slate-500 sm:inline">
              自宅勤務 言い訳 生成ツール
            </span>
          </div>

          {/* Desktop nav */}
          <nav className="hidden gap-1 sm:flex" aria-label="primary">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  'rounded-md px-3 py-2 text-sm font-medium ' +
                  (isActive
                    ? 'bg-brand-50 text-brand-700'
                    : 'text-slate-600 hover:bg-slate-100')
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="btn-ghost sm:hidden"
            aria-label="メニューを開く"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span aria-hidden="true">☰</span>
          </button>
        </div>

        {/* Mobile nav */}
        {open && (
          <nav
            aria-label="mobile"
            className="border-t border-slate-200 bg-white sm:hidden"
            onClick={() => setOpen(false)}
          >
            <ul className="mx-auto max-w-5xl px-2 py-2">
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      'block rounded-md px-3 py-3 text-sm font-medium ' +
                      (isActive
                        ? 'bg-brand-50 text-brand-700'
                        : 'text-slate-700 hover:bg-slate-100')
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6">
        <Outlet />
      </main>

      <footer className="mx-auto max-w-5xl px-4 py-8 text-center text-xs text-slate-500">
        <p>
          言い訳ラボ -
          すべてのデータはお使いのブラウザにのみ保存されます (外部送信なし)。
        </p>
        <p className="mt-1">
          ※ 生成内容はユーモア・参考用途です。実際の業務連絡での使用は自己責任でお願いします。
        </p>
        <nav className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
          <a href="#/about" className="text-slate-600 hover:text-brand-600 hover:underline">
            このサイトについて
          </a>
          <span aria-hidden="true">·</span>
          <a href="#/privacy" className="text-slate-600 hover:text-brand-600 hover:underline">
            プライバシーポリシー
          </a>
          <span aria-hidden="true">·</span>
          <a href="#/terms" className="text-slate-600 hover:text-brand-600 hover:underline">
            利用規約
          </a>
        </nav>
      </footer>

      <ToastHost />
      <RemoteConsentDialog />
    </div>
  );
}
