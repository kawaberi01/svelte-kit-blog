# Cloudflare Workers デプロイメントガイド

## 事前準備

### 1. Cloudflare アカウントの設定
- [Cloudflare Dashboard](https://dash.cloudflare.com) でアカウントを作成
- Workers プランに登録（Free プランでも開始可能）

### 2. Wrangler CLI のインストール
```bash
npm install -g wrangler
```

### 3. Cloudflare にログイン
```bash
wrangler login
```

## 環境変数の設定

### Notion API の設定
以下の環境変数を Cloudflare Dashboard で設定してください：

1. **NOTION_TOKEN**
   - Notion Integration を作成して取得
   - [https://www.notion.so/my-integrations](https://www.notion.so/my-integrations)

2. **NOTION_DATABASE_ID**
   - ブログ記事を管理するNotion データベースのID
   - データベースURLの最後の部分

3. **NOTION_PROFILE_PAGE_ID**
   - プロフィールページのNotion ページID
   - ページURLの最後の部分

### Cloudflare Dashboard での設定方法
1. Cloudflare Dashboard → Workers & Pages
2. 作成されたWorkerを選択
3. Settings → Variables タブ
4. Environment Variables セクションで変数を追加

## デプロイメント手順

### 1. プロジェクトのビルド
```bash
npm run build
```

### 2. Staging環境へのデプロイ（推奨）
```bash
wrangler deploy --env staging
```

### 3. Production環境へのデプロイ
```bash
wrangler deploy --env production
```

### 4. ローカルでの開発・テスト
```bash
wrangler dev
```

## カスタムドメインの設定

### 1. Cloudflare でドメインを管理
- ドメインをCloudflare に追加
- DNS設定を更新

### 2. Custom Domain の設定
1. Workers & Pages → 対象のWorker
2. Settings → Triggers
3. Custom Domains で独自ドメインを追加

## 環境別の設定

### Staging環境
- URL: `https://sveltekit-blog-staging.your-subdomain.workers.dev`
- 用途: テスト・検証用

### Production環境
- URL: `https://sveltekit-blog-production.your-subdomain.workers.dev`
- 用途: 本番運用

## トラブルシューティング

### よくある問題

1. **環境変数が読み込まれない**
   - Cloudflare Dashboard で正しく設定されているか確認
   - 変数名のスペルミスがないか確認

2. **Notion API のアクセスエラー**
   - Notion Integration がデータベースに招待されているか確認
   - API トークンが正しいか確認

3. **Build エラー**
   - 依存関係が正しくインストールされているか確認
   - TypeScript エラーがないか確認

### ログの確認
```bash
wrangler tail
```

## パフォーマンス最適化

### 1. キャッシュ設定
- Notion API レスポンスのキャッシュ
- 静的アセットのキャッシュ設定

### 2. CDN活用
- Cloudflare CDN による自動最適化
- 画像最適化の有効化

## セキュリティ設定

### 1. CSP（Content Security Policy）
- XSS攻撃の防止
- 適切なCSPヘッダーの設定

### 2. HTTPS設定
- Cloudflare による自動HTTPS
- HSTS設定の有効化

## 監視・モニタリング

### 1. Cloudflare Analytics
- リクエスト数・エラー率の監視
- パフォーマンス指標の確認

### 2. ログ監視
- エラーログの確認
- パフォーマンスログの分析

## 費用について

### Free プラン
- 月100,000リクエストまで無料
- 個人ブログに最適

### Paid プラン
- より多くのリクエスト処理
- 追加機能の利用可能