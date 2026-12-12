import { CAT } from "./categories"

const PLACEHOLDER_SLUG: Record<string, string> = {
  [CAT.lower]: "lower",
  [CAT.upper]: "upper",
  [CAT.barrel]: "barrel",
  [CAT.gasBlock]: "gas-block",
  [CAT.gasTube]: "gas-tube",
  [CAT.handguard]: "handguard",
  [CAT.muzzle]: "muzzle",
  [CAT.bcg]: "bcg",
  [CAT.charging]: "charging",
  [CAT.trigger]: "trigger",
  [CAT.lpk]: "lpk",
  [CAT.grip]: "grip",
  [CAT.bufferTube]: "buffer-tube",
  [CAT.buffer]: "buffer",
  [CAT.stock]: "stock",
  [CAT.optic]: "optic",
  [CAT.opticMount]: "optic-mount",
  [CAT.irons]: "irons",
  [CAT.suppressor]: "suppressor",
  [CAT.suppressorMount]: "suppressor-mount",
  [CAT.light]: "light",
  [CAT.sling]: "sling",
  [CAT.slingHw]: "sling-hw",
  [CAT.bipod]: "bipod",
  [CAT.magazine]: "magazine",
  [CAT.rail]: "rail",
  [CAT.foregrip]: "foregrip",
  [CAT.cleaning]: "cleaning",
}

export function placeholderForCategory(category: string): string {
  return `/placeholders/${PLACEHOLDER_SLUG[category] ?? "part"}.svg`
}

function safeImageUrl(value: string | null | undefined): string | null {
  const raw = value?.trim() ?? ""
  if (!raw) return null
  if (raw.startsWith("/") && !raw.startsWith("//")) return raw
  try {
    const url = new URL(raw)
    if (url.protocol === "https:" || url.protocol === "http:") return url.toString()
  } catch {
    return null
  }
  return null
}

/** Photo URL when the part has one. Otherwise a category placeholder that cannot render as a broken image. */
export function getPartImageSrc(
  part: { image?: string | null; image_url?: string | null; category: string },
  failed = false,
): string {
  if (!failed) {
    const photo = safeImageUrl(part.image) ?? safeImageUrl(part.image_url)
    if (photo) return photo
  }
  return placeholderForCategory(part.category)
}
