// 言い訳ラボ - ドメイン型定義
// design.md Data Models に準拠

export type Category =
  | 'Health'
  | 'Family'
  | 'Equipment'
  | 'Weather'
  | 'Productivity'
  | 'Other';

export type Tone = 'Formal' | 'Casual' | 'Humorous';

export type GeneratorSource = 'local' | 'remote';

export interface Excuse {
  id: string;
  text: string;
  category: Category;
  tone: Tone;
  source: GeneratorSource;
  createdAt: string; // ISO 8601
  reused?: boolean;
}

export interface FavoriteEntry extends Excuse {
  favoritedAt: string; // ISO 8601
}

export interface GenerateParams {
  category: Category;
  tone: Tone;
  count: number;
  mode: GeneratorSource;
}

export interface Settings {
  apiKey: string | null;
  defaultCategory: Category | null;
  defaultTone: Tone | null;
  generatorMode: GeneratorSource;
  remoteConsent: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ExcuseGenerator {
  generate(params: GenerateParams): Promise<Excuse[]>;
}

export interface LocalGenerator {
  generate(
    params: Omit<GenerateParams, 'mode'>,
    exclude: Set<string>,
  ): Excuse[];
}

export interface RemoteGenerator {
  generate(
    params: Omit<GenerateParams, 'mode'>,
    apiKey: string,
  ): Promise<Excuse[]>;
  validateKey(apiKey: string): Promise<{ ok: boolean; message: string }>;
}

export interface RecentWindowFilter {
  filter(
    candidates: string[],
    historyTexts: { text: string; createdAt: string }[],
    windowDays: number,
  ): { picked: string[]; reused: boolean };
}

// カテゴリ・トーンの日本語ラベル
export const CATEGORY_LABELS: Record<Category, string> = {
  Health: '体調不良',
  Family: '家庭事情',
  Equipment: '設備・通信',
  Weather: '天候・交通',
  Productivity: '業務効率',
  Other: 'その他',
};

export const TONE_LABELS: Record<Tone, string> = {
  Formal: 'フォーマル',
  Casual: 'カジュアル',
  Humorous: 'ユーモア',
};
