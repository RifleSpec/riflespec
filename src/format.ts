import type { Part } from "./types"

export function trimNumber(value: number): string {
  if (!Number.isFinite(value)) return "0"
  const rounded = Math.round((value + Number.EPSILON) * 100) / 100
  return rounded.toFixed(2).replace(/\.?0+$/, "")
}

export function formatOz(value: number): string {
  return trimNumber(value)
}

export function formatWeightPair(totalOz: number): string {
  const safe = Number.isFinite(totalOz) ? Math.max(0, totalOz) : 0
  const pounds = Math.floor(safe / 16)
  const ounces = safe - pounds * 16
  const unit = pounds === 1 ? "lb" : "lbs"
  return `${pounds} ${unit} ${trimNumber(ounces)} oz`
}

export function formatPartWeight(part: Part): string | null {
  if (part.weight_oz == null) return null
  return `${formatOz(part.weight_oz)} oz`
}

/** Shopper-facing notes. NEEDS_VERIFY stays in the catalog data and is not shown. */
export function publicNotes(notes: string | null | undefined): string {
  if (!notes) return ""
  return notes
    .split(/(?<=\.)\s+/)
    .filter((sentence) => !/NEEDS_VERIFY/i.test(sentence))
    .join(" ")
    .trim()
}

export function formatPartPrice(part: Pick<Part, "price" | "lowest_price" | "priceLabel">): string {
  if (part.priceLabel) return part.priceLabel
  const price = part.price ?? part.lowest_price
  if (price == null) return "Check Price"
  return formatMoney(price)
}

/** Shown under a ranged price. Fixed prices and Check Price stay unlabeled. */
export function priceVariesLabel(part: Pick<Part, "category" | "price" | "lowest_price" | "priceLabel">): string | null {
  const shown = formatPartPrice(part)
  if (shown === "Check Price" || !/\$[\d,]+\.\d{2}\s*-\s*\$/.test(shown)) return null
  if (part.category === "Barrel" || part.category === "Handguard / Rail") return "Varies by length"
  return "Varies by option"
}

export function formatMoney(value: number): string {
  const safe = Number.isFinite(value) ? value : 0
  return safe.toLocaleString("en-US", { style: "currency", currency: "USD" })
}

export function formatJournal(value: number): string {
  return `.${value.toFixed(3).split(".")[1]}`
}

export function inlineSpecs(part: Part): string[] {
  const specs: string[] = []
  if (part.caliber) specs.push(part.caliber)
  if (part.opticTube) specs.push(`${part.opticTube} tube`)
  if (part.railMount) specs.push(part.railMount)
  if (part.barrel_length_in != null) specs.push(`${trimNumber(part.barrel_length_in)} in`)
  if (part.handguard_length_in != null) specs.push(`${trimNumber(part.handguard_length_in)} in rail`)
  if (part.gas_length) specs.push(part.gas_length)
  if (part.gas_journal_in != null) specs.push(`${formatJournal(part.gas_journal_in)} journal`)
  if (part.thread_pitch) specs.push(part.thread_pitch)
  if (part.railInterface) specs.push(part.railInterface)
  if (part.bufferWeight) specs.push(`${part.bufferWeight} buffer`)
  if (part.tubeType) specs.push(part.tubeType)
  if (part.buffer_system) specs.push(part.buffer_system)
  if (part.receiver_spec && part.receiver_spec !== part.railInterface) specs.push(part.receiver_spec)
  return specs.filter((spec) => !/NEEDS_VERIFY/i.test(spec))
}

export function partWeightOz(part: Part): number {
  return part.weight_oz ?? 0
}
