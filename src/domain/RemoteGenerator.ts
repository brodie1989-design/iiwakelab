import { z } from 'zod';
import type { Excuse, GenerateParams, RemoteGenerator } from '@/domain/types';
import { CATEGORY_LABELS, TONE_LABELS } from '@/domain/types';
import {
  REMOTE_DEFAULTS,
  REMOTE_TIMEOUT_MS,
  MIN_LEN,
  MAX_LEN,
} from '@/domain/constants';
import { newId, nowIso } from '@/domain/ids';
import {
  postJson,
  FetchTimeoutError,
  FetchNetworkError,
} from '@/infra/FetchClient';

export class RemoteAuthError extends Error {
  constructor() { super('Authentication failed'); this.name = 'RemoteAuthError'; }
}
export class RemoteRateLimitError extends Error {
  constructor() { super('Rate limited'); this.name = 'RemoteRateLimitError'; }
}
export class RemoteNetworkError extends Error {
  constructor(m: string) { super(m); this.name = 'RemoteNetworkError'; }
}
export class RemoteTimeoutError extends Error {
  constructor() { super('Timed out'); this.name = 'RemoteTimeoutError'; }
}
export class RemoteParseError extends Error {
  constructor(m = 'Parse failed') { super(m); this.name = 'RemoteParseError'; }
}
export class RemoteServerError extends Error {
  constructor() { super('Server error'); this.name = 'RemoteServerError'; }
}

const ResponseSchema = z.object({
  choices: z
    .array(
      z.object({
        message: z.object({ content: z.string() }),
      }),
    )
    .min(1),
});

const ExcusesSchema = z.object({
  excuses: z.array(z.string().min(MIN_LEN).max(MAX_LEN)),
});

interface BuildPromptInput {
  category: GenerateParams['category'];
  tone: GenerateParams['tone'];
  count: number;
  recentTexts: string[];
}

function buildMessages(p: BuildPromptInput) {
  const system = [
    'あなたは日本語のビジネスコミュニケーション支援アシスタントです。',
    '出力は JSON のみで、スキーマ {"excuses": string[]} を厳守してください。',
    `各 excuse は ${MIN_LEN}〜${MAX_LEN} 文字の日本語で、指定されたトーンに従ってください。`,
    'Humorous の場合も、実在する個人・団体を中傷せず、違法行為や差別的表現を含めないでください。',
  ].join('\n');

  const user = [
    `以下の条件で在宅勤務(WFH)の理由文を ${p.count} 件、相互に本文が異なるよう生成してください。`,
    `- カテゴリ: ${CATEGORY_LABELS[p.category]}`,
    `- トーン: ${TONE_LABELS[p.tone]}`,
    `- 文字数: ${MIN_LEN}〜${MAX_LEN} 文字`,
    `- 重複禁止本文(直近7日の履歴): ${p.recentTexts.join(' | ')}`,
    'JSON 以外の文字は出力しないでください。',
  ].join('\n');

  return [
    { role: 'system', content: system },
    { role: 'user', content: user },
  ];
}

export interface RemoteOptions {
  endpoint?: string;
  model?: string;
  timeoutMs?: number;
  recentTexts?: string[];
  fetchImpl?: typeof postJson;
}

export function createRemoteGenerator(opts: RemoteOptions = {}): RemoteGenerator {
  const endpoint = opts.endpoint ?? REMOTE_DEFAULTS.endpoint;
  const model = opts.model ?? REMOTE_DEFAULTS.model;
  const timeoutMs = opts.timeoutMs ?? REMOTE_TIMEOUT_MS;
  const recentTexts = opts.recentTexts ?? [];
  const post = opts.fetchImpl ?? postJson;

  function mapError(status: number): never {
    if (status === 401 || status === 403) throw new RemoteAuthError();
    if (status === 429) throw new RemoteRateLimitError();
    if (status >= 500) throw new RemoteServerError();
    throw new RemoteNetworkError(`Unexpected status ${status}`);
  }

  return {
    async generate(params, apiKey): Promise<Excuse[]> {
      if (!apiKey) throw new RemoteAuthError();

      const messages = buildMessages({ ...params, recentTexts });
      const body = {
        model,
        messages,
        temperature: REMOTE_DEFAULTS.temperature,
        max_tokens: REMOTE_DEFAULTS.maxTokens,
      };

      let res;
      try {
        res = await post(
          endpoint,
          { Authorization: `Bearer ${apiKey}` },
          body,
          timeoutMs,
        );
      } catch (e) {
        if (e instanceof FetchTimeoutError) throw new RemoteTimeoutError();
        if (e instanceof FetchNetworkError) throw new RemoteNetworkError(e.message);
        throw e;
      }

      if (!res.ok) mapError(res.status);

      const parsed = ResponseSchema.safeParse(res.body);
      if (!parsed.success) throw new RemoteParseError();
      const content = parsed.data.choices[0].message.content;

      let json: unknown;
      try {
        json = JSON.parse(content);
      } catch {
        throw new RemoteParseError('Invalid JSON in content');
      }

      const result = ExcusesSchema.safeParse(json);
      if (!result.success) throw new RemoteParseError();

      const now = nowIso();
      return result.data.excuses.slice(0, params.count).map((text) => ({
        id: newId(),
        text: text.normalize('NFC'),
        category: params.category,
        tone: params.tone,
        source: 'remote' as const,
        createdAt: now,
      }));
    },

    async validateKey(apiKey: string) {
      if (!apiKey) return { ok: false, message: 'APIキーが空です' };
      try {
        const res = await post(
          endpoint,
          { Authorization: `Bearer ${apiKey}` },
          {
            model,
            messages: [{ role: 'user', content: 'ping' }],
            max_tokens: 1,
          },
          timeoutMs,
        );
        if (res.ok) return { ok: true, message: 'APIキーは有効です' };
        if (res.status === 401 || res.status === 403)
          return { ok: false, message: '認証に失敗しました' };
        if (res.status === 429)
          return { ok: false, message: 'レートリミットに達しています' };
        return { ok: false, message: `エラー (status ${res.status})` };
      } catch (e) {
        if (e instanceof FetchTimeoutError)
          return { ok: false, message: 'タイムアウトしました' };
        return {
          ok: false,
          message: e instanceof Error ? e.message : '通信に失敗しました',
        };
      }
    },
  };
}
