import fs from 'node:fs';

let src = fs.readFileSync('src/data/offers.ts', 'utf8');
src = src.replace(/^([ \t]*(?:"[^"]+"|[a-zA-Z0-9_]+)\s*:\s*(?:"[^"]*"|\d+|true|false|null))(?=\r?\n[ \t]*(?:image|photoVerified)\s*:)/gm, '$1,');
fs.writeFileSync('src/data/offers.ts', src, 'utf8');
console.log('Fixed missing commas before image/photoVerified lines.');
