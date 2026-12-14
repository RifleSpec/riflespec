/**
 * Refresh the lowest in-stock price for every part from its verified retailer pages.
 *
 *   node scripts/update-daily-prices.mjs
 *
 * Reads JSON-LD Offer price and availability on each retailerUrls entry.
 * In-stock prices win. If every page is out of stock, the lowest listed price is kept.
 * If no price is published, MSRP is used and the part is marked out of stock.
 */
import { inspectProductPage, isSearchUrl, loadCatalogParts, mapPool, readCommerce, retailerName } from "./catalog-pages.mjs"
import { readOffers, writeOffers } from "./offer-file.mjs"

const parts = await loadCatalogParts()
const offers = await readOffers()
const today = new Date().toISOString().slice(0, 10)
console.log(`pricing ${parts.length} parts for ${today}`)

await mapPool(parts, 4, async (part) => {
  const current = offers[part.id] ?? {
    msrp: null,
    image: null,
    retailerUrls: [],
    price: null,
    bestRetailer: null,
    buyUrl: null,
    inStock: false,
    priceUpdatedAt: null,
  }
  const links = current.retailerUrls.length
    ? current.retailerUrls
    : part.url && !isSearchUrl(part.url)
      ? [{ retailer: retailerName(part.url), url: part.url }]
      : []
  const quotes = []
  for (const link of links) {
    const page = await inspectProductPage(part, link.url)
    if (!page.ok) continue
    const commerce = readCommerce(page.html)
    if (!current.msrp && commerce.msrp) current.msrp = commerce.msrp
    for (const offer of commerce.offers) {
      quotes.push({ price: offer.price, inStock: offer.inStock === true, retailer: link.retailer, url: link.url })
    }
  }
  const stocked = quotes.filter((quote) => quote.inStock)
  const pool = (stocked.length ? stocked : quotes).sort((left, right) => left.price - right.price)
  const best = pool[0]
  if (best) {
    current.price = best.price
    current.bestRetailer = best.retailer
    current.buyUrl = best.url
    current.inStock = best.inStock
  } else if (current.msrp) {
    current.price = current.msrp
    current.bestRetailer = current.bestRetailer || links[0]?.retailer || null
    current.buyUrl = current.buyUrl || links[0]?.url || null
    current.inStock = false
  } else if (!links.length) {
    return
  }
  current.priceUpdatedAt = today
  if (!current.retailerUrls.length && links.length) current.retailerUrls = links.slice(0, 4)
  offers[part.id] = current
  console.log(`${part.id}  ${current.inStock ? "in stock" : "fallback"}  ${current.price ?? "—"}  ${current.bestRetailer ?? ""}`)
})

await writeOffers(offers)
console.log(`wrote prices for ${today}`)
