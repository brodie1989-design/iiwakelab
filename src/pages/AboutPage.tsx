export function AboutPage() {
  return (
    <article className="space-y-6 text-slate-800">
      <header>
        <h2 className="text-xl font-bold text-slate-900">運営情報・このサイトについて</h2>
      </header>

      <section className="space-y-2">
        <h3 className="font-semibold text-slate-900">サイト名</h3>
        <p className="leading-relaxed">言い訳ラボ — 自宅勤務 言い訳 生成ツール</p>
      </section>

      <section className="space-y-2">
        <h3 className="font-semibold text-slate-900">運営者</h3>
        <p className="leading-relaxed">言い訳ラボ運営</p>
      </section>

      <section className="space-y-2">
        <h3 className="font-semibold text-slate-900">お問い合わせ</h3>
        <p className="leading-relaxed">
          <span className="font-mono">brosie1989[at]outlook.jp</span>
          <span className="ml-2 text-xs text-slate-500">
            ([at] は @ に置き換えてください)
          </span>
        </p>
      </section>

      <section className="space-y-2">
        <h3 className="font-semibold text-slate-900">サイトの目的</h3>
        <p className="leading-relaxed">
          言い訳ラボは、在宅勤務(WFH)の理由文をユーモアと参考用途として
          生成する無料のエンターテインメントツールです。
          すべての処理はお使いのブラウザ内で完結し、入力内容や生成結果が
          外部に送信されることはありません(リモート生成モードを除く)。
        </p>
        <p className="leading-relaxed">
          生成される文章は創作物であり、実在の事実を保証するものではありません。
          実際の業務連絡で使用する場合は、利用者の責任において内容をご確認の上ご利用ください。
        </p>
      </section>

      <section className="space-y-2">
        <h3 className="font-semibold text-slate-900">使用技術</h3>
        <p className="leading-relaxed">
          React + TypeScript + Vite で構築されたシングルページアプリケーション(SPA)です。
          履歴・お気に入り・設定はすべてブラウザの localStorage に保存されます。
        </p>
      </section>

      <section className="space-y-2">
        <h3 className="font-semibold text-slate-900">関連リンク</h3>
        <ul className="list-disc space-y-1 pl-6 leading-relaxed">
          <li>
            <a className="text-brand-600 underline" href="#/privacy">
              プライバシーポリシー
            </a>
          </li>
          <li>
            <a className="text-brand-600 underline" href="#/terms">
              利用規約
            </a>
          </li>
        </ul>
      </section>
    </article>
  );
}
