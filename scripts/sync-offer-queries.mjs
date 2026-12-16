import fs from 'node:fs';
import path from 'node:path';

// Scan all files in src/data for helper calls: ("part-id", CAT.xxx, "Brand", "Model", ...)
const dataFiles = fs.readdirSync('src/data').filter(f => f.endsWith('.ts')).map(f => path.join('src/data', f));
const partMap = new Map();

const callRegex = /\(\s*["']([a-z0-9-]+)["']\s*,\s*CAT\.[a-zA-Z0-9_]+\s*,\s*["']([^"']+)["']\s*,\s*["']([^"']+)["']/g;
for (const file of dataFiles) {
  const raw = fs.readFileSync(file, 'utf8');
  let m;
  while ((m = callRegex.exec(raw)) !== null) {
    partMap.set(m[1], { id: m[1], brand: m[2], model: m[3] });
  }
}
console.log(`Parsed ${partMap.size} parts across src/data/*.ts`);

const offersPath = 'src/data/offers.ts';
const content = fs.readFileSync(offersPath, 'utf8');

const SEARCH_BUILDERS = {
  'primaryarms.com': q => `https://www.primaryarms.com/search?keywords=${encodeURIComponent(q)}`, 'palmettostatearmory.com': q => `https://palmettostatearmory.com/catalogsearch/result/?q=${encodeURIComponent(q)}`,
  'brownells.com': q => `https://www.brownells.com/search/?search=${encodeURIComponent(q)}`, 'opticsplanet.com': q => `https://www.opticsplanet.com/s/${encodeURIComponent(q)}`,
  'midwayusa.com': q => `https://www.midwayusa.com/s?userSearchQuery=${encodeURIComponent(q)}`, 'ar15discounts.com': q => `https://ar15discounts.com/?s=${encodeURIComponent(q)}&post_type=product`,
  'rainierarms.com': q => `https://www.rainierarms.com/catalogsearch/result/?q=${encodeURIComponent(q)}`, 'wingtactical.com': q => `https://www.wingtactical.com/search.php?search_query=${encodeURIComponent(q)}`
};

function buildCleanQuery(part) {
  const fullName = part.model.toLowerCase().startsWith(part.brand.toLowerCase())
    ? part.model
    : `${part.brand}${part.model}`;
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
let updatedCount = 0;

const out = content.split(/\r?\n/).map(line => {
  const keyMatch = line.match(/^\s*"([a-z0-9-]+)"\s*:\s*\{/i);
  if (keyMatch && partMap.has(keyMatch[1])) {
    currentPart = partMap.get(keyMatch[1]);
  }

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

      updatedCount++;
      return builder(query);
    });
  }
  return line;
});

fs.writeFileSync(offersPath, out.join('\n'), 'utf8');
console.log(`Updated ${updatedCount} offer URLs in offers.ts using exact brand + model.`);
