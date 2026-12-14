import { CAT } from "./categories"
import { studioRenderPath } from "./studioRender"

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

/** Verified photo, otherwise a single-part studio render. */
export function getPartImageSrc(
  part: {
    image?: string | null
    image_url?: string | null
    category: string
    brand?: string | null
    model?: string | null
    photoVerified?: boolean | null
  },
  failed = false,
): string {
  if (!failed && part.photoVerified === true) {
    const photo = safeImageUrl(part.image) ?? safeImageUrl(part.image_url)
    if (photo && !photo.includes("/parts/renders/")) return photo
  }
  if (part.image?.startsWith("/parts/renders/")) return part.image
  return studioRenderPath(part)
}
