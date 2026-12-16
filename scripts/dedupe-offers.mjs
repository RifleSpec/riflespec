import fs from 'node:fs';

let src = fs.readFileSync('src/data/offers.ts', 'utf8');
const lines = src.split(/\r?\n/);

// Within each {...} block, keep only the last `image` and last `photoVerified` line
const blockStack = [{ seenImage: false, seenVerified: false }];
const out = [];

for (const line of lines) {
  const isImageProp = /^\s*"?image"?\s*:/.test(line);
  const isVerifiedProp = /^\s*"?photoVerified"?\s*:/.test(line);

  if (isImageProp) {
    // Remove earlier image lines in the current scope by marking them to drop
    const top = blockStack[blockStack.length - 1];
    if (top.seenImage) {
      for (let i = out.length - 1; i >= 0; i--) {
        if (out[i] === '__DROP_IMAGE__') break;
        if (/^\s*"?image"?\s*:/.test(out[i])) {
          out[i] = null;
          break;
        }
      }
    }
    top.seenImage = true;
    out.push(line);
  } else if (isVerifiedProp) {
    const top = blockStack[blockStack.length - 1];
    if (top.seenVerified) {
      for (let i = out.length - 1; i >= 0; i--) {
        if (/^\s*"?photoVerified"?\s*:/.test(out[i])) {
          out[i] = null;
          break;
        }
      }
    }
    top.seenVerified = true;
    out.push(line);
  } else {
    out.push(line);
  }

  // Track brace depth (ignoring braces inside strings)
  let inStr = false;
  let strChar = '';
  let escaped = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (escaped) {
      escaped = false;
      continue;
    }
    if (ch === '\\') {
      escaped = true;
      continue;
    }
    if (inStr) {
      if (ch === strChar) inStr = false;
      continue;
    }
    if (ch === '"' || ch === "'") {
      inStr = true;
      strChar = ch;
      continue;
    }
    if (ch === '{') {
      blockStack.push({ seenImage: false, seenVerified: false });
    } else if (ch === '}') {
      if (blockStack.length > 1) blockStack.pop();
    }
  }
}

const cleaned = out.filter((l) => l !== null).join('\n');
fs.writeFileSync('src/data/offers.ts', cleaned, 'utf8');
console.log('Deduplicated image and photoVerified keys per object block.');
