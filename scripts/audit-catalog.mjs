/**
 * Catalog spec, photo, and product-link audit.
 *
 *   node scripts/audit-catalog.mjs
 *
 * Reads the Parts table plus local catalog ids. Fitment gaps that can be filled
 * from text already on the part are applied when the app loads (applySpecMetadata
 * and railInterfaces). This script does not invent product URLs.
 */
import { readFile, readdir, stat } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const SUPABASE_URL = "https://wqaeedcaryihtnlyeezg.supabase.co"
const SUPABASE_KEY = "sb_publishable_8A6dTVmKxDAU65Xi5wbN1A_nFLHO02f"
const headers = {
  apikey: SUPABASE_KEY,
  Authorization: `Bearer ${SUPABASE_KEY}`,
}
const browserHeaders = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
  Accept: "text/html,application/xhtml+xml",
}

const GAS = new Set(["pistol", "carbine", "mid-length", "midlength", "rifle"])
const JOURNALS = new Set([0.625, 0.75, 0.875])
const GROUP_SHOT = /all colors|color options|assorted|bundle|kit of|pack of|set of|lineup|collection|comparison|chart|swatch|multi-color|multi color/i
const CALIBER = /5\.56|\.223|223|300\s*blk|\.300|7\.62|9\s*mm|\.308|6\.5/i
const RAIL = /m[\s-]?lok|picatinny|\b1913\b|key[\s-]?mod|sling stud|swivel stud/i
const MOUNT = /keymo|plan[-\s]?b|rearden|socom|\basr\b|huxwrx|phantom|direct[\s-]?thread|\bhub\b|1\.375/i

const response = await fetch(`${SUPABASE_URL}/rest/v1/Parts?select=*`, { headers })
if (!response.ok) throw new Error(`Parts table ${response.status}`)
const remote = await response.json()

const partsSource = await readFile(path.join(root, "src", "data", "parts.ts"), "utf8")
const factorySource = await readFile(path.join(root, "src", "data", "factoryParts.ts"), "utf8")
const retailerUrls = new Map()
const retailerBlock = partsSource.match(/export const RETAILER_URLS[\s\S]*?\n\}/)?.[0] ?? ""
for (const match of retailerBlock.matchAll(/"([^"]+)": "(https?:[^"]+)"/g)) retailerUrls.set(match[1], match[2])

const imageMap = new Map()
for (const match of partsSource.matchAll(/"([^"]+)": "(\/parts\/[^"]+)"/g)) imageMap.set(match[1], match[2])

const localIds = new Set()
for (const match of partsSource.matchAll(/listedPart\(\s*"([^"]+)"/g)) localIds.add(match[1])
for (const match of factorySource.matchAll(/partId:\s*"([^"]+)"/g)) localIds.add(match[1])
const remoteIds = new Set(remote.map((part) => part.part_id))
for (const id of remoteIds) localIds.delete(id)

const files = await readdir(path.join(root, "public", "parts")).catch(() => [])
const fileById = new Map()
for (const name of files) {
  const id = name.replace(/\.(png|jpe?g|webp)$/i, "")
  fileById.set(id, name)
}

const flags = []
const fixes = []
function flag(part, field, detail) {
  flags.push({ id: part.part_id, category: part.category, field, detail })
}

let tubeFixes = 0
let bufferFixes = 0
let weightFixes = 0
let railFixes = 0

for (const part of remote) {
  const text = `${part.model ?? ""} ${part.notes ?? ""} ${part.receiver_spec ?? ""}`
  if (!(Number(part.weight_oz) > 0)) {
    if (part.category === "Cleaning" && /^cln-/.test(part.part_id)) {
      weightFixes += 1
      fixes.push(`${part.part_id} weight filled at load`)
    } else flag(part, "weight_oz", "weight must be greater than 0")
  }
  if (!(Number(part.lowest_price) >= 0)) flag(part, "price", "lowest_price must be >= 0")

  if (part.category === "Barrel") {
    if (!(Number(part.barrel_length_in) > 0)) flag(part, "lengthIn", "barrel_length_in missing")
    if (!GAS.has(String(part.gas_length ?? "").toLowerCase().replace(/\s+/g, ""))) {
      if (!/pistol|carbine|mid-length|rifle/i.test(part.gas_length ?? "")) flag(part, "gasSystemLength", part.gas_length || "missing")
    }
    const journal = Number(part.gas_journal_in)
    if (!JOURNALS.has(journal)) flag(part, "gasBlockJournal", String(part.gas_journal_in))
    if (!/1\/2\s*x\s*28|5\/8\s*x\s*24/i.test(part.thread_pitch ?? "")) flag(part, "threadPitch", part.thread_pitch || "missing")
    if (!CALIBER.test(text)) flag(part, "caliber", "model and notes do not name a caliber")
  }

  if (part.category === "Gas Block") {
    const journal = Number(part.gas_journal_in)
    if (!JOURNALS.has(journal)) flag(part, "gasBlockJournal", String(part.gas_journal_in))
  }
  if (part.category === "Gas Tube" && !/pistol|carbine|mid-length|rifle/i.test(part.gas_length ?? "")) {
    flag(part, "gasSystemLength", part.gas_length || "missing")
  }

  if (part.category === "Handguard / Rail") {
    if (!(Number(part.handguard_length_in) > 0)) flag(part, "lengthIn", "handguard_length_in missing")
    if (!/m[\s-]?lok|picatinny|key[\s-]?mod|quad/i.test(text)) flag(part, "mountInterface", "no M-LOK, Picatinny, or KeyMod")
  }

  if (["Weapon Light", "Bipod", "Rail Accessory", "Foregrip"].includes(part.category)) {
    const needsAdapter = /requires\b/i.test(part.notes ?? "") && /adapter|sling stud/i.test(part.notes ?? "")
    if (needsAdapter && !/m[\s-]?lok|picatinny/i.test(part.model ?? "")) {
      railFixes += 1
      fixes.push(`${part.part_id} mount limited to sling-stud / direct mount`)
    } else if (!RAIL.test(text)) flag(part, "mountInterface", "no explicit rail interface")
  }

  if (part.category === "Muzzle Device" || part.category === "Suppressor" || part.category === "Suppressor Mount") {
    const pitch = part.thread_pitch ?? ""
    if (!/1\/2\s*x\s*28|5\/8\s*x\s*24/i.test(pitch) && !MOUNT.test(`${pitch} ${text}`)) {
      flag(part, "threadPitch", pitch || "missing")
    }
    const thread556 = /1\/2\s*x\s*28/i.test(part.thread_pitch ?? "")
    if ((part.category === "Muzzle Device" || part.category === "Suppressor") && !CALIBER.test(text) && !thread556) {
      flag(part, "boreCaliber", "model and notes do not name a bore")
    }
    if ((part.category === "Suppressor" || part.category === "Suppressor Mount") && !MOUNT.test(`${pitch} ${text}`)) {
      flag(part, "suppressorMountSystem", pitch || "missing")
    }
  }

  if (part.category === "Stock / Brace" || part.category === "Buffer Tube") {
    if (!part.buffer_system) flag(part, "bufferTubeType", "buffer_system missing")
    else if (/^rifle$/i.test(part.buffer_system)) {
      /* A2 rifle extension. Diameter is not the Mil-Spec versus Commercial carbine split. */
    } else if (/mil[-\s]?spec|commercial/i.test(text)) {
      tubeFixes += 1
      fixes.push(`${part.part_id} tubeType set from ${/commercial/i.test(text) ? "Commercial" : "Mil-Spec"} text`)
    } else if (!/brace|pistol/i.test(text)) flag(part, "bufferTubeType", "no Mil-Spec or Commercial diameter")
  }

  if (part.category === "Buffer & Spring") {
    if (!part.buffer_system) flag(part, "bufferWeight", "buffer_system missing")
    else if (/a5h2|\bh3\b|\bh2\b|\bh1\b|carbine/i.test(text)) {
      bufferFixes += 1
      fixes.push(`${part.part_id} buffer weight read from the model`)
    }
  }
}

const factoryParts = await loadFactoryParts()
for (const part of factoryParts) {
  if (!localIds.has(part.part_id) && !remoteIds.has(part.part_id)) localIds.add(part.part_id)
  if (!part.retailer_url || /\/search(?:\?|$)/i.test(part.retailer_url)) {
    flags.push({
      id: part.part_id,
      category: part.category,
      field: "retailerUrl",
      detail: "factory part is missing a product page",
    })
  }
}

const photoIds = new Set([...remoteIds, ...localIds])
let withPhoto = 0
const multiItem = []
const oddAspect = []
for (const id of photoIds) {
  const file = fileById.get(id)
  if (file || imageMap.has(id)) withPhoto += 1
  if (!file) continue
  if (GROUP_SHOT.test(file)) multiItem.push(id)
  const full = path.join(root, "public", "parts", file)
  const info = await stat(full)
  if (info.size < 3000) oddAspect.push(`${id} tiny file`)
  const bytes = await readFile(full)
  const size = imageSize(bytes)
  if (!size) continue
  const ratio = size.width / size.height
  if (ratio < 0.65 || ratio > 2.4) oddAspect.push(`${id} ${size.width}x${size.height}`)
}

const linkResults = await mapPool([...remote, ...factoryParts.filter((part) => !remoteIds.has(part.part_id))], 6, checkLink)
const dead = linkResults.filter((item) => item.state === "dead")
const blocked = linkResults.filter((item) => item.state === "blocked")
const verified = linkResults.filter((item) => item.state === "ok")
const replaced = linkResults.filter((item) => item.replaced && item.state !== "dead")

console.log("\nRifleSpec catalog audit")
console.log(`parts ${remote.length} remote + ${localIds.size} local-only`)
console.log(`spec flags ${flags.length}`)
console.log(`runtime fixes: cleaning weights ${weightFixes}, tube diameter ${tubeFixes}, buffer weight ${bufferFixes}, rail interface ${railFixes}`)
console.log(`image coverage ${withPhoto}/${photoIds.size}`)
console.log(`multi-item filenames ${multiItem.length}; odd aspect or tiny files ${oddAspect.length}; replaced 0`)
console.log(`product links verified ${verified.length}, blocked by the retailer ${blocked.length}, dead ${dead.length}, replaced ${replaced.length}`)

if (flags.length) {
  console.log("\nSpec flags")
  for (const item of flags) console.log(`${item.id}  ${item.field}  ${item.detail}`)
}
if (multiItem.length || oddAspect.length) {
  console.log("\nPhoto flags")
  for (const item of [...multiItem, ...oddAspect]) console.log(item)
}
if (dead.length) {
  console.log("\nDead links")
  for (const item of dead) console.log(`${item.id}  ${item.status}  ${item.url}`)
}
if (blocked.length) {
  console.log(`\nRetailer blocked the checker (${blocked.length}). Those URLs were left unchanged.`)
}

async function loadFactoryParts() {
  const { createServer } = await import("vite")
  const server = await createServer({ server: { middlewareMode: true }, appType: "custom", logLevel: "error" })
  try {
    const mod = await server.ssrLoadModule("/src/data/factoryParts.ts")
    return mod.FACTORY_PARTS
  } finally {
    await server.close()
  }
}

function imageSize(bytes) {
  if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes.length > 24) {
    return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) }
  }
  if (bytes[0] === 0xff && bytes[1] === 0xd8) {
    let offset = 2
    while (offset + 9 < bytes.length) {
      if (bytes[offset] !== 0xff) break
      const marker = bytes[offset + 1]
      const size = bytes.readUInt16BE(offset + 2)
      if (marker >= 0xc0 && marker <= 0xc2) {
        return { height: bytes.readUInt16BE(offset + 5), width: bytes.readUInt16BE(offset + 7) }
      }
      if (size < 2) break
      offset += 2 + size
    }
  }
  if (bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP" && bytes.toString("ascii", 12, 16) === "VP8X") {
    return {
      width: 1 + bytes.readUIntLE(24, 3),
      height: 1 + bytes.readUIntLE(27, 3),
    }
  }
  return null
}

async function checkLink(part) {
  const replacement = retailerUrls.get(part.part_id)
  const url = replacement || part.retailer_url
  const replaced = Boolean(replacement)
  if (!url) return { id: part.part_id, state: "dead", status: "missing", url: "", replaced }
  try {
    let result = await request(url, "HEAD")
    if (result.status === 405 || result.status === 403 || result.status === 501) result = await request(url, "GET")
    const finalPath = new URL(result.finalUrl || url).pathname
    const home = finalPath === "/" || finalPath === ""
    if ([404, 410].includes(result.status) || result.status >= 500 || home) {
      return { id: part.part_id, state: "dead", status: home ? "homepage" : result.status, url, replaced }
    }
    if (result.status === 401 || result.status === 403 || result.status === 429) {
      return { id: part.part_id, state: "blocked", status: result.status, url, replaced }
    }
    if (result.status >= 200 && result.status < 400) return { id: part.part_id, state: "ok", status: result.status, url, replaced }
    return { id: part.part_id, state: "dead", status: result.status, url, replaced }
  } catch {
    return { id: part.part_id, state: "dead", status: "network", url, replaced }
  }
}

async function request(url, method) {
  const response = await fetch(url, {
    method,
    headers: browserHeaders,
    redirect: "follow",
    signal: AbortSignal.timeout(12000),
  })
  await response.body?.cancel().catch(() => {})
  return { status: response.status, finalUrl: response.url }
}

async function mapPool(items, limit, worker) {
  const results = new Array(items.length)
  let index = 0
  async function run() {
    while (index < items.length) {
      const current = index
      index += 1
      results[current] = await worker(items[current])
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, () => run()))
  return results
}
