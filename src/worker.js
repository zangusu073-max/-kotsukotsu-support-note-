// こつこつ療育プリント – Static Assets 用 Worker
//
// 役割は Google Search Console 所有権確認ファイル2件への応答だけ。
// wrangler.toml の run_worker_first がこの2パスに限定されているため、
// それ以外のリクエストは Worker を経由せず Static Assets から直接配信される。
//
// 確認ファイルの応答文字列は KV方式時代の Worker と完全同一に保つこと
// （変更すると Search Console の所有権確認が失効するおそれがある）。
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/google82bb977deddf0e42.html") {
      return new Response("google-site-verification: google82bb977deddf0e42.html", {
        headers: { "content-type": "text/plain" },
      });
    }
    if (url.pathname === "/googledac3becb5e595535.html") {
      return new Response("google-site-verification: googledac3becb5e595535.html", {
        headers: { "content-type": "text/plain" },
      });
    }
    // run_worker_first 以外では通常ここに来ないが、来た場合はアセットへ委譲する。
    return env.ASSETS.fetch(request);
  },
};
