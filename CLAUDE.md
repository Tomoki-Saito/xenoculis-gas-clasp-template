# CLAUDE.md

## プロジェクト概要

TypeScript + Vite + clasp で開発する Google Apps Script (GAS) プロジェクトテンプレート。

## コマンド

```sh
pnpm run build          # lint → typecheck → test → bundle の全パイプライン
pnpm run push           # build + clasp push (GAS にデプロイ)
pnpm run lint           # biome check
pnpm run lint:fix       # biome check --write
pnpm run format         # biome format --write
pnpm run typecheck      # tsc --noEmit
pnpm run test           # vitest run
pnpm run bundle         # vite build + appsscript.json コピー
pnpm run open           # スクリプトエディタを開く
pnpm run open:container # スプレッドシートを開く
```

## アーキテクチャ

### ビルドパイプライン

`src/index.ts` → Vite (Rollup) → `dist/index.js` → clasp push → GAS

- Vite が内部で Rollup を使用し、`rollup-plugin-google-apps-script` が `global.fn = ...` パターンをトップレベル関数宣言に変換する
- `src/appsscript.json` は bundle スクリプトで `dist/` にコピーされる
- `.clasp.json` の `rootDir: "dist"` により、clasp は `dist/` 内のファイルのみを push する

### GAS 関数の公開パターン

GAS で呼び出し可能な関数は `src/index.ts` で `global` オブジェクトに登録する:

```ts
global.onOpen = () => { ... }
global.main = () => { ... }
```

`src/types/global.d.ts` がこの `global` オブジェクトの型を提供する。

### ツールチェーン

- **Biome** — lint + format (`biome.jsonc`)
- **Vite** — ビルド (`vite.config.mts`)
- **Vitest** — テスト
- **clasp 3.2.0** — GAS デプロイ (グローバルインストール)
