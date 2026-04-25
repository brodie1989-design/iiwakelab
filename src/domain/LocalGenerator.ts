import type { Excuse, GenerateParams, LocalGenerator } from './types';
import { MIN_LEN, MAX_LEN } from './constants';
import { newId, nowIso } from './ids';
import { templatesFor, type Template } from './templates';
import { containsBannedTerm } from './banList';

function nfc(s: string): string {
  return s.normalize('NFC');
}

function rand<T>(arr: T[], rng: () => number = Math.random): T {
  return arr[Math.floor(rng() * arr.length)];
}

function fillTemplate(t: Template, rng: () => number = Math.random): string {
  let text = t.skeleton;
  for (const [slot, candidates] of Object.entries(t.slots)) {
    const value = rand(candidates, rng);
    text = text.replaceAll(`{${slot}}`, value);
  }
  return nfc(text);
}

function approxSlotCombos(t: Template): number {
  return Object.values(t.slots).reduce((a, b) => a * Math.max(1, b.length), 1);
}

interface GenerateOpts {
  rng?: () => number;
}

export function createLocalGenerator(opts: GenerateOpts = {}): LocalGenerator {
  const rng = opts.rng ?? Math.random;

  return {
    generate(params: Omit<GenerateParams, 'mode'>, exclude: Set<string>): Excuse[] {
      const { category, tone, count } = params;
      const pool = templatesFor(category, tone);
      if (pool.length === 0) return [];

      const picked: string[] = [];
      const pickedSet = new Set<string>();
      const usedTemplateIds = new Set<string>();
      let reused = false;

      const tryFromTemplate = (t: Template, allowReuse: boolean): string | null => {
        const tries = Math.max(8, Math.min(approxSlotCombos(t), 64));
        for (let i = 0; i < tries; i++) {
          const text = fillTemplate(t, rng);
          if (text.length < MIN_LEN || text.length > MAX_LEN) continue;
          if (tone === 'Humorous' && containsBannedTerm(text)) continue;
          if (pickedSet.has(text)) continue;
          if (!allowReuse && exclude.has(text)) continue;
          return text;
        }
        return null;
      };

      // フェーズ1: フレッシュプール優先
      while (picked.length < count) {
        const fresh = pool.filter((t) => !usedTemplateIds.has(t.id));
        if (fresh.length === 0) break;
        const t = rand(fresh, rng);
        const text = tryFromTemplate(t, false);
        if (text) {
          picked.push(text);
          pickedSet.add(text);
        }
        usedTemplateIds.add(t.id);
      }

      // フェーズ2: テンプレート使い回し(excludeはまだ尊重)
      let safetyA = 0;
      while (picked.length < count && safetyA < 50) {
        const t = rand(pool, rng);
        const text = tryFromTemplate(t, false);
        if (text) {
          picked.push(text);
          pickedSet.add(text);
        }
        safetyA++;
      }

      // フェーズ3: 枯渇時の再利用(excludeを許容、reusedフラグを立てる)
      let safetyB = 0;
      while (picked.length < count && safetyB < 50) {
        const t = rand(pool, rng);
        const text = tryFromTemplate(t, true);
        if (text) {
          picked.push(text);
          pickedSet.add(text);
          reused = true;
        }
        safetyB++;
      }

      const now = nowIso();
      return picked.slice(0, count).map((text) => ({
        id: newId(),
        text,
        category,
        tone,
        source: 'local' as const,
        createdAt: now,
        reused: reused || undefined,
      }));
    },
  };
}
