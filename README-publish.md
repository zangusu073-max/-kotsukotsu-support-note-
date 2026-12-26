# 公開用ファイル一式（Workers Static Assets + Builds 方式）

こつこつ療育プリントの公開用スナップショットです。
GitHub リポジトリ `zangusu073-max/-kotsukotsu-support-note-` の `publish` ブランチに保存し、
Cloudflare Workers Builds が push を検知して自動ビルド・自動デプロイします。

## 構成

| パス | 内容 |
|---|---|
| `public/index.html` | 本体（単一HTML）。KV方式の現行公開版とバイト一致 |
| `public/print/<slug>.html` | 教材別紹介ページ 30件 |
| `public/sitemap.xml` | サイトマップ（画像サイトマップ含む。現行Worker内蔵の生成内容と同一） |
| `public/robots.txt` | 現行Workerの応答と同一 |
| `assets-src/images/<slug>.png.b64` | 見本画像 30点の base64 テキスト（PNGバイナリはGitHub保存の都合でテキスト化） |
| `build-restore-images.mjs` | ビルド時に `.b64` → `public/images/<slug>.png` へ復元するスクリプト |
| `src/worker.js` | Google所有権確認ファイル2件だけに応答する Worker |
| `wrangler.toml` | Worker名 `kotsukotsu-support-note`、assets binding、run_worker_first 設定 |

## Builds の設定値（ダッシュボードで入力する値）

- Production branch: `publish`
- Build command: `node build-restore-images.mjs`
- Deploy command: `npx wrangler deploy`（既定値）
- Root directory: `/`（既定値）

## 注意

- 認証情報はこの一式に一切含めない。
- 旧方式（KV方式）への復旧手順は、プロジェクト側の
  `phase2-rollback-to-kv-2026-12-26.md` を参照。
- 2026-12-26: Cloudflare Workers Builds の GitHub 連携（接続）が完了しました。
