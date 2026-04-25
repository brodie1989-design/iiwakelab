import type { Tone } from '@/domain/types';
import { TONE_LABELS } from '@/domain/types';
import { TONES } from '@/domain/constants';

interface Props {
  value: Tone | null;
  onChange: (v: Tone) => void;
}

export function ToneSelect({ value, onChange }: Props) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium text-slate-700">
        トーン
      </legend>
      <div className="flex flex-wrap gap-2">
        {TONES.map((t) => {
          const active = value === t;
          return (
            <button
              key={t}
              type="button"
              onClick={() => onChange(t)}
              aria-pressed={active}
              aria-label={`トーン ${TONE_LABELS[t]}`}
              className={'seg ' + (active ? 'seg-active' : '')}
            >
              {TONE_LABELS[t]}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
