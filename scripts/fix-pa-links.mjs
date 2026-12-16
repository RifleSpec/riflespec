import fs from 'node:fs';

const files = [
  'src/data/offers.ts',
  'src/data/parts.ts',
  'src/data/presetRifles.ts'
].filter(f => fs.existsSync(f));

const paDirectRegex = /https:\/\/(?:www\.)?primaryarms\.com\/(?!search\b)([a-z0-9-]+)\/?/gi;
let totalReplaced = 0;

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  let fileCount = 0;

  content = content.replace(paDirectRegex, (match, slug) => {
    const query = slug.replace(/-/g, ' ').trim();
    fileCount++;
    totalReplaced++;
    return `https://www.primaryarms.com/search?keywords=${encodeURIComponent(query)}`;
  });

  if (fileCount > 0) {
    fs.writeFileSync(file, content, 'utf8');
    console.log(`${file}: converted ${fileCount} Primary Arms slug URLs -> live search URLs`);
  }
}

console.log(`\nDone. Converted ${totalReplaced} total Primary Arms URLs.`);
