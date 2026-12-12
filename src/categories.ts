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
    title: "Accessories & Gear",
    categories: [CAT.light, CAT.sling, CAT.slingHw, CAT.bipod, CAT.magazine, CAT.rail, CAT.cleaning],
  },
]

export const ALL_CATEGORIES: string[] = SECTIONS.flatMap((section) => section.categories)

export const COMPLETE_LOWER_SLOTS = [CAT.lpk, CAT.trigger, CAT.grip, CAT.bufferTube, CAT.stock]

export function extraCategories(categories: Iterable<string>): string[] {
  const known = new Set<string>(ALL_CATEGORIES)
  const extras = new Set<string>()
  for (const category of categories) {
    if (!known.has(category)) extras.add(category)
  }
  return [...extras].sort((a, b) => a.localeCompare(b))
}
