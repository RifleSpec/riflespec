/**
 * Download a studio product photo for each catalog part and point image at the local file.
 *
 *   npm run fetch-images
 *   node scripts/fetch-part-images.mjs
 *   node scripts/fetch-part-images.mjs --category Foregrip
 *
 * Reads listedPart() rows in src/data/parts.ts. Skips a part when public/parts/<id>.<ext> is already a real image.
 * Opens the retailer product page when it can, then uses og:image, twitter:image, or JSON-LD. Primary Arms search
 * pages are empty shells, so the script resolves the product through their catalog API and uses that photo when
 * the page has no usable image tag. Only the image argument on each listedPart() call is rewritten.
 */
import { mkdir, readFile, readdir, stat, writeFile, unlink } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const partsFile = path.join(root, "src", "data", "parts.ts")
const partsDir = path.join(root, "public", "parts")
const categoryFlag = process.argv.indexOf("--category")
const categoryFilter = categoryFlag >= 0 ? (process.argv[categoryFlag + 1] ?? "").toLowerCase() : ""

const STOP_WORDS = new Set([
  "the", "and", "for", "with", "kit", "black", "rifle", "grip", "vertical", "angled", "rail",
  "cleaning", "fore", "technology", "development", "company", "manufacturing", "industries",
])

const headers = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
  Accept: "text/html,application/json;q=0.9,image/*;q=0.8",
}

const callPattern =
  /listedPart\(\s*"([^"]+)"\s*,\s*CAT\.(\w+)\s*,\s*"((?:\\.|[^"\\])*)"\s*,\s*"((?:\\.|[^"\\])*)"\s*,\s*[\d.]+\s*,\s*[\d.]+\s*,\s*[\d.]+\s*,\s*"((?:\\.|[^"\\])*)"\s*,\s*"((?:\\.|[^"\\])*)"(?:\s*,\s*"(\/parts\/[^"]+)")?\s*\)/g

await mkdir(partsDir, { recursive: true })
let source = await readFile(partsFile, "utf8")
const catSource = await readFile(path.join(root, "src", "categories.ts"), "utf8")
const catNames = new Map()
for (const row of catSource.matchAll(/(\w+):\s*"([^"]+)"/g)) catNames.set(row[1], row[2])

const parts = [...source.matchAll(callPattern)].map((match) => ({
  id: match[1],
  category: catNames.get(match[2]) ?? match[2],
  brand: unescape(match[3]),
  model: unescape(match[4]),
  query: unescape(match[6]),
  image: match[7] ?? "",
}))

let saved = 0
let skipped = 0
let missed = 0

for (const part of parts) {
  if (categoryFilter && !part.category.toLowerCase().includes(categoryFilter)) continue
  const existing = await localImage(part.id)
  if (existing && part.image === existing) {
    skipped += 1
    console.log(`skip ${part.id}  ${existing}`)
    continue
  }
  if (existing) {
    source = upsertImage(source, part.id, existing)
    skipped += 1
    console.log(`link ${part.id}  ${existing}`)
    continue
  }

  const found = await findPhoto(part)
  if (!found) {
    missed += 1
    console.log(`miss ${part.id}  ${part.brand} ${part.model}`)
    continue
  }
  const file = await download(part.id, found.url)
  if (!file) {
    missed += 1
    console.log(`miss ${part.id}  download failed`)
    continue
  }
  source = upsertImage(source, part.id, file.publicPath)
  saved += 1
  console.log(`save ${part.id}  ${file.publicPath}  ${found.label}`)
  await pause(250)
}

if (saved > 0 || source !== (await readFile(partsFile, "utf8"))) {
  await writeFile(partsFile, source)
}
console.log(`saved ${saved}, skipped ${skipped}, missed ${missed}`)

function upsertImage(text, partId, publicPath) {
  const pattern = new RegExp(`listedPart\\("${partId}",[^\\n]*\\)`)
  return text.replace(pattern, (call) => {
    const stripped = call.replace(/,\s*"\/parts\/[^"]+"\)$/, ")")
    return stripped.replace(/\)$/, `, "${publicPath}")`)
  })
}

async function localImage(partId) {
  const names = await readdir(partsDir).catch(() => [])
  for (const name of names) {
    if (!name.startsWith(`${partId}.`)) continue
    const full = path.join(partsDir, name)
    const info = await stat(full)
    if (info.size < 1500) continue
    const bytes = await readFile(full)
    if (!extensionFor(bytes)) continue
    return `/parts/${name}`
  }
  return ""
}

async function findPhoto(part) {
  const item = await primaryArmsItem(part.query, part) ?? await primaryArmsItem(`${part.brand} ${part.model}`, part)
  if (!item) return null
  const pageUrl = item.urlcomponent ? `https://www.primaryarms.com/${item.urlcomponent}` : ""
  const fromPage = pageUrl ? await imagesFromPage(pageUrl) : ""
  const fromApi = firstApiImage(item)
  const url = fromPage || fromApi
  if (!url) return null
  return { url, label: item.storedescription || item.displayname || pageUrl }
}

function requiredTokens(part) {
  const tokens = part.model.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean)
  const words = []
  for (const token of tokens) {
    if (/^\d+$/.test(token) || STOP_WORDS.has(token) || token.length < 3) continue
    words.push(token)
  }
  const generic = new Set(["mod", "pro", "series", "style"])
  const codes = words.filter((token) => token.length <= 8 && !generic.has(token))
  const longest = words.reduce((best, token) => (token.length > best.length ? token : best), "")
  const required = codes.length > 0 ? codes : longest ? [longest] : []
  if (/m-lok|mlok/i.test(`${part.query} ${part.model}`)) required.push("mlok")
  if (/picatinny/i.test(`${part.query} ${part.model}`)) required.push("picatinny")
  const ounces = part.model.match(/(\d+)\s*oz/i)?.[1] ?? ""
  return { required, ounces }
}

function itemMatches(item, part) {
  const text = `${item.storedescription ?? ""} ${item.urlcomponent ?? ""}`
  const hay = text.toLowerCase().replace(/[^a-z0-9]+/g, "")
  const { required, ounces } = requiredTokens(part)
  if (required.length === 0) return false
  const fits = required.every((token) => {
    if (hay.includes(token)) return true
    const stem = token.replace(/\d+$/g, "")
    return stem.length >= 3 && hay.includes(stem)
  })
  if (!fits) return false
  if (ounces && !new RegExp(`\\b${ounces}\\s*oz\\b`, "i").test(text)) return false
  return true
}

async function primaryArmsItem(query, part) {
  const endpoint = "https://www.primaryarms.com/api/items?fieldset=search&limit=12&q=" + encodeURIComponent(query)
  const response = await fetch(endpoint, { headers: { ...headers, Accept: "application/json" } })
  if (!response.ok) return null
  const payload = await response.json()
  const matches = (payload.items ?? []).filter((item) => itemMatches(item, part))
  matches.sort((left, right) => {
    const leftBlack = /\b(black|blk)\b/i.test(`${left.storedescription ?? ""} ${left.urlcomponent ?? ""}`) ? 1 : 0
    const rightBlack = /\b(black|blk)\b/i.test(`${right.storedescription ?? ""} ${right.urlcomponent ?? ""}`) ? 1 : 0
    return rightBlack - leftBlack
  })
  return matches[0] ?? null
}

async function imagesFromPage(pageUrl) {
  const response = await fetch(pageUrl, { headers })
  if (!response.ok) return ""
  const html = await response.text()
  const candidates = [
    metaContent(html, "property", "og:image"),
    metaContent(html, "name", "twitter:image"),
    jsonLdImage(html),
  ]
  return candidates.find(usableImage) ?? ""
}

function metaContent(html, attr, key) {
  const pattern = new RegExp(`<meta[^>]+${attr}=["']${key}["'][^>]+content=["']([^"']+)["']`, "i")
  const swapped = new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+${attr}=["']${key}["']`, "i")
  return html.match(pattern)?.[1] ?? html.match(swapped)?.[1] ?? ""
}

function jsonLdImage(html) {
  for (const block of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const data = JSON.parse(block[1])
      const image = findImageField(data)
      if (image) return image
    } catch {
      continue
    }
  }
  return ""
}

function findImageField(value) {
  if (!value) return ""
  if (typeof value === "string") return usableImage(value) ? value : ""
  if (Array.isArray(value)) {
    for (const entry of value) {
      const found = findImageField(entry)
      if (found) return found
    }
    return ""
  }
  if (typeof value === "object") {
    if (value.image) {
      const found = findImageField(value.image)
      if (found) return found
    }
    if (typeof value.url === "string" && usableImage(value.url)) return value.url
  }
  return ""
}

function firstApiImage(item) {
  const urls = item.itemimages_detail?.urls ?? []
  for (const entry of urls) {
    if (typeof entry?.url === "string" && usableImage(entry.url)) return entry.url
  }
  return ""
}

function usableImage(value) {
  if (!value || /undefined|spacer|pixel|logo|favicon/i.test(value)) return false
  return value.startsWith("http://") || value.startsWith("https://") || value.startsWith("/")
}

async function download(partId, rawUrl) {
  const safe = rawUrl.startsWith("/") ? `https://www.primaryarms.com${rawUrl}` : rawUrl
  const url = new URL(encodeURI(safe))
  const response = await fetch(url, { headers: { ...headers, Accept: "image/*,*/*" } })
  if (!response.ok) return null
  const bytes = Buffer.from(await response.arrayBuffer())
  const ext = extensionFor(bytes)
  if (!ext || bytes.length < 1500) return null
  const names = await readdir(partsDir).catch(() => [])
  for (const name of names) {
    if (name.startsWith(`${partId}.`) && name !== `${partId}.${ext}`) await unlink(path.join(partsDir, name))
  }
  await writeFile(path.join(partsDir, `${partId}.${ext}`), bytes)
  return { publicPath: `/parts/${partId}.${ext}` }
}

function extensionFor(bytes) {
  if (bytes[0] === 0xff && bytes[1] === 0xd8) return "jpg"
  if (bytes[0] === 0x89 && bytes[1] === 0x50) return "png"
  if (bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP") return "webp"
  return ""
}

function unescape(value) {
  return value.replace(/\\"/g, '"').replace(/\\\\/g, "\\")
}

function pause(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}
