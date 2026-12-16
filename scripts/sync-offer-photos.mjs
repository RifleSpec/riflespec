import fs from 'node:fs';

const partsSrc = fs.readFileSync('src/data/parts.ts', 'utf8');
const startIdx = partsSrc.indexOf('export const CATALOG_IMAGES');
const endMarker = '// catalog-images:end';
const endIdx = partsSrc.indexOf(endMarker, startIdx);
if (startIdx === -1 || endIdx === -1) throw new Error('Could not locate CATALOG_IMAGES bounds');

const block = partsSrc.slice(startIdx, endIdx);
const catalogMap = new Map();
for (const line of block.split(/\r?\n/)) {
  const m = line.match(/^\s*"([^"]+)":\s*"([^"]+)"/);
  if (m) catalogMap.set(m[1], m[2]);
}

let offersSrc = fs.readFileSync('src/data/offers.ts', 'utf8');
let updatedOffers = 0;

offersSrc = offersSrc.replace(/("([a-zA-Z0-9_-]+)"\s*:\s*\{)([\s\S]*?)(\n\s*\},?)/g, (full, head, id, body, tail) => {
  const img = catalogMap.get(id);
  if (!img) return full;
  updatedOffers++;
  let nextBody = body;
  if (/photoVerified\s*:/.test(nextBody)) {
    nextBody = nextBody.replace(/photoVerified\s*:\s*(true|false)/, 'photoVerified: true');
  } else {
    nextBody += `,\n    photoVerified: true`;
  }
  if (/image\s*:/.test(nextBody)) {
    nextBody = nextBody.replace(/image\s*:\s*("[^"]*"|null)/, `image: "${img}"`);
  } else {
    nextBody += `,\n    image: "${img}"`;
  }
  return `${head}${nextBody}${tail}`;
});

fs.writeFileSync('src/data/offers.ts', offersSrc, 'utf8');
console.log(`Synced ${updatedOffers} PART_OFFERS entries from CATALOG_IMAGES (${catalogMap.size} total catalog images).`);
