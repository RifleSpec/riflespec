import { CAT } from "./categories"

const CATEGORY_ART: Record<string, string> = {
  [CAT.lower]: "/parts/cat-lower.jpg",
  [CAT.upper]: "/parts/cat-upper.jpg",
  [CAT.barrel]: "/parts/cat-barrel.jpg",
  [CAT.gasBlock]: "/parts/cat-gas.jpg",
  [CAT.gasTube]: "/parts/cat-gas.jpg",
  [CAT.handguard]: "/parts/cat-handguard.jpg",
  [CAT.muzzle]: "/parts/cat-muzzle.jpg",
  [CAT.bcg]: "/parts/cat-bcg.jpg",
  [CAT.charging]: "/parts/cat-charging-handle.jpg",
  [CAT.trigger]: "/parts/cat-trigger.jpg",
  [CAT.lpk]: "/parts/cat-lower.jpg",
  [CAT.grip]: "/parts/cat-grip.jpg",
  [CAT.bufferTube]: "/parts/cat-buffer.jpg",
  [CAT.buffer]: "/parts/cat-buffer.jpg",
  [CAT.stock]: "/parts/cat-stock.jpg",
  [CAT.optic]: "/parts/cat-optic.jpg",
  [CAT.opticMount]: "/parts/cat-optic.jpg",
  [CAT.irons]: "/parts/cat-optic.jpg",
  [CAT.suppressor]: "/parts/cat-suppressor.jpg",
  [CAT.suppressorMount]: "/parts/cat-suppressor.jpg",
  [CAT.light]: "/parts/cat-accessory.jpg",
  [CAT.sling]: "/parts/cat-accessory.jpg",
  [CAT.slingHw]: "/parts/cat-accessory.jpg",
  [CAT.bipod]: "/parts/cat-accessory.jpg",
  [CAT.magazine]: "/parts/cat-magazine.jpg",
  [CAT.rail]: "/parts/cat-accessory.jpg",
  [CAT.foregrip]: "/parts/cat-accessory.jpg",
  [CAT.cleaning]: "/parts/cat-accessory.jpg",
}

type ImagePart = {
  category: string
  brand?: string | null
  model?: string | null
  notes?: string | null
  image?: string | null
}

/** Blueprint plate for a slot. Sights and mounts share the optic plate; gear shares the accessory plate. */
export function placeholderForCategory(category: string): string {
  return CATEGORY_ART[category] ?? "/parts/cat-accessory.jpg"
}

function isBarrel(category: string): boolean {
  return category === CAT.barrel || category.toLowerCase() === "barrel"
}

/** Product photo when a clean retailer image was saved. Otherwise the category blueprint. */
export function getPartImageSrc(part: ImagePart): string {
  if (part.image && /^\/parts\/cat-\d+\./.test(part.image)) return part.image
  if (isBarrel(part.category)) return "/parts/cat-barrel.jpg"
  const text = `${part.brand ?? ""} ${part.model ?? ""} ${part.notes ?? ""}`
  const ownsItsPlate = part.category in CATEGORY_ART && part.category !== CAT.upper
  if (!ownsItsPlate && /complete\s+rifle(?!\s+lower)|barreled\s+upper|complete\s+upper/i.test(text) && part.category !== CAT.lower) {
    return "/parts/cat-upper.jpg"
  }
  return placeholderForCategory(part.category)
}
