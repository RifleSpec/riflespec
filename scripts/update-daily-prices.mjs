/**
 * Compare in-stock prices across the target retailers and point each part at the lowest one.
 *
 *   node scripts/update-daily-prices.mjs
 *
 * Uses a direct product URL when one is already known. Otherwise it opens that store's
 * own search page (HTTP first, Playwright Chromium when the store blocks a plain fetch).
 * SERPAPI_KEY or BRAVE_SEARCH_API_KEY, when set, can supply an extra product URL.
 * GEMINI_API_KEY, when set, must accept the winning page's product photo before it is saved.
 * No Bing, DuckDuckGo, or Yahoo pages are scraped.
 */
import { mkdir, readFile, readdir, unlink, writeFile } from "node:fs/promises"
import path from "node:path"
import {
  PRICE_RETAILERS,
  canonicalUrl,
  galleryImages,
  isCompleteFirearmPage,
  isSearchUrl,
  loadCatalogParts,
  loadLocalEnv,
  mapPool,
  searchLinks,
  pageMatchesPart,
  productImage,
  readCommerce,
  retailerName,
  root,
} from "./catalog-pages.mjs"
import { readOffers, writeOffers } from "./offer-file.mjs"

await loadLocalEnv()

const partsDir = path.join(root, "public", "parts")
const partsFile = path.join(root, "src", "data", "parts.ts")
const today = new Date().toISOString().slice(0, 10)
const headers = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
  Accept: "text/html,application/xhtml+xml,application/json",
  "Accept-Language": "en-US,en;q=0.9",
}
let browserPromise = null
let progressChain = Promise.resolve()

await mkdir(partsDir, { recursive: true })
const parts = await loadCatalogParts()
const offers = await readOffers()
console.log(`pricing ${parts.length} parts for ${today}`)

try {
  await mapPool(parts, 2, async (part) => {
    const current = offers[part.id] ?? emptyOffer()
    const storedPrice = current.price
    try {
      const candidates = await candidatePages(part, current)
      const quotes = []
      for (const url of candidates) {
        const page = await loadProduct(part, url)
        if (!page?.ok) continue
        const commerce = readCommerce(page.html)
        if (!current.msrp && commerce.msrp) current.msrp = commerce.msrp
        for (const offer of commerce.offers) {
          if (!validPrice(offer.price) || offer.inStock === false) continue
          quotes.push({
            price: offer.price,
            url: page.url,
            retailer: retailerName(page.url),
            title: page.title,
            heading: page.heading,
          })
        }
      }
      quotes.sort((left, right) => left.price - right.price)
      const best = quotes[0]
      if (!best || !validPrice(best.price)) {
        current.price = storedPrice
        console.warn(`${part.id}  no live price; kept ${storedPrice == null ? "the stored price" : `$${storedPrice}`}`)
        return
      }
      current.price = best.price
      current.buyUrl = best.url
      current.bestRetailer = retailerName(best.url)
      current.inStock = true
      current.priceUpdatedAt = today
      const known = new Set((current.retailerUrls ?? []).map((link) => link.url))
      if (!known.has(best.url)) {
        current.retailerUrls = [...(current.retailerUrls ?? []), { retailer: current.bestRetailer, url: best.url }].slice(0, 6)
      }
      offers[part.id] = current
      await saveProgress()
      console.log(`${part.id}  $${best.price.toFixed(2)}  ${current.bestRetailer}`)
    } catch (error) {
      current.price = storedPrice
      console.warn(`${part.id}  page blocked or failed (${error instanceof Error ? error.message : error}); kept ${storedPrice == null ? "the stored price" : `$${storedPrice}`}`)
    }
  })
} catch (error) {
  console.warn(`price run finished after an unexpected error (${error instanceof Error ? error.message : error})`)
}

await closeBrowser()
await saveProgress()
console.log(`wrote prices for ${today}`)

async function candidatePages(part, current) {
  const found = []
  const push = (raw) => {
    if (!raw || isSearchUrl(raw)) return
    try {
      found.push(canonicalUrl(raw))
    } catch {
      /* skip malformed urls */
    }
  }
  for (const link of current.retailerUrls ?? []) push(link.url)
  push(current.buyUrl)
  push(part.url)
  const query = `${part.brand} ${part.model}`.replace(/\s+/g, " ").trim()
  for (const store of PRICE_RETAILERS) {
    const already = found.some((url) => hostOf(url).endsWith(store.host))
    if (already) continue
    const fromStore = await storeProductUrl(store, query)
    push(fromStore)
    if (fromStore) continue
    const fromApi = await apiProductUrl(`${query} site:${store.host}`, store.host)
    push(fromApi)
  }
  return [...new Set(found)].slice(0, 8)
}

async function storeProductUrl(store, query) {
  if (store.host === "ar15discounts.com") {
    const fromShopify = await shopifySuggest("ar15discounts.com", query)
    if (fromShopify) return fromShopify
  }
  const searchUrl = store.search + encodeURIComponent(query)
  const html = await readHtml(searchUrl)
  return firstProductLink(html?.html ?? "", html?.url || searchUrl, store.host)
}

async function shopifySuggest(host, query) {
  const url = `https://${host}/search/suggest.json?q=${encodeURIComponent(query)}&resources[type]=product&resources[limit]=3`
  const response = await fetch(url, { headers, signal: AbortSignal.timeout(8000) }).catch(() => null)
  if (!response?.ok) return ""
  const body = await response.json().catch(() => null)
  const product = body?.resources?.results?.products?.[0]
  if (!product?.url) return ""
  try {
    return new URL(product.url, `https://${host}`).toString()
  } catch {
    return ""
  }
}

async function apiProductUrl(query, host) {
  if (!process.env.SERPAPI_KEY && !process.env.BRAVE_SEARCH_API_KEY) return ""
  const links = await searchLinks(query)
  return links.find((link) => hostOf(link).endsWith(host) && !isSearchUrl(link)) ?? ""
}

async function readHtml(rawUrl) {
  const response = await fetch(rawUrl, { headers, redirect: "follow", signal: AbortSignal.timeout(12000) }).catch(() => null)
  const blockedStatus = !response || response.status === 401 || response.status === 403 || response.status === 429
  const html = response && !blockedStatus ? await response.text().catch(() => "") : ""
  const finalUrl = response?.url || rawUrl
  if (!blockedStatus && html.length > 2500 && !/just a moment|cf-browser-verification|access denied|captcha/i.test(html.slice(0, 4000))) {
    return { html, url: finalUrl }
  }
  return renderHtml(rawUrl)
}

async function renderHtml(rawUrl) {
  const page = await openPage()
  if (!page) return null
  try {
    await page.goto(rawUrl, { waitUntil: "domcontentloaded", timeout: 20000 })
    await page.waitForTimeout(10000)
    const html = await page.content()
    if (/just a moment|cf-browser-verification|access denied|captcha|attention required/i.test(html.slice(0, 8000))) {
      console.warn(`warning: ${rawUrl} still blocked after 10s; keeping the stored price`)
      return null
    }
    return { html, url: page.url() }
  } catch (error) {
    console.warn(`warning: ${rawUrl} failed after navigation (${error instanceof Error ? error.message : error}); keeping the stored price`)
    return null
  } finally {
    await page.close().catch(() => {})
  }
}

async function openPage() {
  try {
    if (!browserPromise) {
      browserPromise = import("playwright")
        .then((mod) => mod.chromium.launch({ headless: true }))
        .catch(() => null)
    }
    const browser = await browserPromise
    if (!browser) return null
    return await browser.newPage({ userAgent: headers["User-Agent"] })
  } catch {
    return null
  }
}

async function closeBrowser() {
  const browser = await browserPromise?.catch(() => null)
  await browser?.close().catch(() => {})
}

function firstProductLink(html, pageUrl, host) {
  for (const match of html.matchAll(/href=["']([^"'#]+)["']/gi)) {
    let url
    try {
      url = new URL(match[1], pageUrl)
    } catch {
      continue
    }
    const hostname = url.hostname.replace(/^www\./, "")
    if (!hostname.endsWith(host) || isSearchUrl(url.toString())) continue
    if (/\.(?:jpe?g|png|webp|svg|css|js)(?:$|\?)/i.test(url.pathname)) continue
    if (url.pathname.split("/").filter(Boolean).length < 1) continue
    if (url.pathname === "/") continue
    return canonicalUrl(url.toString())
  }
  return ""
}

async function loadProduct(part, rawUrl) {
  const { inspectProductPage } = await import("./catalog-pages.mjs")
  const inspected = await inspectProductPage(part, rawUrl)
  if (inspected.ok) return inspected
  const challenge = /just a moment|access denied|captcha|attention required/i.test(inspected.title ?? "")
  if (inspected.reason !== "blocked" && inspected.reason !== "network" && !challenge) return null
  const rendered = await renderHtml(rawUrl)
  if (!rendered?.html) return null
  const title = textBetween(rendered.html, /<title[^>]*>([^<]*)<\/title>/i)
  const heading = textBetween(rendered.html, /<h1[^>]*>([\s\S]*?)<\/h1>/i).replace(/<[^>]+>/g, " ")
  if (isSearchUrl(rendered.url) || !pageMatchesPart(part, title, heading)) return null
  return {
    ok: true,
    url: canonicalUrl(rendered.url),
    html: rendered.html,
    title,
    heading,
    image: productImage(rendered.html, rendered.url) || galleryImages(rendered.html, rendered.url)[0] || "",
  }
}

function validPrice(value) {
  return typeof value === "number" && Number.isFinite(value) && value > 0
}

function hostOf(raw) {
  try {
    return new URL(raw).hostname.replace(/^www\./, "")
  } catch {
    return ""
  }
}

function textBetween(html, pattern) {
  return (html.match(pattern)?.[1] ?? "").replace(/\s+/g, " ").trim()
}

async function saveWinningImage(part, current, best) {
  if (isCompleteFirearmPage(best.title, best.heading) || !best.image) {
    if (current.photoVerified !== true) assignRender(current)
    return
  }
  const file = await downloadImage(best.image)
  if (!file) {
    if (current.photoVerified !== true) assignRender(current)
    return
  }
  const accepted = await visionAccepts(file.bytes, file.mime, part)
  if (accepted === false) {
    if (current.photoVerified !== true) assignRender(current)
    return
  }
  await clearPartPhotos(part.id)
  await writeFile(path.join(partsDir, `${part.id}.${file.ext}`), file.bytes)
  current.image = `/parts/${part.id}.${file.ext}`
  current.photoVerified = true
  await writeCatalogImages(offers)
}

function assignRender(current) {
  current.image = ""
  current.photoVerified = false
}

async function visionAccepts(bytes, mime, part) {
  const key = process.env.GEMINI_API_KEY
  if (!key) return null
  const response = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
    {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      signal: AbortSignal.timeout(20000),
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: `Is this a clear product photo of this single AR-15 component: ${part.brand} ${part.model}? Reply YES or NO. NO for a complete rifle, a multi-color group, a person, an outdoor lifestyle shot, or an unrelated object.`,
              },
              { inline_data: { mime_type: mime, data: bytes.toString("base64") } },
            ],
          },
        ],
      }),
    },
  ).catch(() => null)
  if (!response?.ok) return false
  const body = await response.json().catch(() => null)
  const text = body?.candidates?.[0]?.content?.parts?.map((part) => part.text ?? "").join(" ") ?? ""
  if (/^yes\b/i.test(text.trim())) return true
  if (/^no\b/i.test(text.trim())) return false
  return false
}

async function downloadImage(rawUrl) {
  const response = await fetch(rawUrl, {
    headers: { ...headers, Accept: "image/jpeg,image/png,image/webp,image/*;q=0.8" },
    redirect: "follow",
    signal: AbortSignal.timeout(8000),
  }).catch(() => null)
  if (!response?.ok) return null
  const bytes = Buffer.from(await response.arrayBuffer())
  const kind = imageKind(bytes, response.headers.get("content-type"))
  if (!kind || bytes.length < 5120) return null
  return { bytes, ...kind }
}

function imageKind(bytes, contentType) {
  const type = String(contentType ?? "").split(";")[0].trim().toLowerCase()
  const webp = bytes.length > 12 && bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP"
  const png = bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47
  const jpeg = bytes[0] === 0xff && bytes[1] === 0xd8
  if (type === "image/png" || png) return { ext: "png", mime: "image/png" }
  if (type === "image/webp" || webp) return { ext: "webp", mime: "image/webp" }
  if (type === "image/jpeg" || type === "image/jpg" || jpeg) return { ext: "jpg", mime: "image/jpeg" }
  return null
}

async function clearPartPhotos(partId) {
  const names = await readdir(partsDir).catch(() => [])
  for (const name of names) {
    if (name.startsWith(`${partId}.`)) await unlink(path.join(partsDir, name)).catch(() => {})
  }
}

async function writeCatalogImages(records) {
  const images = {}
  for (const [id, offer] of Object.entries(records)) {
    if (offer.photoVerified === true && offer.image && !String(offer.image).startsWith("/parts/renders/")) images[id] = offer.image
  }
  const source = await readFile(partsFile, "utf8")
  const next = source.replace(
    /\/\/ catalog-images:start\r?\nexport const CATALOG_IMAGES: Record<string, string> = \{[\s\S]*?\}\r?\n\/\/ catalog-images:end/,
    `// catalog-images:start\nexport const CATALOG_IMAGES: Record<string, string> = ${JSON.stringify(images, null, 2)}\n// catalog-images:end`,
  )
  if (next === source || !next.includes("// catalog-images:start")) return
  await writeFile(partsFile, next)
}

function emptyOffer() {
  return {
    msrp: null,
    image: null,
    photoVerified: false,
    retailerUrls: [],
    price: null,
    bestRetailer: null,
    buyUrl: null,
    inStock: false,
    priceUpdatedAt: null,
  }
}

function saveProgress() {
  const job = progressChain.then(() => writeOffers(offers))
  progressChain = job.then(
    () => {},
    () => {},
  )
  return job
}
