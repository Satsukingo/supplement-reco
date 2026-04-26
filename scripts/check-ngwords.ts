/**
 * ビルド前に走らせる薬機/景表法 NGワードチェッカー。
 *
 * - src/data 以下のすべての *.ts（personasやproductsなど）
 * - src/app 以下のページ/レイアウトに含まれる文字列リテラル
 * を対象にスキャンし、ヒットがあれば exit code 1 で落とす。
 *
 * 将来CMS（microCMS）に移行したら、CMSのプレビューAPI経由で同じ scanForNgWords を呼ぶ
 * バリデーションを追加する。
 */
import { promises as fs } from "node:fs";
import path from "node:path";
import { scanForNgWords } from "../src/lib/compliance/ngwords";

const ROOTS = [
  path.resolve(__dirname, "../src/data"),
  path.resolve(__dirname, "../src/app"),
];

async function walk(dir: string, files: string[] = []): Promise<string[]> {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "node_modules" || entry.name.startsWith(".")) continue;
      await walk(full, files);
    } else if (/\.(ts|tsx|md|mdx|json)$/.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

async function main() {
  const files: string[] = [];
  for (const root of ROOTS) {
    try {
      await fs.access(root);
      await walk(root, files);
    } catch {
      // skip missing dirs
    }
  }

  let totalHits = 0;
  for (const file of files) {
    const text = await fs.readFile(file, "utf8");
    const hits = scanForNgWords(text);
    if (hits.length === 0) continue;
    totalHits += hits.length;
    const rel = path.relative(process.cwd(), file);
    console.error(`\n[NG] ${rel}`);
    for (const h of hits) {
      console.error(`  - "${h.word}" (${h.reason})`);
      console.error(`    …${h.snippet}…`);
    }
  }

  if (totalHits > 0) {
    console.error(`\nNGワード ${totalHits} 件検出。修正してください。`);
    process.exit(1);
  } else {
    console.log("NGワードは検出されませんでした。");
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
