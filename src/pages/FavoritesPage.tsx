import { useFavoritesStore } from '@/state/useFavoritesStore';
import { ExcuseCard } from '@/ui/ExcuseCard';

export function FavoritesPage() {
  const items = useFavoritesStore((s) => s.items);
  const remove = useFavoritesStore((s) => s.remove);

  return (
    <section className="space-y-4">
      <header>
        <h2 className="text-lg font-semibold text-slate-900">お気に入り</h2>
        <p className="text-xs text-slate-500">{items.length}件</p>
      </header>

      {items.length === 0 ? (
        <p className="card text-sm text-slate-500">
          お気に入りはまだありません。気に入った言い訳を★でストックしましょう。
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
