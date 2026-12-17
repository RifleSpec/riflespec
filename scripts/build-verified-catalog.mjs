import { readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import { root } from "./catalog-pages.mjs"

const note = await readFile(path.join(root, "scripts/verified-note.txt"), "utf8")

const SECTIONS = [
  ["Lower Receivers", "Lower Receiver"],
  ["Upper", "Upper Receiver"],
  ["Barrel", "Barrel"],
  ["Gas Block", "Gas Block"],
  ["Gas tube", "Gas Tube"],
  ["Handguard/rail", "Handguard / Rail"],
  ["Muzzle device", "Muzzle Device"],
  ["BCG", "Bolt Carrier Group (BCG)"],
  ["Charging handle", "Charging Handle"],
  ["LPK", "Lower Parts Kit (LPK)"],
  ["Trigger", "Trigger"],
  ["Pistol Grip", "Pistol Grip"],
  ["Buffer tube", "Buffer Tube"],
  ["Buffer & Spring", "Buffer & Spring"],
  ["Stock & Brace", "Stock / Brace"],
  ["Optic", "Optic"],
  ["Optic Mount", "Optic Mount"],
  ["iron Sights", "Iron Sights"],
  ["Supressors", "Suppressor"],
  ["Suppressor mount", "Suppressor Mount"],
  ["Foregrip", "Foregrip"],
  ["Bipod", "Bipod"],
  ["Weapon light", "Weapon Light"],
  ["magazine", "Magazine"],
  ["Rail accessory", "Rail Accessory"],
  ["Sling", "Sling"],
  ["Sling hardware", "Sling Hardware"],
  ["Cleaning", "Cleaning"],
]

const BRANDS = [
  "American Defense Manufacturing",
  "Ballistic Advantage",
  "Battle Arms Development",
  "Blue Force Gear",
  "Breakthrough Clean",
  "Bravo Company",
  "Breek Arms",
  "Daniel Defense",
  "Faxon Firearms",
  "Forward Controls Design",
  "Geissele Automatics",
  "Geissele",
  "Hodge Defense",
  "JP Enterprises",
  "KAK Industry",
  "KE Arms",
  "KNS Precision",
  "Lancer Systems",
  "LMT Defense",
  "Midwest Industries",
  "Mission First Tactical",
  "Next Level Armament",
  "Primary Weapons Systems",
  "Sharps Bros.",
  "SIG SAUER",
  "Slate Black Industries",
  "Sons of Liberty Gun Works",
  "Superlative Arms",
  "Swampfox Optics",
  "Timber Creek",
  "TriggerTech",
  "Troy Industries",
  "Ultradyne USA",
  "Uncle Mike's",
  "Viking Tactics",
  "VLTOR Weapon Systems",
  "Wilson Combat",
  "WMD Guns",
  "Aero Precision",
  "Alex Pro Firearms",
  "ALG Defense",
  "Area 419",
  "Armaspec",
  "B5 Systems",
  "Brownells",
  "Criterion",
  "Dead Air",
  "DPMS Firearms",
  "EOTech",
  "Ergo Grip",
  "Fortis",
  "Harris",
  "Holosun",
  "Hoppe's",
  "HUXWRX",
  "Luth-AR",
  "Magpul",
  "ProMag",
  "Radian Weapons",
  "Real Avid",
  "Rearden Mfg",
  "SilencerCo",
  "Streamlight",
  "SureFire",
  "Toolcraft",
  "Trijicon",
  "Vortex",
  "Weaver",
  "Aimpoint",
  "Accu-Tac",
  "Allen",
  "CMC Triggers",
  "GG&G",
  "Radian",
  "Ruger",
  "Samson",
  "Shrewd",
  "YHM",
  "A3 Industries",
  "BCMGUNFIGHTER",
  "BCM",
  "CMC",
  "PSA",
].sort((a, b) => b.length - a.length)

function retailer(url) {
  const host = new URL(url).hostname.replace(/^www\./, "")
  if (host.includes("brownells")) return "Brownells"
  if (host.includes("palmettostatearmory")) return "Palmetto State Armory"
  return host
}

function splitBrand(name) {
  const found = BRANDS.find((brand) => name.toLowerCase().startsWith(brand.toLowerCase()))
  if (!found) return { brand: name.split(/\s+/)[0], model: name, unmatched: true }
  const model = name.slice(found.length).replace(/^[\s,:-]+/, "")
  const brand = found === "BCM" || found === "BCMGUNFIGHTER" ? "Bravo Company" : found
  return { brand, model: model || name, unmatched: false }
}

function money(token) {
  return Number(token.replace(/[$,]/g, ""))
}

function parsePrice(raw) {
  const match = raw.match(/\$[\d,]+(?:\.\d{2})?(?:\s*-\s*\$[\d,]+(?:\.\d{2})?)?/)
  if (!match) return { price: null, label: null, rest: raw }
  const label = match[0].replace(/\s+/g, " ")
  const rest = `${raw.slice(0, match.index)} ${raw.slice(match.index + match[0].length)}`
  if (label.includes("-")) return { price: null, label, rest }
  return { price: money(label), label: null, rest }
}

function inches(name) {
  const found = [...name.matchAll(/(\d+(?:\.\d+)?)\s*(?:"|″|”)/g)].map((match) => Number(match[1]))
  return [...new Set(found)]
}

function gasLength(name) {
  if (/pistol[-\s]?length/i.test(name)) return "Pistol"
  if (/carbine[-\s]?length/i.test(name)) return "Carbine"
  if (/mid[-\s]?length/i.test(name)) return "Mid-Length"
  if (/rifle[-\s]?length/i.test(name)) return "Rifle"
  return null
}

function journal(name) {
  const match = name.match(/\.(750|625|936|875)\b/)
  return match ? Number(`0.${match[1]}`) : null
}

function thread(name) {
  const mixed = name.match(/1-3\/8\s*x\s*24|1\.375\s*"?\s*-\s*24/i)
  if (mixed) return "1.375x24"
  const match = name.match(/(\d\/\d+)\s*[x-]\s*(\d+)/i)
  return match ? `${match[1]}x${match[2]}` : null
}

function rail(name) {
  const mlok = /m[\s-]?lok/i.test(name)
  const pic = /picatinny|\b1913\b/i.test(name)
  if (mlok && pic) return "M-LOK / Picatinny"
  if (mlok) return "M-LOK"
  if (pic) return "Picatinny (1913)"
  return null
}

function tube(name) {
  if (/mil[-\s]?spec/i.test(name)) return "Mil-Spec"
  if (/commercial/i.test(name)) return "Commercial"
  return null
}

function isPremade(name) {
  return /complete\s+(stealth\s+)?lower(?!\s+parts)|complete\s+moe|complete\s+lower\s+receiver|complete\s+upper|upper\s+w\/\s*bcg|upper\s+with\s+bcg|p&w\s+upper|lower\s+build\s+kit|bcg\s*&\s*psa\s+charging\s+handle|barrel\s+assembly\s+kits/i.test(name)
}

function specsFor(category, name) {
  const missing = []
  const confirmed = []
  const part = {
    barrel_length_in: null,
    gas_length: null,
    gas_journal_in: null,
    handguard_length_in: null,
    thread_pitch: null,
    buffer_system: null,
    bufferWeight: null,
    tubeType: null,
    railMount: null,
    mountSystem: null,
    hubCompatible: null,
    receiver_spec: null,
    weight_oz: null,
  }
  const lengths = inches(name)
  const gas = gasLength(name)
  const pitch = thread(name)
  const mount = rail(name)

  if (/forged/i.test(name)) confirmed.push("Forged")
  if (/billet/i.test(name)) confirmed.push("Billet")
  if (/stripped/i.test(name)) confirmed.push("Stripped")
  if (/ambidextrous|\bambi\b/i.test(name)) confirmed.push("Ambidextrous")
  if (/nitride/i.test(name)) confirmed.push("Nitride")
  if (/phosphate/i.test(name)) confirmed.push("Phosphate")
  if (/anodized/i.test(name)) confirmed.push("Anodized")
  if (/chrome[-\s]?lined/i.test(name)) confirmed.push("Chrome-lined")
  if (/nickel boron/i.test(name)) confirmed.push("Nickel boron")
  if (/5\.56/.test(name)) confirmed.push("5.56")
  if (/\.223\s*wylde/i.test(name)) confirmed.push(".223 Wylde")
  if (/1\s*:\s*7|1\s*\/\s*7/.test(name)) confirmed.push("1:7 twist")

  if (category === "Barrel") {
    if (lengths.length === 1) part.barrel_length_in = lengths[0]
    else missing.push("barrel length")
    part.gas_length = gas
    if (!gas) missing.push("gas length")
    if (!part.thread_pitch) missing.push("thread pitch")
    missing.push("gas journal")
  }
  if (category === "Gas Block") {
    part.gas_journal_in = journal(name)
    if (part.gas_journal_in == null) missing.push("journal")
    if (/adjustable/i.test(name)) confirmed.push("Adjustable")
    if (/clamp-on/i.test(name)) confirmed.push("Clamp-on")
    if (/set screw/i.test(name)) confirmed.push("Set screw")
    if (/titanium/i.test(name)) confirmed.push("Titanium")
    if (/4140/.test(name)) confirmed.push("4140")
    if (/steel/i.test(name)) confirmed.push("Steel")
  }
  if (category === "Gas Tube") {
    part.gas_length = gas
    if (!gas) missing.push("gas length")
  }
  if (category === "Handguard / Rail") {
    part.railMount = mount
    if (!mount) missing.push("attachment")
    if (lengths.length === 1 && !/mod\)\s*4/i.test(name)) part.handguard_length_in = lengths[0]
    else missing.push("handguard length")
    if (/free[-\s]?float/i.test(name)) confirmed.push("Free-float")
    if (/drop-in/i.test(name)) confirmed.push("Drop-in")
    if (/rifle-length/i.test(name) && /sku=100061562/i.test(name) === false) {
      /* length stays unverified when the name gives no inch figure */
    }
  }
  if (category === "Muzzle Device" || category === "Suppressor Mount") {
    part.thread_pitch = pitch
    if (!pitch) missing.push("thread")
    if (mount) part.railMount = mount
  }
  if (category === "Lower Receiver") {
    if (!/stripped|complete/i.test(name)) missing.push("stripped vs complete")
    if (!/forged|billet/i.test(name)) missing.push("material")
    missing.push("caliber")
  }
  if (category === "Upper Receiver") {
    if (!/stripped|assembled|complete/i.test(name)) missing.push("stripped vs assembled")
    if (!/billet|forged/i.test(name)) missing.push("material")
  }
  if (category === "Buffer Tube") {
    part.tubeType = tube(name)
    if (!part.tubeType) missing.push("tube diameter")
    const positions = name.match(/(\d+)\s*-?\s*position/i)
    if (positions) confirmed.push(`${positions[1]}-position`)
    else missing.push("positions")
    if (/\bA5\b/.test(name)) part.buffer_system = "A5"
  }
  if (category === "Buffer & Spring") {
    const ounce = name.match(/(\d+(?:\.\d+)?)\s*oz/i)
    if (ounce) part.weight_oz = Number(ounce[1])
    if (/\bH1\b/i.test(name) && !/\bH2\b/i.test(name)) part.bufferWeight = "H1"
    else if (/\bH2\b/i.test(name) && !/\bH1\b/i.test(name)) part.bufferWeight = "H2"
    else if (/\bH3\b/i.test(name) && !/\bH1\b/i.test(name)) part.bufferWeight = "H3"
    else if (/\bH\b/.test(name) && /buffer/i.test(name) && !/H1|H2|H3/i.test(name)) part.bufferWeight = "H"
    else if (/carbine buffer/i.test(name)) part.bufferWeight = "Carbine"
    else missing.push("buffer weight")
    if (/spring/i.test(name)) confirmed.push("Includes spring")
  }
  if (category === "Stock / Brace") {
    part.tubeType = tube(name)
    if (!part.tubeType && !/adapter/i.test(name)) missing.push("tube diameter")
    if (/adapter/i.test(name)) confirmed.push("Adapter")
    part.railMount = mount
  }
  if (category === "Optic Mount") {
    const mm = name.match(/\b(30|35)\s*mm\b/i)
    const oneInch = /1\s*"/.test(name)
    if (mm) confirmed.push(`${mm[1]}mm tube`)
    if (oneInch) confirmed.push('1" tube')
    if (!mm && !oneInch) missing.push("ring size")
    const height = name.match(/(\d+\.\d+)\s*"/)
    if (height) confirmed.push(`${height[1]} in height`)
    else missing.push("height")
    if (/cantilever/i.test(name)) confirmed.push("Cantilever")
    if (mount) part.railMount = mount
    else missing.push("rail interface")
  }
  if (category === "Optic") {
    if (/1\s*-\s*8\s*x\s*24/i.test(name)) confirmed.push("1-8x24")
    if (/1\s*-\s*6\s*x\s*24/i.test(name)) confirmed.push("1-6x24")
    if (/2\s*moa/i.test(name)) confirmed.push("2 MOA")
    if (/holographic/i.test(name)) confirmed.push("Holographic")
    if (/red dot|reflex/i.test(name)) confirmed.push("Red dot")
    if (/lpvo/i.test(name)) confirmed.push("LPVO")
    if (!/moa|holographic|red dot|reflex|lpvo|\dx/i.test(name)) missing.push("optic type")
  }
  if (category === "Iron Sights") {
    if (/front\s*&\s*rear|sight set/i.test(name)) confirmed.push("Front and rear set")
    if (/offset/i.test(name)) confirmed.push("Offset")
    if (/fixed/i.test(name)) confirmed.push("Fixed")
    if (/flip-up|folding/i.test(name)) confirmed.push("Folding")
    if (!mount) missing.push("rail interface")
  }
  if (category === "Magazine") {
    if (/\b30\s*rd\b/i.test(name)) confirmed.push("30rd")
    else if (/\b20\s*rd\b/i.test(name)) confirmed.push("20rd")
    else missing.push("capacity")
    if (/5\.56|\.223/.test(name)) confirmed.push("5.56/.223")
    else missing.push("caliber")
  }
  if (category === "Foregrip" || category === "Bipod" || category === "Rail Accessory" || category === "Weapon Light" || category === "Sling Hardware") {
    part.railMount = mount
    if (!mount) missing.push("attachment")
  }
  if (category === "Suppressor") {
    if (/556|5\.56/i.test(name)) confirmed.push("5.56")
    if (/7\.62/.test(name)) confirmed.push("7.62")
    if (!/556|5\.56|7\.62/.test(name)) missing.push("caliber")
    if (/srx/i.test(name)) part.mountSystem = "YHM sRx"
    else if (/socom|fast-attach/i.test(name)) part.mountSystem = "SureFire SOCOM"
    else missing.push("mount system")
    if (/1\/2\s*x\s*28/i.test(name)) confirmed.push("Includes 1/2x28 device")
  }
  if (category === "Suppressor Mount") {
    if (/keymo/i.test(name)) part.mountSystem = "Dead Air KeyMo"
    else if (/plan\s*b|atlas/i.test(name)) part.mountSystem = "Rearden / Plan B"
    else if (/fast-attach|socom/i.test(name)) part.mountSystem = "SureFire SOCOM"
    else missing.push("mount system")
    if (/\bhub\b|1\.375/i.test(name)) part.hubCompatible = true
  }
  if (category === "Pistol Grip" || category === "Charging Handle" || category === "Bolt Carrier Group (BCG)" || category === "Trigger" || category === "Lower Parts Kit (LPK)" || category === "Sling" || category === "Cleaning") {
    /* weight is the open dimension */
  }
    if (part.hubCompatible == null) delete part.hubCompatible
    if (part.weight_oz == null) missing.push("weight")
  const unique = [...new Set(missing)]
  const noteBits = [...confirmed]
  if (part.railMount) noteBits.push(part.railMount)
  if (unique.length) noteBits.push(`NEEDS_VERIFY: ${unique.join(", ")}`)
  part.receiver_spec = confirmed.filter((item) => /stripped|forged|billet|ambidextrous|mil-spec/i.test(item)).slice(0, 2).join(", ") || null
  return { part, notes: noteBits.join(". ") }
}

const headerRe = new RegExp(`^(${SECTIONS.map(([name]) => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\s*:\\s*`, "gim")
const chunks = []
let match
const indexes = []
while ((match = headerRe.exec(note))) indexes.push({ name: match[1], at: match.index, header: match[0] })
for (let i = 0; i < indexes.length; i++) {
  const start = indexes[i].at + indexes[i].header.length
  const end = i + 1 < indexes.length ? indexes[i + 1].at : note.length
  chunks.push({ name: indexes[i].name, body: note.slice(start, end) })
}

const categoryOf = new Map(SECTIONS)
const parts = []
const dupes = []
const unmatched = []
const seen = new Set()
for (const chunk of chunks) {
  const category = categoryOf.get(chunk.name)
  const urlRe = /https?:\/\/[^\s)]+/g
  let urlMatch
  let last = 0
  const found = []
  while ((urlMatch = urlRe.exec(chunk.body))) {
    found.push({ preamble: chunk.body.slice(last, urlMatch.index), url: urlMatch[0] })
    last = urlMatch.index + urlMatch[0].length
  }
  for (const row of found) {
    const priced = parsePrice(row.preamble)
    const name = priced.rest.replace(/\|/g, " ").replace(/\s+/g, " ").trim()
    if (!name || /shim set/i.test(name)) continue
    const key = `${name} ${row.url}`
    if (seen.has(key)) {
      dupes.push(name)
      continue
    }
    seen.add(key)
    const split = splitBrand(name)
    if (split.unmatched) unmatched.push(name)
    const spec = specsFor(category, name)
    if (!/AR-?15|M16|\bM4\b|AR15/i.test(name)) {
      spec.notes = spec.notes ? `${spec.notes}. NEEDS_VERIFY: platform` : "NEEDS_VERIFY: platform"
    }
    if (category === "Handguard / Rail" && /rifle-length/i.test(name) && row.url.includes("sku=100061562")) {
      spec.part.handguard_length_in = null
      spec.notes = spec.notes.replace("NEEDS_VERIFY: handguard length", "NEEDS_VERIFY: handguard length (URL sku 100061562 is the Mid-Length page)")
    }
    parts.push({
      part_id: "",
      category,
      brand: split.brand,
      model: split.model,
      platform: /AR-?15|M16|M4|AR15/i.test(name) ? "AR-15" : null,
      ...spec.part,
      lowest_price: priced.price,
      priceLabel: priced.label,
      msrp: null,
      retailer_name: retailer(row.url),
      retailer_url: row.url,
      buyUrl: row.url,
      price: priced.price,
      bestRetailer: retailer(row.url),
      inStock: null,
      notes: spec.notes,
      excludeFromBuilder: isPremade(name),
      rating: null,
      review_count: null,
      image_url: null,
      image: null,
      price_updated_at: null,
    })
  }
}

const counts = new Map()
parts.forEach((part, index) => {
  const n = (counts.get(part.category) ?? 0) + 1
  counts.set(part.category, n)
  part.part_id = `cat-${String(index + 1).padStart(3, "0")}`
})

const body = parts.map((part) => `  ${JSON.stringify(part)}`).join(",\n")
const file = `import type { Part } from "../types"

/** Built from scripts/verified-note.txt. URLs and prices are copied from that note. */
export const VERIFIED_PARTS: Part[] = [
${body},
]
`
await writeFile(path.join(root, "src/data/verifiedCatalog.ts"), file)
const byCat = [...counts.entries()]
console.log("parts", parts.length)
console.log("excluded", parts.filter((part) => part.excludeFromBuilder).map((part) => part.brand + " " + part.model).join("\n"))
console.log("dupes", dupes.join(" | "))
console.log("unmatched", unmatched.join(" | "))
console.log("blank", parts.filter((part) => part.lowest_price == null && !part.priceLabel).length)
console.log("ranges", parts.filter((part) => part.priceLabel).length)
console.log(byCat.map(([cat, n]) => `${n} ${cat}`).join("\n"))
