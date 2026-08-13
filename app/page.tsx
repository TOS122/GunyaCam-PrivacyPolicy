export default function Home() {
  return (
    <main>
      <header className="hero">
        <div className="mark" aria-hidden="true">ぐ</div>
        <div>
          <p className="eyebrow">GUNYACAM / ぐにゃカメ</p>
          <h1>プライバシーポリシー</h1>
          <p className="subtitle">Privacy Policy</p>
        </div>
      </header>

      <div className="summary">
        <strong>画像は端末内で加工されます。</strong>
        <span>顔画像や加工した写真を、ぐにゃカメ独自の外部サーバーへ送信することはありません。</span>
      </div>

      <article>
        <p>ぐにゃカメ（以下「本アプリ」）は、利用者のプライバシーを尊重し、以下の方針に従って情報を取り扱います。</p>

        <Section number="01" title="取得する情報">
          <p>本アプリは、氏名、メールアドレス、住所など、利用者を直接特定する情報の登録を求めません。ログインやアカウント作成も必要ありません。</p>
          <p>本アプリの利用に伴い、お気に入りフィルター、最近使用したフィルター、設定値、オンボーディング表示状況などが端末内に保存される場合があります。</p>
        </Section>

        <Section number="02" title="写真・カメラの取り扱い">
          <p>カメラ映像、撮影画像、写真ライブラリから選択した画像は、フィルター加工および保存・共有機能を提供する目的にのみ使用します。</p>
          <ul>
            <li>画像処理は原則として端末内で完結します。</li>
            <li>画像や顔の特徴量を本アプリ独自の外部サーバーへ送信しません。</li>
            <li>顔認証、本人識別、人物属性の判定は行いません。</li>
            <li>撮影画像は、利用者が保存操作を行った場合のみ写真ライブラリへ保存されます。</li>
          </ul>
        </Section>

        <Section number="03" title="アクセス権限">
          <p>本アプリは、機能を提供するため必要なタイミングで次の権限を求めます。</p>
          <dl>
            <div><dt>カメラ</dt><dd>写真を撮影し、ライブ映像を表示するため</dd></div>
            <div><dt>写真ライブラリ</dt><dd>画像の選択および加工済み画像の保存のため</dd></div>
            <div><dt>マイク</dt><dd>音声付き動画機能を提供する場合に限り使用</dd></div>
          </dl>
          <p>権限は端末の設定からいつでも変更できます。</p>
        </Section>

        <Section number="04" title="第三者提供・外部送信">
          <p>本アプリは、法令に基づく場合を除き、利用者の画像や個人情報を第三者へ販売または提供しません。</p>
          <p>将来、広告配信サービスを導入する場合、広告SDKが広告表示、配信測定、不正防止などに必要な端末情報を取得することがあります。その際は、実際の実装およびストア上のプライバシー表示を更新し、適用される法令とプラットフォーム規約に従います。</p>
        </Section>

        <Section number="05" title="データの保存と削除">
          <p>設定やフィルター履歴は端末内に保存されます。これらは、アプリの削除または端末設定によるデータ消去で削除できます。写真ライブラリへ保存した画像は、写真アプリから利用者自身で削除できます。</p>
        </Section>

        <Section number="06" title="子どものプライバシー">
          <p>本アプリは、年齢を問わず楽しめるよう設計されています。子どもから意図的に個人情報を収集することはありません。</p>
        </Section>

        <Section number="07" title="ポリシーの変更">
          <p>機能追加、法令またはサービス内容の変更に応じ、本ポリシーを更新する場合があります。重要な変更がある場合は、本ページまたはアプリ内でお知らせします。</p>
        </Section>

        <Section number="08" title="お問い合わせ">
          <p>本ポリシーに関するお問い合わせは、アプリの配布ページに記載された開発者連絡先からお送りください。</p>
        </Section>

        <p className="updated">制定日・最終更新日：2026年8月14日</p>
      </article>

      <footer>© 2026 GunyaCam. All rights reserved.</footer>
    </main>
  );
}

function Section({ number, title, children }: { number: string; title: string; children: React.ReactNode }) {
  return <section><div className="sectionTitle"><span>{number}</span><h2>{title}</h2></div>{children}</section>;
}
