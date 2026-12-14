/**
 * Save a product photo taken from each part's verified buy page.
 *
 *   npm run fetch-images
 *   node scripts/fetch-part-images.mjs
 *   node scripts/fetch-part-images.mjs --force
 *   node scripts/fetch-part-images.mjs --category Barrel
 *
 * Uses scripts/verified-links.json when verify-links has already checked the URL.
 * Otherwise it fetches the catalog buy URL and keeps the image only when that page
 * returns HTTP 200 and its title matches the part. The photo comes from the page's
 * JSON-LD Product image or og:image. Wide banners and logos are rejected.
 * Files are saved as public/parts/<part-id>.jpg, and public/audit-preview.html
 * lists every part beside its link and thumbnail.
 */
import { mkdir, readFile, readdir, stat, unlink, writeFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { inspectProductPage, readVerifiedLinks } from "./catalog-pages.mjs"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const partsFile = path.join(root, "src", "data", "parts.ts")
const categoriesFile = path.join(root, "src", "categories.ts")
const partsDir = path.join(root, "public", "parts")
const previewFile = path.join(root, "public", "audit-preview.html")
const force = process.argv.includes("--force")
const categoryFlag = process.argv.indexOf("--category")
const categoryFilter = categoryFlag >= 0 ? (process.argv[categoryFlag + 1] ?? "").toLowerCase() : ""
const MIN_BYTES = 3000

const SUPABASE_URL = "https://wqaeedcaryihtnlyeezg.supabase.co"
const SUPABASE_KEY = "sb_publishable_8A6dTVmKxDAU65Xi5wbN1A_nFLHO02f"

const headers = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
  Accept: "image/jpeg,image/*;q=0.8",
  "Accept-Language": "en-US,en;q=0.9",
}

const GROUP_SHOT = /all colors|color options|assorted|\bbundle\b|kit of|pack of|set of|lineup|collection|comparison|\bchart\b|swatch|multi-color|multi color|group shot|colorways/i

await mkdir(partsDir, { recursive: true })
const parts = await loadParts()
const verified = await readVerifiedLinks()
for (const part of parts) {
  if (typeof verified[part.id] === "string" && verified[part.id]) part.url = verified[part.id]
}
console.log(`catalog ${parts.length} parts`)
const saved = new Map()
const failed = []
const counts = new Map()

await mapPool(
  parts.filter((part) => !categoryFilter || part.category.toLowerCase().includes(categoryFilter)),
  1,
  async (part) => {
    const bucket = counts.get(part.category) ?? { total: 0, ok: 0 }
    bucket.total += 1
    counts.set(part.category, bucket)
    const existing = force ? "" : await localJpeg(part.id)
    if (existing) {
      saved.set(part.id, existing)
      bucket.ok += 1
      console.log(`skip ${part.category}  ${part.id}`)
      return
    }
    let found = null
    try {
      found = await findPhoto(part)
    } catch (error) {
      console.log(`miss ${part.category}  ${part.id}  ${error instanceof Error ? error.message : "lookup failed"}`)
      failed.push(part)
      return
    }
    if (!found) {
      failed.push(part)
      console.log(`miss ${part.category}  ${part.id}  ${part.brand} ${part.model}`)
      return
    }
    const file = await download(part.id, found.url)
    if (!file) {
      failed.push(part)
      console.log(`miss ${part.category}  ${part.id}  photo rejected`)
      return
    }
    saved.set(part.id, file)
    bucket.ok += 1
    console.log(`save ${part.category}  ${part.id}  ${file}`)
  },
)

await writeCatalogImages(saved)
await writeAuditPreview(parts)
printReport(counts, failed)

async function loadParts() {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/Parts?select=part_id,category,brand,model,retailer_url`, {
    headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
  })
  if (!response.ok) throw new Error(`Parts table ${response.status}`)
  const remote = await response.json()
  const byId = new Map()
  for (const row of remote) {
    byId.set(row.part_id, {
      id: row.part_id,
      category: row.category,
      brand: row.brand,
      model: row.model,
      url: row.retailer_url ?? "",
    })
  }
  const source = await readFile(partsFile, "utf8")
  const { createServer } = await import("vite")
  const server = await createServer({ server: { middlewareMode: true }, appType: "custom", logLevel: "error" })
  let factoryParts = []
  try {
    const mod = await server.ssrLoadModule("/src/data/factoryParts.ts")
    factoryParts = mod.FACTORY_PARTS
  } finally {
    await server.close()
  }
  const catSource = await readFile(categoriesFile, "utf8")
  const catNames = new Map()
  for (const row of catSource.matchAll(/(\w+):\s*"([^"]+)"/g)) catNames.set(row[1], row[2])
  const retailerBlock = source.match(/export const RETAILER_URLS[\s\S]*?\n\}/)?.[0] ?? ""
  for (const match of retailerBlock.matchAll(/"([^"]+)": "(https?:[^"]+)"/g)) {
    const current = byId.get(match[1])
    if (current) current.url = match[2]
  }
  const callPattern =
    /listedPart\(\s*"([^"]+)"\s*,\s*CAT\.(\w+)\s*,\s*"((?:\\.|[^"\\])*)"\s*,\s*"((?:\\.|[^"\\])*)"\s*,\s*[\d.]+\s*,\s*[\d.]+\s*,\s*[\d.]+\s*,\s*"[^"]*"\s*,\s*"([^"]*)"/g
  for (const match of source.matchAll(callPattern)) {
    const id = match[1]
    if (byId.has(id)) continue
    byId.set(id, {
      id,
      category: catNames.get(match[2]) ?? match[2],
      brand: match[3].replace(/\\"/g, '"'),
      model: match[4].replace(/\\"/g, '"'),
      url: "",
    })
  }
  for (const part of factoryParts) {
    const current = byId.get(part.part_id)
    if (current && current.url && !/\/search(?:\?|$)/i.test(current.url)) continue
    byId.set(part.part_id, {
      id: part.part_id,
      category: part.category,
      brand: part.brand,
      model: part.model,
      url: part.retailer_url ?? current?.url ?? "",
    })
  }
  return [...byId.values()]
}

async function findPhoto(part) {
  const page = await inspectProductPage(part, part.url)
  if (!page.ok || !page.image) return null
  if (GROUP_SHOT.test(`${page.title} ${page.image}`)) return null
  if (/logo|sprite|favicon|badge|banner/i.test(page.image)) return null
  if (!colorOk(part, page.title)) return null
  return { url: page.image, label: page.title }
}

function colorOk(part, text) {
  const model = part.model.toLowerCase()
  const title = text.toLowerCase()
  const wantsBlack = /\bblack\b/.test(model)
  const wantsFde = /\bfde\b|flat dark|coyote/.test(model)
  if (wantsBlack && /fde|coyote|\btan\b|od green/.test(title) && !/\bblack\b/.test(title)) return false
  if (wantsFde && /\bblack\b/.test(title) && !/fde|coyote|tan/.test(title)) return false
  return true
}

async function download(partId, rawUrl) {
  let response
  try {
    response = await fetch(rawUrl, { headers, redirect: "follow" })
  } catch {
    return ""
  }
  if (!response.ok) return ""
  const bytes = Buffer.from(await response.arrayBuffer())
  if (bytes.length < MIN_BYTES || bytes[0] !== 0xff || bytes[1] !== 0xd8) return ""
  const size = imageSize(bytes)
  if (!size || size.width < 180 || size.height < 180) return ""
  const ratio = size.width / size.height
  if (ratio < 0.55 || ratio > 2.6) return ""
  const names = await readdir(partsDir).catch(() => [])
  for (const name of names) {
    if (name.startsWith(`${partId}.`) && name !== `${partId}.jpg`) await unlink(path.join(partsDir, name)).catch(() => {})
  }
  await writeFile(path.join(partsDir, `${partId}.jpg`), bytes)
  return `/parts/${partId}.jpg`
}

async function localJpeg(partId) {
  const full = path.join(partsDir, `${partId}.jpg`)
  try {
    const info = await stat(full)
    if (info.size < MIN_BYTES) return ""
    const bytes = await readFile(full)
    if (bytes[0] !== 0xff || bytes[1] !== 0xd8) return ""
    const size = imageSize(bytes)
    if (size && (size.width / size.height < 0.55 || size.width / size.height > 2.6)) return ""
    return `/parts/${partId}.jpg`
  } catch {
    return ""
  }
}

async function localThumb(partId) {
  const jpeg = await localJpeg(partId)
  if (jpeg) return jpeg
  const names = await readdir(partsDir).catch(() => [])
  const name = names.find((file) => file.startsWith(`${partId}.`))
  return name ? `/parts/${name}` : ""
}

function imageSize(bytes) {
  if (bytes[0] === 0xff && bytes[1] === 0xd8) {
    let offset = 2
    while (offset + 9 < bytes.length) {
      if (bytes[offset] !== 0xff) break
      const marker = bytes[offset + 1]
      const size = bytes.readUInt16BE(offset + 2)
      if (marker >= 0xc0 && marker <= 0xc2) {
        return { height: bytes.readUInt16BE(offset + 5), width: bytes.readUInt16BE(offset + 7) }
      }
      if (size < 2) break
      offset += 2 + size
    }
  }
  return null
}

async function writeCatalogImages(images) {
  const source = await readFile(partsFile, "utf8")
  if (!source.includes("// catalog-images:start")) throw new Error("Could not update CATALOG_IMAGES in src/data/parts.ts")
  const merged = new Map()
  const current = source.match(/export const CATALOG_IMAGES: Record<string, string> = \{([\s\S]*?)\n\}/)?.[1] ?? ""
  for (const match of current.matchAll(/"([^"]+)": "([^"]+)"/g)) merged.set(match[1], match[2])
  for (const [id, file] of images) merged.set(id, file)
  const body = JSON.stringify(Object.fromEntries([...merged.entries()].sort(([a], [b]) => a.localeCompare(b))), null, 2)
  const next = source.replace(
    /\/\/ catalog-images:start\r?\nexport const CATALOG_IMAGES: Record<string, string> = \{[\s\S]*?\}\r?\n\/\/ catalog-images:end/,
    `// catalog-images:start\nexport const CATALOG_IMAGES: Record<string, string> = ${body}\n// catalog-images:end`,
  )
  if (next !== source) await writeFile(partsFile, next)
}

async function writeAuditPreview(catalog) {
  const cards = []
  for (const part of [...catalog].sort((a, b) => a.id.localeCompare(b.id))) {
    const thumb = await localThumb(part.id)
    const image = thumb
      ? `<img src="${escapeHtml(thumb)}" alt="">`
      : `<div class="missing">No photo</div>`
    const link = part.url
      ? `<a href="${escapeHtml(part.url)}">${escapeHtml(part.url)}</a>`
      : `<span class="missing">No verified link</span>`
    cards.push(
      `<article>${image}<p class="id">${escapeHtml(part.id)}</p><p>${escapeHtml(`${part.brand} ${part.model}`)}</p>${link}</article>`,
    )
  }
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>RifleSpec catalog audit</title>
  <style>
    body { margin: 0; background: #0f172a; color: #e2e8f0; font: 14px/1.4 system-ui, sans-serif; }
    h1 { margin: 0; padding: 20px 16px 0; font-size: 20px; }
    p.note { margin: 8px 16px 16px; color: #94a3b8; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 12px; padding: 16px; }
    article { background: #1e293b; border-radius: 12px; padding: 10px; }
    img, .missing { width: 100%; height: 140px; object-fit: contain; background: #fff; border-radius: 8px; }
    .missing { display: grid; place-items: center; color: #64748b; background: #020617; }
    .id { margin: 8px 0 0; font-family: ui-monospace, monospace; font-size: 12px; color: #7dd3fc; }
    a { color: #7dd3fc; word-break: break-all; font-size: 12px; }
  </style>
</head>
<body>
  <h1>RifleSpec catalog</h1>
  <p class="note">${catalog.length} parts. Each card is the part id, name, verified buy link, and local thumbnail.</p>
  <div class="grid">
    ${cards.join("\n    ")}
  </div>
</body>
</html>
`
  await writeFile(previewFile, html)
  console.log(`wrote ${previewFile}`)
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
}

function printReport(byCategory, misses) {
  let ok = 0
  let total = 0
  console.log("\nCoverage")
  for (const [category, bucket] of [...byCategory.entries()].sort(([a], [b]) => a.localeCompare(b))) {
    ok += bucket.ok
    total += bucket.total
    console.log(`${category}: ${bucket.ok}/${bucket.total}`)
  }
  console.log(`\nphoto coverage ${ok}/${total}`)
  console.log(`manual review ${misses.length}`)
  for (const part of misses) console.log(`${part.id}  ${part.category}  ${part.brand} ${part.model}`)
}

async function mapPool(items, limit, worker) {
  let index = 0
  async function run() {
    while (index < items.length) {
      const current = index
      index += 1
      await worker(items[current])
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, () => run()))
}
