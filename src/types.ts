export interface RetailerLink {
  retailer: string
  url: string
}

export interface Part {
  part_id: string
  category: string
  brand: string
  model: string
  /** One sentence taken from the retailer product page. */
  description?: string | null
  platform: string | null
  /** Bore family stated on the product, such as 5.56, 9mm, or .300 BLK. */
  caliber?: string | null
  /** Scope or mount tube, such as 1", 30mm, or 35mm. */
  opticTube?: string | null
  /** integrated: red dot, holographic, or prism with its own rail clamp. tube: LPVO or riflescope that needs rings. */
  opticType?: "integrated" | "tube" | null
  receiver_spec: string | null
  barrel_length_in: number | null
  gas_length: string | null
  gas_journal_in: number | null
  handguard_length_in: number | null
  thread_pitch: string | null
  /** QD or thread family, such as SureFire SOCOM or Direct Thread 1/2x28. */
  mountSystem?: string | null
  /** Handguard slot or accessory interface: Picatinny (1913), M-LOK, KeyMod, or a direct stud mount. */
  railMount?: string | null
  /** Display interface for factory rails, including Drop-In handguards that still have a top Picatinny rail. */
  railInterface?: string | null
  /** Carbine, H, or H2. The buffer system family stays on buffer_system. */
  bufferWeight?: string | null
  /** Stock and tube diameter. Mil-Spec and Commercial are not interchangeable. */
  tubeType?: "Mil-Spec" | "Commercial" | null
  /** Factory component shipped on a complete rifle. Hidden from upgrade browsing unless it is already selected. */
  isOemStock?: boolean
  /** Not sold on its own. Smart builds and Today's Best Deal skip these parts. */
  oemOnly?: boolean
  /** 1.375x24 HUB rear thread. A matching adapter or direct-thread cap mounts the can. */
  hubCompatible?: boolean
  buffer_system: string | null
  weight_oz: number | null
  lowest_price: number | null
  /** Manufacturer list price. Street price stays on lowest_price. */
  msrp?: number | null
  /** Exact price text when the note gave a range instead of one number. */
  priceLabel?: string | null
  /** Premade assembly. Kept in the catalog and hidden from Build Your Own. */
  excludeFromBuilder?: boolean
  retailer_name: string | null
  retailer_url: string | null
  price_updated_at: string | null
  /** Verified product pages used for the daily price check. */
  retailerUrls?: RetailerLink[]
  /** Lowest verified in-stock price. Falls back to lowest_price before the first daily run. */
  price?: number | null
  bestRetailer?: string | null
  /** Direct product URL for the current lowest price. */
  buyUrl?: string | null
  inStock?: boolean | null
  priceUpdatedAt?: string | null
  rating: number | null
  review_count: number | null
  image_url: string | null
  /** Optional photo. image_url remains the catalog column when both are set. */
  image?: string | null
  /** True only after the vision check accepts a single studio cutout. */
  photoVerified?: boolean
  notes: string | null
}

export interface SlotSelection {
  partId: string
  owned: boolean
  /** Marked bought from checkout. Stays in the cart and is not the same as Owned. */
  bought?: boolean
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
  msrp: number
  ownedCount: number
}
