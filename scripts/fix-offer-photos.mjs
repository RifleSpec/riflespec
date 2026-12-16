import fs from 'node:fs';

const partsSrc = fs.readFileSync('src/data/parts.ts', 'utf8');
const startIdx = partsSrc.indexOf('export const CATALOG_IMAGES');
const endIdx = partsSrc.indexOf('// catalog-images:end', startIdx);
if (startIdx === -1 || endIdx === -1) throw new Error('Could not locate CATALOG_IMAGES bounds');

const catalogMap = new Map();
for (const line of partsSrc.slice(startIdx, endIdx).split(/\r?\n/)) {
  const m = line.match(/^\s*"([^"]+)":\s*"([^"]+)"/);
  if (m) catalogMap.set(m[1], m[2]);
}

let offersSrc = fs.readFileSync('src/data/offers.ts', 'utf8');
const lines = offersSrc.split(/\r?\n/);
const offersStart = lines.findIndex(l => /export const PART_OFFERS\b/.test(l));
if (offersStart === -1) throw new Error('Could not find PART_OFFERS');

let updatedOffers = 0;

for (let i = offersStart; i < lines.length; i++) {
  const keyMatch = lines[i].match(/^  "([a-zA-Z0-9_-]+)":\s*\{\s*$/);
  if (!keyMatch) continue;

  const partId = keyMatch[1];
  const img = catalogMap.get(partId);
  if (!img) continue;

  let depth = 1;
  let closeIdx = -1;
  for (let j = i + 1; j < lines.length; j++) {
    const opens = (lines[j].match(/\{/g) || []).length;
    const closes = (lines[j].match(/\}/g) || []).length;
    depth += opens - closes;
    if (depth === 0) {
      closeIdx = j;
      break;
    }
  }
  if (closeIdx === -1) continue;

  let innerDepth = 0;
  let hasPhotoVerified = false;
  let hasImage = false;
  const newInnerLines = [];

  for (let k = i + 1; k < closeIdx; k++) {
    const line = lines[k];
    if (innerDepth === 0 && /^\s*photoVerified\s*:/.test(line)) {
      newInnerLines.push('    photoVerified: true,');
      hasPhotoVerified = true;
    } else if (innerDepth === 0 && /^\s*image\s*:/.test(line)) {
      newInnerLines.push(`    image: "${img}",`);
      hasImage = true;
    } else {
      newInnerLines.push(line);
    }

    const opens = (line.match(/\{/g) || []).length;
    const closes = (line.match(/\}/g) || []).length;
    innerDepth += opens - closes;
  }

  if (!hasPhotoVerified) newInnerLines.push('    photoVerified: true,');
  if (!hasImage) newInnerLines.push(`    image: "${img}",`);

  lines.splice(i + 1, closeIdx - (i + 1), ...newInnerLines);
  updatedOffers++;
  i += newInnerLines.length;
}

fs.writeFileSync('src/data/offers.ts', lines.join('\n'), 'utf8');
console.log(`Updated ${updatedOffers} top-level PART_OFFERS entries cleanly.`);
