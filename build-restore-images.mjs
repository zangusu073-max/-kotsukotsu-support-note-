// 見本画像の復元スクリプト（Workers Builds のビルドコマンドで実行する）
//
// GitHub へは PNG をバイナリのまま保存できないため、
// assets-src/images/<slug>.png.b64（base64テキスト）として保存し、
// ビルド時に public/images/<slug>.png へ復元してからデプロイする。
// 復元結果は元の PNG とバイト一致する（base64 は可逆変換）。
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const srcDir = join(root, "assets-src", "images");
const outDir = join(root, "public", "images");

mkdirSync(outDir, { recursive: true });

let count = 0;
for (const name of readdirSync(srcDir).sort()) {
  if (!name.endsWith(".png.b64")) continue;
  const b64 = readFileSync(join(srcDir, name), "utf8").replace(/\s+/g, "");
  const buf = Buffer.from(b64, "base64");
  writeFileSync(join(outDir, name.slice(0, -".b64".length)), buf);
  count += 1;
}
console.log(`restored ${count} sample images into public/images/`);
