import { readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import { root } from "./catalog-pages.mjs"

export const offersFile = path.join(root, "src", "data", "offers.ts")

export async function readOffers() {
  const source = await readFile(offersFile, "utf8")
  const block = source.match(/export const PART_OFFERS: Record<string, PartOffer> = (\{[\s\S]*?\n\}|\{\})/)?.[1] ?? "{}"
  return JSON.parse(block)
}

export async function writeOffers(offers) {
  const source = await readFile(offersFile, "utf8")
  const body = Object.keys(offers).length === 0 ? "{\n}" : JSON.stringify(offers, null, 2)
  const next = source.replace(
    /\/\/ offers:start\r?\nexport const PART_OFFERS: Record<string, PartOffer> = \{[\s\S]*?\n\}\r?\n\/\/ offers:end/,
    `// offers:start\nexport const PART_OFFERS: Record<string, PartOffer> = ${body}\n// offers:end`,
  )
  if (!source.includes("// offers:start")) throw new Error("Could not update PART_OFFERS in src/data/offers.ts")
  if (next !== source) await writeFile(offersFile, next)
}
