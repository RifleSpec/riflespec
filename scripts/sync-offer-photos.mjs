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
let updatedOffers = 0;

// Top-level PART_OFFERS entries sit at 2-space indent: `  "part-id": {`
for (let i = 0; i < lines.length; i++) {
  const m = lines[i].match(/^  "([a-zA-Z0-9_-]+)":\s*\{\s*$/);
  if (!m) continue;
  const partId = m[1];
  const img = catalogMap.get(partId);
  if (!img) continue;

  // Find closing `  },` at 2-space indent
  let closeIdx = -1;
  for (let j = i + 1; j < lines.length; j++) {
    if (/^  \},?\s*$/.test(lines[j])) {
      closeIdx = j;
      break;
    }
  }
  if (closeIdx === -1) continue;

  const blockLines = lines.slice(i + 1, closeIdx);
  let hasPhotoVerified = false;
  let hasImage = false;
  for (let k = 0; k < blockLines.length; k++) {
    if (/^\s*photoVerified\s*:/.test(blockLines[k])) {
      blockLines[k] = '    photoVerified: true,';
      hasPhotoVerified = true;
    } else if (/^\s*image\s*:/.test(blockLines[k])) {
      blockLines[k] = `    image: "${img}",`;
      hasImage = true;
    }
  }
  if (!hasPhotoVerified) blockLines.push('    photoVerified: true,');
  if (!hasImage) blockLines.push(`    image: "${img}",`);

  lines.splice(i + 1, closeIdx - (i + 1), ...blockLines);
  updatedOffers++;
  i += blockLines.length;
}

fs.writeFileSync('src/data/offers.ts', lines.join('\n'), 'utf8');
console.log(`Updated ${updatedOffers} top-level PART_OFFERS entries cleanly.`);
