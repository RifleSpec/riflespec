import { CATALOG_PARTS } from "./data/parts"
import type { Part } from "./types"

/** Build Your Own reads the verified note catalog. Factory preset parts stay on that list for owned rifles. */
export async function fetchParts(): Promise<Part[]> {
  return [...CATALOG_PARTS].sort(
    (a, b) => a.category.localeCompare(b.category) || a.brand.localeCompare(b.brand) || a.model.localeCompare(b.model),
  )
}
