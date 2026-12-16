import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const SUPABASE_URL = 'https://wqaeedcaryihtnlyeezg.supabase.co';
const SUPABASE_KEY = 'sb_publishable_8A6dTVmKxDAU65Xi5wbN1A_nFLHO02f';

// 1. Load parts from Supabase + parts.ts
const res = await fetch(`${SUPABASE_URL}/rest/v1/Parts?select=part_id,category,brand,model`, {
  headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` }
});
const remoteParts = res.ok ? await res.json() : [];
const partMap = new Map();
for (const row of remoteParts) {
  if (row.part_id) partMap.set(row.part_id, { id: row.part_id, brand: row.brand || '', model: row.model || '' });
}

const partsPath = 'src/data/parts.ts';
const partsRaw = fs.readFileSync(partsPath, 'utf8');
const callRegex = /listedPart\(\s*["']([^"']+)["']\s*,\s*CAT\.\w+\s*,\s*["']([^"']+)["']\s*,\s*["']([^"']+)["']/g;
let m;
while ((m = callRegex.exec(partsRaw)) !== null) {
  if (!partMap.has(m[1])) partMap.set(m[1], { id: m[1], brand: m[2], model: m[3] });
}

// 2. Check existing files in public/parts/
fs.mkdirSync('public/parts', { recursive: true });
const existingFiles = new Map();
for (const file of fs.readdirSync('public/parts')) {
  const full = path.join('public/parts', file);
  if (fs.statSync(full).size >= 3000) {
    existingFiles.set(path.parse(file).name, `/parts/${file}`);
  }
}

const missing = [...partMap.values()].filter(p => !existingFiles.has(p.id) && !p.id.startsWith('oem-'));
console.log(`Existing valid photos: ${existingFiles.size} | Missing aftermarket photos: ${missing.length}`);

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
    .slice(0, 6)
    .join(' ');
}

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36'
});

// Block heavy fonts/stylesheets/analytics so search pages load in <1s
await context.route('**/*', route => {
  const type = route.request().resourceType();
  if (type === 'font' || type === 'stylesheet' || type === 'media') return route.abort();
  return route.continue();
});

let downloaded = 0;
let processed = 0;
const queue = [...missing];

async function worker() {
  const page = await context.newPage();
  while (queue.length > 0) {
    const part = queue.shift();
    const query = buildCleanQuery(part);
    const searchUrl = `https://ar15discounts.com/?s=${encodeURIComponent(query)}&post_type=product`;

    try {
      await Promise.race([
        (async () => {
          await page.goto(searchUrl, { waitUntil: 'commit', timeout: 7000 });
          await page.waitForSelector('ul.products li.product img, .woocommerce-info', { timeout: 5000 }).catch(() => {});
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
            const imgRes = await context.request.get(imgUrl, { timeout: 6000 });
            if (imgRes.ok()) {
              const buf = await imgRes.body();
              if (buf.length >= 3000) {
                const ext = imgUrl.toLowerCase().includes('.png') ? 'png' : imgUrl.toLowerCase().includes('.webp') ? 'webp' : 'jpg';
                const outName = `${part.id}.${ext}`;
                fs.writeFileSync(path.join('public/parts', outName), buf);
                existingFiles.set(part.id, `/parts/${outName}`);
                downloaded++;
              }
            }
          }
        })(),
        new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 9000))
      ]);
    } catch {}

    processed++;
    if (processed % 15 === 0 || processed === missing.length) {
      console.log(`Progress: ${processed}/${missing.length} checked | Downloaded: ${downloaded}`);
    }
  }
  await page.close();
}

await Promise.all(Array.from({ length: 6 }, () => worker()));
await browser.close();

// 3. Rewrite CATALOG_IMAGES in src/data/parts.ts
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
