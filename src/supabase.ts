import { createClient } from "@supabase/supabase-js"
import { applyPartOffer } from "./data/offers"
import { CATALOG_IMAGES, CATALOG_MSRP, CATALOG_PARTS, RETAILER_URLS, applyMountMetadata, applyRailMetadata, applySpecMetadata } from "./data/parts"
import type { Part } from "./types"

const SUPABASE_URL = "https://wqaeedcaryihtnlyeezg.supabase.co"
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_8A6dTVmKxDAU65Xi5wbN1A_nFLHO02f"

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
})

const NUMERIC_FIELDS = [
  "barrel_length_in",
  "gas_journal_in",
  "handguard_length_in",
  "weight_oz",
  "lowest_price",
  "rating",
] as const

function asNumber(value: unknown): number | null {
  if (value == null || value === "") return null
  const number = typeof value === "number" ? value : Number(value)
  return Number.isFinite(number) ? number : null
}

function asText(value: unknown): string | null {
  if (value == null) return null
  const text = String(value).trim()
  return text ? text : null
}

export function normalizePart(row: Record<string, unknown>): Part | null {
  const partId = asText(row.part_id)
  const category = asText(row.category)
  const brand = asText(row.brand)
  const model = asText(row.model)
  if (!partId || !category || !brand || !model) return null

  const part: Part = {
    part_id: partId,
    category,
    brand,
    model,
    platform: asText(row.platform),
    receiver_spec: asText(row.receiver_spec),
    barrel_length_in: null,
    gas_length: asText(row.gas_length),
    gas_journal_in: null,
    handguard_length_in: null,
    thread_pitch: asText(row.thread_pitch),
    buffer_system: asText(row.buffer_system),
    weight_oz: null,
    lowest_price: null,
    retailer_name: asText(row.retailer_name),
    retailer_url: RETAILER_URLS[partId] ?? asText(row.retailer_url),
    price_updated_at: asText(row.price_updated_at),
    rating: null,
    review_count: asNumber(row.review_count),
    image_url: CATALOG_IMAGES[partId] ?? asText(row.image_url),
    image: CATALOG_IMAGES[partId] ?? asText(row.image),
    msrp: CATALOG_MSRP[partId] ?? null,
    notes: asText(row.notes),
  }

  for (const field of NUMERIC_FIELDS) {
    part[field] = asNumber(row[field])
  }
  return applyPartOffer(applySpecMetadata(applyRailMetadata(applyMountMetadata(part))))
}

const PART_COLUMNS = [
  "part_id",
  "category",
  "brand",
  "model",
  "platform",
  "receiver_spec",
  "barrel_length_in",
  "gas_length",
  "gas_journal_in",
  "handguard_length_in",
  "thread_pitch",
  "buffer_system",
  "weight_oz",
  "lowest_price",
  "retailer_name",
  "retailer_url",
  "price_updated_at",
  "rating",
  "review_count",
  "image_url",
  "notes",
].join(",")

export async function fetchParts(): Promise<Part[]> {
  const { data, error } = await supabase.from("Parts").select(PART_COLUMNS)
  if (error) throw new Error(error.message)
  const remote = (data ?? [])
    .map((row) => normalizePart(row as unknown as Record<string, unknown>))
    .filter((part): part is Part => part != null)
  const seen = new Set(remote.map((part) => part.part_id))
  return [...remote, ...CATALOG_PARTS.filter((part) => !seen.has(part.part_id))].sort(
    (a, b) => a.category.localeCompare(b.category) || a.brand.localeCompare(b.brand) || a.model.localeCompare(b.model),
  )
}
