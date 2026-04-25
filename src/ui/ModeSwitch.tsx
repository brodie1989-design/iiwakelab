import type { GeneratorSource } from '@/domain/types';

interface Props {
  value: GeneratorSource;
  onChange: (v: GeneratorSource) => void;
  remoteEnabled: boolean;
}

export function ModeSwitch({ value, onChange, remoteEnabled }: Props) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium text-slate-700">
        生成方式
      </legend>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => onChange('local')}
          aria-pressed={value === 'local'}
          aria-label="ローカル生成(送信なし)"
          className={'seg ' + (value === 'local' ? 'seg-active' : '')}
        >
          ローカル
        </button>
        <button
          type="button"
          onClick={() => remoteEnabled && onChange('remote')}
          aria-pressed={value === 'remote'}
          aria-label="リモート生成(LLM使用)"
          disabled={!remoteEnabled}
          className={'seg ' + (value === 'remote' ? 'seg-active' : '') +
            (!remoteEnabled ? ' opacity-50 cursor-not-allowed' : '')}
        >
          リモート
        </button>
      </div>
      {!remoteEnabled && (
        <p className="mt-1 text-xs text-slate-500">
          リモート生成を使うには設定からAPIキーを登録してください。
        </p>
      )}
    </fieldset>
  );
}
