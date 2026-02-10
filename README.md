# Thought Log — シンプルノートアプリ

日々のアイデアや気づき、学びをさっと書き留めるためのシンプルなノートアプリです。

## 主な機能

- **リッチテキストエディタ** — TipTap ベースのエディタで、見出し・太字・斜体・リスト・引用・コードブロックなどの書式をサポート
- **カレンダーフィルタ** — サイドバーのカレンダーから日付を選択して、その日のノートだけを表示
- **全文検索** — タイトル・本文を横断したリアルタイム検索
- **設定モーダル** — 背景色（6種類）、フォント（4種類）、コンテンツ幅（3段階）をカスタマイズ可能
- **自動保存** — すべてのデータは `localStorage` に自動保存。リロードしても内容が維持されます
- **キーボードショートカット** — `⌘N` / `Ctrl+N` で新しいノートを即座に作成
- **レスポンシブ対応** — デスクトップ・モバイルの両方で快適に動作

## 技術スタック

| カテゴリ | 技術 |
|---------|------|
| フレームワーク | React 19 + TypeScript |
| ビルドツール | Vite 7 |
| スタイリング | Tailwind CSS 4 |
| UIコンポーネント | shadcn/ui (New York スタイル) |
| エディタ | TipTap 3 (ProseMirror ベース) |
| アイコン | Lucide React |
| 日付処理 | date-fns |
| カレンダー | react-day-picker |

## プロジェクト構成

```
src/
├── App.tsx                     # アプリのルートコンポーネント
├── main.tsx                    # エントリーポイント
├── index.css                   # グローバルスタイル・CSS変数
├── components/
│   ├── sidebar.tsx             # サイドバー（検索・ノート一覧・カレンダー）
│   ├── editor-panel.tsx        # TipTap エディタパネル
│   ├── tiptap-toolbar.tsx      # エディタの書式ツールバー
│   ├── note-list-item.tsx      # ノート一覧の各アイテム
│   ├── empty-state.tsx         # ノート未選択時の空状態
│   ├── settings-modal.tsx      # 設定モーダル
│   └── ui/                     # shadcn/ui コンポーネント
├── hooks/
│   ├── use-notes.ts            # ノートの CRUD・フィルタリング・永続化
│   └── use-settings.ts         # アプリ設定の管理・永続化
└── lib/
    └── utils.ts                # ユーティリティ関数
```

## セットアップ

### 前提条件

- Node.js 18 以上

### インストールと起動

```bash
# 依存パッケージのインストール
npm install

# 開発サーバーの起動
npm run dev
```

開発サーバーが起動したら、ブラウザで `http://localhost:5173` を開いてください。

### その他のコマンド

```bash
# プロダクションビルド
npm run build

# ビルド結果のプレビュー
npm run preview

# リント
npm run lint
```

## データ保存について

すべてのノートと設定は **ブラウザの `localStorage`** に保存されます。サーバーやデータベースは不要です。

- ノートデータ: `simple-note-app-notes`
- 設定データ: `thought-log-settings`

初回起動時にはサンプルデータが自動生成されます。

## ライセンス

MIT
