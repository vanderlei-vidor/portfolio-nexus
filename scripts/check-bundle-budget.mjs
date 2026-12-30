import { readFileSync, existsSync } from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

// Gzipped budgets for initial Home route payload (baseline 2026-12-30: JS 335.7 KiB, CSS 16.8 KiB).
const MAX_HOME_JS_GZIP_KIB = Number(process.env.BUDGET_HOME_JS_GZIP_KIB ?? 360);
const MAX_HOME_CSS_GZIP_KIB = Number(process.env.BUDGET_HOME_CSS_GZIP_KIB ?? 24);
const outDir = path.resolve(process.cwd(), process.env.BUDGET_OUT_DIR ?? "out");
const homeHtmlPath = path.join(outDir, "index.html");

if (!existsSync(homeHtmlPath)) {
  console.error(`Bundle budget failed: missing ${homeHtmlPath}. Run "npm run build" first.`);
  process.exit(1);
}

const html = readFileSync(homeHtmlPath, "utf8");
const chunksDir = path.join(outDir, "_next", "static", "chunks");

function collectChunks(extension) {
  const regex = new RegExp(`chunks\\/[a-zA-Z0-9._~-]+\\.${extension}`, "g");
  const names = [...new Set((html.match(regex) ?? []).map((match) => match.split("/").pop()))];

  let rawBytes = 0;
  let gzipBytes = 0;

  for (const name of names) {
    const filePath = path.join(chunksDir, name);
    if (!existsSync(filePath)) {
      console.error(`Bundle budget failed: referenced chunk missing at ${filePath}`);
      process.exit(1);
    }

    const content = readFileSync(filePath);
    rawBytes += content.length;
    gzipBytes += zlib.gzipSync(content).length;
  }

  return {
    count: names.length,
    rawKiB: rawBytes / 1024,
    gzipKiB: gzipBytes / 1024,
  };
}

const js = collectChunks("js");
const css = collectChunks("css");

console.table([
  {
    asset: "Home JS",
    chunks: js.count,
    rawKiB: Number(js.rawKiB.toFixed(1)),
    gzipKiB: Number(js.gzipKiB.toFixed(1)),
    budgetGzipKiB: MAX_HOME_JS_GZIP_KIB,
    status: js.gzipKiB <= MAX_HOME_JS_GZIP_KIB ? "PASS" : "FAIL",
  },
  {
    asset: "Home CSS",
    chunks: css.count,
    rawKiB: Number(css.rawKiB.toFixed(1)),
    gzipKiB: Number(css.gzipKiB.toFixed(1)),
    budgetGzipKiB: MAX_HOME_CSS_GZIP_KIB,
    status: css.gzipKiB <= MAX_HOME_CSS_GZIP_KIB ? "PASS" : "FAIL",
  },
]);

const failures = [];
if (js.gzipKiB > MAX_HOME_JS_GZIP_KIB) {
  failures.push(`Home JS gzip ${js.gzipKiB.toFixed(1)} KiB exceeds budget ${MAX_HOME_JS_GZIP_KIB} KiB`);
}
if (css.gzipKiB > MAX_HOME_CSS_GZIP_KIB) {
  failures.push(`Home CSS gzip ${css.gzipKiB.toFixed(1)} KiB exceeds budget ${MAX_HOME_CSS_GZIP_KIB} KiB`);
}

if (failures.length > 0) {
  for (const failure of failures) console.error(`FAIL: ${failure}`);
  process.exit(1);
}

console.log("Bundle budget check passed.");
