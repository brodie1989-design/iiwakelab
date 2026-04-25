export function PrivacyPage() {
  return (
    <article className="prose-like space-y-6 text-slate-800">
      <header>
        <h2 className="text-xl font-bold text-slate-900">プライバシーポリシー</h2>
        <p className="text-xs text-slate-500">最終更新日: 2026年4月25日</p>
      </header>

      <section className="space-y-2">
        <h3 className="font-semibold text-slate-900">1. 基本方針</h3>
        <p className="leading-relaxed">
          言い訳ラボ(以下「本サイト」)は、利用者のプライバシーを尊重し、
          個人情報の取り扱いに細心の注意を払って運営しております。本ポリシーは、
          本サイトにおける情報の取り扱いについて定めるものです。
        </p>
      </section>

      <section className="space-y-2">
        <h3 className="font-semibold text-slate-900">2. 取得する情報</h3>
        <p className="leading-relaxed">
          本サイトは、以下の情報を利用者の端末上(ブラウザの localStorage)にのみ保存します。
          これらの情報がサーバーや第三者に送信されることはありません。
        </p>
        <ul className="list-disc space-y-1 pl-6 leading-relaxed">
          <li>生成された言い訳の本文・カテゴリ・トーン・生成日時(履歴)</li>
          <li>利用者がお気に入り登録した言い訳</li>
          <li>既定カテゴリ・既定トーン・生成モードなどの設定</li>
          <li>外部 LLM API キー(利用者が任意で登録した場合のみ)</li>
        </ul>
      </section>

      <section className="space-y-2">
        <h3 className="font-semibold text-slate-900">3. 外部 API への送信について</h3>
        <p className="leading-relaxed">
          本サイトは、初期状態では一切の情報を外部に送信しません(完全ローカル動作)。
        </p>
        <p className="leading-relaxed">
          利用者が「リモート生成モード」を選択した場合に限り、選択中のカテゴリ・トーン・
          件数・直近履歴の本文が外部 LLM プロバイダ(例: OpenAI)の API に
          HTTPS 通信で送信されます。送信されるのは生成リクエストに必要な最小限の情報であり、
          利用者の個人を特定する情報は含まれません。リモート生成を初めて使用する際には
          確認ダイアログを表示し、明示的な同意を取得します。
        </p>
      </section>

      <section className="space-y-2">
        <h3 className="font-semibold text-slate-900">4. Cookie および類似技術</h3>
        <p className="leading-relaxed">
          本サイト自体は、トラッキング目的の Cookie を使用しません。
          ただし、本サイトは Cloudflare Pages によって配信されており、
          配信元(Cloudflare)がアクセス解析・セキュリティ目的で
          技術的なログを取得する場合があります。詳細は Cloudflare のプライバシーポリシーを
          ご参照ください。
        </p>
      </section>

      <section className="space-y-2">
        <h3 className="font-semibold text-slate-900">5. 広告配信について</h3>
        <p className="leading-relaxed">
          将来、本サイトでは Google AdSense などの第三者配信事業者が提供する広告を
          表示する場合があります。これらの事業者は、利用者の興味に応じた広告を表示する目的で
          Cookie を使用することがあります。詳細はそれぞれの事業者のプライバシーポリシーを
          ご参照ください。利用者は <a className="text-brand-600 underline"
          href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">
          Google 広告設定</a> から広告のパーソナライズを無効にできます。
        </p>
      </section>

      <section className="space-y-2">
        <h3 className="font-semibold text-slate-900">6. アフィリエイトプログラム</h3>
        <p className="leading-relaxed">
          将来、本サイトでは Amazon アソシエイトプログラム等のアフィリエイトリンクを
          掲載する場合があります。これらのリンクを経由して商品が購入された場合、
          本サイト運営者に紹介料が支払われることがあります。
        </p>
      </section>

      <section className="space-y-2">
        <h3 className="font-semibold text-slate-900">7. 情報の削除</h3>
        <p className="leading-relaxed">
          履歴・お気に入り・設定はすべて利用者のブラウザ内に保存されているため、
          ブラウザの設定からサイトデータを削除することで、いつでも完全に削除できます。
          本サイト運営者がサーバー上に利用者のデータを保有することはありません。
        </p>
      </section>

      <section className="space-y-2">
        <h3 className="font-semibold text-slate-900">8. お問い合わせ</h3>
        <p className="leading-relaxed">
          本ポリシーに関するお問い合わせは、以下までご連絡ください。
        </p>
        <p className="leading-relaxed">
          運営者: 言い訳ラボ運営<br />
          連絡先: <span className="font-mono">brosie1989[at]outlook.jp</span>
          <span className="ml-2 text-xs text-slate-500">
            ([at] は @ に置き換えてください)
          </span>
        </p>
      </section>

      <section className="space-y-2">
        <h3 className="font-semibold text-slate-900">9. 改定</h3>
        <p className="leading-relaxed">
          本ポリシーの内容は、必要に応じて予告なく変更されることがあります。
          変更後のポリシーは、本ページに掲載した時点で効力を生じるものとします。
        </p>
      </section>
    </article>
  );
}
