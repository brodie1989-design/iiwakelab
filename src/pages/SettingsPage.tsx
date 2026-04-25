import { useState } from 'react';
import type { Category, Tone } from '@/domain/types';
import { CATEGORY_LABELS, TONE_LABELS } from '@/domain/types';
import { CATEGORIES, TONES } from '@/domain/constants';
import { useSettingsStore } from '@/state/useSettingsStore';
import { useUiStore } from '@/state/useUiStore';
import { createRemoteGenerator } from '@/domain/RemoteGenerator';

export function SettingsPage() {
  const s = useSettingsStore();
  const pushToast = useUiStore((x) => x.pushToast);
  const openModal = useUiStore((x) => x.openModal);
  const [keyDraft, setKeyDraft] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [validating, setValidating] = useState(false);
  const [validateMsg, setValidateMsg] = useState<string | null>(null);

  const onSaveKey = () => {
    const k = keyDraft.trim();
    if (!k) {
      pushToast('APIキーを入力してください', 'error', 2000);
      return;
    }
    s.setApiKey(k);
    setKeyDraft('');
    pushToast('APIキーを保存しました', 'success', 2000);
  };

  const onDeleteKey = () => {
    s.deleteApiKey();
    pushToast('APIキーを削除し、ローカル生成にフォールバックしました', 'info', 2500);
  };

  const onValidate = async () => {
    if (!s.apiKey) {
      pushToast('先にAPIキーを保存してください', 'error', 2000);
      return;
    }
    setValidating(true);
    setValidateMsg(null);
    try {
      const remote = createRemoteGenerator();
      const r = await remote.validateKey(s.apiKey);
      setValidateMsg(r.message);
      pushToast(r.message, r.ok ? 'success' : 'error', 2500);
    } finally {
      setValidating(false);
    }
  };

  const onModeChange = (mode: 'local' | 'remote') => {
    s.setGeneratorMode(mode);
    if (mode === 'remote' && !s.remoteConsent) {
      openModal('remoteConsent');
    }
  };

  return (
    <section className="space-y-6">
      <h2 className="text-lg font-semibold text-slate-900">設定</h2>

      {/* APIキー */}
      <div className="card space-y-3">
        <h3 className="font-semibold text-slate-800">外部 LLM API キー</h3>
        <p className="text-xs text-slate-500">
          リモート生成を使う場合のみ必要です。OpenAI 互換の API キーをご利用ください。
          キーはお使いのブラウザにのみ保存されます。
        </p>
        <div className="flex flex-wrap gap-2">
          <input
            type={showKey ? 'text' : 'password'}
            placeholder={s.apiKey ? '保存済み (再入力で上書き)' : 'sk-...'}
            value={keyDraft}
            onChange={(e) => setKeyDraft(e.target.value)}
            className="flex-1 min-w-0 rounded border border-slate-300 px-3 py-2 text-sm"
            aria-label="APIキー"
            autoComplete="off"
          />
          <button
            type="button"
            onClick={() => setShowKey((v) => !v)}
            className="btn-secondary"
            aria-label={showKey ? 'APIキーを隠す' : 'APIキーを表示'}
          >
            {showKey ? '隠す' : '表示'}
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={onSaveKey} className="btn-primary">
            保存
          </button>
          <button
            type="button"
            onClick={onValidate}
            disabled={validating || !s.apiKey}
            className="btn-secondary"
          >
            {validating ? '検証中…' : '検証'}
          </button>
          {s.apiKey && (
            <button
              type="button"
              onClick={onDeleteKey}
              className="btn-ghost text-rose-600 hover:bg-rose-50"
            >
              削除
            </button>
          )}
        </div>
        {validateMsg && (
          <p className="text-sm text-slate-600">{validateMsg}</p>
        )}
      </div>

      {/* 生成モード */}
      <div className="card space-y-3">
        <h3 className="font-semibold text-slate-800">既定の生成モード</h3>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => onModeChange('local')}
            aria-pressed={s.generatorMode === 'local'}
            className={'seg ' + (s.generatorMode === 'local' ? 'seg-active' : '')}
          >
            ローカル(送信なし)
          </button>
          <button
            type="button"
            onClick={() => onModeChange('remote')}
            aria-pressed={s.generatorMode === 'remote'}
            disabled={!s.apiKey}
            className={
              'seg ' +
              (s.generatorMode === 'remote' ? 'seg-active' : '') +
              (!s.apiKey ? ' opacity-50 cursor-not-allowed' : '')
            }
          >
            リモート(LLM)
          </button>
        </div>
        <p className="text-xs text-slate-500">
          リモート同意状態: {s.remoteConsent ? '同意済み' : '未同意'}
        </p>
      </div>

      {/* デフォルト */}
      <div className="card space-y-3">
        <h3 className="font-semibold text-slate-800">既定の選択</h3>
        <div>
          <label className="mb-1 block text-sm text-slate-700">既定カテゴリ</label>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => s.setDefaultCategory(null)}
              aria-pressed={s.defaultCategory === null}
              className={'seg ' + (s.defaultCategory === null ? 'seg-active' : '')}
            >
              未指定
            </button>
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => s.setDefaultCategory(c as Category)}
                aria-pressed={s.defaultCategory === c}
                className={'seg ' + (s.defaultCategory === c ? 'seg-active' : '')}
              >
                {CATEGORY_LABELS[c]}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="mb-1 block text-sm text-slate-700">既定トーン</label>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => s.setDefaultTone(null)}
              aria-pressed={s.defaultTone === null}
              className={'seg ' + (s.defaultTone === null ? 'seg-active' : '')}
            >
              未指定
            </button>
            {TONES.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => s.setDefaultTone(t as Tone)}
                aria-pressed={s.defaultTone === t}
                className={'seg ' + (s.defaultTone === t ? 'seg-active' : '')}
              >
                {TONE_LABELS[t]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* プライバシーリマインダ */}
      <div className="card text-sm text-slate-600">
        <h3 className="font-semibold text-slate-800">プライバシー</h3>
        <ul className="mt-2 list-disc pl-5 leading-relaxed">
          <li>履歴・お気に入り・設定はすべて localStorage に保存され、外部送信されません。</li>
          <li>ローカル生成では一切ネットワーク通信が発生しません。</li>
          <li>リモート生成を選んだ場合のみ、選択中のカテゴリ・トーン・件数・直近本文が外部APIに送信されます。</li>
        </ul>
      </div>
    </section>
  );
}
