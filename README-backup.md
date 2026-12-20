# GitHubバックアップ方式メモ（2026-12-20準備）

公開サイト本体はCloudflare Worker配信で正常。GitHub側はHTML約207KBでpush_filesの引数上限を超え、1版遅れ。

対策案: 最新HTMLをgzip圧縮→base64化した `index.html.gz.b64`（約59KB）としてリポジトリに保存する。
- 復元: `base64 -d index.html.gz.b64 | gzip -d > index.html`
- 2026-12-20に復元チェック済み（元HTMLとsha256一致）。
- 以後の更新も同じ方式なら、HTMLが育っても上限に当たりにくい。
- 公開（push）は相棒の許可後に実施する。
