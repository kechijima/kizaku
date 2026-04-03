# 萌書房 公式サイト

Nuxt 3 (SSG) + Tailwind CSS + Notion API + Firebase Hosting で構築した静的サイトです。

## セットアップ

### 1. 環境変数の設定

```bash
cp .env.example .env
```

`.env` を開き、各値を入力してください。

| 変数名 | 取得場所 |
|--------|---------|
| `NOTION_API_KEY` | [notion.so/my-integrations](https://www.notion.so/my-integrations) |
| `NOTION_DATABASE_ID` | `336f60684cc88010be53fcc26107c6b1`（固定） |
| `FIREBASE_*` | Firebase コンソール → プロジェクトの設定 |

### 2. Notionインテグレーションの接続

1. `https://www.notion.so/my-integrations` にアクセス
2. 「新しいインテグレーション」を作成し、シークレットキーを取得
3. `.env` の `NOTION_API_KEY` に設定
4. 書籍管理DBを開き「…」→「接続を追加」→ 作成したインテグレーションを選択

### 3. 依存パッケージのインストール

```bash
npm install
```

### 4. ローカル開発

```bash
npm run dev
# http://localhost:3000 で確認
```

## デプロイ

### 手動デプロイ

```bash
npm run deploy
# nuxt generate → firebase deploy を実行
```

事前に Firebase CLI でログインが必要です:
```bash
npx firebase login
```

### 自動デプロイ（GitHub Actions）

`main` ブランチへの push で自動デプロイされます。

GitHub リポジトリの Settings → Secrets and variables → Actions に以下を登録してください:

- `NOTION_API_KEY`
- `NOTION_DATABASE_ID`
- `FIREBASE_API_KEY`
- `FIREBASE_AUTH_DOMAIN`
- `FIREBASE_PROJECT_ID`
- `FIREBASE_STORAGE_BUCKET`
- `FIREBASE_MESSAGING_SENDER_ID`
- `FIREBASE_APP_ID`
- `FIREBASE_SERVICE_ACCOUNT` ← Firebase コンソール → サービスアカウント → 秘密鍵の生成（JSON全文）

## ページ構成

| パス | 内容 |
|------|------|
| `/` | トップ（最新刊・既刊案内） |
| `/books` | 書籍一覧（カテゴリフィルター付き） |
| `/books/[id]` | 書籍詳細 |
| `/about` | 会社案内（Phase 2） |
| `/order` | ご注文方法（Phase 2） |
| `/contact` | お問い合わせ（Phase 2） |

## 技術スタック

- **フロントエンド**: Nuxt 3 (SSG) + Tailwind CSS
- **CMS**: Notion API
- **ホスティング**: Firebase Hosting (kizaku-66762)
- **CI/CD**: GitHub Actions
