import { useEffect, useMemo, useState } from 'react';
import type { Category, Excuse, GeneratorSource, Tone } from '@/domain/types';
import { CategorySelect } from '@/ui/CategorySelect';
import { ToneSelect } from '@/ui/ToneSelect';
import { CountSelect } from '@/ui/CountSelect';
import { ModeSwitch } from '@/ui/ModeSwitch';
import { ExcuseCard } from '@/ui/ExcuseCard';
import { useUiStore } from '@/state/useUiStore';
import { useHistoryStore } from '@/state/useHistoryStore';
import { useSettingsStore } from '@/state/useSettingsStore';
import { validateGenerateParams } from '@/domain/validator';
import { buildGenerator } from '@/domain/buildGenerator';

export function GeneratePage() {
  const settings = useSettingsStore();
  const pushToast = useUiStore((s) => s.pushToast);
  const setGenerating = useUiStore((s) => s.setGenerating);
  const generating = useUiStore((s) => s.generating);
  const append = useHistoryStore((s) => s.append);

  const [category, setCategory] = useState<Category | null>(
    settings.defaultCategory,
  );
  const [tone, setTone] = useState<Tone | null>(settings.defaultTone);
  const [count, setCount] = useState<number>(3);
  const [mode, setMode] = useState<GeneratorSource>(settings.generatorMode);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<Excuse[]>([]);

  const generator = useMemo(() => buildGenerator(), []);

  // 設定の defaultCategory/Tone が変わった時(初回ロード後など)に反映
  useEffect(() => {
    if (category === null && settings.defaultCategory) {
      setCategory(settings.defaultCategory);
    }
    if (tone === null && settings.defaultTone) {
      setTone(settings.defaultTone);
    }
    setMode(settings.generatorMode);
  }, [
    settings.defaultCategory,
    settings.defaultTone,
    settings.generatorMode,
  ]);

  const remoteEnabled = !!settings.apiKey;

  const onGenerate = async () => {
    setError(null);
    const v = validateGenerateParams({ category, tone, count, mode });
    if (!v.ok) {
      setError(v.message);
      pushToast(v.message, 'error', 2500);
      return;
    }
    setGenerating(true);
    try {
      const out = await generator.generate(v.value);
      setResults(out);
      append(out);
    } catch (e) {
      pushToast(
        e instanceof Error ? e.message : '生成に失敗しました',
        'error',
        2500,
      );
    } finally {
      setGenerating(false);
    }
  };

  return (
    <section className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="card space-y-4">
          <CategorySelect value={category} onChange={setCategory} />
          <ToneSelect value={tone} onChange={setTone} />
          <CountSelect value={count} onChange={setCount} />
          <ModeSwitch
            value={mode}
            onChange={setMode}
            remoteEnabled={remoteEnabled}
          />
          {error && (
            <p
              role="alert"
              className="rounded border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700"
            >
              {error}
            </p>
          )}
          <button
            type="button"
            onClick={onGenerate}
            disabled={generating}
            className="btn-primary w-full"
            aria-label="言い訳を生成する"
          >
            {generating ? '生成中…' : '言い訳を生成する'}
          </button>
          <p className="text-xs text-slate-500">
            生成された言い訳は履歴に自動保存されます。
            ローカル生成では外部送信は一切ありません。
          </p>
        </div>

        <div className="space-y-3">
          {results.length === 0 ? (
            <div className="card text-sm text-slate-500">
              <p>カテゴリ・トーン・件数を選んで生成ボタンを押してください。</p>
              <ul className="mt-3 list-disc pl-5 text-xs leading-relaxed">
                <li>すべてブラウザのみで動作(送信なし)</li>
                <li>履歴は自動保存・お気に入り登録可能</li>
                <li>同じ言い訳が直近7日で被らないよう自動回避</li>
              </ul>
            </div>
          ) : (
            results.map((r) => <ExcuseCard key={r.id} excuse={r} />)
          )}
        </div>
      </div>
    </section>
  );
}
