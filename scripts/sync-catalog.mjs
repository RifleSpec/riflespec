/**
 * Fill a direct product photo or the studio render, and refresh the offer file.
 *
 *   node scripts/sync-catalog.mjs
 *   node scripts/sync-catalog.mjs --all
 *   node scripts/sync-catalog.mjs --limit=15
 *
 * By default only parts without photoVerified: true are checked.
 * A part keeps a photo only when it already has a direct image URL or its buy page
 * serves a JPEG, PNG, or WebP. Otherwise it gets its studio render immediately.
 * No search engines are called.
 */
import { mkdir, readFile, readdir, stat, unlink, writeFile } from "node:fs/promises"
import path from "node:path"
import {
  canonicalUrl,
  galleryImages,
  isCompleteFirearmPage,
  isSearchUrl,
  loadCatalogParts,
  mapPool,
  readCommerce,
  retailerName,
  root,
} from "./catalog-pages.mjs"
import { readOffers, writeOffers } from "./offer-file.mjs"

const partsDir = path.join(root, "public", "parts")
const partsFile = path.join(root, "src", "data", "parts.ts")
const previewFile = path.join(root, "public", "audit-preview.html")
let progressChain = Promise.resolve()
const headers = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
  Accept: "image/jpeg,image/png,image/webp,image/*;q=0.8",
}

await mkdir(partsDir, { recursive: true })
const parts = await loadCatalogParts()
const offers = await readOffers()
const purged = await purgeUnverifiedPhotos(offers)
await writeCatalogImages(offers)
const limit = readLimit(process.argv)
const processAll = process.argv.includes("--all")
let queue = processAll ? parts : parts.filter((part) => offers[part.id]?.photoVerified !== true)
if (limit > 0) queue = queue.slice(0, limit)
console.log(`catalog ${parts.length} parts, checking ${queue.length}${processAll ? "" : " missing photos"}, purged ${purged} unverified photos`)

let seen = 0
await mapPool(queue, 4, async (part) => {
  const index = ++seen
  const name = `${part.brand} ${part.model}`.replace(/\s+/g, " ").trim() || part.id
  console.log(`[${index}/${queue.length}] Checking ${name}...`)
  const current = offers[part.id] ?? emptyOffer()
  const existing = await localPhoto(part.id)
  if (current.photoVerified === true && existing) {
    current.image = existing
    offers[part.id] = current
    await saveProgress()
    console.log(`[${index}/${queue.length}] ${name} already verified`)
    return
  }
  const saved = await directPhoto(part, current)
  const render = studioRenderPath(part)
  offers[part.id] = {
    ...current,
    msrp: saved.msrp ?? current.msrp ?? null,
    image: saved.path || render,
    photoVerified: Boolean(saved.path),
    buyUrl: current.buyUrl || saved.page || part.url || null,
    bestRetailer: current.bestRetailer || (saved.page ? retailerName(saved.page) : null),
    retailerUrls: current.retailerUrls?.length
      ? current.retailerUrls
      : saved.page
        ? [{ retailer: retailerName(saved.page), url: canonicalUrl(saved.page) }]
        : [],
  }
  await saveProgress()
  console.log(`[${index}/${queue.length}] ${name} ${saved.path ? "photo saved" : `studio render ${render}`}`)
})

await writeWithRetry(() => writeOffers(offers))
await writeWithRetry(() => writeCatalogImages(offers))
await writeWithRetry(() => writePreview(parts, offers))
console.log(`updated ${offersFileCount(offers)} offers`)

function readLimit(argv) {
  const inline = argv.find((arg) => arg.startsWith("--limit="))
  const flag = argv.indexOf("--limit")
  const raw = inline ? inline.slice("--limit=".length) : flag >= 0 ? argv[flag + 1] : ""
  if (!raw) return 0
  const count = Number(raw)
  if (!Number.isInteger(count) || count < 1) {
    console.error("Use --limit=15 with a positive whole number.")
    process.exit(1)
  }
  return count
}

async function directPhoto(part, current) {
  const direct = /^https?:\/\//i.test(current.image ?? "") ? current.image : ""
  if (direct) {
    const saved = await saveDownloaded(part.id, direct)
    if (saved) return { path: saved, page: current.buyUrl || "", msrp: current.msrp }
  }
  const page = [current.buyUrl, part.url].find((url) => url && !isSearchUrl(url))
  if (!page) return { path: "", page: "", msrp: current.msrp }
  console.log("→ checking buy link...")
  const fetched = await imagesFromPage(page)
  for (const image of fetched.images.slice(0, 3)) {
    const saved = await saveDownloaded(part.id, image)
    if (saved) return { path: saved, page: fetched.finalUrl || page, msrp: fetched.msrp ?? current.msrp }
  }
  return { path: "", page, msrp: fetched.msrp ?? current.msrp }
}

async function imagesFromPage(pageUrl) {
  const response = await fetch(pageUrl, { headers, redirect: "follow", signal: AbortSignal.timeout(8000) }).catch(() => null)
  if (!response?.ok) return { images: [], finalUrl: pageUrl, msrp: null }
  const html = await response.text()
  const finalUrl = response.url || pageUrl
  const title = textBetween(html, /<title[^>]*>([^<]*)<\/title>/i)
  const heading = textBetween(html, /<h1[^>]*>([\s\S]*?)<\/h1>/i).replace(/<[^>]+>/g, " ")
  if (isCompleteFirearmPage(title, heading)) return { images: [], finalUrl, msrp: null }
  const commerce = readCommerce(html)
  return { images: productImages(html, finalUrl), finalUrl, msrp: commerce.msrp || null }
}

function productImages(html, pageUrl) {
  const found = galleryImages(html, pageUrl)
  const twitter =
    html.match(/<meta[^>]+(?:name|property)=["']twitter:image(?::src)?["'][^>]*content=["']([^"']+)["']/i)?.[1] ||
    html.match(/<meta[^>]+content=["']([^"']+)["'][^>]*(?:name|property)=["']twitter:image(?::src)?["']/i)?.[1]
  if (twitter) found.unshift(twitter)
  const absolute = []
  for (const raw of found) {
    if (/logo|sprite|favicon|badge|banner/i.test(raw)) continue
    try {
      absolute.push(new URL(raw, pageUrl).toString())
    } catch {
      continue
    }
  }
  return [...new Set(absolute)]
}

function textBetween(html, pattern) {
  return (html.match(pattern)?.[1] ?? "").replace(/\s+/g, " ").trim()
}

async function saveDownloaded(partId, rawUrl) {
  const file = await downloadImage(rawUrl)
  if (!file) return ""
  await clearPartPhotos(partId)
  await writeFile(path.join(partsDir, `${partId}.${file.ext}`), file.bytes)
  return `/parts/${partId}.${file.ext}`
}

async function downloadImage(rawUrl) {
  try {
    const response = await fetch(rawUrl, { headers, redirect: "follow", signal: AbortSignal.timeout(8000) })
    if (!response.ok) return null
    const bytes = Buffer.from(await response.arrayBuffer())
    const kind = imageKind(bytes, response.headers.get("content-type"))
    if (!kind || bytes.length < 5120) return null
    return { bytes, ext: kind.ext }
  } catch {
    return null
  }
}

function imageKind(bytes, contentType) {
  const type = String(contentType ?? "").split(";")[0].trim().toLowerCase()
  const webp = bytes.length > 12 && bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP"
  const png = bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47
  const jpeg = bytes[0] === 0xff && bytes[1] === 0xd8
  if (type === "image/png" || png) return { ext: "png" }
  if (type === "image/webp" || webp) return { ext: "webp" }
  if (type === "image/jpeg" || type === "image/jpg" || jpeg) return { ext: "jpg" }
  return null
}

function studioRenderPath(part) {
  const text = `${part.brand ?? ""} ${part.model ?? ""}`.toLowerCase()
  const category = part.category ?? ""
  let variant = "lower-forged"
  if (category === "Lower Receiver") variant = /billet|m4e1|adac/.test(text) ? "lower-billet" : "lower-forged"
  else if (category === "Upper Receiver") variant = "upper"
  else if (category === "Barrel") variant = /stainless/.test(text) ? "barrel-stainless" : "barrel-black"
  else if (category === "Handguard / Rail") variant = /quad|\bris\b|\bras\b|picatinny/.test(text) ? "handguard-quad" : "handguard-mlok"
  else if (category === "Bolt Carrier Group (BCG)") variant = /nickel|np3|chrome/.test(text) ? "bcg-nickel" : "bcg-black"
  else if (category === "Stock / Brace") variant = /sopmod|\bb5\b|bravo|\bctr\b|\bmoe\b|zhukov/.test(text) ? "stock-sopmod" : "stock-carbine"
  else if (category === "Muzzle Device") variant = /brake|compensator|\bcomp\b/.test(text) ? "muzzle-brake" : "muzzle-a2"
  else if (category === "Optic") variant = /lpvo|1-6|1-8|1-10|\bscope\b|razor|viper|nx8|atacr/.test(text) ? "optic-lpvo" : "optic-reddot"
  else if (category === "Trigger") variant = /flat|ssa-e|elftmann|\bcmc\b/.test(text) ? "trigger-flat" : "trigger-curved"
  else if (category === "Pistol Grip") variant = "grip-magpul"
  else {
    const byCategory = {
      "Gas Block": "gas-block",
      "Gas Tube": "gas-tube",
      "Charging Handle": "charging",
      "Lower Parts Kit (LPK)": "lpk",
      "Buffer Tube": "buffer-tube",
      "Buffer & Spring": "buffer",
      "Optic Mount": "optic-mount",
      "Iron Sights": "irons",
      Suppressor: "suppressor",
      "Suppressor Mount": "suppressor-mount",
      "Weapon Light": "light",
      Sling: "sling",
      "Sling Hardware": "sling-hw",
      Bipod: "bipod",
      Magazine: "magazine",
      "Rail Accessory": "rail",
      Foregrip: "foregrip",
      Cleaning: "cleaning",
    }
    variant = byCategory[category] ?? "lower-forged"
  }
  return `/parts/renders/${variant}.svg`
}

async function writeWithRetry(write) {
  for (let attempt = 0; attempt < 6; attempt += 1) {
    try {
      await write()
      return
    } catch (error) {
      if (attempt === 5) throw error
      await new Promise((resolve) => setTimeout(resolve, 200 * (attempt + 1)))
    }
  }
}

function saveProgress() {
  const job = progressChain.then(async () => {
    await writeWithRetry(() => writeOffers(offers))
    await writeWithRetry(() => writeCatalogImages(offers))
  })
  progressChain = job.then(
    () => {},
    () => {},
  )
  return job
}

async function purgeUnverifiedPhotos(records) {
  const names = await readdir(partsDir).catch(() => [])
  let removed = 0
  for (const name of names) {
    if (!/\.(jpe?g|png|webp|gif)$/i.test(name)) continue
    const id = name.replace(/\.[^.]+$/, "")
    if (records[id]?.photoVerified === true) continue
    await unlink(path.join(partsDir, name)).catch(() => {})
    removed += 1
  }
  for (const offer of Object.values(records)) {
    if (offer.photoVerified === true && offer.image) continue
    offer.image = ""
    offer.photoVerified = false
  }
  return removed
}

async function clearPartPhotos(partId) {
  const names = await readdir(partsDir).catch(() => [])
  for (const name of names) {
    if (name.startsWith(`${partId}.`)) await unlink(path.join(partsDir, name)).catch(() => {})
  }
}

async function localPhoto(partId) {
  for (const ext of ["jpg", "jpeg", "png", "webp"]) {
    const full = path.join(partsDir, `${partId}.${ext}`)
    try {
      const info = await stat(full)
      if (info.size < 5120) continue
      return `/parts/${partId}.${ext}`
    } catch {
      continue
    }
  }
  return ""
}

async function writeCatalogImages(records) {
  const images = {}
  for (const [id, offer] of Object.entries(records)) {
    if (offer.photoVerified === true && offer.image) images[id] = offer.image
  }
  const source = await readFile(partsFile, "utf8")
  const next = source.replace(
    /\/\/ catalog-images:start\r?\nexport const CATALOG_IMAGES: Record<string, string> = \{[\s\S]*?\}\r?\n\/\/ catalog-images:end/,
    `// catalog-images:start\nexport const CATALOG_IMAGES: Record<string, string> = ${JSON.stringify(images, null, 2)}\n// catalog-images:end`,
  )
  if (next === source) return
  if (!next.includes("// catalog-images:start")) throw new Error("Could not update CATALOG_IMAGES")
  await writeFile(partsFile, next)
}

function emptyOffer() {
  return {
    msrp: null,
    image: null,
    retailerUrls: [],
    price: null,
    bestRetailer: null,
    buyUrl: null,
    inStock: false,
    priceUpdatedAt: null,
  }
}

function offersFileCount(records) {
  return Object.keys(records).length
}

async function writePreview(catalog, records) {
  const cards = []
  for (const part of [...catalog].sort((a, b) => a.id.localeCompare(b.id))) {
    const offer = records[part.id]
    const thumb = offer?.image || ""
    const price = offer?.price ?? null
    const image = thumb ? `<img src="${escapeHtml(thumb)}" alt="">` : `<div class="missing">No photo</div>`
    const link = offer?.buyUrl
      ? `<a href="${escapeHtml(offer.buyUrl)}">${escapeHtml(offer.bestRetailer || "Buy")}</a>`
      : `<span class="missing-link">No buy link</span>`
    cards.push(
      `<article>${image}<p class="id">${escapeHtml(part.id)}</p><p>${escapeHtml(`${part.brand} ${part.model}`)}</p><p>MSRP ${money(offer?.msrp)} · Lowest ${money(price)}</p><p>${escapeHtml(offer?.bestRetailer || "")}</p>${link}</article>`,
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
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 12px; padding: 16px; }
    article { background: #1e293b; border-radius: 12px; padding: 10px; }
    img, .missing { width: 100%; height: 140px; object-fit: contain; background: #fff; border-radius: 8px; }
    .missing { display: grid; place-items: center; color: #64748b; background: #020617; }
    .id { margin: 8px 0 0; font-family: ui-monospace, monospace; font-size: 12px; color: #7dd3fc; }
    a { color: #7dd3fc; }
  </style>
</head>
<body>
  <h1>RifleSpec catalog</h1>
  <div class="grid">
    ${cards.join("\n    ")}
  </div>
</body>
</html>
`
  await writeFile(previewFile, html)
  console.log(`wrote ${previewFile}`)
}

function money(value) {
  return value == null ? "—" : `$${Number(value).toFixed(2)}`
}

function escapeHtml(value) {
  return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
}
