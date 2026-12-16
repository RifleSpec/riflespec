import fs from 'node:fs';
import path from 'node:path';
import { createServer } from 'vite';
import { chromium } from 'playwright';

const SUPABASE_URL = 'https://wqaeedcaryihtnlyeezg.supabase.co';
const SUPABASE_KEY = 'sb_publishable_8A6dTVmKxDAU65Xi5wbN1A_nFLHO02f';

// 1. Load all 331 parts from Supabase + factoryParts.ts + parts.ts
const res = await fetch(`${SUPABASE_URL}/rest/v1/Parts?select=part_id,category,brand,model`, {
  headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` }
});
const remoteParts = res.ok ? await res.json() : [];
const partMap = new Map();
for (const row of remoteParts) {
  if (row.part_id) partMap.set(row.part_id, { id: row.part_id, brand: row.brand || '', model: row.model || '' });
}

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
try {
  const fp = await server.ssrLoadModule('/src/data/factoryParts.ts');
  for (const p of fp.FACTORY_PARTS || []) {
    if (p.part_id && !partMap.has(p.part_id)) {
      partMap.set(p.part_id, { id: p.part_id, brand: p.brand || '', model: p.model || '' });
    }
  }
} finally {
  await server.close();
}

const partsPath = 'src/data/parts.ts';
const partsRaw = fs.readFileSync(partsPath, 'utf8');
const callRegex = /listedPart\(\s*["']([^"']+)["']\s*,\s*CAT\.\w+\s*,\s*["']([^"']+)["']\s*,\s*["']([^"']+)["']/g;
let m;
while ((m = callRegex.exec(partsRaw)) !== null) {
  if (!partMap.has(m[1])) partMap.set(m[1], { id: m[1], brand: m[2], model: m[3] });
}
console.log(`Loaded ${partMap.size} total parts.`);

// 2. Sync all search URLs in src/data/offers.ts using exact brand + model
const offersPath = 'src/data/offers.ts';
const offersContent = fs.readFileSync(offersPath, 'utf8');

const SEARCH_BUILDERS = {
  'primaryarms.com': q => `https://www.primaryarms.com/search?keywords=${encodeURIComponent(q)}`,
  'palmettostatearmory.com': q => `https://palmettostatearmory.com/catalogsearch/result/?q=${encodeURIComponent(q)}`,
  'brownells.com': q => `https://www.brownells.com/search/?search=${encodeURIComponent(q)}`,
  'opticsplanet.com': q => `https://www.opticsplanet.com/s/${encodeURIComponent(q)}`,
  'midwayusa.com': q => `https://www.midwayusa.com/s?userSearchQuery=${encodeURIComponent(q)}`,
  'ar15discounts.com': q => `https://ar15discounts.com/?s=${encodeURIComponent(q)}&post_type=product`,
  'rainierarms.com': q => `https://www.rainierarms.com/catalogsearch/result/?q=${encodeURIComponent(q)}`,
  'wingtactical.com': q => `https://www.wingtactical.com/search.php?search_query=${encodeURIComponent(q)}`
};

function buildCleanQuery(part) {
  const fullName = part.model.toLowerCase().startsWith(part.brand.toLowerCase())
    ? part.model
    : `${part.brand} ${part.model}`;
  return fullName
    .replace(/\s*-\s*(Anodized Black|Black|FDE|Flat Dark Earth|ODG|OD Green|Burnt Bronze|Tungsten|Sniper Grey|Gray|Coyote|Tan)\b/gi, '')
    .replace(/[()"/]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .slice(0, 7)
    .join(' ');
}

let currentPart = null;
let updatedOffers = 0;

const syncedOffers = offersContent.split(/\r?\n/).map(line => {
  const keyMatch = line.match(/^\s*"([a-z0-9-]+)"\s*:\s*\{/i);
  if (keyMatch && partMap.has(keyMatch[1])) currentPart = partMap.get(keyMatch[1]);

  if (currentPart && (line.includes('"url":') || line.includes('"buyUrl":'))) {
    return line.replace(/https?:\/\/[^\s"'`]+/g, rawUrl => {
      let parsed;
      try { parsed = new URL(rawUrl); } catch { return rawUrl; }
      const host = parsed.hostname.replace(/^www\./, '');
      const builder = SEARCH_BUILDERS[host];
      if (!builder) return rawUrl;

      const isSearch =
        parsed.pathname.includes('search') ||
        parsed.pathname.startsWith('/s/') ||
        parsed.searchParams.has('s') ||
        parsed.searchParams.has('keywords') ||
        parsed.searchParams.has('q');

      if (!isSearch) return rawUrl;

      const query = buildCleanQuery(currentPart);
      if (!query) return rawUrl;

      updatedOffers++;
      return builder(query);
    });
  }
  return line;
});

fs.writeFileSync(offersPath, syncedOffers.join('\n'), 'utf8');
console.log(`Synced ${updatedOffers} offer URLs in src/data/offers.ts.`);

// 3. Download missing studio photos via Playwright into public/parts/
fs.mkdirSync('public/parts', { recursive: true });
const existingFiles = new Map();
for (const file of fs.readdirSync('public/parts')) {
  const full = path.join('public/parts', file);
  if (fs.statSync(full).size >= 3000) {
    existingFiles.set(path.parse(file).name, `/parts/${file}`);
  }
}

const missing = [...partMap.values()].filter(p => !existingFiles.has(p.id) && !p.id.startsWith('oem-'));
console.log(`Existing valid photos: ${existingFiles.size} | Downloading missing aftermarket photos: ${missing.length}`);

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36'
});
const page = await context.newPage();

let downloaded = 0;
for (const part of missing) {
  const query = buildCleanQuery(part).split(' ').slice(0, 6).join(' ');
  const searchUrl = `https://ar15discounts.com/?s=${encodeURIComponent(query)}&post_type=product`;
  try {
    await page.goto(searchUrl, { waitUntil: 'domcontentloaded', timeout: 12000 });
    const imgUrl = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll('ul.products li.product img, .product-small img, .woocommerce-LoopProduct-link img'));
      for (const img of imgs) {
        const src = img.getAttribute('data-src') || img.getAttribute('src') || '';
        if (src.startsWith('http') && !src.includes('placeholder') && !src.endsWith('.svg')) {
          return src.replace(/-\d+x\d+(?=\.[a-z]+$)/i, '');
        }
      }
      return null;
    });

    if (imgUrl) {
      const imgRes = await context.request.get(imgUrl, { timeout: 10000 });
      if (imgRes.ok()) {
        const buf = await imgRes.body();
        if (buf.length >= 3000) {
          const ext = imgUrl.toLowerCase().includes('.png') ? 'png' : imgUrl.toLowerCase().includes('.webp') ? 'webp' : 'jpg';
          const outName = `${part.id}.${ext}`;
          fs.writeFileSync(path.join('public/parts', outName), buf);
          existingFiles.set(part.id, `/parts/${outName}`);
          downloaded++;
          process.stdout.write('.');
        }
      }
    }
  } catch {}
}
await browser.close();

// 4. Rewrite CATALOG_IMAGES in src/data/parts.ts
const sortedEntries = [...existingFiles.entries()]
  .sort((a, b) => a[0].localeCompare(b[0]))
  .map(([id, rel]) => `  "${id}": "${rel}",`)
  .join('\n');

const updatedParts = partsRaw.replace(
  /(\/\/ catalog-images:start\r?\nexport const CATALOG_IMAGES: Record<string, string> = \{)[\s\S]*?(\r?\n\};\r?\n\/\/ catalog-images:end)/,
  `$1\n${sortedEntries}$2`
);

fs.writeFileSync(partsPath, updatedParts, 'utf8');
console.log(`\nDone! Downloaded ${downloaded} new studio photos. Total wired into CATALOG_IMAGES: ${existingFiles.size}`);
