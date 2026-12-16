import type { Part } from "../types"

/** Required on every outbound retailer link. Sponsored is the FTC/affiliate relationship. */
export const RETAILER_REL = "noopener noreferrer sponsored"

function isJunkUrl(raw: string): boolean {
  const trimmed = raw.trim()
  return trimmed === "#" || trimmed === "undefined" || trimmed === "null" || /example\.com|errorpages\/404|\/404(?:\.html)?(?:$|[?#])/i.test(trimmed)
}

function decodeQuery(value: string): string {
  let current = value.replace(/\+/g, " ")
  for (let i = 0; i < 2; i++) {
    try {
      const next = decodeURIComponent(current)
      if (next === current) break
      current = next
    } catch {
      break
    }
  }
  return current.replace(/\s+/g, " ").trim()
}

/** One encoding pass, with consecutive duplicate words and trailing dashes removed. */
export function cleanSearchQuery(value: string): string {
  const words = decodeQuery(value)
    .split(/\s+/)
    .map((word) => word.replace(/^[-–—]+|[-–—]+$/g, ""))
    .filter(Boolean)
  const deduped: string[] = []
  for (const word of words) {
    if (deduped.length && deduped[deduped.length - 1].toLowerCase() === word.toLowerCase()) continue
    deduped.push(word)
  }
  return deduped.join(" ").slice(0, 140)
}

function isSearchUrl(url: URL): boolean {
  const path = url.pathname.toLowerCase()
  if (path.includes("/search") || path.includes("catalogsearch") || path === "/s") return true
  return ["keywords", "keyword", "q", "s", "usersearchquery", "search"].some((key) =>
    [...url.searchParams.keys()].some((name) => name.toLowerCase() === key),
  )
}

function searchParam(url: URL): string {
  for (const key of ["keywords", "keyword", "q", "s", "userSearchQuery", "search"]) {
    const value = url.searchParams.get(key)
    if (value) return value
  }
  return ""
}

function searchUrl(host: string, query: string): string {
  const q = encodeURIComponent(cleanSearchQuery(query) || "AR-15")
  if (host.includes("brownells.com")) return `https://www.brownells.com/search/?search=${q}`
  if (host.includes("midwayusa.com")) return `https://www.midwayusa.com/s?userSearchQuery=${q}`
  if (host.includes("palmettostatearmory.com")) return `https://palmettostatearmory.com/catalogsearch/result/?q=${q}`
  if (host.includes("ar15discounts.com")) return `https://ar15discounts.com/?s=${q}&post_type=product`
  if (host.includes("eurooptic.com")) return `https://www.eurooptic.com/search?q=${q}`
  if (host.includes("primaryarms.com")) return `https://www.primaryarms.com/search?keywords=${q}`
  return `https://www.primaryarms.com/search?keywords=${q}`
}

/**
 * Every clickable retailer URL. Search links are cleaned. Deep product paths,
 * guessed slugs, and dead hosts become that store's search, or Primary Arms
 * when the site has no search route.
 */
export function toSafeRetailUrl(raw: string, query = ""): string {
  if (!raw || !raw.trim()) return ""
  const fallback = cleanSearchQuery(query)
  if (isJunkUrl(raw)) {
    return fallback ? searchUrl("primaryarms.com", fallback) : ""
  }
  let url: URL
  try {
    url = new URL(raw)
  } catch {
    return fallback ? searchUrl("primaryarms.com", fallback) : ""
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return ""
  const host = url.hostname.replace(/^www\./, "").toLowerCase()
  if (host === "example.com" || host.endsWith(".example.com")) {
    return fallback ? searchUrl("primaryarms.com", fallback) : ""
  }
  if (isSearchUrl(url)) return searchUrl(host, searchParam(url) || fallback)
  const slug = decodeQuery(url.pathname.split("/").filter(Boolean).pop() || "")
    .replace(/\.(html|htm|php|aspx)$/i, "")
    .replace(/[-_]+/g, " ")
  return searchUrl(host, fallback || slug)
}

/** Outbound product links. Affiliate parameters can be added here later. */
export function buildAffiliateUrl(rawUrl: string): string {
  return toSafeRetailUrl(rawUrl)
}

export function partBuyUrl(part: Pick<Part, "buyUrl" | "retailer_url" | "brand" | "model">): string {
  const raw = part.buyUrl || part.retailer_url || ""
  return toSafeRetailUrl(raw, `${part.brand ?? ""} ${part.model ?? ""}`.trim())
}

const HOST_LABELS: [string, string][] = [
  ["primaryarms.com", "Primary Arms"],
  ["brownells.com", "Brownells"],
  ["midwayusa.com", "MidwayUSA"],
  ["ar15discounts.com", "AR15Discounts"],
  ["eurooptic.com", "EuroOptic"],
  ["palmettostatearmory.com", "Palmetto State Armory"],
  ["bravocompanyusa.com", "Bravo Company"],
  ["danieldefense.com", "Daniel Defense"],
  ["geissele.com", "Geissele"],
  ["magpul.com", "Magpul"],
  ["sigsauer.com", "SIG Sauer"],
  ["smith-wesson.com", "Smith & Wesson"],
  ["aeroprecisionusa.com", "Aero Precision"],
  ["springfield-armory.com", "Springfield Armory"],
  ["fnamerica.com", "FN America"],
  ["ruger.com", "Ruger"],
  ["colt.com", "Colt"],
  ["iwi.us", "IWI"],
  ["silencershop.com", "Silencer Shop"],
  ["blueforcegear.com", "Blue Force Gear"],
]

/** Store name taken from the buy-link hostname, so the label and the destination match. */
export function retailerFromUrl(rawUrl: string): string | null {
  if (!rawUrl) return null
  try {
    const host = new URL(rawUrl).hostname.replace(/^www\./, "").toLowerCase()
    const known = HOST_LABELS.find(([domain]) => host === domain || host.endsWith(`.${domain}`))
    if (known) return known[1]
    const stem = host.replace(/\.(com|net|us|org)$/i, "")
    return stem ? stem.charAt(0).toUpperCase() + stem.slice(1) : null
  } catch {
    return null
  }
}

export function partRetailerLabel(part: Pick<Part, "buyUrl" | "retailer_url" | "brand" | "model" | "bestRetailer" | "retailer_name">): string {
  return retailerFromUrl(partBuyUrl(part)) || part.bestRetailer || part.retailer_name || "Retailer"
}

export function partStreetPrice(part: Pick<Part, "price" | "lowest_price">): number | null {
  return part.price ?? part.lowest_price
}

/** MSRP is shown only when it is at least $1 and 1% above the street price. */
export function visibleMsrp(part: Pick<Part, "price" | "lowest_price" | "msrp">): number | null {
  const price = partStreetPrice(part)
  const msrp = part.msrp
  if (price == null || msrp == null || msrp - price < 1) return null
  const percent = Math.round((1 - price / msrp) * 100)
  if (percent < 1) return null
  return msrp
}

export function percentOffMsrp(part: Pick<Part, "price" | "lowest_price" | "msrp">): number | null {
  const price = partStreetPrice(part)
  const msrp = visibleMsrp(part)
  if (price == null || msrp == null) return null
  return Math.round((1 - price / msrp) * 100)
}
