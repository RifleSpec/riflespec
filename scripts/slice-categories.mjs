import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const partsDir = path.resolve('public/parts');
const candidates = fs.readdirSync(partsDir)
  .filter(f => f.startsWith('category-sheet'))
  .map(f => path.join(partsDir, f));

if (!candidates.length) {
  console.error('No category-sheet file found in public/parts/');
  process.exit(1);
}

const srcPath = candidates[0];
const meta = await sharp(srcPath).metadata();
const cols = 4;
const rows = 4;
const cellW = Math.floor(meta.width / cols);
const cellH = Math.floor(meta.height / rows);

const names = [
  'cat-upper', 'cat-lower', 'cat-barrel', 'cat-handguard',
  'cat-bcg', 'cat-charging-handle', 'cat-gas', 'cat-muzzle',
  'cat-trigger', 'cat-grip', 'cat-buffer', 'cat-stock',
  'cat-optic', 'cat-suppressor', 'cat-magazine', 'cat-accessory'
];

for (let i = 0; i < 16; i++) {
  const r = Math.floor(i / cols);
  const c = i % cols;
  const left = Math.round(c * cellW + cellW * 0.08);
  const top = Math.round(r * cellH + cellH * 0.08);
  const width = Math.round(cellW * 0.84);
  const height = Math.round(cellH * 0.72);

  await sharp(srcPath)
    .extract({ left, top, width, height })
    .jpeg({ quality: 92 })
    .toFile(path.join(partsDir, `${names[i]}.jpg`));
}

console.log('Sliced 16 category images cleanly into public/parts/');
