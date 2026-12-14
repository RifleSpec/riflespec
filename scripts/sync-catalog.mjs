/**
 * Fill MSRP, retailer pages, and a vision-checked product photo.
 *
 *   node scripts/sync-catalog.mjs
 *   node scripts/sync-catalog.mjs --limit=15
 *   node scripts/sync-catalog.mjs --retry-missing
 *
 * GEMINI_API_KEY is read from .env or the environment. It is never written into source.
 * --retry-missing skips parts that already have photoVerified: true.
 * It checks the part buy link first, then Primary Arms, Brownells, MidwayUSA, and EuroOptic,
 * then a web image search. Up to 5 images go through Gemini. The first pass is saved.
 * If nothing passes, the part keeps a studio render instead of a lifestyle or group photo.
 * Retailer and search requests abort after 8 seconds. Gemini aborts after 15 seconds.
 * A 4.1 second pause happens only before a Gemini call.
 */
import { mkdir, readFile, readdir, stat, unlink, writeFile } from "node:fs/promises"
import path from "node:path"
import {
  canonicalUrl,
  galleryImages,
  inspectProductPage,
  isCompleteFirearmPage,
  isSearchUrl,
  loadCatalogParts,
  mapPool,
  readCommerce,
  retailerName,
  root,
} from "./catalog-pages.mjs"
import { readOffers, writeOffers } from "./offer-file.mjs"

const rawFetch = globalThis.fetch
globalThis.fetch = (input, init = {}) => {
  const url = input instanceof Request ? input.url : String(input)
  if (url.includes("generativelanguage.googleapis.com") || url.includes("supabase.co")) return rawFetch(input, init)
  return rawFetch(input, { ...init, signal: AbortSignal.timeout(8000) })
}

await loadEnv(path.join(root, ".env"))
const geminiKey = process.env.GEMINI_API_KEY?.trim() ?? ""
let geminiModel = "gemini-2.5-flash-lite"
if (!geminiKey) {
  console.error("Set GEMINI_API_KEY in .env before running sync-catalog.")
  process.exit(1)
}

const partsDir = path.join(root, "public", "parts")
const partsFile = path.join(root, "src", "data", "parts.ts")
let progressChain = Promise.resolve()
let geminiTail = Promise.resolve()
let geminiLast = 0
const previewFile = path.join(root, "public", "audit-preview.html")
const headers = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
  Accept: "image/jpeg,image/*;q=0.8",
}

await mkdir(partsDir, { recursive: true })
const parts = await loadCatalogParts()
const offers = await readOffers()
const purged = await purgeUnverifiedPhotos(offers)
await writeCatalogImages(offers)
const limit = readLimit(process.argv)
const retryMissing = process.argv.includes("--retry-missing")
let queue = retryMissing ? parts.filter((part) => offers[part.id]?.photoVerified !== true) : parts
if (limit > 0) queue = queue.slice(0, limit)
console.log(`catalog ${parts.length} parts, checking ${queue.length}${retryMissing ? " missing photos" : ""}, purged ${purged} unverified photos`)

let seen = 0
await mapPool(queue, 2, async (part) => {
  const index = ++seen
  const name = `${part.brand} ${part.model}`.replace(/\s+/g, " ").trim() || part.id
  console.log(`[${index}/${queue.length}] Checking ${name}...`)
  const current = offers[part.id] ?? emptyOffer()
  const jpeg = await localJpeg(part.id)
  if (current.photoVerified === true && jpeg && current.msrp > 0 && current.retailerUrls.length >= 2) {
    current.image = jpeg
    offers[part.id] = current
    await saveProgress()
    console.log(`[${index}/${queue.length}] ${name} already verified`)
    return
  }
  const found = await discoverCandidates(part, current)
  const saved = await firstPassingPhoto(part, found.galleries)
  const render = studioRenderPath(part)
  offers[part.id] = {
    ...current,
    msrp: found.msrp ?? current.msrp ?? null,
    image: saved || render,
    photoVerified: Boolean(saved),
    retailerUrls: found.verified.length ? found.verified.slice(0, 4) : current.retailerUrls,
    buyUrl: current.buyUrl || found.verified[0]?.url || null,
    bestRetailer: current.bestRetailer || found.verified[0]?.retailer || null,
  }
  await saveProgress()
  console.log(`[${index}/${queue.length}] ${name} ${saved ? "photo saved" : `studio render ${render}`}`)
})

await writeOffers(offers)
await writeCatalogImages(offers)
await writePreview(parts, offers)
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

const IMAGE_RETAILERS = [
  ["Primary Arms", "primaryarms.com"],
  ["Brownells", "brownells.com"],
  ["MidwayUSA", "midwayusa.com"],
  ["EuroOptic", "eurooptic.com"],
]

async function discoverCandidates(part, current) {
  const galleries = []
  const verified = []
  let msrp = current.msrp
  const direct = []
  if (current.buyUrl && !isSearchUrl(current.buyUrl)) direct.push(current.buyUrl)
  for (const link of current.retailerUrls ?? []) if (link.url && !isSearchUrl(link.url)) direct.push(link.url)
  if (part.url && !isSearchUrl(part.url)) direct.push(part.url)
  if (direct.length) {
    console.log("→ checking buy link...")
    msrp = await absorbPages(part, [...new Set(direct)].slice(0, 3), galleries, verified, msrp)
  }
  if (galleries.length < 5) {
    const query = cleanSearchName(part)
    console.log(`→ searching retailers for ${query}...`)
    for (const [label, host] of IMAGE_RETAILERS) {
      if (galleries.length >= 5) break
      const before = galleries.length
      console.log(`→ searching ${label}...`)
      const pages = await searchHost(query, host)
      msrp = await absorbPages(part, pages.slice(0, 1), galleries, verified, msrp)
      if (before === 0 && galleries.length === 0) continue
      if (galleries.length > 0) break
    }
  }
  if (galleries.length < 5) {
    console.log("→ web image search...")
    for (const url of await webImageCandidates(cleanSearchName(part))) {
      if (galleries.length >= 5) break
      if (!galleries.includes(url)) galleries.push(url)
    }
  }
  return { galleries: galleries.slice(0, 5), verified, msrp }
}

async function absorbPages(part, urls, galleries, verified, msrp) {
  let nextMsrp = msrp
  for (const url of urls) {
    if (galleries.length >= 5) break
    const page = await inspectProductPage(part, url)
    if (!page.ok || isCompleteFirearmPage(page.title, page.heading)) continue
    const commerce = readCommerce(page.html)
    if (!nextMsrp && commerce.msrp) nextMsrp = commerce.msrp
    for (const image of galleryImages(page.html, page.url)) {
      if (galleries.length >= 5) break
      if (!galleries.includes(image)) galleries.push(image)
    }
    const canonical = canonicalUrl(page.url)
    if (!verified.some((link) => link.url === canonical)) verified.push({ retailer: retailerName(canonical), url: canonical })
  }
  return nextMsrp
}

function cleanSearchName(part) {
  const brand = String(part.brand ?? "").replace(/\s+/g, " ").trim()
  let model = String(part.model ?? "")
  model = model.replace(/\([^)]*\)/g, " ")
  model = model.replace(/[“”"']/g, " ")
  model = model.replace(/[\\/]/g, " ")
  if (brand) {
    const escaped = brand.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    model = model.replace(new RegExp(escaped, "ig"), " ")
  }
  model = model.replace(/\s+\d+(?:\.\d+)?\s*(?:"|in)?\s*(barrel|handguard|rail)?\s*$/i, " ")
  const name = `${brand} ${model}`.replace(/\s+/g, " ").trim()
  return name || part.id
}

async function searchHost(query, host) {
  const links = await searchLinksLocal(`${query} site:${host}`)
  return links.filter((link) => {
    try {
      return new URL(link).hostname.replace(/^www\./, "").endsWith(host) && !isSearchUrl(link)
    } catch {
      return false
    }
  })
}

async function searchLinksLocal(query) {
  const response = await fetch("https://www.bing.com/search?q=" + encodeURIComponent(query), {
    headers,
    signal: AbortSignal.timeout(8000),
  }).catch(() => null)
  if (!response?.ok) return []
  const html = await response.text()
  const links = []
  for (const match of html.matchAll(/<a[^>]+href="(https?:\/\/[^"]+)"/g)) {
    const href = match[1].replace(/&amp;/g, "&")
    if (!/bing\.com|microsoft\.com/i.test(href)) links.push(href)
  }
  for (const match of html.matchAll(/<cite[^>]*>([\s\S]*?)<\/cite>/g)) {
    const text = match[1].replace(/<[^>]+>/g, "").replace(/\s+/g, "")
    if (/^[a-z0-9.-]+\.[a-z]{2,}/i.test(text)) links.push(text.startsWith("http") ? text : `https://${text}`)
  }
  return [...new Set(links)].slice(0, 6)
}

async function webImageCandidates(query) {
  const response = await fetch(
    "https://www.bing.com/images/search?q=" + encodeURIComponent(`${query} product white background`),
    { headers, signal: AbortSignal.timeout(8000) },
  ).catch(() => null)
  if (!response?.ok) return []
  const html = await response.text()
  const found = []
  for (const match of html.matchAll(/murl&quot;:&quot;(https?:[^&]+)/g)) {
    const url = decodeURIComponent(match[1])
    if (/\.(jpe?g|png|webp)(?:$|\?)/i.test(url)) found.push(url)
  }
  return [...new Set(found)].slice(0, 5)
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

function saveProgress() {
  const job = progressChain.then(async () => {
    await writeOffers(offers)
    await writeCatalogImages(offers)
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

async function localJpeg(partId) {
  const full = path.join(partsDir, `${partId}.jpg`)
  try {
    const info = await stat(full)
    if (info.size < 3000) return ""
    const bytes = await readFile(full)
    if (bytes[0] !== 0xff || bytes[1] !== 0xd8) return ""
    return `/parts/${partId}.jpg`
  } catch {
    return ""
  }
}

async function firstPassingPhoto(part, urls) {
  const candidates = [...new Set(urls)].slice(0, 5)
  if (candidates.length === 0) {
    console.log("✗ FAIL (no image candidates)")
    await clearPartPhotos(part.id)
    return ""
  }
  const tmp = path.join(partsDir, `${part.id}.tmp.jpg`)
  for (let index = 0; index < candidates.length; index += 1) {
    const bytes = await downloadImage(candidates[index])
    if (!bytes || !usableStudioCandidate(bytes)) {
      console.log(`✗ FAIL (image ${index + 1}/${candidates.length} is not a studio jpeg)`)
      continue
    }
    console.log(`→ checking image ${index + 1}/${candidates.length} with Gemini...`)
    await writeFile(tmp, bytes)
    const verdict = await askGemini(part, bytes)
    await unlink(tmp).catch(() => {})
    if (!verdict.pass) {
      console.log(`✗ FAIL (${verdict.reason || "rejected"})`)
      continue
    }
    console.log("✓ PASS")
    const names = await readdir(partsDir).catch(() => [])
    for (const name of names) {
      if (name.startsWith(`${part.id}.`) && name !== `${part.id}.jpg`) await unlink(path.join(partsDir, name)).catch(() => {})
    }
    await writeFile(path.join(partsDir, `${part.id}.jpg`), bytes)
    return `/parts/${part.id}.jpg`
  }
  await clearPartPhotos(part.id)
  return ""
}

async function clearPartPhotos(partId) {
  const names = await readdir(partsDir).catch(() => [])
  for (const name of names) {
    if (name.startsWith(`${partId}.`)) await unlink(path.join(partsDir, name)).catch(() => {})
  }
}

function usableStudioCandidate(bytes) {
  if (bytes.length < 3000 || bytes[0] !== 0xff || bytes[1] !== 0xd8) return false
  const size = jpegSize(bytes)
  if (!size || size.width < 180 || size.height < 180) return false
  const ratio = size.width / size.height
  return ratio >= 0.55 && ratio <= 2.6
}

async function downloadImage(rawUrl) {
  try {
    const response = await fetch(rawUrl, { headers, redirect: "follow", signal: AbortSignal.timeout(8000) })
    if (!response.ok) return null
    return Buffer.from(await response.arrayBuffer())
  } catch {
    return null
  }
}

function askGemini(part, bytes) {
  const run = geminiTail.then(async () => {
    const wait = geminiLast === 0 ? 0 : Math.max(0, 4100 - (Date.now() - geminiLast))
    if (wait) await new Promise((resolve) => setTimeout(resolve, wait))
    geminiLast = Date.now()
    return geminiAccepts(part, bytes)
  })
  geminiTail = run.then(
    () => {},
    () => {},
  )
  return run
}

function partColor(part) {
  const named = `${part.model}`.match(
    /\b(anodized black|flat dark earth|fde|od green|olive drab|black|tungsten|gray|grey|tan|bronze|stainless|coyote|green|white)\b/i,
  )
  return named ? named[1] : "unspecified"
}

async function geminiAccepts(part, bytes, retried = false) {
  const prompt = `Inspect this image for ${part.brand} ${part.model} (${part.category}, color: ${partColor(part)}). Return JSON {"pass": boolean, "reason": string}. Return pass: true ONLY if: (1) it shows strictly ONE isolated component (e.g., ONLY a bare barrel—NOT a complete rifle, NOT an upper receiver assembly, NOT 5 lowers together), (2) plain white/solid studio background, (3) matches the exact part type and color, and (4) NO people, hands, cars, or outdoor scenes.`
  let response
  try {
    response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${geminiModel}:generateContent?key=${encodeURIComponent(geminiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(15000),
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: prompt },
                { inlineData: { mimeType: "image/jpeg", data: bytes.toString("base64") } },
              ],
            },
          ],
          generationConfig: { temperature: 0, responseMimeType: "application/json" },
        }),
      },
    )
  } catch {
    return { pass: false, reason: "Gemini timed out" }
  }
  if (response.status === 404 && geminiModel === "gemini-2.5-flash-lite") {
    geminiModel = "gemini-3.5-flash-lite"
    console.log("→ gemini-2.5-flash-lite unavailable, using gemini-3.5-flash-lite")
    return geminiAccepts(part, bytes, retried)
  }
  if (response.status === 429 && !retried) {
    console.log("→ rate limited, retrying in 15s")
    await new Promise((resolve) => setTimeout(resolve, 15000))
    return geminiAccepts(part, bytes, true)
  }
  if (!response.ok) return { pass: false, reason: `Gemini HTTP ${response.status}` }
  const payload = await response.json().catch(() => null)
  const text = payload?.candidates?.[0]?.content?.parts?.map((entry) => entry.text ?? "").join("") ?? ""
  const match = text.match(/\{[\s\S]*\}/)
  if (!match) return { pass: false, reason: "Gemini returned no JSON" }
  try {
    const verdict = JSON.parse(match[0])
    return { pass: verdict.pass === true, reason: String(verdict.reason || (verdict.pass === true ? "match" : "rejected")) }
  } catch {
    return { pass: false, reason: "Gemini returned no JSON" }
  }
}

async function loadEnv(file) {
  let text = ""
  try {
    text = await readFile(file, "utf8")
  } catch {
    return
  }
  for (const line of text.split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/)
    if (!match || process.env[match[1]]) continue
    let value = match[2].trim()
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1)
    }
    process.env[match[1]] = value
  }
}

function jpegSize(bytes) {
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
  return null
}

async function writePreview(catalog, records) {
  const cards = []
  for (const part of [...catalog].sort((a, b) => a.id.localeCompare(b.id))) {
    const offer = records[part.id]
    const thumb = offer?.photoVerified === true ? offer.image : ""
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
