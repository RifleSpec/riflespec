/**
 * Read live prices from each verified catalog URL.
 *
 *   npm run update-prices
 *
 * Plain HTTP is blocked by Cloudflare on Brownells and PSA, so this opens
 * Chrome. Every failure is written to failed-prices.txt with the HTTP status.
 * A single price fills price. Several offer prices become a priceLabel range.
 */
import { readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const catalogFile = path.join(root, "src", "data", "verifiedCatalog.ts")
const failedFile = path.join(root, "failed-prices.txt")
const today = new Date().toISOString().slice(0, 10)

const source = await readFile(catalogFile, "utf8")
const start = source.indexOf("= [")
const end = source.lastIndexOf("]")
const parts = JSON.parse(source.slice(start + 2, end + 1).replace(/,\s*]$/, "]"))

function money(value) {
  if (value == null || value === "") return null
  const number = typeof value === "number" ? value : Number(String(value).replace(/[^0-9.]/g, ""))
  if (!Number.isFinite(number) || number <= 0 || number > 20000) return null
  return Math.round(number * 100) / 100
}

function moneyLabel(value) {
  return value.toLocaleString("en-US", { style: "currency", currency: "USD" })
}

function walkOffers(value, found) {
  if (!value || typeof value !== "object") return
  if (Array.isArray(value)) {
    for (const entry of value) walkOffers(entry, found)
    return
  }
  const type = String(value["@type"] ?? "").toLowerCase()
  if (type.includes("aggregateoffer")) {
    const low = money(value.lowPrice)
    const high = money(value.highPrice) ?? low
    if (low && high) found.push({ low: Math.min(low, high), high: Math.max(low, high), sku: value.sku ?? "" })
  } else if (type.includes("offer")) {
    const price = money(value.price ?? value.lowPrice)
    if (price) found.push({ low: price, high: money(value.highPrice) ?? price, sku: String(value.sku ?? "") })
  }
  if (value.offers) walkOffers(value.offers, found)
  if (value["@graph"]) walkOffers(value["@graph"], found)
}

function quoteFromHtml(html, pageUrl) {
  const offers = []
  for (const block of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      walkOffers(JSON.parse(block[1]), offers)
    } catch {
      continue
    }
  }
  let sku = ""
  try {
    sku = new URL(pageUrl).searchParams.get("sku") ?? ""
  } catch {
    sku = ""
  }
  if (offers.length) {
    const match = sku ? offers.find((offer) => offer.sku === sku) : null
    if (match) return { low: match.low, high: match.low }
    const low = Math.min(...offers.map((offer) => offer.low))
    const close = offers.filter((offer) => offer.high <= low * 3 && offer.low <= low * 3)
    if (close.length) {
      const high = Math.max(...close.map((offer) => offer.high))
      return { low, high }
    }
  }
  const dataPrices = []
  for (const match of html.matchAll(/data-price(?:-amount)?=["']([0-9]+(?:\.[0-9]+)?)["']/gi)) {
    const price = money(match[1])
    if (price) dataPrices.push(price)
  }
  for (const match of html.matchAll(/"finalPrice"\s*:\s*\{\s*"amount"\s*:\s*([0-9]+(?:\.[0-9]+)?)/gi)) {
    const price = money(match[1])
    if (price) dataPrices.push(price)
  }
  for (const match of html.matchAll(/itemprop=["']price["'][^>]*content=["']([0-9]+(?:\.[0-9]+)?)["']/gi)) {
    const price = money(match[1])
    if (price) dataPrices.push(price)
  }
  if (!dataPrices.length) return null
  return { low: Math.min(...dataPrices), high: Math.max(...dataPrices) }
}

function applyQuote(part, quote) {
  const ranged = quote.high - quote.low >= 0.01
  if (ranged) {
    const label = `${moneyLabel(quote.low)} - ${moneyLabel(quote.high)}`
    if (part.priceLabel === label && part.price == null && part.lowest_price == null) return false
    part.lowest_price = null
    part.price = null
    part.priceLabel = label
  } else if (part.priceLabel && part.price == null) {
    return false
  } else {
    if (part.price === quote.low && part.lowest_price === quote.low && !part.priceLabel) return false
    part.price = quote.low
    part.lowest_price = quote.low
    part.priceLabel = null
  }
  part.price_updated_at = today
  return true
}

function isCheckPrice(part) {
  return part.price == null && part.lowest_price == null && !part.priceLabel
}

const { chromium } = await import("playwright")
const browser = await chromium.launch({ channel: "chrome", headless: true })
const page = await browser.newPage({
  userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
})

const failures = []
const counts = { updated: 0, blocked: 0, noPrice: 0, unchanged: 0, error: 0 }
let challengeWaits = 0

for (const part of parts) {
  const url = part.retailer_url || part.buyUrl || ""
  const name = `${part.brand} ${part.model}`.trim()
  if (!url) {
    counts.error += 1
    failures.push({ status: "none", reason: "missing-url", part, name, url })
    console.log(`none             ${part.part_id}  missing url`)
    continue
  }
  try {
    const response = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 25000 })
    let status = response?.status() ?? 0
    let html = await page.content()
    let title = html.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1]?.replace(/\s+/g, " ").trim() ?? ""
    const challenged = () => /just a moment|attention required|cf-browser-verification/i.test(title)
    if ((status === 403 || challenged()) && challengeWaits < 2) {
      challengeWaits += 1
      await page.waitForTimeout(6000)
      html = await page.content()
      title = html.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1]?.replace(/\s+/g, " ").trim() ?? ""
    }
    const blocked = challenged() || (([401, 403, 429, 503].includes(status) || status === 0) && html.length < 50000)
    if (blocked) {
      counts.blocked += 1
      failures.push({ status, reason: "blocked", part, name, url, title })
      console.log(`${String(status).padEnd(16)} ${part.part_id}  blocked`)
      continue
    }
    if (status !== 200 && html.length < 50000) {
      counts.error += 1
      failures.push({ status, reason: "http-error", part, name, url, title })
      console.log(`${String(status).padEnd(16)} ${part.part_id}  http-error`)
      continue
    }
    const quote = quoteFromHtml(html, page.url())
    if (!quote) {
      counts.noPrice += 1
      failures.push({ status, reason: "no-price", part, name, url, title })
      console.log(`${String(status).padEnd(16)} ${part.part_id}  no-price`)
      continue
    }
    if (applyQuote(part, quote)) {
      counts.updated += 1
      console.log(`${String(status).padEnd(16)} ${part.part_id}  ${quote.low === quote.high ? moneyLabel(quote.low) : `${moneyLabel(quote.low)} - ${moneyLabel(quote.high)}`}`)
    } else {
      counts.unchanged += 1
      console.log(`${String(status).padEnd(16)} ${part.part_id}  unchanged`)
    }
  } catch (error) {
    counts.error += 1
    failures.push({ status: "error", reason: error instanceof Error ? error.message : "failed", part, name, url })
    console.log(`error            ${part.part_id}  ${error instanceof Error ? error.message : "failed"}`)
  }
}

await browser.close()

if (counts.updated) {
  const header = source.slice(0, start + 3)
  const body = parts.map((part) => `  ${JSON.stringify(part)}`).join(",\n")
  await writeFile(catalogFile, `${header}\n${body}\n]\n`)
}

const lines = [
  `Price fetch ${today}`,
  `updated ${counts.updated}`,
  `blocked ${counts.blocked}`,
  `no-price ${counts.noPrice}`,
  `unchanged ${counts.unchanged}`,
  `error ${counts.error}`,
  "",
  "Failures (status, reason, name, url)",
  ...failures.map((row) => `${row.status}\t${row.reason}\t${row.name}\t${row.url}`),
  "",
]
await writeFile(failedFile, lines.join("\n"))
console.log(JSON.stringify(counts))
