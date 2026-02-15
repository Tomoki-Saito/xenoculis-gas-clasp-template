# @xenoculis/gas-clasp-template

TypeScript + Vite + clasp で Google Apps Script (GAS) を開発するためのテンプレートです。

## 前提条件

- [clasp](https://github.com/google/clasp) v3.2.0 以上（グローバルインストール）

```sh
npm install -g @google/clasp
```

## セットアップ

### 1. clasp にログイン

```sh
clasp login
```

ブラウザが開くので、GAS にアクセスできる Google アカウントでログインする。

### 2. 依存パッケージのインストール

```sh
pnpm install
```

### 3. GAS プロジェクトとの紐付け

[.clasp.json](.clasp.json) の `scriptId` を対象の GAS プロジェクトの ID に書き換える。

Script ID はスプレッドシートの **拡張機能 > Apps Script** を開き、**プロジェクトの設定** から確認できる。

```json
{
  "scriptId": "<ここに Script ID を貼り付ける>",
  "rootDir": "dist"
}
```

## コマンド

| コマンド                    | 説明                                              |
| --------------------------- | ------------------------------------------------- |
| `pnpm run build`            | lint → typecheck → test → bundle の全パイプライン |
| `pnpm run push`             | build + clasp push（GAS にデプロイ）              |
| `pnpm run lint`             | Biome による lint チェック                        |
| `pnpm run lint:fix`         | lint の自動修正                                   |
| `pnpm run format`           | Biome によるフォーマット                          |
| `pnpm run typecheck`        | TypeScript の型チェック                           |
| `pnpm run test`             | Vitest でテスト実行                               |
| `pnpm run bundle`           | Vite ビルド + appsscript.json コピー              |
| `pnpm run open`             | スクリプトエディタを開く                          |
| `pnpm run open:container`   | スプレッドシートを開く                            |

## デプロイ

```sh
pnpm run push
```

`build`（lint・typecheck・test・bundle）をすべて通過した後、`clasp push` で GAS にデプロイされる。

デプロイ後にスクリプトエディタを開くには:

```sh
clasp open-script
```

## アーキテクチャ

### ビルドパイプライン

```txt
src/index.ts → Vite (Rollup) → dist/index.js → clasp push → GAS
```

- Vite が内部で Rollup を使用し、`rollup-plugin-google-apps-script` が `global.fn = ...` パターンをトップレベル関数宣言に変換する
- `src/appsscript.json` は bundle 時に `dist/` にコピーされる
- `.clasp.json` の `rootDir: "dist"` により、clasp は `dist/` 内のファイルのみを push する

### GAS 関数の公開パターン

GAS で呼び出し可能な関数は `src/index.ts` で `global` オブジェクトに登録する:

```ts
global.onOpen = () => { ... }
global.main = () => { ... }
```

### ディレクトリ構成

```txt
├── src/
│   ├── index.ts           # エントリーポイント
│   ├── appsscript.json    # GAS マニフェスト
│   └── types/
│       └── global.d.ts    # global オブジェクトの型定義
├── dist/                  # ビルド出力（git 管理外）
├── vite.config.mts        # Vite 設定
├── biome.jsonc            # Biome 設定（lint + format）
├── tsconfig.json          # TypeScript 設定
└── .clasp.json            # clasp 設定（scriptId・rootDir）
```

### ツールチェーン

- **Biome** — lint + format
- **Vite** — ビルド（Rollup ベース）
- **Vitest** — テスト
- **clasp** — GAS デプロイ
