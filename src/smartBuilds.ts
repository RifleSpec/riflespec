import { CAT } from "./categories"
import { candidateFits, isCompleteLower, isCompleteUpper } from "./compatibility"
import { boreFamily, opticClass, statedOpticTube } from "./data/parts"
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
      if (!candidateFits(part, loadout)) continue
      loadout[category] = { part, owned: false }
      build[category] = { partId: part.part_id, owned: false }
      break
    }
  }
  return finishOptic(build, loadout)
}

export function settledBuild(parts: Part[], build: Build): Build {
  const byId = new Map(parts.map((part) => [part.part_id, part]))
  const loadout: Loadout = {}
  for (const [category, slot] of Object.entries(build)) {
    if (!slot) continue
    const part = byId.get(slot.partId)
    if (part) loadout[category] = { part, owned: slot.owned }
  }
  return finishOptic(build, loadout)
}

/** Drop a tube optic that has no stated, matching ring so the finished build does not keep a guessed mount. */
function finishOptic(build: Build, loadout: Loadout): Build {
  const optic = loadout[CAT.optic]?.part
  const mount = loadout[CAT.opticMount]?.part
  if (!optic) {
    if (build[CAT.opticMount]) {
      const next = { ...build }
      delete next[CAT.opticMount]
      return next
    }
    return build
  }
  if (opticClass(optic) === "integrated" && build[CAT.opticMount]) {
    const next = { ...build }
    delete next[CAT.opticMount]
    return next
  }
  if (opticClass(optic) === "tube") {
    const opticSize = optic.opticTube ?? statedOpticTube(`${optic.model} ${optic.notes ?? ""}`)
    const mountSize = mount ? mount.opticTube ?? statedOpticTube(`${mount.model} ${mount.notes ?? ""}`) : null
    if (!opticSize || opticSize !== mountSize) {
      const next = { ...build }
      delete next[CAT.optic]
      delete next[CAT.opticMount]
      return next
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
  if (goal === "lightest") {
    const chosen = new Set(primary)
    return [...primary, ...orderParts(parts.filter((part) => !chosen.has(part)), "budget")]
  }
  if (primary.length > 0) return primary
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
    return price == null ? Number.POSITIVE_INFINITY : price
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
  const markedLength = text.match(/(\d+(?:\.\d+)?)\s*(?:"|″|in\b|inch)/)
  const bareLength = text.match(/\b(10(?:\.\d+)?|11\.5|12\.5|13\.\d+|14\.5|16|18|20)\b/)
  const money = text.match(/(?:under|below|less than|<)\s*\$?\s*([\d,]+(?:\.\d+)?)/)
  let gasLength: string | null = null
  if (/mid[-\s]?length/.test(text)) gasLength = "mid-length"
  else if (/pistol[-\s]?length/.test(text)) gasLength = "pistol"
  else if (/rifle[-\s]?length/.test(text)) gasLength = "rifle"
  else if (/carbine/.test(text)) gasLength = "carbine"
  else if (/recce|\bspr\b|general purpose|\bgp\b/.test(text)) gasLength = "mid-length"
  let optic: BuildRequest["optic"] = null
  if (/lpvo|1\s*-\s*(?:6|8|10)|variable scope|\bscope\b/.test(text)) optic = "lpvo"
  else if (/red\s*dot|holo|holograph|eotech|prism|dot sight/.test(text)) optic = "red-dot"
  let caliber: string | null = null
  if (/300\s*blackout|300\s*blk|\.300/.test(text)) caliber = "300"
  else if (/5\.56|556|223/.test(text)) caliber = "556"
  let goal: SmartGoal = "deal"
  if (/light|feather|ultralight/.test(text)) goal = "lightest"
  else if (/duty|hard use|highest rated|best rated/.test(text)) goal = "rated"
  else if (/budget|cheap|affordable/.test(text) || money) goal = "budget"
  let barrelLength = markedLength ? Number(markedLength[1]) : bareLength ? Number(bareLength[1]) : null
  if (barrelLength == null && /recce|\bspr\b|general purpose|\bgp\b/.test(text)) barrelLength = 16
  return {
    goal,
    barrelLength,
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
    if (!gas.includes(request.gasLength)) return false
  }
  const family = boreFamily(part.caliber ?? blob)
  if (request.caliber === "300" && (part.category === CAT.barrel || part.category === CAT.muzzle)) {
    if (family !== "300") return false
  }
  if (request.caliber === "300" && part.category === CAT.bcg && family && family !== "300" && family !== "556") return false
  if (request.caliber === "300" && part.category === CAT.magazine && family && family !== "300" && family !== "556") return false
  if (request.caliber === "556" && (part.category === CAT.barrel || part.category === CAT.muzzle || part.category === CAT.magazine || part.category === CAT.bcg)) {
    if (family && family !== "556") return false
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
  if (closest?.barrel_length_in == null) return request
  if (Math.abs(closest.barrel_length_in - (request.barrelLength ?? 0)) > 1) return request
  return { ...request, barrelLength: closest.barrel_length_in }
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
