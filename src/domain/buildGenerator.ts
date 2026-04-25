import { createLocalGenerator } from '@/domain/LocalGenerator';
import { createRemoteGenerator } from '@/domain/RemoteGenerator';
import { createRecentWindowFilter } from '@/domain/RecentWindowFilter';
import { createExcuseGeneratorFacade } from '@/domain/ExcuseGeneratorFacade';
import { useHistoryStore } from '@/state/useHistoryStore';
import { useSettingsStore } from '@/state/useSettingsStore';
import { useUiStore } from '@/state/useUiStore';
import { RECENT_WINDOW_DAYS } from '@/domain/constants';

function recentTextsForRemote(): string[] {
  const items = useHistoryStore.getState().items;
  const now = Date.now();
  return items
    .filter((i) => {
      const t = Date.parse(i.createdAt);
      return Number.isFinite(t) && now - t <= RECENT_WINDOW_DAYS * 86_400_000;
    })
    .map((i) => i.text);
}

export function buildGenerator() {
  const local = createLocalGenerator();
  const dedup = createRecentWindowFilter();

  return createExcuseGeneratorFacade({
    local,
    remote: () =>
      createRemoteGenerator({ recentTexts: recentTextsForRemote() }),
    dedup,
    getMode: () => useSettingsStore.getState().generatorMode,
    getApiKey: () => useSettingsStore.getState().apiKey,
    getRecentHistory: () =>
      useHistoryStore.getState().items.map((i) => ({
        text: i.text,
        createdAt: i.createdAt,
      })),
    notifyError: (msg) =>
      useUiStore
        .getState()
        .pushToast(`リモート生成失敗: ${msg}`, 'error', 2500),
  });
}
