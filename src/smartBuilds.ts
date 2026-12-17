import { CAT } from "./categories"
import { checkCompatibility, isCompleteLower, isCompleteUpper } from "./compatibility"
import { partWeightOz } from "./format"
import type { Build, Loadout, Part } from "./types"
import { partStreetPrice, percentOffMsrp } from "./utils/links"

/** Slots a one-click rifle fills. Gas and buffer pieces are included so those fitment rules can actually match. */
const SMART_SLOTS = [
  CAT.lower,
  CAT.upper,
  CAT.barrel,
  CAT.gasBlock,
  CAT.gasTube,
  CAT.handguard,
  CAT.muzzle,
  CAT.bcg,
  CAT.charging,
  CAT.trigger,
  CAT.grip,
  CAT.bufferTube,
  CAT.buffer,
  CAT.stock,
  CAT.optic,
  CAT.opticMount,
]

const CLEARANCE_WARNINGS = new Set(["handguard-length", "gas-block-exposed"])

export type SmartGoal = "deal" | "budget" | "lightest" | "rated"

export function isBuyable(part: Part): boolean {
  return part.isOemStock !== true && part.oemOnly !== true && part.excludeFromBuilder !== true
}

/** Raw discount used to rank deals. Null unless the card would show MSRP and a percent off. */
export function discountRatio(part: Part): number | null {
  if (percentOffMsrp(part) == null) return null
  const price = partStreetPrice(part)
  const msrp = part.msrp
  if (price == null || msrp == null || msrp <= price) return null
  return (msrp - price) / msrp
}

export function bestDealId(parts: Part[]): string | null {
  let best: { id: string; ratio: number; price: number } | null = null
  for (const part of parts) {
    if (!isBuyable(part)) continue
    const ratio = discountRatio(part)
    if (ratio == null) continue
    const price = partStreetPrice(part) ?? Number.POSITIVE_INFINITY
    if (!best || ratio > best.ratio || (ratio === best.ratio && price < best.price)) {
      best = { id: part.part_id, ratio, price }
    }
  }
  return best?.id ?? null
}

export function generateSmartBuild(parts: Part[], goal: SmartGoal, options?: { slots?: string[]; allow?: (part: Part) => boolean }): Build {
  const slots = options?.slots ?? SMART_SLOTS
  const allow = options?.allow
  const byCategory = new Map<string, Part[]>()
  for (const part of parts) {
    if (!isBuyable(part)) continue
    if (allow && !allow(part)) continue
    const list = byCategory.get(part.category) ?? []
    list.push(part)
    byCategory.set(part.category, list)
  }

  const loadout: Loadout = {}
  const build: Build = {}
  for (const category of slots) {
    const ranked = rankCategory(byCategory.get(category) ?? [], goal)
    for (const part of ranked) {
      if (!fits(part, loadout)) continue
      loadout[category] = { part, owned: false }
      build[category] = { partId: part.part_id, owned: false }
      break
    }
  }
  return build
}

export function buildSavings(parts: Part[], build: Build): number {
  const byId = new Map(parts.map((part) => [part.part_id, part]))
  let saved = 0
  for (const slot of Object.values(build)) {
    if (!slot) continue
    const part = byId.get(slot.partId)
    if (!part) continue
    const price = partStreetPrice(part)
    const msrp = part.msrp
    if (price == null || msrp == null || msrp <= price) continue
    saved += msrp - price
  }
  return saved
}

export function buildPrice(parts: Part[], build: Build): number {
  const byId = new Map(parts.map((part) => [part.part_id, part]))
  let total = 0
  for (const slot of Object.values(build)) {
    if (!slot) continue
    const part = byId.get(slot.partId)
    if (!part) continue
    total += partStreetPrice(part) ?? 0
  }
  return total
}

export function buildWeightOz(parts: Part[], build: Build): number {
  const byId = new Map(parts.map((part) => [part.part_id, part]))
  let weight = 0
  for (const slot of Object.values(build)) {
    if (!slot) continue
    const part = byId.get(slot.partId)
    if (part) weight += partWeightOz(part)
  }
  return weight
}

function rankCategory(parts: Part[], goal: SmartGoal): Part[] {
  const primary = orderParts(parts, goal)
  if (primary.length > 0 || goal === "rated" || goal === "lightest") return primary
  return orderParts(parts, "budget")
}

function orderParts(parts: Part[], goal: SmartGoal): Part[] {
  const scored = parts.flatMap((part) => {
    const score = scorePart(part, goal)
    return score == null ? [] : [{ part, score }]
  })
  scored.sort((left, right) => {
    const bundled = Number(isBundledReceiver(left.part)) - Number(isBundledReceiver(right.part))
    if (bundled !== 0) return bundled
    if (left.score !== right.score) return left.score - right.score
    if (goal === "rated") return (right.part.review_count ?? 0) - (left.part.review_count ?? 0)
    return left.part.part_id.localeCompare(right.part.part_id)
  })
  return scored.map((item) => item.part)
}

function scorePart(part: Part, goal: SmartGoal): number | null {
  if (goal === "deal") {
    const ratio = discountRatio(part)
    return ratio == null ? null : -ratio
  }
  if (goal === "budget") {
    const price = partStreetPrice(part)
    return price == null ? null : price
  }
  if (goal === "lightest") {
    if (part.weight_oz == null) return null
    return part.weight_oz
  }
  return part.rating == null ? 0 : -part.rating
}

function isBundledReceiver(part: Part): boolean {
  return isCompleteLower(part) || isCompleteUpper(part)
}

function fits(part: Part, loadout: Loadout): boolean {
  const fit = checkCompatibility(part, loadout)
  if (fit.errors.length > 0) return false
  return !fit.warnings.some((issue) => CLEARANCE_WARNINGS.has(issue.id))
}

export interface BuildRequest {
  goal: SmartGoal
  barrelLength: number | null
  gasLength: string | null
  optic: "lpvo" | "red-dot" | null
  suppressed: boolean
  maxPrice: number | null
  caliber: string | null
}

const OPTIONAL_SLOTS = [CAT.opticMount, CAT.suppressorMount, CAT.optic, CAT.suppressor]

export function parseBuildRequest(prompt: string): BuildRequest {
  const text = prompt.toLowerCase()
  const length = text.match(/(\d+(?:\.\d+)?)\s*(?:"|″|in\b|inch)/)
  const money = text.match(/(?:under|below|less than|<)\s*\$?\s*([\d,]+(?:\.\d+)?)/)
  let gasLength: string | null = null
  if (/mid[-\s]?length/.test(text)) gasLength = "mid-length"
  else if (/pistol[-\s]?length/.test(text)) gasLength = "pistol"
  else if (/rifle[-\s]?length/.test(text)) gasLength = "rifle"
  else if (/carbine/.test(text)) gasLength = "carbine"
  let optic: BuildRequest["optic"] = null
  if (/lpvo|1\s*-\s*(?:6|8|10)|variable scope/.test(text)) optic = "lpvo"
  else if (/red\s*dot|holo|eotech|dot sight/.test(text)) optic = "red-dot"
  let caliber: string | null = null
  if (/300\s*blackout|300\s*blk|\.300/.test(text)) caliber = "300"
  else if (/5\.56|556|223/.test(text)) caliber = "556"
  let goal: SmartGoal = "deal"
  if (/light|feather|ultralight/.test(text)) goal = "lightest"
  else if (/duty|hard use|highest rated|best rated/.test(text)) goal = "rated"
  else if (/budget|cheap|affordable/.test(text) || money) goal = "budget"
  return {
    goal,
    barrelLength: length ? Number(length[1]) : null,
    gasLength,
    optic,
    suppressed: /suppress|silencer|\bcan\b/.test(text),
    maxPrice: money ? Number(money[1].replace(/,/g, "")) : null,
    caliber,
  }
}

export function generateRequestedBuild(parts: Part[], prompt: string): Build {
  const request = resolveBarrelLength(parts, parseBuildRequest(prompt))
  const slots = request.suppressed ? [...SMART_SLOTS, CAT.suppressor, CAT.suppressorMount] : SMART_SLOTS
  const allow = (part: Part) => partMatchesRequest(part, request)
  let build = generateSmartBuild(parts, request.goal, { slots, allow })
  if (request.maxPrice != null && buildPrice(parts, build) > request.maxPrice) {
    build = generateSmartBuild(parts, "budget", { slots, allow })
  }
  if (request.maxPrice != null) {
    for (const category of OPTIONAL_SLOTS) {
      if (buildPrice(parts, build) <= request.maxPrice) break
      if (!build[category]) continue
      const next = { ...build }
      delete next[category]
      build = next
    }
  }
  return build
}

function partMatchesRequest(part: Part, request: BuildRequest): boolean {
  const blob = `${part.model} ${part.notes ?? ""} ${part.gas_length ?? ""}`.toLowerCase()
  if (part.category === CAT.barrel && request.barrelLength != null) {
    if (part.barrel_length_in == null || Math.abs(part.barrel_length_in - request.barrelLength) > 0.4) return false
  }
  if (request.gasLength && (part.category === CAT.barrel || part.category === CAT.gasTube)) {
    const gas = (part.gas_length ?? "").toLowerCase()
    if (gas && !gas.includes(request.gasLength)) return false
  }
  if (part.category === CAT.optic && request.optic === "lpvo") {
    if (!/lpvo|1-6|1-8|1-10|scope/.test(blob)) return false
  }
  if (part.category === CAT.optic && request.optic === "red-dot") {
    if (!/red dot|holo|dot|romeo|eotech|rmr/.test(blob)) return false
  }
  if (request.caliber === "300" && part.category === CAT.barrel && !/300|blackout|blk/.test(blob)) return false
  if (request.caliber === "556" && part.category === CAT.barrel && /300|blackout/.test(blob)) return false
  if (request.suppressed && part.category === CAT.suppressor && part.hubCompatible === false && /direct/.test(blob)) return false
  return true
}

function resolveBarrelLength(parts: Part[], request: BuildRequest): BuildRequest {
  if (request.barrelLength == null) return request
  const exact = parts.some(
    (part) =>
      isBuyable(part) &&
      part.category === CAT.barrel &&
      part.barrel_length_in != null &&
      Math.abs(part.barrel_length_in - request.barrelLength!) <= 0.4,
  )
  if (exact) return request
  const closest = closestBarrel(parts, request)
  return closest?.barrel_length_in == null ? request : { ...request, barrelLength: closest.barrel_length_in }
}

function closestBarrel(parts: Part[], request: BuildRequest): Part | null {
  let best: Part | null = null
  let gap = Number.POSITIVE_INFINITY
  for (const part of parts) {
    if (!isBuyable(part) || part.category !== CAT.barrel || part.barrel_length_in == null) continue
    const next = Math.abs(part.barrel_length_in - (request.barrelLength ?? 0))
    if (next < gap) {
      gap = next
      best = part
    }
  }
  return best
}
