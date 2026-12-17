/**
 * Open each verified catalog URL in Chrome and keep a product image when the
 * page returns one. Plain fetch is blocked by Cloudflare on Brownells and PSA.
 *
 *   node scripts/pull-product-images.mjs
 */
import { mkdir, readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { productImage } from "./catalog-pages.mjs"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const catalogFile = path.join(root, "src", "data", "verifiedCatalog.ts")
const logFile = path.join(root, "scripts", "image-pull-log.json")
const partsDir = path.join(root, "public", "parts")

const source = await readFile(catalogFile, "utf8")
const start = source.indexOf("= [")
const end = source.lastIndexOf("]")
const parts = JSON.parse(source.slice(start + 2, end + 1).replace(/,\s*]$/, "]"))

function metaContent(html, key) {
  const first = new RegExp(`<meta[^>]+(?:property|name)=["']${key}["'][^>]+content=["']([^"']+)["']`, "i")
  const swapped = new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${key}["']`, "i")
  return html.match(first)?.[1] ?? html.match(swapped)?.[1] ?? ""
}

function jsonLdImage(html) {
  for (const block of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const found = walk(JSON.parse(block[1]))
      if (found) return found
    } catch {
      continue
    }
  }
  return ""
}

function walk(value) {
  if (!value) return ""
  if (Array.isArray(value)) {
    for (const entry of value) {
      const found = walk(entry)
      if (found) return found
    }
    return ""
  }
  if (typeof value !== "object") return ""
  const type = value["@type"]
  const types = (Array.isArray(type) ? type : [type]).map((item) => String(item ?? "").toLowerCase())
  if (types.includes("product") && value.image) {
    const image = firstUrl(value.image)
    if (image) return image
  }
  if (value["@graph"]) return walk(value["@graph"])
  return ""
}

function firstUrl(value) {
  if (!value) return ""
  if (typeof value === "string") return value
  if (Array.isArray(value)) {
    for (const entry of value) {
      const found = firstUrl(entry)
      if (found) return found
    }
    return ""
  }
  if (typeof value === "object") return firstUrl(value.url || value.contentUrl || "")
  return ""
}

function imageSize(bytes) {
  if (bytes[0] === 0xff && bytes[1] === 0xd8) {
    let offset = 2
    while (offset + 9 < bytes.length) {
      if (bytes[offset] !== 0xff) break
      const marker = bytes[offset + 1]
      const size = bytes.readUInt16BE(offset + 2)
      if (marker >= 0xc0 && marker <= 0xc2) return { height: bytes.readUInt16BE(offset + 5), width: bytes.readUInt16BE(offset + 7) }
      if (size < 2) break
      offset += 2 + size
    }
  }
  if (bytes[0] === 0x89 && bytes[1] === 0x50) {
    return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) }
  }
  return null
}

function extFor(bytes, contentType) {
  if (bytes[0] === 0xff && bytes[1] === 0xd8) return "jpg"
  if (bytes[0] === 0x89 && bytes[1] === 0x50) return "png"
  if (bytes.slice(0, 4).toString() === "RIFF" && bytes.slice(8, 12).toString() === "WEBP") return "webp"
  if (/png/i.test(contentType)) return "png"
  if (/webp/i.test(contentType)) return "webp"
  if (/jpe?g/i.test(contentType)) return "jpg"
  return ""
}

await mkdir(partsDir, { recursive: true })
const { chromium } = await import("playwright")
const browser = await chromium.launch({ channel: "chrome", headless: true })
const page = await browser.newPage({
  userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
})

let psaChallenges = 0
const rows = []

for (const part of parts) {
  const url = part.retailer_url || part.buyUrl || ""
  const host = (() => {
    try {
      return new URL(url).hostname.replace(/^www\./, "")
    } catch {
      return ""
    }
  })()
  const base = {
    part_id: part.part_id,
    category: part.category,
    name: `${part.brand} ${part.model}`.trim(),
    url,
    host,
  }
  if (host === "palmettostatearmory.com" && psaChallenges >= 2) {
    rows.push({ ...base, result: "blocked", status: 403, title: "Just a moment...", og: null, jsonLd: null, image: null, note: "PSA Cloudflare challenge did not clear in Chrome" })
    console.log(`blocked          ${part.part_id}  psa`)
    continue
  }
  try {
    const response = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 25000 })
    let html = await page.content()
    let title = html.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1]?.replace(/\s+/g, " ").trim() ?? ""
    if (/just a moment|attention required/i.test(title) && host === "palmettostatearmory.com" && psaChallenges < 2) {
      await page.waitForTimeout(8000)
      html = await page.content()
      title = html.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1]?.replace(/\s+/g, " ").trim() ?? ""
    }
    const status = response?.status() ?? 0
    const challenged = /just a moment|attention required|cf-browser-verification/i.test(title)
    if (challenged || status === 401 || status === 403 || status === 429 || status === 503) {
      if (host === "palmettostatearmory.com") psaChallenges += 1
      rows.push({ ...base, result: "blocked", status, title: title.slice(0, 180), og: null, jsonLd: null, image: null })
      console.log(`blocked          ${part.part_id}  ${host}`)
      continue
    }
    const og = metaContent(html, "og:image")
    const ld = jsonLdImage(html)
    const image = productImage(html, page.url())
    if (!image) {
      rows.push({ ...base, result: "no-image", status, title: title.slice(0, 180), og: og || null, jsonLd: ld || null, image: null })
      console.log(`no-image         ${part.part_id}  ${host}`)
      continue
    }
    if (/logo|sprite|favicon|badge|banner|placeholder/i.test(image)) {
      rows.push({ ...base, result: "rejected-image", status, title: title.slice(0, 180), og: og || null, jsonLd: ld || null, image })
      console.log(`rejected-image   ${part.part_id}  ${host}`)
      continue
    }
    const file = await saveImage(part.part_id, image)
    if (!file) {
      rows.push({ ...base, result: "rejected-image", status, title: title.slice(0, 180), og: og || null, jsonLd: ld || null, image, note: "download was not a clean product photo" })
      console.log(`rejected-image   ${part.part_id}  ${host}`)
      continue
    }
    rows.push({
      ...base,
      result: "saved",
      status,
      title: title.slice(0, 180),
      og: og || null,
      jsonLd: ld || null,
      image,
      file,
    })
    console.log(`saved            ${part.part_id}  ${file}`)
  } catch (error) {
    rows.push({ ...base, result: "fetch-error", error: error instanceof Error ? error.message : "failed" })
    console.log(`fetch-error      ${part.part_id}  ${host}`)
  }
}

await browser.close()

const summary = {}
for (const row of rows) summary[row.result] = (summary[row.result] ?? 0) + 1
const byHost = {}
for (const row of rows) {
  const host = row.host || "none"
  byHost[host] ??= {}
  byHost[host][row.result] = (byHost[host][row.result] ?? 0) + 1
}
await writeFile(
  logFile,
  JSON.stringify(
    {
      checkedAt: new Date().toISOString(),
      note: "Plain HTTP fetch returned Cloudflare 403 for every Brownells and PSA URL. This log is from headless Chrome.",
      total: rows.length,
      summary,
      byHost,
      blockedOrMissing: rows.filter((row) => row.result !== "saved"),
      saved: rows.filter((row) => row.result === "saved"),
    },
    null,
    2,
  ),
)
console.log(JSON.stringify({ total: rows.length, summary, byHost }, null, 2))

async function saveImage(partId, rawUrl) {
  const response = await fetch(rawUrl, {
    headers: { "User-Agent": "Mozilla/5.0", Accept: "image/avif,image/webp,image/apng,image/*,*/*;q=0.8" },
    redirect: "follow",
    signal: AbortSignal.timeout(20000),
  }).catch(() => null)
  if (!response?.ok) return ""
  const bytes = Buffer.from(await response.arrayBuffer())
  const ext = extFor(bytes, response.headers.get("content-type") ?? "")
  if (!ext || bytes.length < 3000) return ""
  const size = imageSize(bytes)
  if (size) {
    if (size.width < 180 || size.height < 180) return ""
    const ratio = size.width / size.height
    if (ratio < 0.45 || ratio > 2.8) return ""
  } else if (ext !== "webp") {
    return ""
  }
  const relative = `/parts/${partId}.${ext}`
  await writeFile(path.join(partsDir, `${partId}.${ext}`), bytes)
  return relative
}
