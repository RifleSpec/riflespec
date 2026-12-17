/**
 * Probe verified catalog product pages for og:image and JSON-LD product images.
 * Writes scripts/image-pull-log.json. Does not change prices or URLs.
 *
 *   node scripts/probe-product-images.mjs
 */
import { readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { mapPool, productImage } from "./catalog-pages.mjs"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const catalogFile = path.join(root, "src", "data", "verifiedCatalog.ts")
const logFile = path.join(root, "scripts", "image-pull-log.json")

const headers = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
  Accept: "text/html,application/xhtml+xml",
  "Accept-Language": "en-US,en;q=0.9",
}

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

function pageTitle(html) {
  return html.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1]?.replace(/\s+/g, " ").trim() ?? ""
}

function hostOf(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "")
  } catch {
    return ""
  }
}

async function probe(part) {
  const url = part.retailer_url || part.buyUrl || ""
  const base = {
    part_id: part.part_id,
    category: part.category,
    name: `${part.brand} ${part.model}`.trim(),
    url,
    host: hostOf(url),
  }
  if (!url) return { ...base, result: "missing-url" }
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 20000)
  try {
    const response = await fetch(url, { headers, redirect: "follow", signal: controller.signal })
    const html = await response.text()
    const title = pageTitle(html)
    const cloudflare = /just a moment|cf-browser-verification|attention required|cdn-cgi\/challenge/i.test(html.slice(0, 4000))
    const blockedStatus = [401, 403, 429, 503].includes(response.status)
    const og = metaContent(html, "og:image")
    const ld = jsonLdImage(html)
    const image = productImage(html, response.url || url)
    let result = "ok"
    if (blockedStatus || cloudflare) result = "blocked"
    else if (!response.ok) result = "http-error"
    else if (!image) result = "no-image"
    else if (/logo|sprite|favicon|badge|banner|placeholder/i.test(image)) result = "rejected-image"
    return {
      ...base,
      result,
      status: response.status,
      finalUrl: response.url,
      title: title.slice(0, 180),
      og: og || null,
      jsonLd: ld || null,
      image: image || null,
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "fetch failed"
    return { ...base, result: /abort/i.test(message) ? "timeout" : "fetch-error", error: message }
  } finally {
    clearTimeout(timer)
  }
}

const rows = await mapPool(parts, 4, async (part) => {
  const row = await probe(part)
  console.log(`${row.result.padEnd(16)} ${row.part_id}  ${row.host}`)
  return row
})

const summary = {}
for (const row of rows) summary[row.result] = (summary[row.result] ?? 0) + 1
const byHost = {}
for (const row of rows) {
  const host = row.host || "none"
  byHost[host] ??= {}
  byHost[host][row.result] = (byHost[host][row.result] ?? 0) + 1
}

const log = {
  checkedAt: new Date().toISOString(),
  total: rows.length,
  summary,
  byHost,
  blockedOrMissing: rows.filter((row) => row.result !== "ok"),
  ok: rows.filter((row) => row.result === "ok"),
}
await writeFile(logFile, JSON.stringify(log, null, 2))
console.log(JSON.stringify({ total: rows.length, summary, byHost }, null, 2))
