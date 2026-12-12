export const CAT = {
  lower: "Lower Receiver",
  upper: "Upper Receiver",
  barrel: "Barrel",
  gasBlock: "Gas Block",
  gasTube: "Gas Tube",
  handguard: "Handguard / Rail",
  muzzle: "Muzzle Device",
  bcg: "Bolt Carrier Group (BCG)",
  charging: "Charging Handle",
  trigger: "Trigger",
  lpk: "Lower Parts Kit (LPK)",
  grip: "Pistol Grip",
  bufferTube: "Buffer Tube",
  buffer: "Buffer & Spring",
  stock: "Stock / Brace",
  optic: "Optic",
  opticMount: "Optic Mount",
  irons: "Iron Sights",
  suppressor: "Suppressor",
  suppressorMount: "Suppressor Mount",
  light: "Weapon Light",
  sling: "Sling",
  slingHw: "Sling Hardware",
  bipod: "Bipod",
  magazine: "Magazine",
  rail: "Rail Accessory",
  foregrip: "Foregrip",
  cleaning: "Cleaning",
} as const

export interface BuildSection {
  id: string
  index: string
  title: string
  categories: string[]
}

export const SECTIONS: BuildSection[] = [
  {
    id: "core",
    index: "01",
    title: "Core Rifle",
    categories: [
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
    ],
  },
  {
    id: "optics",
    index: "02",
    title: "Optics & Suppressors",
    categories: [CAT.optic, CAT.opticMount, CAT.irons, CAT.suppressor, CAT.suppressorMount],
  },
  {
    id: "gear",
    index: "03",
    title: "Accessories",
    categories: [CAT.light, CAT.bipod, CAT.magazine, CAT.rail, CAT.foregrip],
  },
  {
    id: "gear-cleaning",
    index: "04",
    title: "Gear & Cleaning",
    categories: [CAT.sling, CAT.slingHw, CAT.cleaning],
  },
]

export const ALL_CATEGORIES: string[] = SECTIONS.flatMap((section) => section.categories)

export const COMPLETE_LOWER_SLOTS = [CAT.lpk, CAT.trigger, CAT.grip, CAT.bufferTube, CAT.buffer, CAT.stock]

export const COMPLETE_UPPER_SLOTS = [CAT.barrel, CAT.gasBlock, CAT.gasTube, CAT.handguard, CAT.muzzle]

export interface CoreGroup {
  id: string
  title: string
  categories: string[]
}

export const CORE_GROUPS: CoreGroup[] = [
  { id: "receivers", title: "Receivers", categories: [CAT.lower, CAT.upper] },
  { id: "barrel-gas", title: "Barrel & Gas System", categories: [CAT.barrel, CAT.gasBlock, CAT.gasTube] },
  { id: "handguard-muzzle", title: "Handguard & Muzzle", categories: [CAT.handguard, CAT.muzzle] },
  { id: "bcg", title: "BCG & Charging Handle", categories: [CAT.bcg, CAT.charging] },
  { id: "controls", title: "Lower Controls & Trigger", categories: [CAT.lpk, CAT.trigger, CAT.grip] },
  { id: "buffer", title: "Buffer & Stock", categories: [CAT.bufferTube, CAT.buffer, CAT.stock] },
]

export function extraCategories(categories: Iterable<string>): string[] {
  const known = new Set<string>(ALL_CATEGORIES)
  const extras = new Set<string>()
  for (const category of categories) {
    if (!known.has(category)) extras.add(category)
  }
  return [...extras].sort((a, b) => a.localeCompare(b))
}
