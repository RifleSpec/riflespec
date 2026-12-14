import type { Part } from "../types"

/** Outbound product links. Affiliate parameters can be added here later. */
export function buildAffiliateUrl(rawUrl: string): string {
  if (!rawUrl) return ""
  return rawUrl
}

export function partBuyUrl(part: Pick<Part, "buyUrl" | "retailer_url">): string {
  return part.buyUrl || part.retailer_url || ""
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
