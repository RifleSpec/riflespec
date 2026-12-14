/** Studio component art used when a part has no vision-checked photo. */
export function studioVariant(part: { category?: string; brand?: string | null; model?: string | null }): string {
  const text = `${part.brand ?? ""} ${part.model ?? ""}`.toLowerCase()
  const category = part.category ?? ""
  if (category === "Lower Receiver") return /billet|m4e1|adac/.test(text) ? "lower-billet" : "lower-forged"
  if (category === "Upper Receiver") return "upper"
  if (category === "Barrel") return /stainless/.test(text) ? "barrel-stainless" : "barrel-black"
  if (category === "Handguard / Rail") return /quad|\bris\b|\bras\b|picatinny/.test(text) ? "handguard-quad" : "handguard-mlok"
  if (category === "Bolt Carrier Group (BCG)") return /nickel|np3|chrome/.test(text) ? "bcg-nickel" : "bcg-black"
  if (category === "Stock / Brace") return /sopmod|\bb5\b|bravo|\bctr\b|\bmoe\b|zhukov/.test(text) ? "stock-sopmod" : "stock-carbine"
  if (category === "Muzzle Device") return /brake|compensator|\bcomp\b/.test(text) ? "muzzle-brake" : "muzzle-a2"
  if (category === "Optic") return /lpvo|1-6|1-8|1-10|\bscope\b|razor|viper|nx8|atacr/.test(text) ? "optic-lpvo" : "optic-reddot"
  if (category === "Trigger") return /flat|ssa-e|elftmann|\bcmc\b/.test(text) ? "trigger-flat" : "trigger-curved"
  if (category === "Pistol Grip") return "grip-magpul"
  const byCategory: Record<string, string> = {
    "Gas Block": "gas-block",
    "Gas Tube": "gas-tube",
    "Charging Handle": "charging",
    "Lower Parts Kit (LPK)": "lpk",
    "Buffer Tube": "buffer-tube",
    "Buffer & Spring": "buffer",
    "Optic Mount": "optic-mount",
    "Iron Sights": "irons",
    Suppressor: "suppressor",
    "Suppressor Mount": "suppressor-mount",
    "Weapon Light": "light",
    Sling: "sling",
    "Sling Hardware": "sling-hw",
    Bipod: "bipod",
    Magazine: "magazine",
    "Rail Accessory": "rail",
    Foregrip: "foregrip",
    Cleaning: "cleaning",
  }
  return byCategory[category] ?? "lower-forged"
}

export function studioRenderPath(part: { category?: string; brand?: string | null; model?: string | null }): string {
  return `/parts/renders/${studioVariant(part)}.svg`
}
