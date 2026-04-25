export type ClipboardResult =
  | { ok: true }
  | { ok: false; reason: 'PermissionDenied' | 'Unsupported' };

export interface ClipboardAdapter {
  write(text: string): Promise<ClipboardResult>;
}

export const clipboardAdapter: ClipboardAdapter = {
  async write(text: string): Promise<ClipboardResult> {
    try {
      if (
        typeof navigator !== 'undefined' &&
        navigator.clipboard &&
        typeof navigator.clipboard.writeText === 'function'
      ) {
        await navigator.clipboard.writeText(text);
        return { ok: true };
      }
      return { ok: false, reason: 'Unsupported' };
    } catch (e) {
      if (e instanceof Error && /denied|permission/i.test(e.message)) {
        return { ok: false, reason: 'PermissionDenied' };
      }
      return { ok: false, reason: 'Unsupported' };
    }
  },
};
