/**
 * Save a local product photo for every catalog part and record it in src/data/parts.ts.
 *
 *   npm run fetch-images
 *   node scripts/fetch-part-images.mjs
 *   node scripts/fetch-part-images.mjs --force
 *   node scripts/fetch-part-images.mjs --category Barrel
 *
 * Reads the Parts table (sections 01–04) and the local listedPart() catalog.
 * Skips a part that already has a valid file over 3 KB in public/parts/, unless --force is set.
 * Tier 1 reads og:image, twitter:image, or JSON-LD on the part's own product page.
 * Tier 2 searches the open web, then Brownells, MidwayUSA, Primary Arms, Palmetto State Armory,
 * OpticsPlanet, EuroOptic, and Rainier Arms. There is no manufacturer-domain limit.
 * Group shots and aspect ratios outside 0.55–2.6 are rejected.
 */
import { mkdir, readFile, readdir, stat, unlink, writeFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const partsFile = path.join(root, "src", "data", "parts.ts")
const categoriesFile = path.join(root, "src", "categories.ts")
const partsDir = path.join(root, "public", "parts")
const force = process.argv.includes("--force")
const categoryFlag = process.argv.indexOf("--category")
const categoryFilter = categoryFlag >= 0 ? (process.argv[categoryFlag + 1] ?? "").toLowerCase() : ""
const MIN_BYTES = 3000

const SUPABASE_URL = "https://wqaeedcaryihtnlyeezg.supabase.co"
const SUPABASE_KEY = "sb_publishable_8A6dTVmKxDAU65Xi5wbN1A_nFLHO02f"

const headers = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
  Accept: "text/html,application/xhtml+xml,application/json;q=0.9,image/avif,image/webp,image/*,*/*;q=0.8",
  "Accept-Language": "en-US,en;q=0.9",
}

const BLOCKED = /pinterest|pinimg|facebook|fbcdn|instagram|tiktok|gravatar|doubleclick|gstatic|favicon|sprite|placeholder|badge|\blogo\b|icon-|banner/i
const GROUP_SHOT = /all colors|color options|assorted|\bbundle\b|kit of|pack of|set of|lineup|collection|comparison|\bchart\b|swatch|multi-color|multi color|group shot|colorways/i
const RETAILER_SITES = [
  "primaryarms.com",
  "brownells.com",
  "midwayusa.com",
  "opticsplanet.com",
  "eurooptic.com",
  "palmettostatearmory.com",
  "rainierarms.com",
]

await mkdir(partsDir, { recursive: true })
const parts = await loadParts()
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
    const existing = force ? "" : await localImage(part.id)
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
    let file = ""
    try {
      file = await download(part.id, found.url)
    } catch (error) {
      console.log(`miss ${part.category}  ${part.id}  ${error instanceof Error ? error.message : "download failed"}`)
      failed.push(part)
      return
    }
    if (!file) {
      failed.push(part)
      console.log(`miss ${part.category}  ${part.id}  download failed`)
      return
    }
    saved.set(part.id, file)
    bucket.ok += 1
    console.log(`save ${part.category}  ${part.id}  ${file}  ${found.label}`)
  },
)

await writeCatalogImages(saved)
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
  const factoryParts = await loadFactoryParts()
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

async function loadFactoryParts() {
  const { createServer } = await import("vite")
  const server = await createServer({ server: { middlewareMode: true }, appType: "custom", logLevel: "error" })
  try {
    const mod = await server.ssrLoadModule("/src/data/factoryParts.ts")
    return mod.FACTORY_PARTS
  } finally {
    await server.close()
  }
}

async function findPhoto(part) {
  const direct = await tierOne(part)
  if (direct) return direct
  const queries = queriesFor(part)
  for (const query of queries) {
    const fromBing = await bing(part, query)
    if (fromBing) return fromBing
  }
  return duckDuckGo(part, queries[0])
}

function queriesFor(part) {
  const name = `${part.brand} ${part.model}`.replace(/\s+/g, " ").trim()
  return [
    `${name} white background product image -bundle -kit`,
    ...RETAILER_SITES.map((site) => `${name} site:${site}`),
    `${name} AR-15 part isolated product photo`,
  ]
}

async function tierOne(part) {
  if (!part.url || /\/search(?:\?|$)/i.test(part.url)) return null
  let response
  try {
    response = await fetch(part.url, { headers, redirect: "follow" })
  } catch {
    return null
  }
  if (response.status === 403 || response.status === 429 || !response.ok) return null
  const html = await response.text()
    const pageTitle = html.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1] ?? ""
    const candidates = [
      { src: metaContent(html, "og:image"), alt: pageTitle },
      { src: metaContent(html, "twitter:image"), alt: pageTitle },
      { src: jsonLdImage(html), alt: pageTitle },
      ...htmlImages(html),
    ]
  for (const candidate of candidates) {
    const url = absoluteUrl(candidate.src, response.url)
    const label = `${pageTitle} ${candidate.alt ?? ""}`
    if (!usableCandidate(url) || isGroupShot(label, url) || !colorOk(part, label)) continue
    return { url, label: "product page" }
  }
  return null
}

async function duckDuckGo(part, query) {
  const home = await fetch("https://duckduckgo.com/?q=" + encodeURIComponent(query), {
    headers,
    signal: AbortSignal.timeout(8000),
  }).catch(() => null)
  if (!home || home.status === 403 || home.status === 429) return null
  const html = await home.text()
  const vqd = html.match(/vqd=["']([\d-]+)["']/)?.[1] ?? html.match(/vqd=([\d-]+)/)?.[1]
  if (!vqd) return null
  const images = await fetch(
    "https://duckduckgo.com/i.js?o=json&l=us-en&q=" + encodeURIComponent(query) + "&vqd=" + vqd + "&f=,,,,,&p=1",
    { headers: { ...headers, Accept: "application/json" }, signal: AbortSignal.timeout(8000) },
  ).catch(() => null)
  if (!images || !images.ok) return null
  const payload = await images.json().catch(() => null)
  for (const result of payload?.results ?? []) {
    if ((result.width ?? 0) < 300 || (result.height ?? 0) < 300) continue
    if (!aspectOk(result.width, result.height)) continue
    if (!relevant(part, result.title ?? "")) continue
    if (!colorOk(part, result.title ?? "")) continue
    if (isGroupShot(result.title, result.image)) continue
    if (!usableCandidate(result.image)) continue
    return { url: result.image, label: result.title || "duckduckgo" }
  }
  return null
}

async function bing(part, query) {
  const response = await fetch("https://www.bing.com/images/search?q=" + encodeURIComponent(query) + "&form=HDRSC2", {
    headers,
    signal: AbortSignal.timeout(15000),
  }).catch(() => null)
  if (!response || response.status === 403 || response.status === 429 || !response.ok) return null
  const html = await response.text()
  for (const match of html.matchAll(/class="iusc"[^>]*m="([^"]+)"/g)) {
    let data
    try {
      data = JSON.parse(match[1].replace(/&quot;/g, '"').replace(/&amp;/g, "&"))
    } catch {
      continue
    }
    const url = data.murl ?? ""
    const title = data.t ?? ""
    if (!relevant(part, title) || !colorOk(part, title) || isGroupShot(title, url) || !usableCandidate(url)) continue
    return { url, label: title || "bing" }
  }
  return null
}

function isGroupShot(title, url) {
  if (title && GROUP_SHOT.test(title)) return true
  const file = String(url ?? "").split("?")[0].split("/").pop() ?? ""
  return GROUP_SHOT.test(file)
}

function aspectOk(width, height) {
  if (!width || !height) return true
  const ratio = Number(width) / Number(height)
  return ratio >= 0.55 && ratio <= 2.6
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

function relevant(part, text) {
  if (/armslist|ebay|reddit|forum|for sale|gunbroker/i.test(text)) return false
  if (isGroupShot(text, "")) return false
  const compact = text.toLowerCase().replace(/[^a-z0-9]+/g, "")
  const brand = part.brand.toLowerCase().split(/[^a-z0-9]+/).find((token) => token.length >= 3) ?? ""
  if (brand && !compact.includes(brand.replace(/[^a-z0-9]+/g, ""))) return false
  const numbers = part.model.match(/\d+(?:\.\d+)?/g) ?? []
  if (numbers.length > 0 && !numbers.some((number) => compact.includes(number.replace(".", "")))) return false
  const tokens = part.model
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((token) => token.length >= 5 && !/^(black|series|rifle|barrel|mount|lower|upper|stock|sight)$/.test(token))
  if (tokens.length === 0) return numbers.length > 0
  const hits = tokens.filter((token) => compact.includes(token)).length
  return hits >= Math.min(2, tokens.length)
}

function usableCandidate(value) {
  if (!value || /undefined|spacer|pixel|data:image/i.test(value)) return false
  if (BLOCKED.test(value)) return false
  return value.startsWith("http://") || value.startsWith("https://")
}

function metaContent(html, key) {
  const first = new RegExp(`<meta[^>]+(?:property|name)=["']${key}["'][^>]+content=["']([^"']+)["']`, "i")
  const swapped = new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${key}["']`, "i")
  return html.match(first)?.[1] ?? html.match(swapped)?.[1] ?? ""
}

function jsonLdImage(html) {
  for (const block of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const found = findImage(JSON.parse(block[1]))
      if (found) return found
    } catch {
      continue
    }
  }
  return ""
}

function findImage(value) {
  if (!value) return ""
  if (typeof value === "string") return usableCandidate(value) ? value : ""
  if (Array.isArray(value)) {
    for (const entry of value) {
      const found = findImage(entry)
      if (found) return found
    }
    return ""
  }
  if (typeof value === "object" && value.image) return findImage(value.image)
  return ""
}

function htmlImages(html) {
  return [...html.matchAll(/<img[^>]*>/gi)]
    .map((match) => ({
      src: match[0].match(/src=["']([^"']+)["']/i)?.[1] ?? "",
      alt: match[0].match(/alt=["']([^"']*)["']/i)?.[1] ?? "",
    }))
    .filter((image) => /\.(?:jpg|jpeg|png|webp)/i.test(image.src))
    .slice(0, 8)
}

function absoluteUrl(value, base) {
  if (!value) return ""
  try {
    return new URL(value, base).toString()
  } catch {
    return ""
  }
}

async function download(partId, rawUrl) {
  let response
  try {
    response = await fetch(rawUrl, { headers: { ...headers, Accept: "image/avif,image/webp,image/png,image/jpeg,*/*" }, redirect: "follow" })
  } catch {
    return ""
  }
  if (!response.ok) return ""
  const bytes = Buffer.from(await response.arrayBuffer())
  const ext = extensionFor(bytes)
  if (!ext || bytes.length < MIN_BYTES) return ""
  const size = imageSize(bytes)
  if (size && !aspectOk(size.width, size.height)) return ""
  const names = await readdir(partsDir).catch(() => [])
  for (const name of names) {
    if (name.startsWith(`${partId}.`) && name !== `${partId}.${ext}`) await unlink(path.join(partsDir, name)).catch(() => {})
  }
  await writeFile(path.join(partsDir, `${partId}.${ext}`), bytes)
  return `/parts/${partId}.${ext}`
}

async function localImage(partId) {
  const names = await readdir(partsDir).catch(() => [])
  for (const name of names) {
    if (!name.startsWith(`${partId}.`)) continue
    const full = path.join(partsDir, name)
    const info = await stat(full)
    if (info.size < MIN_BYTES) continue
    const bytes = await readFile(full)
    if (!extensionFor(bytes)) continue
    return `/parts/${name}`
  }
  return ""
}

function imageSize(bytes) {
  if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes.length > 24) {
    return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) }
  }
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
  if (bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP" && bytes.toString("ascii", 12, 16) === "VP8X") {
    return { width: 1 + bytes.readUIntLE(24, 3), height: 1 + bytes.readUIntLE(27, 3) }
  }
  return null
}

function extensionFor(bytes) {
  if (bytes.length < 12) return ""
  if (bytes[0] === 0xff && bytes[1] === 0xd8) return "jpg"
  if (bytes[0] === 0x89 && bytes[1] === 0x50) return "png"
  if (bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP") return "webp"
  return ""
}

async function writeCatalogImages(images) {
  const source = await readFile(partsFile, "utf8")
  const merged = new Map()
  const current = source.match(/export const CATALOG_IMAGES: Record<string, string> = \{([\s\S]*?)\n\}/)?.[1] ?? ""
  for (const match of current.matchAll(/"([^"]+)": "([^"]+)"/g)) merged.set(match[1], match[2])
  for (const [id, file] of images) merged.set(id, file)
  const body = JSON.stringify(Object.fromEntries([...merged.entries()].sort(([a], [b]) => a.localeCompare(b))), null, 2)
  const next = source.replace(
    /\/\/ catalog-images:start\r?\nexport const CATALOG_IMAGES: Record<string, string> = \{[\s\S]*?\}\r?\n\/\/ catalog-images:end/,
    `// catalog-images:start\nexport const CATALOG_IMAGES: Record<string, string> = ${body}\n// catalog-images:end`,
  )
  if (next === source) throw new Error("Could not update CATALOG_IMAGES in src/data/parts.ts")
  await writeFile(partsFile, next)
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
