import { useState } from 'react';
import type { Excuse } from '@/domain/types';
import { CATEGORY_LABELS, TONE_LABELS } from '@/domain/types';
import { clipboardAdapter } from '@/infra/ClipboardAdapter';
import { useUiStore } from '@/state/useUiStore';
import { useFavoritesStore } from '@/state/useFavoritesStore';

interface Props {
  excuse: Excuse;
  showRemove?: boolean;
  onRemove?: (id: string) => void;
}

export function ExcuseCard({ excuse, showRemove, onRemove }: Props) {
  const pushToast = useUiStore((s) => s.pushToast);
  const fav = useFavoritesStore((s) => s.has(excuse.id));
  const addFav = useFavoritesStore((s) => s.add);
  const removeFav = useFavoritesStore((s) => s.remove);
  const [fallbackOpen, setFallbackOpen] = useState(false);

  const onCopy = async () => {
    const r = await clipboardAdapter.write(excuse.text);
    if (r.ok) {
      pushToast('コピーしました', 'success', 2000);
    } else {
      pushToast(
        'コピーに失敗しました。手動で選択してください',
        'error',
        2500,
      );
      setFallbackOpen(true);
    }
  };

  const onToggleFav = () => {
    if (fav) {
      removeFav(excuse.id);
      pushToast('お気に入りから削除しました', 'info', 1500);
    } else {
      const res = addFav(excuse);
      pushToast(
        res.added ? 'お気に入りに登録しました' : '既に登録済みです',
        res.added ? 'success' : 'info',
        1500,
      );
    }
  };

  return (
    <article className="card">
      <div className="mb-2 flex flex-wrap items-center gap-2 text-xs">
        <span className="badge bg-slate-100 text-slate-700">
          {CATEGORY_LABELS[excuse.category]}
        </span>
        <span className="badge bg-slate-100 text-slate-700">
          {TONE_LABELS[excuse.tone]}
        </span>
        <span
          className={
            'badge ' +
            (excuse.source === 'local'
              ? 'bg-emerald-100 text-emerald-700'
              : 'bg-indigo-100 text-indigo-700')
          }
        >
          {excuse.source === 'local' ? 'ローカル' : 'リモート'}
        </span>
        {excuse.reused && (
          <span className="badge bg-amber-100 text-amber-700">再利用</span>
        )}
      </div>

      <p className="whitespace-pre-wrap text-slate-900 leading-relaxed">
        {excuse.text}
      </p>

      {fallbackOpen && (
        <div className="mt-3">
          <label className="text-xs text-slate-600">
            手動でコピーしてください:
          </label>
          <textarea
            readOnly
            value={excuse.text}
            className="mt-1 w-full rounded border border-slate-300 p-2 text-sm"
            rows={3}
            onFocus={(e) => e.currentTarget.select()}
          />
        </div>
      )}

      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={onCopy}
          className="btn-secondary"
          aria-label="本文をクリップボードにコピー"
        >
          📋 コピー
        </button>
        <button
          type="button"
          onClick={onToggleFav}
          className="btn-secondary"
          aria-label={fav ? 'お気に入りから外す' : 'お気に入りに登録'}
          aria-pressed={fav}
        >
          {fav ? '★ 登録済み' : '☆ お気に入り'}
        </button>
        {showRemove && onRemove && (
          <button
            type="button"
            onClick={() => onRemove(excuse.id)}
            className="btn-ghost text-rose-600 hover:bg-rose-50"
            aria-label="この項目を削除"
          >
            削除
          </button>
        )}
      </div>
    </article>
  );
}
