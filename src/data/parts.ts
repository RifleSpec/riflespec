import { CAT } from "../categories"
import type { Part } from "../types"
import { PART_IMAGES } from "./part-images"

export const MOUNT = {
  socom: "SureFire SOCOM",
  keymo: "Dead Air KeyMo",
  planb: "Rearden / Plan B",
  asr: "SilencerCo ASR",
  huxwrx: "HUXWRX QD",
  yhm: "YHM sRx",
  hub: "HUB (1.375x24)",
  direct: "Direct Thread 1/2x28",
  plain: "Standard A2 / Non-QD",
} as const

const QD_SYSTEMS = new Set<string>([MOUNT.socom, MOUNT.keymo, MOUNT.planb, MOUNT.asr, MOUNT.huxwrx, MOUNT.yhm])

export function isQdMountSystem(system: string | null | undefined): boolean {
  return !!system && QD_SYSTEMS.has(system)
}

function blob(...values: Array<string | null | undefined>): string {
  return values.filter(Boolean).join(" ")
}

function detectSystem(text: string): string | null {
  if (/socom/i.test(text)) return MOUNT.socom
  if (/keymo/i.test(text)) return MOUNT.keymo
  if (/silencerco|\basr\b/i.test(text)) return MOUNT.asr
  if (/huxwrx/i.test(text)) return MOUNT.huxwrx
  if (/direct[\s-]*thread/i.test(text) && /1\/2\s*x\s*28|5\/8\s*x\s*24/i.test(text)) return MOUNT.direct
  if (/plan-b|plan b|cherry bomb|rearden|\batlas\b/i.test(text)) return MOUNT.planb
  if (/\byhm\b|phantom|\bsrx\b/i.test(text)) return MOUNT.yhm
  if (/\ba2\b|birdcage/i.test(text)) return MOUNT.plain
  return null
}

/** Fills mountSystem and hubCompatible from the specs already stored on the part. */
export function applyMountMetadata(part: Part): Part {
  const threaded = part.category === CAT.suppressor || part.category === CAT.muzzle || part.category === CAT.suppressorMount
  if (!threaded) return part

  const primary = blob(part.brand, part.model, part.thread_pitch)
  const notes = part.notes ?? ""
  const hub = part.category === CAT.suppressor && /hub|1\.375\s*x\s*24/i.test(blob(part.thread_pitch, notes))

  if (part.category === CAT.suppressor && hub) {
    return { ...part, hubCompatible: true, mountSystem: MOUNT.hub }
  }

  let mountSystem = detectSystem(primary) ?? detectSystem(notes)
  if (!mountSystem && part.category === CAT.muzzle) mountSystem = MOUNT.plain
  if (!mountSystem && (part.category === CAT.suppressor || part.category === CAT.suppressorMount)) {
    mountSystem = MOUNT.direct
  }
  if (part.category === CAT.suppressor) {
    return { ...part, hubCompatible: false, mountSystem: mountSystem ?? MOUNT.direct }
  }
  return { ...part, mountSystem: mountSystem ?? MOUNT.plain }
}

function searchUrl(query: string): string {
  return `https://www.primaryarms.com/search?q=${encodeURIComponent(query)}`
}

function listedPart(
  partId: string,
  category: string,
  brand: string,
  model: string,
  weightOz: number,
  price: number,
  msrp: number,
  mount: string,
  query: string,
  image: string | null = null,
): Part {
  return {
    part_id: partId,
    category,
    brand,
    model,
    platform: "AR-15",
    receiver_spec: mount,
    barrel_length_in: null,
    gas_length: null,
    gas_journal_in: null,
    handguard_length_in: null,
    thread_pitch: null,
    buffer_system: null,
    weight_oz: weightOz,
    lowest_price: price,
    msrp,
    retailer_name: "Primary Arms",
    retailer_url: searchUrl(query),
    price_updated_at: null,
    rating: null,
    review_count: null,
    image_url: image ?? PART_IMAGES[partId] ?? null,
    image,
    notes: mount,
  }
}

/** Foregrips and cleaning gear merged with the Parts table. Retailer links are search results. */
export const CATALOG_PARTS: Part[] = [
  listedPart("fg-mvg", CAT.foregrip, "Magpul", "MVG MOE Vertical Grip", 1.6, 21.95, 26.95, "M-LOK", "Magpul MVG MOE vertical grip M-LOK", "/parts/fg-mvg.jpg"),
  listedPart("fg-rvg", CAT.foregrip, "Magpul", "RVG Rail Vertical Grip", 2.9, 24.95, 34.95, "Picatinny", "Magpul RVG rail vertical grip", "/parts/fg-rvg.jpg"),
  listedPart("fg-afg", CAT.foregrip, "Magpul", "AFG-2 Angled Fore Grip", 2.2, 24.95, 34.95, "M-LOK", "Magpul AFG-2 angled fore grip M-LOK", "/parts/fg-afg.jpg"),
  listedPart("fg-bcm-vg", CAT.foregrip, "Bravo Company", "Gunfighter Vertical Grip Mod 3", 1.9, 19.95, 24.95, "M-LOK", "BCM Gunfighter vertical grip Mod 3 M-LOK", "/parts/fg-bcm-vg.jpg"),
  listedPart("fg-kag", CAT.foregrip, "Bravo Company", "KAG Kinesthetic Angled Grip", 1.7, 19.95, 24.95, "M-LOK", "BCM KAG angled grip M-LOK", "/parts/fg-kag.jpg"),
  listedPart("fg-handstop", CAT.foregrip, "Magpul", "M-LOK Hand Stop Kit", 1.2, 18.95, 24.95, "M-LOK", "Magpul M-LOK hand stop kit", "/parts/fg-handstop.jpg"),
  listedPart("fg-anchor", CAT.foregrip, "RailScales", "Anchor Handstop", 0.6, 35.95, 42, "M-LOK", "RailScales Anchor handstop M-LOK"),
  listedPart("fg-handbrake", CAT.foregrip, "Emissary Development", "Handbrake M-LOK Handstop", 1.4, 32, 36, "M-LOK", "Emissary Handbrake M-LOK", "/parts/fg-handbrake.jpg"),
  listedPart("fg-stub", CAT.foregrip, "TangoDown", "BGV-MK46K Stubby Vertical Foregrip", 2.4, 31, 39, "Picatinny", "TangoDown BGV-MK46K stubby vertical grip"),
  listedPart("fg-link", CAT.foregrip, "Strike Industries", "LINK Angled Foregrip", 2.1, 27.95, 34.95, "M-LOK", "Strike Industries LINK angled foregrip M-LOK"),
  listedPart("cl-boresnake", CAT.cleaning, "Hoppe's", "BoreSnake 5.56/.223", 1.5, 14.99, 17.99, "Bore snake", "Hoppe's BoreSnake 5.56", "/parts/cl-boresnake.jpg"),
  listedPart("cl-ripcord", CAT.cleaning, "Otis Technology", "Ripcord .223/5.56", 1.2, 16.99, 19.99, "Bore snake", "Otis Ripcord 223 5.56"),
  listedPart("cl-clp", CAT.cleaning, "Breakthrough Clean", "Battle Born CLP 4 oz", 6, 12.99, 15.95, "CLP", "Breakthrough Clean Battle Born CLP"),
  listedPart("cl-ewl", CAT.cleaning, "Slip 2000", "EWL Lubricant 4 oz", 6, 11.99, 14.95, "Lubricant", "Slip 2000 EWL 4oz", "/parts/cl-ewl.jpg"),
  listedPart("cl-gunboss", CAT.cleaning, "Real Avid", "Gun Boss AR-15 Cleaning Kit", 18, 34.99, 39.99, "Cleaning kit", "Real Avid Gun Boss AR-15 cleaning kit", "/parts/cl-gunboss.jpg"),
  listedPart("cl-otis-kit", CAT.cleaning, "Otis Technology", "Elite AR Cleaning Kit", 24, 49.99, 59.99, "Cleaning kit", "Otis Elite AR cleaning kit"),
  listedPart("cl-chamber", CAT.cleaning, "Dewey", "AR-15 Chamber Brush", 0.8, 8.99, 11.99, "Chamber brush", "Dewey AR-15 chamber brush"),
  listedPart("cl-picks", CAT.cleaning, "Real Avid", "Accu-Grip Picks", 1.5, 12.99, 14.99, "Picks", "Real Avid Accu-Grip picks"),
  listedPart("cl-mat", CAT.cleaning, "Real Avid", "Universal Smart Cleaning Mat", 28, 29.99, 34.99, "Cleaning mat", "Real Avid Universal Smart Mat"),
]
