import { describe, expect, it } from "vitest"
import { generateBudgetBuild } from "./budget"
import { bestDealId, buildSavings, generateRequestedBuild, generateSmartBuild, parseBuildRequest } from "./smartBuilds"
import { CAT } from "./categories"
import { evaluate, hiddenCategories, muzzleFitsSuppressor, selectionConflict, suppressorFitsMuzzle } from "./compatibility"
import { CATALOG_PARTS, MOUNT, applyMountMetadata } from "./data/parts"
import { PRESET_RIFLES, slotsFor } from "./data/presetRifles"
import { formatMoney, formatWeightPair } from "./format"
import { decodeBuild, encodeBuild, formatBuildList } from "./share"
import type { Loadout, Part } from "./types"

function part(overrides: Partial<Part> & Pick<Part, "part_id" | "category">): Part {
  return {
    brand: "Test",
    model: overrides.part_id,
    platform: "AR-15",
    receiver_spec: null,
    barrel_length_in: null,
    gas_length: null,
    gas_journal_in: null,
    handguard_length_in: null,
    thread_pitch: null,
    buffer_system: null,
    weight_oz: 0,
    lowest_price: 0,
    retailer_name: null,
    retailer_url: null,
    price_updated_at: null,
    rating: null,
    review_count: null,
    image_url: null,
    notes: null,
    ...overrides,
  }
}

function loadout(items: Part[], owned = new Set<string>()): Loadout {
  const value: Loadout = {}
  for (const item of items) value[item.category] = { part: item, owned: owned.has(item.part_id) }
  return value
}

function ids(items: Part[]): string[] {
  return evaluate(loadout(items)).issues.map((issue) => issue.id)
}

const barrel16 = part({
  part_id: "barrel",
  category: CAT.barrel,
  barrel_length_in: 16,
  gas_length: "Mid-Length",
  gas_journal_in: 0.75,
  thread_pitch: "1/2x28",
  weight_oz: 28,
  lowest_price: 129.95,
})

const barrel145 = part({
  ...barrel16,
  part_id: "barrel-145",
  model: '14.5" barrel',
  barrel_length_in: 14.5,
  notes: "requires pin-and-weld muzzle device or SBR",
})

const barrel300 = part({
  part_id: "barrel-300",
  category: CAT.barrel,
  barrel_length_in: 10.5,
  gas_length: "Pistol",
  gas_journal_in: 0.75,
  thread_pitch: "5/8x24",
  weight_oz: null,
  lowest_price: 100,
})

describe("fitment", () => {
  it("matches gas length and journal, and flags mismatches", () => {
    const tube = part({ part_id: "tube", category: CAT.gasTube, gas_length: "Mid-Length" })
    const block = part({ part_id: "block", category: CAT.gasBlock, gas_journal_in: 0.75 })
    expect(ids([barrel16, tube, block])).not.toContain("gas-length")
    expect(ids([barrel16, tube, block])).not.toContain("gas-journal")
    expect(ids([barrel16, part({ ...tube, gas_length: "Carbine" })])).toContain("gas-length")
    expect(ids([barrel16, part({ ...block, gas_journal_in: 0.625 })])).toContain("gas-journal")
  })

  it("warns when the rail passes the muzzle unless a suppressor is tucked over it", () => {
    const rail = part({ part_id: "rail", category: CAT.handguard, handguard_length_in: 15 })
    const can = part({ part_id: "can", category: CAT.suppressor, thread_pitch: "SOCOM", notes: "requires SureFire SOCOM muzzle device" })
    expect(ids([barrel145, rail])).toContain("handguard-length")
    expect(ids([barrel145, rail, can])).not.toContain("handguard-length")
  })

  it("warns when a short rail leaves the gas block exposed", () => {
    const short = part({ part_id: "short", category: CAT.handguard, handguard_length_in: 9.25 })
    const covered = part({ part_id: "covered", category: CAT.handguard, handguard_length_in: 13.5 })
    expect(ids([barrel16, short])).toContain("gas-block-exposed")
    expect(ids([barrel16, covered])).not.toContain("gas-block-exposed")
  })

  it("matches muzzle threads and suppressor ecosystems", () => {
    const nox = part({
      part_id: "nox",
      category: CAT.muzzle,
      thread_pitch: "1/2x28",
      model: "KeyMo NOX",
      notes: "KeyMo suppressor mount",
    })
    const socom = part({
      part_id: "socom-md",
      category: CAT.muzzle,
      thread_pitch: "1/2x28",
      model: "SureFire 3-Prong",
      notes: "SOCOM suppressor mount",
    })
    const sandman = part({
      part_id: "sandman",
      category: CAT.suppressor,
      thread_pitch: "KeyMo",
      notes: "requires Dead Air KeyMo muzzle device",
    })
    const rc2 = part({
      part_id: "rc2",
      category: CAT.suppressor,
      thread_pitch: "SOCOM",
      notes: "requires SureFire SOCOM muzzle device",
    })
    const hux = part({
      part_id: "hux",
      category: CAT.suppressor,
      thread_pitch: "HUXWRX QD",
      notes: "includes 1/2x28 Flash Hider-QD",
    })

    expect(ids([barrel16, nox])).not.toContain("muzzle-thread")
    expect(ids([barrel300, nox])).toContain("muzzle-thread")
    expect(ids([sandman, nox])).not.toContain("suppressor-mismatch")
    expect(ids([sandman, socom])).toContain("suppressor-mismatch")
    expect(ids([sandman])).toContain("suppressor-missing-muzzle")
    expect(ids([hux])).toContain("suppressor-included")
    expect(ids([rc2, socom])).not.toContain("suppressor-mismatch")
    expect(evaluate(loadout([hux])).status).toBe("compatible")
    expect(evaluate(loadout([sandman])).status).toBe("warning")
    expect(evaluate(loadout([sandman, socom])).status).toBe("incompatible")
    expect(evaluate(loadout([sandman, socom])).issues.find((issue) => issue.id === "suppressor-mismatch")?.title).toBe(
      "Muzzle device mount does not match selected suppressor",
    )
  })

  it("checks HUB mounts against the muzzle device or a direct-thread cap", () => {
    const hub = part({
      part_id: "hub",
      category: CAT.suppressor,
      thread_pitch: "HUB (1.375x24)",
      notes: "includes 1/2x28 direct-thread mount",
    })
    const planbMount = part({
      part_id: "atlas",
      category: CAT.suppressorMount,
      thread_pitch: "HUB (1.375x24) / Plan-B",
    })
    const keymoMount = part({
      part_id: "keymo-adapter",
      category: CAT.suppressorMount,
      thread_pitch: "HUB (1.375x24) / KeyMo",
    })
    const direct = part({
      part_id: "dt",
      category: CAT.suppressorMount,
      brand: "Rearden",
      thread_pitch: "HUB (1.375x24) / 1/2x28",
      notes: "direct-thread adapter onto 1/2x28 barrels",
    })
    const planbMuzzle = part({
      part_id: "r2s",
      category: CAT.muzzle,
      thread_pitch: "1/2x28",
      notes: "Plan-B / Atlas suppressor mount",
    })
    const keymoMuzzle = part({
      part_id: "nox",
      category: CAT.muzzle,
      thread_pitch: "1/2x28",
      notes: "KeyMo suppressor mount",
    })

    expect(ids([hub])).toContain("hub-missing-mount")
    expect(ids([hub, planbMount, planbMuzzle, barrel16])).not.toEqual(
      expect.arrayContaining(["hub-adapter-mismatch", "muzzle-thread", "mount-thread"]),
    )
    expect(ids([hub, keymoMount, planbMuzzle])).toContain("hub-adapter-mismatch")
    expect(ids([hub, keymoMount, keymoMuzzle, barrel16])).not.toContain("hub-adapter-mismatch")
    expect(ids([hub, direct, barrel16])).not.toContain("mount-thread")
    expect(ids([hub, direct, planbMuzzle, barrel16])).toContain("hub-direct-with-muzzle")
    expect(ids([hub, direct, barrel300])).toContain("mount-thread")
    expect(ids([hub, planbMount])).toContain("hub-adapter-missing-muzzle")
  })

  it("reminds you to mount a 30mm scope and matches buffer systems", () => {
    const scope = part({ part_id: "scope", category: CAT.optic, notes: "30mm tube, First Focal Plane" })
    const dot = part({ part_id: "dot", category: CAT.optic, notes: "includes a Picatinny mount" })
    const mount = part({ part_id: "mount", category: CAT.opticMount })
    const carbineTube = part({ part_id: "ct", category: CAT.bufferTube, buffer_system: "Carbine" })
    const a5Tube = part({ part_id: "a5t", category: CAT.bufferTube, buffer_system: "A5" })
    const carbineBuffer = part({ part_id: "cb", category: CAT.buffer, buffer_system: "Carbine" })
    const a5Buffer = part({ part_id: "a5b", category: CAT.buffer, buffer_system: "A5" })
    const carbineStock = part({ part_id: "stock", category: CAT.stock, buffer_system: "Carbine" })
    const rifleStock = part({ part_id: "rifle-stock", category: CAT.stock, buffer_system: "Rifle", model: "MOE Rifle Stock" })

    expect(ids([scope])).toContain("optic-mount")
    expect(ids([scope, mount])).not.toContain("optic-mount")
    expect(ids([dot])).not.toContain("optic-mount")
    expect(ids([carbineTube, a5Buffer])).toContain("buffer-system")
    expect(ids([a5Tube, a5Buffer, carbineStock])).not.toContain("buffer-system")
    expect(ids([a5Tube, a5Buffer, carbineStock])).not.toContain("stock-tube")
    expect(ids([carbineTube, carbineBuffer, rifleStock])).toContain("stock-tube")
  })

  it("notes complete lowers, SBRs, and suppressors without failing the build", () => {
    const complete = part({
      part_id: "lower",
      category: CAT.lower,
      buffer_system: "Carbine",
      model: "Complete lower",
    })
    const brace = part({
      part_id: "brace",
      category: CAT.stock,
      buffer_system: "Carbine",
      model: "SBA3 Brace (Includes Mil-Spec Tube)",
    })
    const rifleStock = part({ part_id: "stock", category: CAT.stock, buffer_system: "Carbine", model: "CTR Stock" })
    const can = part({ part_id: "can", category: CAT.suppressor, thread_pitch: "SOCOM", notes: "requires SOCOM" })

    const lowerEval = evaluate(loadout([complete]))
    expect(lowerEval.issues.map((issue) => issue.id)).toContain("complete-lower")
    expect(lowerEval.status).toBe("compatible")
    expect(ids([barrel145, rifleStock])).toContain("nfa-sbr")
    expect(ids([barrel145, brace])).not.toContain("nfa-sbr")
    expect(ids([barrel16, rifleStock])).not.toContain("nfa-sbr")
    expect(ids([can])).toContain("nfa-can")
    expect(evaluate(loadout([barrel145, brace, part({ part_id: "tube", category: CAT.bufferTube, buffer_system: "Carbine" })])).issues.map((issue) => issue.id)).toContain("brace-tube")
  })

  it("keeps owned weight and drops owned price, treating blank weight as zero", () => {
    const grip = part({ part_id: "grip", category: CAT.grip, weight_oz: 2.5, lowest_price: 25 })
    const owned = evaluate(loadout([barrel300, grip], new Set(["grip"])))
    expect(owned.weightOz).toBe(2.5)
    expect(owned.price).toBe(100)
    expect(owned.ownedCount).toBe(1)
    expect(formatWeightPair(110.2)).toBe("6 lbs 14.2 oz")
    expect(formatWeightPair(28)).toBe("1 lb 12 oz")
    expect(formatMoney(129.95)).toBe("$129.95")
  })

  it("hides only hard conflicts for the slot being chosen", () => {
    const carbineTube = part({ part_id: "ct", category: CAT.gasTube, gas_length: "Carbine" })
    const midTube = part({ part_id: "mt", category: CAT.gasTube, gas_length: "Mid-Length" })
    expect(selectionConflict(carbineTube, loadout([barrel16]))).toBeTruthy()
    expect(selectionConflict(midTube, loadout([barrel16]))).toBeNull()
    const rail = part({ part_id: "rail", category: CAT.handguard, handguard_length_in: 9 })
    expect(selectionConflict(rail, loadout([barrel16]))).toBeNull()
  })

  it("hides assembly slots that a complete or piston part already covers", () => {
    const lower = part({ part_id: "cl", category: CAT.lower, model: "Complete lower", buffer_system: "Carbine" })
    const trigger = part({ part_id: "trg", category: CAT.trigger })
    const hiddenLower = hiddenCategories(loadout([lower, trigger]))
    expect(hiddenLower.has(CAT.lpk)).toBe(false)
    expect(hiddenLower.has(CAT.trigger)).toBe(false)
    expect(hiddenLower.has(CAT.grip)).toBe(true)
    expect(hiddenLower.has(CAT.bufferTube)).toBe(true)
    expect(hiddenLower.has(CAT.buffer)).toBe(true)
    expect(hiddenLower.has(CAT.stock)).toBe(true)

    const assembled = part({ part_id: "au", category: CAT.upper, model: "AR-15 Assembled Upper Receiver" })
    expect(hiddenCategories(loadout([assembled])).size).toBe(0)

    const upper = part({
      part_id: "cu",
      category: CAT.upper,
      model: "Complete Upper",
      notes: "Includes BCG and charging handle",
    })
    const hiddenUpper = hiddenCategories(loadout([upper]))
    expect(hiddenUpper.has(CAT.barrel)).toBe(true)
    expect(hiddenUpper.has(CAT.gasBlock)).toBe(true)
    expect(hiddenUpper.has(CAT.gasTube)).toBe(true)
    expect(hiddenUpper.has(CAT.handguard)).toBe(true)
    expect(hiddenUpper.has(CAT.muzzle)).toBe(true)
    expect(hiddenUpper.has(CAT.bcg)).toBe(true)
    expect(hiddenUpper.has(CAT.charging)).toBe(true)

    const piston = part({ part_id: "pu", category: CAT.upper, model: "Piston Upper" })
    const hiddenPiston = hiddenCategories(loadout([piston]))
    expect(hiddenPiston.has(CAT.gasTube)).toBe(true)
    expect(hiddenPiston.has(CAT.barrel)).toBe(false)

    const kit = part({ part_id: "pk", category: CAT.gasBlock, model: "Piston Conversion Kit" })
    expect(hiddenCategories(loadout([kit])).has(CAT.gasTube)).toBe(true)
  })
})

describe("catalog fitment", () => {
  const catalog = (id: string) => {
    const found = CATALOG_PARTS.find((entry) => entry.part_id === id)
    if (!found) throw new Error(`missing ${id}`)
    return found
  }

  it("reads caliber, tube, and buffer system from the product name", () => {
    expect(catalog("cat-055").caliber).toBe("9mm")
    expect(catalog("cat-055").thread_pitch).toBe("1/2x28")
    expect(catalog("cat-065").caliber).toBe("5.56")
    expect(catalog("cat-020").caliber).toBe("5.56")
    expect(catalog("cat-054").caliber).toBe(".30 cal")
    expect(catalog("cat-128").opticTube).toBe('1"')
    expect(catalog("cat-129").opticTube).toBe("35mm")
    expect(catalog("cat-031").gas_journal_in).toBe(0.75)
    expect(catalog("cat-034").gas_journal_in).toBe(0.625)
    expect(catalog("cat-116").tubeType).toBe("Mil-Spec")
    expect(catalog("cat-116").buffer_system).toBe("Carbine")
    expect(catalog("cat-097").buffer_system).toBe("Carbine")
    expect(catalog("cat-117").tubeType).toBe("Commercial")
    expect(catalog("cat-117").buffer_system).toBe("Carbine")
    expect(catalog("cat-104").buffer_system).toBe("A5")
    expect(catalog("cat-159").railMount).toBe("M-LOK")
    expect(catalog("cat-169").railMount).toBe("Picatinny (1913)")
  })

  it("flags catalog mismatches and hides them as hard conflicts", () => {
    const barrel = catalog("cat-020")
    const carbineBarrel = catalog("cat-021")
    expect(ids([barrel, catalog("cat-055")])).toContain("caliber-mismatch")
    const twentyTwo = CATALOG_PARTS.find((entry) => entry.category === CAT.muzzle && /\.22\s*cal/i.test(entry.model))
    const sixFive = CATALOG_PARTS.find((entry) => entry.category === CAT.muzzle && /6\.5\s*mm/i.test(entry.model))
    expect(twentyTwo && ids([barrel, twentyTwo])).toContain("caliber-mismatch")
    expect(sixFive && ids([barrel, sixFive])).toContain("caliber-mismatch")
    expect(ids([barrel, catalog("cat-054")])).toContain("caliber-mismatch")
    expect(selectionConflict(catalog("cat-055"), loadout([barrel]))).toBe("Muzzle device caliber does not match the barrel")
    expect(ids([barrel, catalog("cat-065")])).not.toContain("bcg-caliber")
    expect(ids([carbineBarrel, catalog("cat-038")])).toContain("gas-length")
    expect(ids([barrel, catalog("cat-038")])).not.toContain("gas-length")
    expect(ids([barrel, catalog("cat-034")])).not.toContain("gas-journal")
    expect(ids([catalog("cat-116"), catalog("cat-097")])).not.toContain("stock-tube")
    expect(ids([catalog("cat-117"), catalog("cat-097")])).toContain("stock-tube")
    expect(ids([catalog("cat-043"), catalog("cat-159")])).not.toContain("rail-mount:Foregrip")
    expect(ids([catalog("cat-043"), catalog("cat-169")])).toContain("rail-mount:Bipod")
    expect(selectionConflict(catalog("cat-169"), loadout([catalog("cat-043")]))).toBe(
      "Incompatible mount: Picatinny accessory requires a Picatinny/quad rail (or M-LOK adapter), not an M-LOK handguard",
    )
    expect(catalog("cat-123").opticType).toBe("integrated")
    expect(catalog("cat-124").opticType).toBe("integrated")
    expect(catalog("cat-125").opticType).toBe("integrated")
    expect(catalog("cat-126").opticType).toBe("tube")
    expect(catalog("cat-127").opticType).toBe("tube")
    expect(catalog("cat-126").opticTube).toBeNull()
    expect(ids([catalog("cat-123")])).not.toContain("optic-mount")
    expect(ids([catalog("cat-128")])).not.toContain("optic-mount")
    expect(ids([catalog("cat-123"), catalog("cat-132")])).toContain("optic-mount-unneeded")
    expect(selectionConflict(catalog("cat-132"), loadout([catalog("cat-123")]))).toBe(
      "Not needed — selected optic already has an integrated mount",
    )
    expect(ids([catalog("cat-126")])).toContain("optic-mount")
    expect(ids([catalog("cat-126"), catalog("cat-132")])).toContain("optic-tube-unverified")
    expect(ids([catalog("cat-126"), catalog("cat-132")])).not.toContain("optic-tube")
    expect(ids([catalog("cat-080")])).toContain("lpk-needs-trigger")
    expect(ids([catalog("cat-080"), part({ part_id: "trg", category: CAT.trigger })])).not.toContain("lpk-needs-trigger")

    const scope = part({ part_id: "scope35", category: CAT.optic, model: "LPVO", notes: "35mm tube" })
    expect(ids([scope, catalog("cat-128")])).toContain("optic-tube")
    expect(ids([scope, catalog("cat-129")])).not.toContain("optic-tube")
    expect(selectionConflict(catalog("cat-128"), loadout([scope]))).toBe("Scope tube does not match the mount")
  })

  it("treats a barreled upper with BCG as already including those parts", () => {
    const upper = catalog("cat-010")
    expect(upper.barrel_length_in).toBe(16)
    expect(upper.gas_length).toBe("Mid-Length")
    const hidden = hiddenCategories(loadout([upper]))
    expect(hidden.has(CAT.barrel)).toBe(true)
    expect(hidden.has(CAT.bcg)).toBe(true)
    expect(hidden.has(CAT.charging)).toBe(true)
    expect(hiddenCategories(loadout([catalog("cat-014")])).has(CAT.barrel)).toBe(false)
  })
})

describe("mount metadata", () => {
  it("labels suppressor and muzzle ecosystems and keeps HUB cans adapter-friendly", () => {
    const sandman = applyMountMetadata(
      part({ part_id: "sandman", category: CAT.suppressor, brand: "Dead Air", model: "Sandman-S", thread_pitch: "KeyMo" }),
    )
    const rc2 = applyMountMetadata(
      part({ part_id: "rc2", category: CAT.suppressor, brand: "SureFire", model: "SOCOM556-RC2", thread_pitch: "SOCOM" }),
    )
    const hub = applyMountMetadata(
      part({
        part_id: "polo",
        category: CAT.suppressor,
        brand: "Otter Creek Labs",
        model: "Polonium",
        thread_pitch: "HUB (1.375x24)",
        notes: "includes 1/2x28 direct-thread mount",
      }),
    )
    const nox = applyMountMetadata(
      part({ part_id: "nox", category: CAT.muzzle, model: "KeyMo NOX", thread_pitch: "1/2x28", notes: "KeyMo suppressor mount" }),
    )
    const warcomp = applyMountMetadata(
      part({ part_id: "warcomp", category: CAT.muzzle, brand: "SureFire", model: "WARCOMP", thread_pitch: "1/2x28", notes: "SOCOM suppressor mount" }),
    )
    const birdcage = applyMountMetadata(
      part({ part_id: "a2", category: CAT.muzzle, model: "A2 Birdcage", thread_pitch: "1/2x28" }),
    )
    const direct = applyMountMetadata(
      part({
        part_id: "dt",
        category: CAT.suppressorMount,
        brand: "Rearden Manufacturing",
        model: "HUB Direct Thread Mount - 1/2x28",
        thread_pitch: "HUB (1.375x24) / 1/2x28",
      }),
    )

    expect(sandman.mountSystem).toBe(MOUNT.keymo)
    expect(rc2.mountSystem).toBe(MOUNT.socom)
    expect(hub.hubCompatible).toBe(true)
    expect(hub.mountSystem).toBe(MOUNT.hub)
    expect(rc2.hubCompatible).toBe(false)
    expect(sandman.hubCompatible).toBe(false)
    expect(nox.mountSystem).toBe(MOUNT.keymo)
    expect(warcomp.mountSystem).toBe(MOUNT.socom)
    expect(birdcage.mountSystem).toBe(MOUNT.plain)
    expect(direct.mountSystem).toBe(MOUNT.direct)
    expect(muzzleFitsSuppressor(nox, sandman, null)).toBe(true)
    expect(muzzleFitsSuppressor(warcomp, sandman, null)).toBe(false)
    expect(suppressorFitsMuzzle(hub, nox)).toBe(true)
    expect(suppressorFitsMuzzle(rc2, nox)).toBe(false)
    expect(suppressorFitsMuzzle(rc2, warcomp)).toBe(true)
    expect(muzzleFitsSuppressor(nox, hub, direct)).toBe(false)

    const proprietary = applyMountMetadata(
      part({ part_id: "rc2b", category: CAT.suppressor, brand: "SureFire", model: "RC2", thread_pitch: "SOCOM" }),
    )
    const adapter = part({ part_id: "atlas", category: CAT.suppressorMount, thread_pitch: "HUB (1.375x24) / Plan-B" })
    expect(ids([proprietary, adapter])).toContain("mount-on-non-hub")
    expect(hiddenCategories(loadout([proprietary, adapter])).has(CAT.suppressorMount)).toBe(true)

    const directCan = applyMountMetadata(
      part({ part_id: "dt-can", category: CAT.suppressor, model: "Direct Thread Can", thread_pitch: "1/2x28" }),
    )
    const bird = part({ part_id: "bird", category: CAT.muzzle, model: "A2 Birdcage", thread_pitch: "1/2x28" })
    const directIssue = evaluate(loadout([directCan, bird])).issues.find((issue) => issue.id === "direct-thread-with-muzzle")
    expect(directIssue?.title).toBe("Remove muzzle device when using a direct-thread suppressor/mount")
    expect(evaluate(loadout([hub, direct, bird])).issues.find((issue) => issue.id === "hub-direct-with-muzzle")?.title).toBe(
      "Remove muzzle device when using a direct-thread suppressor/mount",
    )
  })
})

describe("rail mounts", () => {
  const mlokRail = part({ part_id: "hg-mlok", category: CAT.handguard, brand: "BCM", model: "MCMR M-LOK Handguard" })
  const mlokTopRail = part({ part_id: "hg-top", category: CAT.handguard, brand: "BCM", model: "MCMR M-LOK Handguard", notes: "full top Picatinny rail" })
  const quadRail = part({ part_id: "hg-quad", category: CAT.handguard, model: "Quad Rail Handguard" })
  const keymodRail = part({ part_id: "hg-key", category: CAT.handguard, model: "KeyMod Handguard" })
  const picLight = part({ part_id: "light-pic", category: CAT.light, model: "REIN", notes: "includes Picatinny mount" })
  const mlokLight = part({ part_id: "light-mlok", category: CAT.light, model: "Scout Light", notes: "M-LOK mount", lowest_price: 80 })
  const cheapPicLight = part({ ...picLight, lowest_price: 40 })
  const mlokGrip = part({ part_id: "grip-mlok", category: CAT.foregrip, model: "MVG", railMount: "M-LOK" })
  const adapter = part({
    part_id: "section",
    category: CAT.rail,
    model: "M-LOK Picatinny Rail Section",
    notes: "5-slot 1913 rail section",
  })

  it("rejects a Picatinny accessory on an M-LOK handguard until a rail section is added", () => {
    const mismatch = evaluate(loadout([mlokRail, picLight]))
    const issue = mismatch.issues.find((item) => item.id === "rail-mount:Weapon Light")
    expect(issue?.title).toBe(
      "Incompatible mount: Picatinny accessory requires a Picatinny/quad rail (or M-LOK adapter), not an M-LOK handguard",
    )
    expect(evaluate(loadout([mlokRail, picLight, adapter])).issues.some((item) => item.id.startsWith("rail-mount:"))).toBe(false)
    expect(ids([mlokTopRail, picLight])).not.toContain("rail-mount:Weapon Light")
    expect(ids([quadRail, mlokGrip])).toContain("rail-mount:Foregrip")
    expect(selectionConflict(mlokGrip, loadout([quadRail]))).toBe(
      "Incompatible mount: M-LOK accessory requires an M-LOK handguard, not a Picatinny/quad rail",
    )
    expect(ids([mlokRail, mlokGrip])).not.toContain("rail-mount:Foregrip")
    expect(ids([keymodRail, mlokGrip])).toContain("rail-mount:Foregrip")
  })

  it("keeps a budget build on accessories that match the handguard", () => {
    const build = generateBudgetBuild([mlokRail, cheapPicLight, mlokLight])
    expect(build[CAT.handguard]?.partId).toBe("hg-mlok")
    expect(build[CAT.light]?.partId).toBe("light-mlok")
  })
})

describe("share links", () => {
  it("round-trips part ids and owned flags in category order", () => {
    const encoded = encodeBuild({
      [CAT.optic]: { partId: "opt-1", owned: true },
      [CAT.barrel]: { partId: "brl-1", owned: false },
    })
    expect(encoded).toBe("brl-1,opt-1*")
    expect(decodeBuild(encoded)).toEqual([
      { partId: "brl-1", owned: false },
      { partId: "opt-1", owned: true },
    ])
  })

  it("writes a markdown list that marks owned parts", () => {
    const grip = part({
      part_id: "grip",
      category: CAT.grip,
      brand: "Magpul",
      model: "MOE Grip",
      weight_oz: 2.5,
      lowest_price: 21.95,
      retailer_name: "Primary Arms",
      retailer_url: "https://example.com/grip",
    })
    const text = formatBuildList(loadout([grip], new Set(["grip"])), evaluate(loadout([grip], new Set(["grip"]))))
    expect(text).toContain("**Pistol Grip:** Magpul MOE Grip")
    expect(text).toContain("Owned")
    expect(text).not.toContain("example.com")
    expect(text).toContain("[at Primary Arms](https://www.primaryarms.com/search?keywords=Magpul%20MOE%20Grip)")
    expect(text).toContain("Status: Compatible")
  })
})

describe("smart builds", () => {
  const barrel = part({
    part_id: "barrel",
    category: CAT.barrel,
    barrel_length_in: 16,
    gas_length: "mid-length",
    thread_pitch: "1/2x28",
    lowest_price: 180,
    msrp: 200,
    weight_oz: 24,
  })
  const shortRail = part({
    part_id: "rail-short",
    category: CAT.handguard,
    handguard_length_in: 9,
    lowest_price: 40,
    msrp: 80,
    weight_oz: 8,
  })
  const coveringRail = part({
    part_id: "rail-cover",
    category: CAT.handguard,
    handguard_length_in: 13,
    lowest_price: 90,
    msrp: 100,
    weight_oz: 12,
    rating: 4.8,
    review_count: 20,
  })
  const midTube = part({
    part_id: "tube-mid",
    category: CAT.gasTube,
    gas_length: "mid-length",
    lowest_price: 15,
    msrp: 18,
    weight_oz: 1,
  })
  const carbineTube = part({
    part_id: "tube-carbine",
    category: CAT.gasTube,
    gas_length: "carbine",
    lowest_price: 8,
    msrp: 40,
    weight_oz: 1,
  })
  const factoryBarrel = part({
    part_id: "factory-barrel",
    category: CAT.barrel,
    isOemStock: true,
    lowest_price: 1,
    msrp: 400,
    weight_oz: 10,
  })

  it("pins the steepest buyable discount and ignores factory-only parts", () => {
    const deals = [factoryBarrel, barrel, shortRail, coveringRail]
    expect(bestDealId(deals)).toBe("rail-short")
    expect(bestDealId(deals.filter((item) => item.category === CAT.handguard))).toBe("rail-short")
    expect(bestDealId([factoryBarrel])).toBeNull()
  })

  it("keeps a deal build on a matching gas tube instead of a bigger discount", () => {
    const build = generateSmartBuild([barrel, midTube, carbineTube, coveringRail, shortRail], "deal")
    expect(build[CAT.gasTube]?.partId).toBe("tube-mid")
    expect(build[CAT.handguard]?.partId).toBe("rail-cover")
    expect(build[CAT.barrel]?.partId).toBe("barrel")
    expect(evaluate(loadout([barrel, midTube, coveringRail])).issues.filter((issue) => issue.severity === "error")).toEqual([])
  })

  it("picks the cheapest, lightest, and highest-rated compatible part", () => {
    const heavyCheap = part({
      part_id: "grip-cheap",
      category: CAT.grip,
      lowest_price: 12,
      weight_oz: 4,
      rating: 3,
      review_count: 4,
    })
    const lightRated = part({
      part_id: "grip-light",
      category: CAT.grip,
      lowest_price: 30,
      weight_oz: 1.5,
      rating: 4.9,
      review_count: 40,
    })
    expect(generateSmartBuild([heavyCheap, lightRated], "budget")[CAT.grip]?.partId).toBe("grip-cheap")
    expect(generateSmartBuild([heavyCheap, lightRated], "lightest")[CAT.grip]?.partId).toBe("grip-light")
    expect(generateSmartBuild([heavyCheap, lightRated], "rated")[CAT.grip]?.partId).toBe("grip-light")
  })

  it("reads a custom request into length, suppressor, budget, and optic", () => {
    const light = parseBuildRequest('lightweight 11.5" suppressed build under $1,400')
    expect(light.goal).toBe("lightest")
    expect(light.barrelLength).toBe(11.5)
    expect(light.suppressed).toBe(true)
    expect(light.maxPrice).toBe(1400)
    const duty = parseBuildRequest("duty mid-length rifle with LPVO")
    expect(duty.goal).toBe("rated")
    expect(duty.gasLength).toBe("mid-length")
    expect(duty.optic).toBe("lpvo")
  })

  it("keeps a requested build on buyable parts that fit the length, gas, and optic", () => {
    const short = part({
      part_id: "b115",
      category: CAT.barrel,
      barrel_length_in: 11.5,
      gas_length: "carbine",
      thread_pitch: "1/2x28",
      lowest_price: 160,
      weight_oz: 16,
    })
    const factoryShort = part({ ...short, part_id: "oem-115", oemOnly: true, lowest_price: 1, weight_oz: 1 })
    const long = part({
      part_id: "b16",
      category: CAT.barrel,
      barrel_length_in: 16,
      gas_length: "mid-length",
      thread_pitch: "1/2x28",
      lowest_price: 40,
      weight_oz: 8,
    })
    const carbineTube = part({ part_id: "tube-car", category: CAT.gasTube, gas_length: "carbine", lowest_price: 12, weight_oz: 1 })
    const midTube = part({ part_id: "tube-mid", category: CAT.gasTube, gas_length: "mid-length", lowest_price: 8, weight_oz: 1 })
    const rail = part({ part_id: "rail-10", category: CAT.handguard, handguard_length_in: 10.5, lowest_price: 90, weight_oz: 7 })
    const can = part({ part_id: "hub-can", category: CAT.suppressor, hubCompatible: true, lowest_price: 500, weight_oz: 12, model: "HUB suppressor" })
    const lpvo = part({ part_id: "lpvo", category: CAT.optic, model: "1-6 LPVO", notes: "30mm tube", lowest_price: 300, weight_oz: 18, rating: 4.6 })
    const lpvoMount = part({ part_id: "mount-30", category: CAT.opticMount, model: "30mm Cantilever Mount", notes: "30mm tube", lowest_price: 120, weight_oz: 6 })
    const dot = part({ part_id: "dot", category: CAT.optic, model: "Red Dot", lowest_price: 100, weight_oz: 4, rating: 4.9 })
    const light = generateRequestedBuild(
      [short, factoryShort, long, carbineTube, midTube, rail, can],
      'lightweight 11.5" suppressed build under $1,400',
    )
    expect(light[CAT.barrel]?.partId).toBe("b115")
    expect(light[CAT.gasTube]?.partId).toBe("tube-car")
    expect(light[CAT.suppressor]?.partId).toBe("hub-can")
    const duty = generateRequestedBuild([long, short, carbineTube, midTube, lpvo, lpvoMount, dot], "duty mid-length rifle with LPVO")
    expect(duty[CAT.barrel]?.partId).toBe("b16")
    expect(duty[CAT.gasTube]?.partId).toBe("tube-mid")
    expect(duty[CAT.optic]?.partId).toBe("lpvo")
    expect(duty[CAT.opticMount]?.partId).toBe("mount-30")
  })

  it("keeps catalog presets and generated builds free of warnings", () => {
    const prompts = [
      "budget 16 inch 5.56 carbine",
      "CQB 11.5 red dot",
      "general purpose 16 mid-length rifle",
      "recce 16 mid-length LPVO",
      "precision 18 inch rifle-length scope",
      "budget 10.5 pistol red dot",
      "lightweight 14.5 suppressed 5.56 under $2000",
      "300 blackout 9 inch pistol",
      "duty mid-length rifle with LPVO",
      "cheap 16 inch rifle with red dot",
    ]
    const builds = [
      generateBudgetBuild(CATALOG_PARTS),
      ...(["deal", "budget", "lightest", "rated"] as const).map((goal) => generateSmartBuild(CATALOG_PARTS, goal)),
      ...prompts.map((prompt) => generateRequestedBuild(CATALOG_PARTS, prompt)),
    ]
    for (const build of builds) {
      const next: Loadout = {}
      for (const slot of Object.values(build)) {
        if (!slot) continue
        const found = CATALOG_PARTS.find((part) => part.part_id === slot.partId)
        if (!found) continue
        next[found.category] = { part: found, owned: slot.owned }
      }
      const problems = evaluate(next).issues.filter((issue) => issue.severity === "error" || issue.severity === "warning")
      expect(problems.map((issue) => issue.title)).toEqual([])
    }
  })

  it("counts dollars off MSRP for the deal build", () => {
    const build = generateSmartBuild([barrel, midTube], "deal")
    expect(buildSavings([barrel, midTube], build)).toBeCloseTo(23)
  })
})

describe("factory rifles", () => {
  it("loads every factory preset with owned parts and no fitment errors", () => {
    const byId = new Map(CATALOG_PARTS.map((part) => [part.part_id, part]))
    expect(PRESET_RIFLES.length).toBe(18)
    for (const rifle of PRESET_RIFLES) {
      const loadout: Loadout = {}
      for (const partId of Object.values(slotsFor(rifle))) {
        const found = byId.get(partId)
        expect(found, `${rifle.id} ${partId}`).toBeTruthy()
        if (!found) continue
        expect(found.isOemStock).toBe(true)
        loadout[found.category] = { part: found, owned: true }
      }
      const evaluation = evaluate(loadout)
      expect(evaluation.price, rifle.id).toBe(0)
      expect(
        evaluation.issues.filter((issue) => issue.severity === "error" || issue.severity === "warning").map((issue) => issue.title),
        rifle.id,
      ).toEqual([])
    }
  })
})
