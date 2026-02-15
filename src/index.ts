/**
 * メインエントリーポイント
 * global オブジェクトに関数を登録することで、 GAS のトップレベル関数として公開される
 */

/**
 * スプレッドシートを開いた時に実行されるトリガー関数
 */
global.onOpen = () => {
  const ui = SpreadsheetApp.getUi()
  ui.createMenu('カスタムメニュー').addItem('実行', 'main').addToUi()
}

/**
 * メイン処理
 */
global.main = () => {
  const ss = SpreadsheetApp.getActiveSpreadsheet()
  const sheet = ss.getActiveSheet()
  Logger.log(`Active sheet: ${sheet.getName()}`)

  ss.toast('処理が完了しました', 'ステータス', 5)
}
