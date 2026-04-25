export function TermsPage() {
  return (
    <article className="space-y-6 text-slate-800">
      <header>
        <h2 className="text-xl font-bold text-slate-900">利用規約</h2>
        <p className="text-xs text-slate-500">最終更新日: 2026年4月25日</p>
      </header>

      <section className="space-y-2">
        <h3 className="font-semibold text-slate-900">第1条(適用)</h3>
        <p className="leading-relaxed">
          本規約は、言い訳ラボ(以下「本サイト」)の利用に関する一切の関係に適用されます。
          利用者は、本サイトを利用することにより、本規約に同意したものとみなされます。
        </p>
      </section>

      <section className="space-y-2">
        <h3 className="font-semibold text-slate-900">第2条(本サービスの目的)</h3>
        <p className="leading-relaxed">
          本サイトは、在宅勤務(WFH)の理由文をユーモラスに、または参考用途として
          生成するエンターテインメント目的のツールです。
          本サイトで生成される文章は、創作物・参考素材としての利用を想定しており、
          実在の事実を保証するものではありません。
        </p>
      </section>

      <section className="space-y-2">
        <h3 className="font-semibold text-slate-900">第3条(利用上の注意)</h3>
        <p className="leading-relaxed">
          利用者は、本サイトで生成された文章を業務上の連絡や公的な書類等に使用する場合、
          内容の正確性・適切性を自らの責任において確認するものとします。
          本サイトで生成された文章を使用したことによる
          いかなる結果(社内外の信頼関係への影響、業務上のトラブル、損害等)についても、
          本サイト運営者は一切の責任を負いません。
        </p>
      </section>

      <section className="space-y-2">
        <h3 className="font-semibold text-slate-900">第4条(禁止事項)</h3>
        <p className="leading-relaxed">
          利用者は、本サイトの利用にあたり、以下の行為を行ってはなりません。
        </p>
        <ul className="list-disc space-y-1 pl-6 leading-relaxed">
          <li>法令または公序良俗に違反する行為</li>
          <li>犯罪行為に関連する行為</li>
          <li>本サイトの内容、または本サイトに含まれる著作物に対し、運営者または第三者の知的財産権を侵害する行為</li>
          <li>他のユーザーまたは第三者を誹謗中傷したり、名誉や信用を毀損する行為</li>
          <li>本サイトの運営を妨害するおそれのある行為</li>
          <li>本サイトを通じた情報を改ざんし、または、虚偽の情報を流布する行為</li>
          <li>本サイトのサーバー、ネットワーク、または運営に支障を与える行為</li>
          <li>本サイトを大量自動化(スクレイピング・ボット等)で利用する行為</li>
          <li>その他、運営者が不適切と判断する行為</li>
        </ul>
      </section>

      <section className="space-y-2">
        <h3 className="font-semibold text-slate-900">第5条(免責事項)</h3>
        <ol className="list-decimal space-y-1 pl-6 leading-relaxed">
          <li>本サイトは現状有姿で提供され、内容の正確性・完全性・有用性、特定目的への適合性、その他いかなる事項についても保証しません。</li>
          <li>本サイト運営者は、本サイトの利用または利用不能から生じるいかなる損害についても責任を負いません。</li>
          <li>本サイトのリモート生成機能を利用するために必要な外部 API の費用は、利用者が自らの責任で負担するものとします。外部 API の障害・仕様変更等により本機能が利用できなくなった場合の責任は負いません。</li>
        </ol>
      </section>

      <section className="space-y-2">
        <h3 className="font-semibold text-slate-900">第6条(知的財産権)</h3>
        <p className="leading-relaxed">
          本サイトのテンプレート・デザイン・ソースコード等の著作権は運営者に帰属します。
          一方、本サイトを利用して生成された文章については、利用者が自由に利用することができます
          (個人利用・商用利用を問いません)。ただし、生成された文章が結果として
          他者の権利を侵害する内容となった場合の責任は、利用者が負うものとします。
        </p>
      </section>

      <section className="space-y-2">
        <h3 className="font-semibold text-slate-900">第7条(サービス内容の変更等)</h3>
        <p className="leading-relaxed">
          運営者は、利用者への事前の告知なく、本サイトの内容を変更・追加・削除することができ、
          利用者はこれを承諾するものとします。
        </p>
      </section>

      <section className="space-y-2">
        <h3 className="font-semibold text-slate-900">第8条(規約の変更)</h3>
        <p className="leading-relaxed">
          運営者は、必要に応じて本規約を変更することがあります。
          変更後の規約は、本ページに掲載した時点で効力を生じるものとします。
        </p>
      </section>

      <section className="space-y-2">
        <h3 className="font-semibold text-slate-900">第9条(準拠法・管轄裁判所)</h3>
        <p className="leading-relaxed">
          本規約の解釈にあたっては、日本法を準拠法とします。本サイトに関して紛争が生じた場合には、
          運営者の所在地を管轄する裁判所を専属的合意管轄とします。
        </p>
      </section>

      <section className="space-y-2">
        <h3 className="font-semibold text-slate-900">お問い合わせ</h3>
        <p className="leading-relaxed">
          運営者: 言い訳ラボ運営<br />
          連絡先: <span className="font-mono">brosie1989[at]outlook.jp</span>
          <span className="ml-2 text-xs text-slate-500">
            ([at] は @ に置き換えてください)
          </span>
        </p>
      </section>
    </article>
  );
}
