import fs from 'node:fs';

const partsSrc = fs.readFileSync('src/data/parts.ts', 'utf8');
const catalogMatch = partsSrc.match(/\/\/ catalog-images:start\r?\nexport const CATALOG_IMAGES: Record<string, string> = \{([\s\S]*?)\r?\n\};\r?\n\/\/ catalog-images:end/);
if (!catalogMatch) throw new Error('Could not find CATALOG_IMAGES block');

const catalogMap = new Map();
for (const line of catalogMatch[1].split(/\r?\n/)) {
  const m = line.match(/^\s*"([^"]+)":\s*"([^"]+)"/);
  if (m) catalogMap.set(m[1], m[2]);
}

let offersSrc = fs.readFileSync('src/data/offers.ts', 'utf8');
let updatedOffers = 0;

// Update existing PART_OFFERS entries that have a CATALOG_IMAGES photo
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
