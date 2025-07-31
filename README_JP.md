# SvelteKit Blog with Notion CMS

SvelteKitとNotionを組み合わせた高速・軽量なブログシステムです。Cloudflare Workersでホスティングし、NotionをヘッドレスCMSとして活用します。

## 主な機能

### [Feature] 基本機能
- [Post] 記事一覧・個別記事表示
- [Search] 記事検索機能
- [Tag] タグ別記事表示
- [Profile] プロフィールページ
- [Responsive] レスポンシブデザイン
- [Theme] ダーク・ライトモード切替

### [Tech] 技術的特徴
- [Fast] SvelteKitによる高速SSR
- [Link] Notion APIとの連携
- [Cloud] Cloudflare Workers対応
- [SEO] SEO最適化
- [Style] Tailwind CSS使用
- [Type] TypeScript完全対応

## 技術スタック

- **Framework**: SvelteKit
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **CMS**: Notion API
- **Hosting**: Cloudflare Workers
- **Build Tool**: Vite

## セットアップ

### 1. プロジェクトのクローン
```bash
git clone <repository-url>
cd svelte-simple-blog
```

### 2. 依存関係のインストール
```bash
npm install
```

### 3. 環境変数の設定
`.env.local` ファイルを作成：
```env
NOTION_TOKEN=your_notion_integration_token
NOTION_DATABASE_ID=your_database_id
NOTION_PROFILE_PAGE_ID=your_profile_page_id
```

### 4. 開発サーバーの起動
```bash
npm run dev
```

## Notion セットアップ

### 1. Integration の作成
1. [Notion Integrations](https://www.notion.so/my-integrations) にアクセス
2. 新しいIntegrationを作成
3. API トークンを取得

### 2. データベースの準備
ブログ記事用のデータベースを作成し、以下のプロパティを設定：

| プロパティ名 | タイプ | 説明 |
|-------------|-------|------|
| Title | タイトル | 記事タイトル |
| Slug | リッチテキスト | URL用スラッグ |
| Published | チェックボックス | 公開状態 |
| Date | 日付 | 公開日 |
| Tags | マルチセレクト | タグ |
| Description | リッチテキスト | 記事説明 |
| Featured | チェックボックス | 注目記事 |

### 3. Integration の招待
- データベースページでIntegrationを招待
- プロフィールページでもIntegrationを招待

## ディレクトリ構成

```
src/
├── routes/              # SvelteKitルート
│   ├── +layout.svelte   # レイアウト
│   ├── +page.svelte     # ホームページ
│   ├── posts/           # 記事ページ
│   ├── search/          # 検索ページ
│   ├── tags/            # タグページ
│   └── profile/         # プロフィール
├── components/          # Svelteコンポーネント
│   ├── ui/              # UIコンポーネント
│   ├── layout/          # レイアウト関連
│   └── notion/          # Notion関連
├── lib/                 # ライブラリ・ユーティリティ
│   ├── notion.ts        # Notion API
│   ├── utils.ts         # ユーティリティ
│   ├── types.ts         # 型定義
│   └── seo.ts           # SEO関連
└── static/              # 静的ファイル
```

## 開発・ビルド

### 開発モード
```bash
npm run dev
```

### 型チェック
```bash
npm run check
```

### プロダクションビルド
```bash
npm run build
```

### プレビュー
```bash
npm run preview
```

## デプロイメント

詳細は [DEPLOYMENT.md](./DEPLOYMENT.md) を参照してください。

### Cloudflare Workers へのデプロイ

1. Wrangler CLI のインストール：
```bash
npm install -g wrangler
```

2. Cloudflare にログイン：
```bash
wrangler login
```

3. デプロイ：
```bash
npm run build
wrangler deploy
```

## カスタマイズ

### テーマ色の変更
`tailwind.config.js` でカラーパレットを調整できます。

### SEO設定
`src/lib/seo.ts` でデフォルトのSEO設定を変更できます。

### レイアウト変更
`src/routes/+layout.svelte` でサイト全体のレイアウトを調整できます。

## パフォーマンス

- SvelteKitのSSRによる高速初期読み込み
- Cloudflare CDNによる世界規模の配信
- 自動画像最適化
- 効率的なバンドルサイズ

## SEO対応

- Open Graph / Twitter Card対応
- 構造化データ（JSON-LD）
- サイトマップ自動生成
- robots.txt設定
- PWA対応

## ライセンス

MIT License

## 貢献

Issue・Pull Requestを歓迎します。大きな変更の場合は、事前にIssueで相談してください。

## サポート

- [GitHub Issues](link-to-issues)でバグ報告・機能要望
- [Discussions](link-to-discussions)で質問・議論
