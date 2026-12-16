import type { Part } from "../types"

/** Required on every outbound retailer link. Sponsored is the FTC/affiliate relationship. */
export const RETAILER_REL = "nofollow sponsored noopener noreferrer"

/** Outbound product links. Affiliate parameters can be added here later. */
export function buildAffiliateUrl(rawUrl: string): string {
  if (!rawUrl) return ""
  return rawUrl
}

export function partBuyUrl(part: Pick<Part, "buyUrl" | "retailer_url">): string {
  return part.buyUrl || part.retailer_url || ""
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

export function partRetailerLabel(part: Pick<Part, "buyUrl" | "retailer_url" | "bestRetailer" | "retailer_name">): string {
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
