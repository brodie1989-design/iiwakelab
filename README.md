# 言い訳ラボ (iiwakelab) — WFH Excuse Generator

在宅勤務(WFH)の理由文をカテゴリ × トーンで瞬時に生成するフルクライアント SPA です。
履歴・お気に入り・設定は **すべてブラウザの localStorage に保存** され、外部送信は発生しません。
任意で外部 LLM API キーを登録することで、リモート生成にも切り替えられます(同意が必要)。

## 特徴

- ✅ **完全ローカル動作** (デフォルト): カテゴリ・トーン・件数を選ぶだけで日本語の言い訳を生成
- ✅ **6カテゴリ × 3トーン × 5テンプレート** = 90 テンプレート + スロット組み合わせで膨大な多様性
- ✅ **直近7日重複回避** で同じ言い訳が続けて出ないよう自動制御
- ✅ **履歴 / お気に入り / クリップボードコピー** に対応
- ✅ **レスポンシブ** (360px〜1920px)、最小タップ領域 44×44px
- ✅ 任意で **OpenAI 互換 API** によるリモート生成 (BYOK、明示同意あり、10秒タイムアウト、失敗時は自動でローカルにフォールバック)

## 開発

```bash
npm install
npm run dev          # 開発サーバ
npm run build        # 本番ビルド
npm run preview      # ビルドのプレビュー
npm test             # ユニット/PBT テスト
npm run test:e2e     # E2E (Playwright)
```

## デプロイ

静的配信なら何でも動きます (Cloudflare Pages / Vercel / Netlify / GitHub Pages 等)。
`HashRouter` + `vite.config.ts` の `base: './'` 構成のため、サブパスでも追加設定不要です。

### Cloudflare Pages

1. 本リポジトリを GitHub にプッシュ
2. Cloudflare Pages > Create application > Pages > Connect to Git
3. Build command: `npm run build`、Build output: `dist`
4. デプロイ完了後、`<your-name>.pages.dev` で公開

## ライセンス

MIT
