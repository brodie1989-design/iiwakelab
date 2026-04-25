import type { RecentWindowFilter } from './types';

function normalize(s: string): string {
  return s.normalize('NFC').replace(/\s+$/u, '');
}

export function createRecentWindowFilter(): RecentWindowFilter {
  return {
    filter(candidates, historyTexts, windowDays) {
      const now = Date.now();
      const windowMs = windowDays * 86_400_000;

      const recent = historyTexts
        .filter((h) => {
          const t = Date.parse(h.createdAt);
          return Number.isFinite(t) && now - t <= windowMs;
        })
        .map((h) => ({ ...h, _norm: normalize(h.text) }));

      const recentSet = new Set(recent.map((h) => h._norm));
      const normCandidates = candidates.map((c) => normalize(c));

      const fresh: string[] = [];
      const seen = new Set<string>();
      for (let i = 0; i < normCandidates.length; i++) {
        const c = normCandidates[i];
        if (recentSet.has(c)) continue;
        if (seen.has(c)) continue;
        seen.add(c);
        fresh.push(candidates[i]);
      }

      // 充分な数が確保できれば fresh を返す
      // (count指定はFacade側。ここでは含まれないものを返すロジックのみ)
      if (fresh.length >= candidates.length) {
        return { picked: fresh, reused: false };
      }

      // 不足の場合: recent 古い順に補充
      const sortedRecent = [...recent].sort((a, b) =>
        a.createdAt.localeCompare(b.createdAt),
      );
      const result: string[] = [...fresh];
      const resultSet = new Set(result.map((s) => normalize(s)));
      for (const r of sortedRecent) {
        if (result.length >= candidates.length) break;
        if (!resultSet.has(r._norm)) {
          result.push(r.text);
          resultSet.add(r._norm);
        }
      }

      return { picked: result, reused: result.length > fresh.length };
    },
  };
}
