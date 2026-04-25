import { z } from 'zod';
import type { Category, Tone, GeneratorSource } from './types';
import { CATEGORIES, TONES, MIN_COUNT, MAX_COUNT } from './constants';

export const ERROR_MESSAGES = {
  MISSING_CATEGORY: 'カテゴリを選択してください',
  MISSING_TONE: 'トーンを選択してください',
  INVALID_CATEGORY: '不正なカテゴリです',
  INVALID_TONE: '不正なトーンです',
  INVALID_COUNT: '件数は1〜5で指定してください',
  INVALID_MODE: '不正な生成モードです',
} as const;

export type ValidationErrorCode = keyof typeof ERROR_MESSAGES;

export const GenerateParamsSchema = z.object({
  category: z.enum(CATEGORIES as [Category, ...Category[]]),
  tone: z.enum(TONES as [Tone, ...Tone[]]),
  count: z.number().int().min(MIN_COUNT).max(MAX_COUNT),
  mode: z.enum(['local', 'remote'] as [GeneratorSource, ...GeneratorSource[]]),
});

export type GenerateParamsInput = unknown;

export interface ValidationOk {
  ok: true;
  value: z.infer<typeof GenerateParamsSchema>;
}
export interface ValidationFail {
  ok: false;
  code: ValidationErrorCode;
  message: string;
}
export type ValidationResult = ValidationOk | ValidationFail;

export function validateGenerateParams(input: GenerateParamsInput): ValidationResult {
  // 個別判定で具体的なエラーコードを返す
  const obj = (input ?? {}) as Record<string, unknown>;

  // category
  const category = obj.category;
  if (category === undefined || category === null || category === '') {
    return { ok: false, code: 'MISSING_CATEGORY', message: ERROR_MESSAGES.MISSING_CATEGORY };
  }
  if (typeof category !== 'string' || !CATEGORIES.includes(category as Category)) {
    return { ok: false, code: 'INVALID_CATEGORY', message: ERROR_MESSAGES.INVALID_CATEGORY };
  }

  // tone
  const tone = obj.tone;
  if (tone === undefined || tone === null || tone === '') {
    return { ok: false, code: 'MISSING_TONE', message: ERROR_MESSAGES.MISSING_TONE };
  }
  if (typeof tone !== 'string' || !TONES.includes(tone as Tone)) {
    return { ok: false, code: 'INVALID_TONE', message: ERROR_MESSAGES.INVALID_TONE };
  }

  // count
  const count = obj.count;
  if (typeof count !== 'number' || !Number.isInteger(count) || count < MIN_COUNT || count > MAX_COUNT) {
    return { ok: false, code: 'INVALID_COUNT', message: ERROR_MESSAGES.INVALID_COUNT };
  }

  // mode
  const mode = obj.mode;
  if (mode !== 'local' && mode !== 'remote') {
    return { ok: false, code: 'INVALID_MODE', message: ERROR_MESSAGES.INVALID_MODE };
  }

  return {
    ok: true,
    value: { category: category as Category, tone: tone as Tone, count, mode },
  };
}
