import { CAT } from "./categories"
import { candidateFits } from "./compatibility"
import { settledBuild } from "./smartBuilds"
import type { Build, Loadout, Part } from "./types"

/** Handguard is chosen before rail-mounted accessories so the cheapest light or grip still has to match it. */
const PICK_ORDER = [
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
  CAT.lpk,
  CAT.grip,
  CAT.bufferTube,
  CAT.buffer,
  CAT.stock,
  CAT.optic,
  CAT.opticMount,
  CAT.irons,
  CAT.suppressor,
  CAT.suppressorMount,
  CAT.rail,
  CAT.light,
  CAT.bipod,
  CAT.magazine,
  CAT.foregrip,
  CAT.sling,
  CAT.slingHw,
  CAT.cleaning,
]

/** Lowest listed price in each category, skipping any part that is incompatible with parts already chosen. */
export function generateBudgetBuild(parts: Part[]): Build {
  const byCategory = new Map<string, Part[]>()
  for (const part of parts) {
    const list = byCategory.get(part.category) ?? []
    list.push(part)
    byCategory.set(part.category, list)
  }
  for (const list of byCategory.values()) {
    list.sort((left, right) => (left.price ?? left.lowest_price ?? Number.POSITIVE_INFINITY) - (right.price ?? right.lowest_price ?? Number.POSITIVE_INFINITY))
  }

  const loadout: Loadout = {}
  const build: Build = {}
  for (const category of PICK_ORDER) {
    for (const part of byCategory.get(category) ?? []) {
      if (part.isOemStock) continue
      if (!candidateFits(part, loadout)) continue
      loadout[category] = { part, owned: false }
      build[category] = { partId: part.part_id, owned: false }
      break
    }
  }
  return settledBuild(parts, build)
}
