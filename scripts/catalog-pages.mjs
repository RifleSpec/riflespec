/**
 * Shared product-page check used by verify-links, fetch-part-images, and audit-catalog.
 * A URL counts only when it returns HTTP 200 and the title or h1 names the part.
 */
import { readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
export const partsFile = path.join(root, "src", "data", "parts.ts")
export const brokenFile = path.join(root, "scripts", "broken-parts.json")
export const verifiedFile = path.join(root, "scripts", "verified-links.json")

const SUPABASE_URL = "https://wqaeedcaryihtnlyeezg.supabase.co"
const SUPABASE_KEY = "sb_publishable_8A6dTVmKxDAU65Xi5wbN1A_nFLHO02f"

export const browserHeaders = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
  Accept: "text/html,application/xhtml+xml",
  "Accept-Language": "en-US,en;q=0.9",
}

const RETAILER_SITES = ["primaryarms.com", "brownells.com", "midwayusa.com"]
const STOP = new Set([
  "black",
  "series",
  "rifle",
  "barrel",
  "mount",
  "lower",
  "upper",
  "stock",
  "sight",
  "nato",
  "with",
  "and",
  "for",
  "inch",
  "ar15",
  "carbine",
  "complete",
  "assembly",
])
const SOFT_404 = /page not found|\b404\b|no results|0 results|did not match|no longer available|product you requested|cannot be found/i
const ALIASES = [
  [/bravo company|^bcm\b/i, ["bcm", "bravo"]],
  [/daniel defense|^dd\b/i, ["daniel", "defense"]],
  [/smith\s*&?\s*wesson|^s&w\b/i, ["smith", "wesson"]],
  [/sig sauer|^sig\b/i, ["sig"]],
  [/lwrc/i, ["lwrc", "lwrci"]],
  [/palmetto|^psa\b/i, ["palmetto", "psa"]],
  [/^fn\b|fn america/i, ["fnamerica", "fn"]],
  [/aero precision|^aero\b/i, ["aero", "aeroprecision"]],
  [/geissele/i, ["geissele"]],
  [/magpul/i, ["magpul"]],
  [/huxwrx|oss/i, ["huxwrx"]],
]

export async function loadCatalogParts() {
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
      brand: row.brand ?? "",
      model: row.model ?? "",
      url: row.retailer_url ?? "",
    })
  }
  const source = await readFile(partsFile, "utf8")
  const categoriesFile = path.join(root, "src", "categories.ts")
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
    if (byId.has(match[1])) continue
    byId.set(match[1], {
      id: match[1],
      category: catNames.get(match[2]) ?? match[2],
      brand: match[3].replace(/\\"/g, '"'),
      model: match[4].replace(/\\"/g, '"'),
      url: "",
    })
  }
  const factoryParts = await loadFactoryParts()
  for (const part of factoryParts) {
    const current = byId.get(part.part_id)
    if (current && current.url && !isSearchUrl(current.url)) continue
    byId.set(part.part_id, {
      id: part.part_id,
      category: part.category,
      brand: part.brand ?? "",
      model: part.model ?? "",
      url: part.retailer_url ?? current?.url ?? "",
    })
  }
  return [...byId.values()]
}

export async function loadFactoryParts() {
  const { createServer } = await import("vite")
  const server = await createServer({ server: { middlewareMode: true }, appType: "custom", logLevel: "error" })
  try {
    const mod = await server.ssrLoadModule("/src/data/factoryParts.ts")
    return mod.FACTORY_PARTS
  } finally {
    await server.close()
  }
}

export function isSearchUrl(raw) {
  if (!raw) return false
  try {
    const url = new URL(raw)
    const pathname = url.pathname.toLowerCase()
    if (/\/search(?:\/|$)/.test(pathname) || /search-results/.test(pathname)) return true
    return url.searchParams.has("q") || url.searchParams.has("query") || url.searchParams.has("keyword")
  } catch {
    return false
  }
}

export function canonicalUrl(raw) {
  const url = new URL(raw)
  for (const key of [...url.searchParams.keys()]) {
    if (/^(utm_|gclid|fbclid|mc_|srsltid)/i.test(key)) url.searchParams.delete(key)
  }
  url.hash = ""
  return url.toString()
}

/** Complete rifles, carbines, and pistols are not a photo source for a single component. */
export function isCompleteFirearmPage(title, heading) {
  const headingText = heading.replace(/pistol[\s-]?grip/gi, "grip")
  const titleText = title.replace(/pistol[\s-]?grip/gi, "grip")
  const label = `${titleText} ${headingText}`
  if (/\bcomplete\s+(rifle|carbine|pistol)\b/i.test(label)) return true
  if (!/\b(rifle|carbine|pistol)\b/i.test(headingText)) return false
  return !/\b(barrel|handguard|rail|lower|upper|receiver|bolt|bcg|charging|buffer|stock|grip|trigger|gas|muzzle|optic|scope|sight|suppressor|magazine|light|sling|bipod|mount|kit|tube|brake|flash)\b/i.test(headingText)
}

export function pageMatchesPart(part, title, heading) {
  const compact = `${title} ${heading}`.toLowerCase().replace(/[^a-z0-9]+/g, "")
  if (!compact) return false
  if (!brandHit(part.brand, compact)) return false
  const sku = skuToken(part.model)
  if (sku && compact.includes(sku)) return true
  const tokens = modelTokens(part.model)
  const numbers = (part.model.match(/\d+(?:\.\d+)?/g) ?? []).map((value) => value.replace(".", ""))
  if (tokens.length === 0 && numbers.length === 0) return true
  const hits = tokens.filter((token) => compact.includes(token)).length
  const numberHit = numbers.some((number) => compact.includes(number))
  if (tokens.length === 0) return numberHit
  return hits >= Math.min(2, tokens.length) || (hits >= 1 && numberHit)
}

export async function inspectProductPage(part, rawUrl) {
  if (!rawUrl) return fail(part, "", "missing", 0, "", "")
  if (isSearchUrl(rawUrl)) return fail(part, rawUrl, "search", 0, "", "")
  let response
  try {
    response = await fetch(rawUrl, { headers: browserHeaders, redirect: "follow", signal: AbortSignal.timeout(15000) })
  } catch {
    return fail(part, rawUrl, "network", 0, "", "")
  }
  const status = response.status
  if (status === 401 || status === 403 || status === 429) {
    await response.body?.cancel().catch(() => {})
    return fail(part, rawUrl, "blocked", status, "", "")
  }
  if (status === 404 || status === 410) {
    await response.body?.cancel().catch(() => {})
    return fail(part, rawUrl, "404", status, "", "")
  }
  if (status < 200 || status >= 300) {
    await response.body?.cancel().catch(() => {})
    return fail(part, rawUrl, "http", status, "", "")
  }
  const html = await response.text()
  const finalUrl = response.url || rawUrl
  const listing = isSearchUrl(finalUrl)
  const title = textContent(html.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1] ?? "")
  const heading = textContent(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1]?.replace(/<[^>]+>/g, " ") ?? "")
  let pathname = "/"
  try {
    pathname = new URL(finalUrl).pathname
  } catch {
    pathname = "/"
  }
  if (pathname === "/" || pathname === "") return fail(part, finalUrl, "soft-404", status, title, heading)
  if (listing || SOFT_404.test(`${title} ${heading}`)) return fail(part, finalUrl, listing ? "search" : "soft-404", status, title, heading)
  if (!pageMatchesPart(part, title, heading)) return fail(part, finalUrl, "mismatch", status, title, heading)
  return {
    ok: true,
    id: part.id,
    url: canonicalUrl(finalUrl),
    reason: "ok",
    status,
    title,
    heading,
    image: productImage(html, finalUrl),
    html,
  }
}

export async function findReplacement(part) {
  const name = `${part.brand} ${part.model}`.replace(/\s+/g, " ").trim()
  for (const site of RETAILER_SITES) {
    const links = await searchLinks(`${name} site:${site}`)
    const sameSite = links.filter((link) => {
      try {
        return new URL(link).hostname.replace(/^www\./, "").endsWith(site) && !isSearchUrl(link)
      } catch {
        return false
      }
    })
    for (const link of sameSite.slice(0, 3)) {
      const page = await inspectProductPage(part, link)
      if (page.ok) return page
    }
  }
  return null
}

export async function writeRetailerReplacements(replacements) {
  if (replacements.size === 0) return
  const source = await readFile(partsFile, "utf8")
  const current = source.match(/export const RETAILER_URLS: Record<string, string> = \{([\s\S]*?)\n\}/)?.[1] ?? ""
  const merged = new Map()
  for (const match of current.matchAll(/"([^"]+)": "(https?:[^"]+)"/g)) merged.set(match[1], match[2])
  for (const [id, url] of replacements) merged.set(id, url)
  const body = JSON.stringify(Object.fromEntries([...merged.entries()].sort(([a], [b]) => a.localeCompare(b))), null, 2)
  const next = source.replace(
    /export const RETAILER_URLS: Record<string, string> = \{[\s\S]*?\n\}/,
    `export const RETAILER_URLS: Record<string, string> = ${body}`,
  )
  if (next === source) throw new Error("Could not update RETAILER_URLS")
  await writeFile(partsFile, next)
}

export async function readVerifiedLinks() {
  try {
    const parsed = JSON.parse(await readFile(verifiedFile, "utf8"))
    return parsed && typeof parsed === "object" ? parsed : {}
  } catch {
    return {}
  }
}

export function galleryImages(html, pageUrl) {
  const found = []
  for (const block of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      collectImageUrls(JSON.parse(block[1]), found)
    } catch {
      continue
    }
  }
  const og = metaContent(html, "og:image")
  if (og) found.push(og)
  for (const match of html.matchAll(/<img[^>]+src=["']([^"']+)["']/gi)) found.push(match[1])
  const absolute = []
  for (const raw of found) {
    if (!raw || /logo|sprite|favicon|badge|\.svg(?:$|\?)/i.test(raw)) continue
    try {
      absolute.push(new URL(raw, pageUrl).toString())
    } catch {
      continue
    }
  }
  return [...new Set(absolute)].slice(0, 8)
}

function collectImageUrls(value, found) {
  if (!value) return
  if (typeof value === "string" && /^https?:\/\//i.test(value)) {
    found.push(value)
    return
  }
  if (Array.isArray(value)) {
    for (const entry of value) collectImageUrls(entry, found)
    return
  }
  if (typeof value !== "object") return
  if (value.image) collectImageUrls(value.image, found)
  if (value.url && value["@type"] && String(value["@type"]).toLowerCase() === "imageobject") collectImageUrls(value.url, found)
  if (value["@graph"]) collectImageUrls(value["@graph"], found)
}

export function productImage(html, pageUrl) {
  const fromSchema = jsonLdProductImage(html)
  const fromMeta = metaContent(html, "og:image")
  const raw = fromSchema || fromMeta
  if (!raw || /logo|sprite|favicon|badge|\.svg(?:$|\?)/i.test(raw)) return ""
  try {
    return new URL(raw, pageUrl).toString()
  } catch {
    return ""
  }
}

export async function mapPool(items, limit, worker) {
  const results = new Array(items.length)
  let index = 0
  async function run() {
    while (index < items.length) {
      const current = index
      index += 1
      results[current] = await worker(items[current])
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, () => run()))
  return results
}

function fail(part, url, reason, status, title, heading) {
  return { ok: false, id: part.id, url, reason, status, title, heading, image: "", html: "" }
}

function brandHit(brand, compact) {
  const tokens = brand.toLowerCase().split(/[^a-z0-9]+/).filter((token) => token.length >= 3)
  if (tokens.some((token) => compact.includes(token))) return true
  for (const [pattern, aliases] of ALIASES) {
    if (pattern.test(brand) && aliases.some((alias) => compact.includes(alias))) return true
  }
  return false
}

function modelTokens(model) {
  return model
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((token) => token.length >= 4 && !STOP.has(token))
}

function skuToken(model) {
  const match = model.match(/\b[a-z]{0,6}\d[a-z0-9-]{2,}\b/i)
  return match ? match[0].toLowerCase().replace(/[^a-z0-9]/g, "") : ""
}

function textContent(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/\s+/g, " ")
    .trim()
}

function metaContent(html, key) {
  const first = new RegExp(`<meta[^>]+(?:property|name)=["']${key}["'][^>]+content=["']([^"']+)["']`, "i")
  const swapped = new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${key}["']`, "i")
  return html.match(first)?.[1] ?? html.match(swapped)?.[1] ?? ""
}

function jsonLdProductImage(html) {
  for (const block of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const found = productNodeImage(JSON.parse(block[1]))
      if (found) return found
    } catch {
      continue
    }
  }
  return ""
}

function productNodeImage(value) {
  if (!value) return ""
  if (Array.isArray(value)) {
    for (const entry of value) {
      const found = productNodeImage(entry)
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
  if (value["@graph"]) return productNodeImage(value["@graph"])
  return ""
}

function firstUrl(value) {
  if (!value) return ""
  if (typeof value === "string") return value.startsWith("http") || value.startsWith("/") ? value : ""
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

let envLoaded = false
export async function loadLocalEnv() {
  if (envLoaded) return
  envLoaded = true
  try {
    const text = await readFile(path.join(root, ".env"), "utf8")
    for (const line of text.split(/\r?\n/)) {
      const trimmed = line.trim()
      if (!trimmed || trimmed.startsWith("#")) continue
      const eq = trimmed.indexOf("=")
      if (eq < 1) continue
      const name = trimmed.slice(0, eq).trim()
      if (!/^[A-Z0-9_]+$/.test(name) || process.env[name]) continue
      let value = trimmed.slice(eq + 1).trim()
      if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1, -1)
      process.env[name] = value
    }
  } catch {
    /* local runs can rely on the CI environment */
  }
}

export async function searchLinks(query) {
  await loadLocalEnv()
  const fromSerp = await serpLinks(query)
  if (fromSerp.length) return fromSerp
  return braveLinks(query)
}

async function serpLinks(query) {
  const key = process.env.SERPAPI_KEY
  if (!key) return []
  const url = new URL("https://serpapi.com/search.json")
  url.searchParams.set("engine", "google")
  url.searchParams.set("q", query)
  url.searchParams.set("api_key", key)
  const response = await fetch(url, { signal: AbortSignal.timeout(12000) }).catch(() => null)
  if (!response?.ok) return []
  const body = await response.json().catch(() => null)
  const links = (body?.organic_results ?? []).map((row) => row?.link).filter((link) => typeof link === "string")
  return unique(links)
}

async function braveLinks(query) {
  const key = process.env.BRAVE_SEARCH_API_KEY
  if (!key) return []
  const url = new URL("https://api.search.brave.com/res/v1/web/search")
  url.searchParams.set("q", query)
  url.searchParams.set("count", "8")
  const response = await fetch(url, {
    headers: { Accept: "application/json", "X-Subscription-Token": key },
    signal: AbortSignal.timeout(12000),
  }).catch(() => null)
  if (!response?.ok) return []
  const body = await response.json().catch(() => null)
  const links = (body?.web?.results ?? []).map((row) => row?.url).filter((link) => typeof link === "string")
  return unique(links)
}

function unique(links) {
  return [...new Set(links)].filter((link) => /^https?:\/\//i.test(link)).slice(0, 12)
}

export const PRICE_RETAILERS = [
  { name: "Primary Arms", host: "primaryarms.com", search: "https://www.primaryarms.com/search?q=" },
  { name: "Brownells", host: "brownells.com", search: "https://www.brownells.com/search/search-results/?q=" },
  { name: "MidwayUSA", host: "midwayusa.com", search: "https://www.midwayusa.com/search?searchTerm=" },
  { name: "AR15Discounts", host: "ar15discounts.com", search: "https://ar15discounts.com/search?type=product&q=" },
  { name: "EuroOptic", host: "eurooptic.com", search: "https://www.eurooptic.com/search?q=" },
  { name: "Palmetto State Armory", host: "palmettostatearmory.com", search: "https://palmettostatearmory.com/catalogsearch/result/?q=" },
]

const OEM_HOSTS = [
  [/bravo company|^bcm\b/i, "bravocompanyusa.com"],
  [/daniel defense/i, "danieldefense.com"],
  [/smith\s*&?\s*wesson/i, "smith-wesson.com"],
  [/sig sauer|^sig\b/i, "sigsauer.com"],
  [/geissele/i, "geissele.com"],
  [/aero precision|^aero\b/i, "aeroprecisionusa.com"],
  [/palmetto|^psa\b/i, "palmettostatearmory.com"],
  [/magpul/i, "magpul.com"],
  [/radian/i, "radianweapons.com"],
  [/springfield/i, "springfield-armory.com"],
  [/colt/i, "colt.com"],
  [/fn america|^fn\b/i, "fnamerica.com"],
  [/iwi/i, "iwi.us"],
  [/ruger/i, "ruger.com"],
  [/lwrc/i, "lwrci.com"],
  [/primary arms/i, "primaryarms.com"],
  [/brownells/i, "brownells.com"],
  [/midway/i, "midwayusa.com"],
  [/eurooptic/i, "eurooptic.com"],
]

export function retailerName(rawUrl) {
  try {
    const host = new URL(rawUrl).hostname.replace(/^www\./, "")
    const known = PRICE_RETAILERS.find((retailer) => host.endsWith(retailer.host))
    if (known) return known.name
    return host.replace(/\.(com|net|us)$/i, "")
  } catch {
    return "Retailer"
  }
}

export function oemHost(brand) {
  for (const [pattern, host] of OEM_HOSTS) {
    if (pattern.test(brand)) return host
  }
  return ""
}

export async function searchRetailerPages(part) {
  const name = `${part.brand} ${part.model}`.replace(/\s+/g, " ").trim()
  const hosts = [...PRICE_RETAILERS.map((retailer) => retailer.host)]
  const oem = oemHost(part.brand)
  if (oem) hosts.push(oem)
  const found = []
  for (const host of hosts) {
    if (found.length >= 4) break
    const links = await searchLinks(`${name} site:${host}`)
    for (const link of links) {
      try {
        const hostname = new URL(link).hostname.replace(/^www\./, "")
        if (!hostname.endsWith(host) || isSearchUrl(link)) continue
        found.push(canonicalUrl(link))
        break
      } catch {
        continue
      }
    }
  }
  return [...new Set(found)].slice(0, 4)
}

export function readCommerce(html) {
  const products = []
  for (const block of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      collectProducts(JSON.parse(block[1]), products)
    } catch {
      continue
    }
  }
  let msrp = null
  const offers = []
  for (const product of products) {
    for (const offer of flattenOffers(product.offers)) {
      const price = money(offer.price ?? offer.lowPrice)
      const availability = String(offer.availability ?? offer.availabilityStarts ?? "")
      const specType = String(offer.priceSpecification?.priceType ?? "")
      const specPrice = money(offer.priceSpecification?.price)
      if (/msrp|list\s*price/i.test(specType) && specPrice) msrp = specPrice
      else if (/msrp|list\s*price/i.test(String(offer.priceType ?? "")) && price) msrp = price
      if (price) offers.push({ price, availability, inStock: stockState(availability) })
      if (!msrp && money(offer.highPrice)) msrp = money(offer.highPrice)
    }
  }
  return { msrp, offers }
}

function collectProducts(value, products) {
  if (!value) return
  if (Array.isArray(value)) {
    for (const entry of value) collectProducts(entry, products)
    return
  }
  if (typeof value !== "object") return
  const type = value["@type"]
  const types = (Array.isArray(type) ? type : [type]).map((item) => String(item ?? "").toLowerCase())
  if (types.includes("product")) products.push(value)
  if (value["@graph"]) collectProducts(value["@graph"], products)
}

function flattenOffers(value) {
  if (!value) return []
  if (Array.isArray(value)) return value.flatMap((entry) => flattenOffers(entry))
  if (typeof value !== "object") return []
  const nested = Array.isArray(value.offers) ? value.offers.flatMap((entry) => flattenOffers(entry)) : []
  return nested.length ? nested : [value]
}

function money(value) {
  if (value == null || value === "") return null
  const number = Number(String(value).replace(/[^0-9.]/g, ""))
  return Number.isFinite(number) && number > 0 ? number : null
}

function stockState(availability) {
  const text = availability.toLowerCase()
  if (/outofstock|soldout|discontinued|preorder|backorder/.test(text)) return false
  if (/instock|limitedavailability|onlineonly/.test(text)) return true
  return null
}
