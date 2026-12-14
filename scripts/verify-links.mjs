/**
 * Confirm every catalog and factory buy URL is the product it claims to be.
 *
 *   node scripts/verify-links.mjs
 *
 * A page must return HTTP 200, and its title or h1 must name the brand and model.
 * 404s, soft-404s, search pages, and mismatched products are written to
 * scripts/broken-parts.json. Each broken part is then looked up on Primary Arms,
 * Brownells, and MidwayUSA. A matching product page is saved into RETAILER_URLS
 * and scripts/verified-links.json so the image fetch uses that same URL.
 */
import { writeFile } from "node:fs/promises"
import {
  brokenFile,
  findReplacement,
  inspectProductPage,
  loadCatalogParts,
  mapPool,
  verifiedFile,
  writeRetailerReplacements,
} from "./catalog-pages.mjs"

const parts = await loadCatalogParts()
console.log(`checking ${parts.length} buy links`)
const broken = []
const verified = {}
const replacements = new Map()

await mapPool(parts, 4, async (part) => {
  const page = await inspectProductPage(part, part.url)
  if (page.ok) {
    verified[part.id] = page.url
    console.log(`ok ${part.id}`)
    return
  }
  console.log(`fail ${part.id}  ${page.reason}  ${page.status || ""}`)
  const replacement = await findReplacement(part)
  const record = {
    id: part.id,
    brand: part.brand,
    model: part.model,
    category: part.category,
    url: part.url,
    reason: page.reason,
    status: page.status,
    title: page.title,
    replacement: replacement?.url ?? "",
  }
  broken.push(record)
  if (!replacement) return
  verified[part.id] = replacement.url
  replacements.set(part.id, replacement.url)
  console.log(`replace ${part.id}  ${replacement.url}`)
})

await writeFile(brokenFile, JSON.stringify(broken, null, 2) + "\n")
await writeFile(verifiedFile, JSON.stringify(verified, null, 2) + "\n")
await writeRetailerReplacements(replacements)
console.log(`\nverified ${Object.keys(verified).length}/${parts.length}`)
console.log(`broken ${broken.length}, replacements ${replacements.size}`)
console.log(`wrote ${brokenFile}`)
