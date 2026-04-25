// 実在個人・団体・違法行為・差別語のブラックリスト(最小限)
// テンプレート/スロットには絶対に登場させない。
export const BAN_TERMS: string[] = [
  // 違法行為(明示)
  '麻薬', '覚醒剤', '大麻', '密輸', '殺人', '放火', '強盗',
  // 差別語(代表)
  '部落', '土人', '気違い', 'キチガイ',
  // 中傷的な蔑称
  'クズ野郎', 'ゴミ人間',
  // テスト用ダミー(将来の追加用フック)
];

export function containsBannedTerm(text: string): boolean {
  return BAN_TERMS.some((t) => text.includes(t));
}
