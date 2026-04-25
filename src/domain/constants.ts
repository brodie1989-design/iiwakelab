import type { Category, Tone } from './types';

export const CATEGORIES: Category[] = [
  'Health',
  'Family',
  'Equipment',
  'Weather',
  'Productivity',
  'Other',
];

export const TONES: Tone[] = ['Formal', 'Casual', 'Humorous'];

export const HISTORY_LIMIT = 100;
export const RECENT_WINDOW_DAYS = 7;
export const MIN_LEN = 20;
export const MAX_LEN = 200;
export const MIN_COUNT = 1;
export const MAX_COUNT = 5;

export const REMOTE_TIMEOUT_MS = 10_000;
export const TOAST_TTL_MS = 2_000;

export const STORAGE_KEYS = {
  history: 'wfh-excuse:v1:history',
  favorites: 'wfh-excuse:v1:favorites',
  settings: 'wfh-excuse:v1:settings',
} as const;

export const STORAGE_SCHEMA_VERSION = 1;

export const REMOTE_DEFAULTS = {
  endpoint: 'https://api.openai.com/v1/chat/completions',
  model: 'gpt-4o-mini',
  temperature: 0.9,
  maxTokens: 1024,
} as const;
