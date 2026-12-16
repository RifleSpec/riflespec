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

// First strip any photoVerified: true, lines that were previously injected by our scripts
offersSrc = offersSrc.replace(/^[ \t]*photoVerified:\s*true,?\r?\n/gm, '');

const lines = offersSrc.split(/\r?\n/);
const offersStart = lines.findIndex(l => /export const PART_OFFERS\b/.test(l));
if (offersStart === -1) throw new Error('Could not find PART_OFFERS');

// Find the closing `};` of PART_OFFERS
let partOffersDepth = 0;
let startedObject = false;
let offersEnd = lines.length;
for (let i = offersStart; i < lines.length; i++) {
  for (const ch of lines[i]) {
    if (ch === '{') {
      partOffersDepth++;
      startedObject = true;
    } else if (ch === '}') {
      partOffersDepth--;
    }
  }
  if (startedObject && partOffersDepth === 0) {
    offersEnd = i;
    break;
  }
}

let updatedOffers = 0;

// Only match keys that sit at depth 1 inside PART_OFFERS
let depth = 0;
let sawRootBrace = false;

for (let i = offersStart; i < offersEnd; i++) {
  const line = lines[i];
  const opens = (line.match(/\{/g) || []).length;
  const closes = (line.match(/\}/g) || []).length;

  if (!sawRootBrace && opens > 0) {
    sawRootBrace = true;
  }

  // Before processing `line`, check if this line opens a direct child of PART_OFFERS (depth === 1)
  const keyMatch = depth === 1 ? line.match(/^\s*"([a-zA-Z0-9_-]+)"\s*:\s*\{\s*$/) : null;
  if (keyMatch) {
    const partId = keyMatch[1];
    const img = catalogMap.get(partId);
    if (img) {
      let entryDepth = 1;
      let closeIdx = -1;
      for (let j = i + 1; j <= offersEnd; j++) {
        const jOpens = (lines[j].match(/\{/g) || []).length;
        const jCloses = (lines[j].match(/\}/g) || []).length;
        entryDepth += jOpens - jCloses;
        if (entryDepth === 0) {
          closeIdx = j;
          break;
        }
      }

      if (closeIdx !== -1) {
        const keyIndent = (line.match(/^(\s*)/) || ['', '  '])[1];
        const fieldIndent = `${keyIndent}  `;
        const blockLines = lines.slice(i + 1, closeIdx);

        let hasImage = false;
        for (let k = 0; k < blockLines.length; k++) {
          if (/^\s*"?image"?\s*:/.test(blockLines[k])) {
            blockLines[k] = `${fieldIndent}image: "${img}",`;
            hasImage = true;
          }
        }
        if (!hasImage) {
          blockLines.push(`${fieldIndent}image: "${img}",`);
        }
        blockLines.push(`${fieldIndent}photoVerified: true,`);

        lines.splice(i + 1, closeIdx - (i + 1), ...blockLines);
        updatedOffers++;
        i = closeIdx - 1 + (blockLines.length - (closeIdx - (i + 1)));
        continue;
      }
    }
  }

  depth += opens - closes;
}

fs.writeFileSync('src/data/offers.ts', lines.join('\n'), 'utf8');
console.log(`Cleanly synced ${updatedOffers} PART_OFFERS entries from CATALOG_IMAGES.`);
