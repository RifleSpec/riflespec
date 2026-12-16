import fs from 'node:fs';

const files = [
  'src/data/offers.ts',
  'src/data/parts.ts',
  'src/data/presetRifles.ts'
].filter(f => fs.existsSync(f));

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

// Keep queries concise (first 6 meaningful words) so search engines always return hits
function cleanQueryFromSlug(pathname) {
  const lastSegment = pathname.split('/').filter(Boolean).pop() || '';
  const words = lastSegment
    .replace(/\.html?$/i, '')
    .split(/[-_]+/)
    .filter(w => w && !['ar', '15', 'w', 'for', 'and', 'with', 'in', 'black', 'anodized'].includes(w.toLowerCase()));
  return (words.length ? words : lastSegment.split(/[-_]+/)).slice(0, 6).join(' ').trim();
}

const urlRegex = /https?:\/\/[^\s"'`]+/g;
let totalConverted = 0;

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  let fileConverted = 0;

  content = content.replace(urlRegex, (rawUrl) => {
    let parsed;
    try { parsed = new URL(rawUrl); } catch { return rawUrl; }

    const host = parsed.hostname.replace(/^www\./, '');
    const builder = SEARCH_BUILDERS[host];
    if (!builder) return rawUrl;

    // Skip if already a search URL
    if (
      parsed.pathname.includes('search') ||
      parsed.pathname.startsWith('/s/') ||
      parsed.searchParams.has('s') ||
      parsed.searchParams.has('keywords') ||
      parsed.searchParams.has('q')
    ) {
      return rawUrl;
    }

    const query = cleanQueryFromSlug(parsed.pathname);
    if (!query) return rawUrl;

    fileConverted++;
    totalConverted++;
    return builder(query);
  });

  if (fileConverted > 0) {
    fs.writeFileSync(file, content, 'utf8');
    console.log(`${file}: converted ${fileConverted} URLs`);
  }
}

console.log(`\nDone. Converted ${totalConverted} guessed retailer URLs across all merchants.`);
