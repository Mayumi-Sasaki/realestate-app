# realestate-app

不動産情報管理・検索アプリケーション。

## プロジェクト概要

- **目的**: 不動産物件の登録・検索・管理を行うWebアプリケーション
- **作業ディレクトリ**: `d:\Documents\realestate-app`

## 技術スタック

- フロントエンド: React 19 + Vite 6
- 認証・バックエンド: Supabase
- ルーティング: React Router v7

## ディレクトリ構成

```
src/
├── main.jsx              # エントリーポイント
├── App.jsx               # ルーティング定義
├── supabaseClient.js     # Supabaseクライアント初期化
├── contexts/
│   └── AuthContext.jsx   # 認証状態の管理
├── pages/
│   ├── Login.jsx         # ログイン画面
│   ├── Signup.jsx        # 会員登録画面
│   └── Properties.jsx    # 物件一覧画面
└── components/
    ├── PrivateRoute.jsx  # 認証ガード
    └── PropertyCard.jsx  # 物件カード
```

## 開発コマンド

```bash
# 依存関係のインストール
npm install

# 開発サーバー起動
npm run dev

# ビルド
npm run build

# テスト実行
npm test
```

## Git 運用ルール

### 基本方針

- **コードを変更するたびに必ず GitHub へプッシュする**
- コミットメッセージは変更内容を日本語または英語で明確に記述する

### ブランチ戦略

- `main`: 本番相当の安定ブランチ
- `feature/<機能名>`: 新機能開発用ブランチ
- `fix/<バグ名>`: バグ修正用ブランチ

### コミット・プッシュ手順

コードを変更した後は、必ず以下の手順を実行すること:

```bash
# 1. 変更内容を確認
git status
git diff

# 2. ステージングに追加（機密ファイルを除く）
git add <変更ファイル>

# 3. コミット
git commit -m "変更内容の説明"

# 4. GitHub へプッシュ（変更のたびに必須）
git push origin <ブランチ名>
```

### コミットメッセージ規約

```
feat: 新機能追加
fix: バグ修正
refactor: リファクタリング
docs: ドキュメント更新
style: コードスタイル修正（動作に影響なし）
test: テスト追加・修正
chore: ビルド・設定変更
```

### 注意事項

- `.env` ファイルや認証情報は絶対にコミット・プッシュしない
- `git push --force` は原則禁止（`main` ブランチへは特に厳禁）
- プッシュ前に `git status` で不要なファイルが含まれていないか確認する

## デプロイ情報

- 本番URL：https://realestate-app-xi-virid.vercel.app
- Supabaseプロジェクト名：realestate-app

## コーディング規約

- コメントは原則書かない（変数名・関数名で意図を表現する）
- セキュリティ脆弱性（XSS、SQLインジェクション等）を導入しない
- 不要な抽象化・将来の拡張を見越した設計はしない
