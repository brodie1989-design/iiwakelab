import type {
  Excuse,
  ExcuseGenerator,
  GenerateParams,
  LocalGenerator,
  RecentWindowFilter,
  RemoteGenerator,
} from './types';
import { RECENT_WINDOW_DAYS } from './constants';

export interface FacadeDeps {
  local: LocalGenerator;
  remote: RemoteGenerator | (() => RemoteGenerator);
  getMode: () => GenerateParams['mode'];
  getApiKey: () => string | null;
  getRecentHistory: () => { text: string; createdAt: string }[];
  dedup: RecentWindowFilter;
  notifyError?: (message: string) => void;
}

function resolveRemote(r: FacadeDeps['remote']): RemoteGenerator {
  return typeof r === 'function' ? r() : r;
}

export function createExcuseGeneratorFacade(deps: FacadeDeps): ExcuseGenerator {
  return {
    async generate(params: GenerateParams): Promise<Excuse[]> {
      const recent = deps.getRecentHistory();
      const apiKey = deps.getApiKey();

      const tryRemote =
        params.mode === 'remote' && !!apiKey && apiKey.length > 0;

      if (tryRemote && apiKey) {
        try {
          const remoteResults = await resolveRemote(deps.remote).generate(
            { category: params.category, tone: params.tone, count: params.count },
            apiKey,
          );
          // Recent window dedup
          const filtered = deps.dedup.filter(
            remoteResults.map((r) => r.text),
            recent,
            RECENT_WINDOW_DAYS,
          );
          // フィルタリングで重複だったtextは差し替えにせず、そのままsourceは保持する
          return remoteResults.slice(0, params.count).map((r, i) => ({
            ...r,
            text: filtered.picked[i] ?? r.text,
            reused: filtered.reused || undefined,
          }));
        } catch (e) {
          deps.notifyError?.(
            e instanceof Error ? e.message : 'リモート生成に失敗しました',
          );
          // フォールバック: ローカル
        }
      }

      // ローカル生成
      const exclude = new Set(recent.map((h) => h.text.normalize('NFC')));
      const local = deps.local.generate(
        { category: params.category, tone: params.tone, count: params.count },
        exclude,
      );
      return local;
    },
  };
}
