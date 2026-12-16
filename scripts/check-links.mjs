import fs from "node:fs";
import path from "node:path";

const SRC_DIR = path.resolve("src");
const CONCURRENCY = 6;
const TIMEOUT_MS = 8000;

function collectFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) collectFiles(full, out);
    else if (/\.(ts|tsx|js|jsx|json|mjs)$/.test(entry.name)) out.push(full);
  }
  return out;
}

function extractUrlsFromSrc() {
  const urlToFiles = new Map();
  const urlRegex = /https?:\/\/[^\s"'`<>)}\]]+/g;

  for (const file of collectFiles(SRC_DIR)) {
    const text = fs.readFileSync(file, "utf8");
    const matches = text.match(urlRegex) || [];
    for (let raw of matches) {
      raw = raw.replace(/[.,;]+$/, "");
      if (!urlToFiles.has(raw)) urlToFiles.set(raw, new Set());
      urlToFiles.get(raw).add(path.relative(process.cwd(), file));
    }
  }
  return urlToFiles;
}

async function probeUrl(url) {
  const headers = {
    "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
    Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
  };

  for (const method of ["HEAD", "GET"]) {
    try {
      const res = await fetch(url, {
        method,
        headers,
        redirect: "follow",
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      if (method === "HEAD" && (res.status === 405 || res.status === 403 || res.status === 404)) {
        continue;
      }
      return {
        url,
        ok: res.status >= 200 && res.status < 400,
        status: res.status,
        finalUrl: res.url,
        method,
      };
    } catch (err) {
      if (method === "GET") {
        return {
          url,
          ok: false,
          status: "ERROR",
          error: err?.cause?.code || err?.message || "Request failed",
          method,
        };
      }
    }
  }
}

async function runPool(items, limit, worker) {
  const results = [];
  let idx = 0;
  async function next() {
    while (idx < items.length) {
      const current = items[idx++];
      results.push(await worker(current));
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, next));
  return results;
}

const urlMap = extractUrlsFromSrc();
const urls = [...urlMap.keys()];
console.log(`Found ${urls.length} unique http(s) URLs in src/. Checking...`);

const checked = await runPool(urls, CONCURRENCY, probeUrl);
const broken = checked
  .filter((r) => !r.ok)
  .map((r) => ({ ...r, foundIn: [...urlMap.get(r.url)] }));

const okCount = checked.filter((r) => r.ok).length;
console.log(`Done: ${okCount} OK, ${broken.length} broken/blocked/failed.`);

fs.writeFileSync("broken-links-report.json", JSON.stringify(broken, null, 2));
console.log("Saved broken links to broken-links-report.json");
