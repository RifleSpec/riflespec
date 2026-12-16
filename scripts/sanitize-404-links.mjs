/**
 * Replace confirmed 404 / PAGE NOT FOUND product URLs with a retailer search.
 * Bot blocks and network errors keep the existing URL. Stock flags are left alone.
 */
import { readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import { browserHeaders, loadCatalogParts, root } from "./catalog-pages.mjs"

const FILES = [
  "src/data/offers.ts",
  "src/data/parts.ts",
  "src/data/factoryParts.ts",
  "src/data/presetRifles.ts",
].map((file) => path.join(root, file))

const SOFT = /page not found|we couldn.?t find|we could not find|no longer available|product you requested|cannot be found/i
const CHALLENGE = /just a moment|cf-browser-verification|attention required|perimeterx|akamai|captcha/i

function isSearch(raw) {
  try {
    const url = new URL(raw)
    const pathname = url.pathname.toLowerCase()
    if (pathname.includes("/search") || pathname.includes("catalogsearch") || pathname === "/s") return true
    return [...url.searchParams.keys()].some((key) =>
      ["keywords", "keyword", "q", "s", "usersearchquery", "search"].includes(key.toLowerCase()),
    )
  } catch {
    return false
  }
}

function obviousDead(raw) {
  return /errorpages\/404|\/404\.html|\/404\/?$|page-not-found|not-found/i.test(raw)
}

function searchFor(host, query) {
  const q = encodeURIComponent(query)
  if (host.includes("brownells.com")) return `https://www.brownells.com/search/?search=${q}`
  if (host.includes("midwayusa.com")) return `https://www.midwayusa.com/s?userSearchQuery=${q}`
  if (host.includes("palmettostatearmory.com")) return `https://palmettostatearmory.com/catalogsearch/result/?q=${q}`
  if (host.includes("ar15discounts.com")) return `https://ar15discounts.com/?s=${q}&post_type=product`
  if (host.includes("eurooptic.com")) return `https://www.eurooptic.com/search?q=${q}`
  if (host.includes("primaryarms.com")) return `https://www.primaryarms.com/search?keywords=${q}`
  return `https://www.primaryarms.com/search?keywords=${q}`
}

async function probe(raw) {
  if (obviousDead(raw)) return "404"
  let response
  try {
    response = await fetch(raw, { headers: browserHeaders, redirect: "follow", signal: AbortSignal.timeout(12000) })
  } catch {
    return "network"
  }
  const status = response.status
  if (status === 404 || status === 410) {
    await response.body?.cancel().catch(() => {})
    return "404"
  }
  if (status === 401 || status === 403 || status === 429 || status === 503) {
    await response.body?.cancel().catch(() => {})
    return "blocked"
  }
  if (status < 200 || status >= 300) {
    await response.body?.cancel().catch(() => {})
    return "keep"
  }
  const html = await response.text()
  const finalUrl = response.url || raw
  if (obviousDead(finalUrl)) return "404"
  const title = html.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1] ?? ""
  const heading = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1]?.replace(/<[^>]+>/g, " ") ?? ""
  const sample = `${title} ${heading} ${html.slice(0, 4000)}`
  if (CHALLENGE.test(sample)) return "blocked"
  if (SOFT.test(`${title} ${heading}`) || /page not found|we couldn.?t find|no longer available/i.test(html.slice(0, 8000))) return "404"
  return "ok"
}

async function mapPool(items, limit, worker) {
  const out = new Map()
  let index = 0
  async function run() {
    while (index < items.length) {
      const current = items[index]
      index += 1
      out.set(current, await worker(current))
    }
  }
  await Promise.all(Array.from({ length: limit }, run))
  return out
}

function offerBlocks(source) {
  const blocks = []
  const start = source.indexOf("// offers:start")
  const end = source.indexOf("// offers:end")
  if (start < 0 || end < 0) return blocks
  const body = source.slice(start, end)
  const re = /\n {2}"([^"]+)": \{/g
  const marks = []
  let match
  while ((match = re.exec(body))) marks.push({ id: match[1], at: match.index })
  for (let i = 0; i < marks.length; i++) {
    const from = marks[i].at
    const to = i + 1 < marks.length ? marks[i + 1].at : body.length
    blocks.push({ id: marks[i].id, text: body.slice(from, to), from: start + from, to: start + to })
  }
  return blocks
}

const names = new Map()
try {
  const catalog = await loadCatalogParts()
  for (const part of catalog.values()) names.set(part.id, `${part.brand} ${part.model}`.trim())
} catch (error) {
  console.warn("catalog names unavailable", error.message)
}

const preset = await readFile(path.join(root, "src/data/presetRifles.ts"), "utf8")
for (const block of preset.split(/\n  \{/)) {
  const id = block.match(/id: "([^"]+)"/)?.[1]
  const brand = block.match(/brand: "([^"]+)"/)?.[1]
  const model = block.match(/model: "([^"]+)"/)?.[1]
  if (id && brand && model) names.set(id, `${brand} ${model}`)
}

const urls = new Set()
for (const file of FILES) {
  const text = await readFile(file, "utf8")
  for (const match of text.matchAll(/https?:\/\/[^"'\\\s)]+/g)) urls.add(match[0])
}
const direct = [...urls].filter((url) => !isSearch(url))
console.log(`unique urls ${urls.size}, direct product urls ${direct.length}`)

const verdicts = await mapPool(direct, 6, async (url) => {
  const verdict = await probe(url)
  return verdict
})
const counts = {}
for (const verdict of verdicts.values()) counts[verdict] = (counts[verdict] ?? 0) + 1
console.log(counts)

const dead = new Set([...verdicts.entries()].filter(([, verdict]) => verdict !== "ok").map(([url]) => url))
console.log("replace", dead.size)
for (const [url, verdict] of verdicts) {
  if (verdict !== "ok") console.log(verdict, url)
}

const offersPath = path.join(root, "src/data/offers.ts")
let offers = await readFile(offersPath, "utf8")
let offerEdits = 0
const blocks = offerBlocks(offers).reverse()
for (const block of blocks) {
  const found = [...block.text.matchAll(/https?:\/\/[^"\\]+/g)].map((match) => match[0])
  const bad = found.filter((url) => dead.has(url))
  if (!bad.length) continue
  const query = names.get(block.id) || block.id.replace(/-/g, " ")
  let next = block.text
  let buyMoved = false
  for (const url of bad) {
    let host = ""
    try {
      host = new URL(url).hostname
    } catch {
      host = ""
    }
    const replacement = searchFor(host, query)
    if (next.includes(`"buyUrl": "${url}"`)) buyMoved = true
    next = next.split(url).join(replacement)
  }
  if (buyMoved || bad.length === found.length) {
    next = next.replace(/"bestRetailer": "[^"]*"/, `"bestRetailer": "Primary Arms"`)
    next = next.replace(/"retailer": "[^"]*"/, `"retailer": "Primary Arms"`)
  }
  offers = offers.slice(0, block.from) + next + offers.slice(block.to)
  offerEdits += 1
}
await writeFile(offersPath, offers)

let otherEdits = 0
for (const file of FILES.slice(1)) {
  let text = await readFile(file, "utf8")
  const before = text
  if (file.endsWith("presetRifles.ts")) {
    text = text.replace(/brand: "([^"]+)",\n    model: "([^"]+)",[\s\S]*?buyUrl: "(https?:\/\/[^"]+)"/g, (full, brand, model, url) => {
      if (!dead.has(url)) return full
      let host = ""
      try {
        host = new URL(url).hostname
      } catch {
        host = ""
      }
      return full.replace(url, searchFor(host, `${brand} ${model}`))
    })
  } else {
    for (const url of dead) {
      if (!text.includes(url)) continue
      const query = url.split("/").filter(Boolean).pop()?.replace(/[-_+.]/g, " ").replace(/\.(html|htm|php|aspx)$/i, "") || "AR-15"
      let host = ""
      try {
        host = new URL(url).hostname
      } catch {
        host = ""
      }
      text = text.split(url).join(searchFor(host, query))
    }
  }
  if (text !== before) {
    await writeFile(file, text)
    otherEdits += 1
  }
}

console.log(`rewrote ${offerEdits} offers, touched ${otherEdits} other files`)
