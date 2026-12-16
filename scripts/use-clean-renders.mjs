import fs from 'node:fs';
let src = fs.readFileSync('src/data/offers.ts', 'utf8');
src = src.replace(/photoVerified:\s*true/g, 'photoVerified: false');
fs.writeFileSync('src/data/offers.ts', src, 'utf8');
console.log('Switched all offers to clean studio vector renders.');
