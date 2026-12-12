export interface Part {
  part_id: string
  category: string
  brand: string
  model: string
  platform: string | null
  receiver_spec: string | null
  barrel_length_in: number | null
  gas_length: string | null
  gas_journal_in: number | null
  handguard_length_in: number | null
  thread_pitch: string | null
  buffer_system: string | null
  weight_oz: number | null
  lowest_price: number | null
  retailer_name: string | null
  retailer_url: string | null
  price_updated_at: string | null
  rating: number | null
  review_count: number | null
  image_url: string | null
  notes: string | null
}

export interface SlotSelection {
  partId: string
  owned: boolean
}

export type Build = Partial<Record<string, SlotSelection>>

export interface SlotPick {
  part: Part
  owned: boolean
}

export type Loadout = Partial<Record<string, SlotPick>>

export type Severity = "error" | "warning" | "info"

export interface Issue {
  id: string
  severity: Severity
  title: string
  detail: string
  slots: string[]
  badge?: string
}

export type Status = "compatible" | "warning" | "incompatible"

export interface Evaluation {
  issues: Issue[]
  status: Status
  weightOz: number
  price: number
  ownedCount: number
}
