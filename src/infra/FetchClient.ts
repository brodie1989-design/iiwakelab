export interface PostJsonResult {
  status: number;
  ok: boolean;
  body: unknown;
}

export class FetchTimeoutError extends Error {
  constructor() {
    super('Request timed out');
    this.name = 'FetchTimeoutError';
  }
}

export class FetchNetworkError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'FetchNetworkError';
  }
}

export async function postJson(
  url: string,
  headers: Record<string, string>,
  body: unknown,
  timeoutMs: number,
): Promise<PostJsonResult> {
  if (!url.startsWith('https://')) {
    throw new FetchNetworkError('URL must use https://');
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...headers },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    let parsed: unknown = null;
    try {
      parsed = await res.json();
    } catch {
      parsed = null;
    }
    return { status: res.status, ok: res.ok, body: parsed };
  } catch (e) {
    if (e instanceof Error && e.name === 'AbortError') {
      throw new FetchTimeoutError();
    }
    throw new FetchNetworkError(
      e instanceof Error ? e.message : 'Network error',
    );
  } finally {
    clearTimeout(timer);
  }
}
