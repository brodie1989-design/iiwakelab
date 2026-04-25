import { useHistoryStore } from '@/state/useHistoryStore';
import { ExcuseCard } from '@/ui/ExcuseCard';
import { HISTORY_LIMIT } from '@/domain/constants';

export function HistoryPage() {
  const items = useHistoryStore((s) => s.items);
  const remove = useHistoryStore((s) => s.remove);
  const clear = useHistoryStore((s) => s.clear);

  return (
    <section className="space-y-4">
      <header className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">履歴</h2>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span>
            {items.length} / {HISTORY_LIMIT}件
          </span>
          {items.length > 0 && (
            <button
              type="button"
              onClick={() => {
                if (confirm('履歴をすべて削除しますか?')) clear();
              }}
              className="btn-ghost text-rose-600 hover:bg-rose-50"
              aria-label="履歴をすべて削除"
            >
              全削除
            </button>
          )}
        </div>
      </header>

      {items.length === 0 ? (
        <p className="card text-sm text-slate-500">
          まだ履歴がありません。生成画面から作成してみましょう。
        </p>
      ) : (
        <ul className="space-y-3">
          {items.map((e) => (
            <li key={e.id}>
              <ExcuseCard excuse={e} showRemove onRemove={remove} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
