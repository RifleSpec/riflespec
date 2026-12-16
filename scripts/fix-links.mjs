import fs from 'node:fs';
import path from 'node:path';

// Adjust paths if your offers/parts files live in a different subfolder
const candidateFiles = [
  'src/data/offers.ts',
  'src/offers.ts',
  'data/offers.ts'
];
const offersPath = candidateFiles.find(f => fs.existsSync(f));
if (!offersPath) {
  console.error('Could not find offers.ts. Check its path and update candidateFiles.');
  process.exit(1);
}

const SEARCH_TEMPLATES = {
  'primaryarms.com': q => `https://www.primaryarms.com/search?keywords=${encodeURIComponent(q)}`,
  'brownells.com': q => `https://www.brownells.com/search/?search=${encodeURIComponent(q)}`,
  'palmettostatearmory.com': q => `https://palmettostatearmory.com/catalogsearch/result/?q=${encodeURIComponent(q)}`,
  'opticsplanet.com': q => `https://www.opticsplanet.com/s/${encodeURIComponent(q)}`,
  'midwayusa.com': q => `https://www.midwayusa.com/s?userSearchQuery=${encodeURIComponent(q)}`,
  'rainierarms.com': q => `https://www.rainierarms.com/catalogsearch/result/?q=${encodeURIComponent(q)}`,
  'ar15discounts.com': q => `https://ar15discounts.com/?s=${encodeURIComponent(q)}&post_type=product`,
  'wingtactical.com': q => `https://www.wingtactical.com/search.php?search_query=${encodeURIComponent(q)}`
};

const SOFT_404_MARKERS = [
  'page not found',
  "we couldn't find",
  'no results found',
  '0 results for',
  'product is no longer available'
];

function slugToQuery(urlObj) {
  const slug = urlObj.pathname.split('/').filter(Boolean).pop() || '';
  return slug.replace(/[-_]+/g, ' ').replace(/\.html?$/i, '').trim();
}

async function checkUrl(rawUrl) {
  try {
    const res = await fetch(rawUrl, {
      redirect: 'follow',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml'
      },
      signal: AbortSignal.timeout(8000)
    });

    // Bot-blocked (403/429/503) -> inconclusive, keep existing URL untouched
    if ([403, 429, 503].includes(res.status)) return { status: 'inconclusive' };
    if (res.status === 404 || res.status === 410) return { status: 'dead' };

    const html = (await res.text()).toLowerCase();
    if (SOFT_404_MARKERS.some(m => html.includes(m))) return { status: 'dead' };

    return { status: 'ok' };
  } catch {
    return { status: 'inconclusive' };
  }
}

let content = fs.readFileSync(offersPath, 'utf8');
const urlRegex = /https?:\/\/[^\s"'`]+/g;
const urls = [...new Set(content.match(urlRegex) || [])];

console.log(`Checking ${urls.length} unique URLs in ${offersPath}...`);
let fixedCount = 0;

for (const rawUrl of urls) {
  let parsed;
  try { parsed = new URL(rawUrl); } catch { continue; }

  const host = parsed.hostname.replace(/^www\./, '');
  const builder = SEARCH_TEMPLATES[host];
  if (!builder) continue;

  // Skip URLs that are already search URLs
  if (parsed.pathname.includes('search') || parsed.searchParams.has('s')) continue;

  const check = await checkUrl(rawUrl);
  if (check.status === 'dead') {
    const query = slugToQuery(parsed);
    if (query) {
      const replacement = builder(query);
      content = content.split(rawUrl).join(replacement);
      fixedCount++;
      console.log(`FIXED: ${rawUrl}\n   -> ${replacement}`);
    }
  }
}

fs.writeFileSync(offersPath, content, 'utf8');
console.log(`\nDone. Replaced ${fixedCount} confirmed dead/soft-404 URLs.`);
