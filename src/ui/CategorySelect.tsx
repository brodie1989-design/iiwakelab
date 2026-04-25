import type { Category } from '@/domain/types';
import { CATEGORY_LABELS } from '@/domain/types';
import { CATEGORIES } from '@/domain/constants';

interface Props {
  value: Category | null;
  onChange: (v: Category) => void;
}

export function CategorySelect({ value, onChange }: Props) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium text-slate-700">
        カテゴリ
      </legend>
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((c) => {
          const active = value === c;
          return (
            <button
              key={c}
              type="button"
              onClick={() => onChange(c)}
              aria-pressed={active}
              aria-label={`カテゴリ ${CATEGORY_LABELS[c]}`}
              className={'seg ' + (active ? 'seg-active' : '')}
            >
              {CATEGORY_LABELS[c]}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
