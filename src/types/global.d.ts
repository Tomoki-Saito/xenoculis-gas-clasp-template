/**
 * GAS のグローバル関数を登録するための型定義
 * Vite ビルド時に rollup-plugin-google-apps-script がこのパターンをトップレベル関数宣言に変換する
 */
declare const global: {
  [key: string]: (...args: unknown[]) => void
}
