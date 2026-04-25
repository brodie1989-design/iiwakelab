import { useSettingsStore } from '@/state/useSettingsStore';
import { useUiStore } from '@/state/useUiStore';

export function RemoteConsentDialog() {
  const modal = useUiStore((s) => s.modal);
  const closeModal = useUiStore((s) => s.closeModal);
  const grant = useSettingsStore((s) => s.grantRemoteConsent);
  const setMode = useSettingsStore((s) => s.setGeneratorMode);

  if (modal !== 'remoteConsent') return null;

  const onAgree = () => {
    grant();
    closeModal();
  };
  const onDecline = () => {
    setMode('local');
    closeModal();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consent-title"
    >
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
        <h2 id="consent-title" className="text-lg font-bold text-slate-900">
          外部APIへの送信について
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-700">
          リモート生成モードを使用すると、選択したカテゴリ・トーン・件数・直近履歴の本文が
          外部のLLM APIプロバイダ(例: OpenAI)に送信されます。
        </p>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">
          ローカル生成モードでは、外部送信は一切発生しません。
        </p>
        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onDecline}
            className="btn-secondary"
            aria-label="同意せず、ローカル生成を使う"
          >
            ローカルのみ使う
          </button>
          <button
            type="button"
            onClick={onAgree}
            className="btn-primary"
            aria-label="外部API送信に同意する"
          >
            同意して続ける
          </button>
        </div>
      </div>
    </div>
  );
}
