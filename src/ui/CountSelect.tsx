import { MIN_COUNT, MAX_COUNT } from '@/domain/constants';

interface Props {
  value: number;
  onChange: (n: number) => void;
}

export function CountSelect({ value, onChange }: Props) {
  const options: number[] = [];
  for (let i = MIN_COUNT; i <= MAX_COUNT; i++) options.push(i);

  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium text-slate-700">
        件数
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((n) => {
          const active = value === n;
          return (
            <button
              key={n}
              type="button"
              onClick={() => onChange(n)}
              aria-pressed={active}
              aria-label={`${n}件`}
              className={'seg ' + (active ? 'seg-active' : '')}
            >
              {n}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
