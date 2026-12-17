import { CAT, COMPLETE_LOWER_SLOTS, COMPLETE_UPPER_SLOTS } from "./categories"
import { MOUNT, RAIL, boreFamily, isQdMountSystem, normalizeRail, opticClass, railInterfaces, statedOpticTube } from "./data/parts"
import { partWeightOz } from "./format"
import type { Evaluation, Issue, Loadout, Part, Status } from "./types"

/** Rail length that usually covers a low-profile gas block for each gas system. */
export const GAS_BLOCK_COVER_IN: Record<string, number> = {
  pistol: 7,
  carbine: 9.5,
  "mid-length": 11.75,
  rifle: 15,
}

type Eco = "socom" | "keymo" | "huxwrx" | "planb" | "yhm" | "asr"

const ECO_LABEL: Record<Eco, string> = {
  socom: MOUNT.socom,
  keymo: MOUNT.keymo,
  huxwrx: MOUNT.huxwrx,
  planb: MOUNT.planb,
  yhm: MOUNT.yhm,
  asr: MOUNT.asr,
}

const SYSTEM_ECO: Record<string, Eco> = {
  [MOUNT.socom]: "socom",
  [MOUNT.keymo]: "keymo",
  [MOUNT.huxwrx]: "huxwrx",
  [MOUNT.planb]: "planb",
  [MOUNT.yhm]: "yhm",
  [MOUNT.asr]: "asr",
}

const STATUS_RANK: Record<Status, number> = {
  compatible: 0,
  warning: 1,
  incompatible: 2,
}

function pick(loadout: Loadout, category: string): Part | null {
  return loadout[category]?.part ?? null
}

function token(value: string | null | undefined): string {
  return (value ?? "").trim().toLowerCase()
}

function fractionThread(value: string | null | undefined): string | null {
  const match = (value ?? "").match(/(\d\/\d+)\s*x\s*(\d+)/i)
  if (!match) return null
  return `${match[1].toLowerCase()}x${match[2].toLowerCase()}`
}

function ecosystem(part: Part): Eco | null {
  if (part.mountSystem) return part.mountSystem in SYSTEM_ECO ? SYSTEM_ECO[part.mountSystem] : null
  const pitch = part.thread_pitch ?? ""
  const fromPitch = matchEco(pitch)
  if (fromPitch) return fromPitch
  return matchEco(`${part.model} ${part.notes ?? ""}`)
}

function matchEco(text: string): Eco | null {
  if (/socom/i.test(text)) return "socom"
  if (/keymo/i.test(text)) return "keymo"
  if (/silencerco|\basr\b/i.test(text)) return "asr"
  if (/huxwrx/i.test(text)) return "huxwrx"
  if (/plan-b|cherry bomb|cherry-bomb|rearden/i.test(text)) return "planb"
  if (/\byhm\b|phantom|\bsrx\b/i.test(text)) return "yhm"
  return null
}

function isHubSuppressor(part: Part): boolean {
  return part.hubCompatible === true || (part.category === CAT.suppressor && /hub/i.test(part.thread_pitch ?? ""))
}

export function isDirectThreadSuppressor(part: Part): boolean {
  return part.category === CAT.suppressor && !!part.mountSystem?.startsWith("Direct Thread")
}

const HUB_ADAPTERS = new Set<Eco>(["keymo", "planb", "yhm"])

/** Muzzle device locks onto this suppressor, including HUB cans once an adapter ecosystem is known. */
export function muzzleFitsSuppressor(muzzle: Part, suppressor: Part, mount: Part | null): boolean {
  if (isDirectThreadSuppressor(suppressor)) return false
  if (isHubSuppressor(suppressor)) {
    if (mount?.mountSystem?.startsWith("Direct Thread")) return false
    const adapter = mount ? ecosystem(mount) : null
    if (adapter) return ecosystem(muzzle) === adapter
    const muzzleEco = ecosystem(muzzle)
    return !!muzzleEco && HUB_ADAPTERS.has(muzzleEco)
  }
  const eco = ecosystem(suppressor)
  return !!eco && ecosystem(muzzle) === eco
}

export type MountRelation = "match" | "mismatch" | "neutral"

function partLabel(part: Part | null): string | null {
  return part ? `${part.brand} ${part.model}` : null
}

function sameSystem(left: string | null | undefined, right: string | null | undefined): boolean {
  return !!left && !!right && left === right
}

/** Exact ecosystem match for the suppressor, HUB adapter, and muzzle device chain. */
export function mountRelation(candidate: Part, loadout: Loadout): { relation: MountRelation; partner: string | null } {
  const suppressor = pick(loadout, CAT.suppressor)
  const mount = pick(loadout, CAT.suppressorMount)
  const muzzle = pick(loadout, CAT.muzzle)
  const neutral = { relation: "neutral" as const, partner: null }

  if (candidate.category === CAT.muzzle) {
    if (suppressor && isDirectThreadSuppressor(suppressor)) return { relation: "mismatch", partner: partLabel(suppressor) }
    if (mount?.mountSystem?.startsWith("Direct Thread")) return { relation: "mismatch", partner: partLabel(mount) }
    if (suppressor && isHubSuppressor(suppressor)) {
      if (!mount?.mountSystem || mount.mountSystem === MOUNT.hub) return neutral
      if (sameSystem(candidate.mountSystem, mount.mountSystem)) return { relation: "match", partner: partLabel(mount) }
      return { relation: "mismatch", partner: partLabel(mount) }
    }
    if (suppressor?.mountSystem && suppressor.mountSystem !== MOUNT.hub) {
      if (sameSystem(candidate.mountSystem, suppressor.mountSystem)) return { relation: "match", partner: partLabel(suppressor) }
      return { relation: "mismatch", partner: partLabel(suppressor) }
    }
    return neutral
  }

  if (candidate.category === CAT.suppressorMount) {
    if (suppressor && !isHubSuppressor(suppressor)) return { relation: "mismatch", partner: partLabel(suppressor) }
    const direct = candidate.mountSystem?.startsWith("Direct Thread")
    if (direct && muzzle) return { relation: "mismatch", partner: partLabel(muzzle) }
    if (muzzle?.mountSystem && isQdMountSystem(muzzle.mountSystem)) {
      if (!direct && sameSystem(candidate.mountSystem, muzzle.mountSystem)) return { relation: "match", partner: partLabel(muzzle) }
      if (!direct) return { relation: "mismatch", partner: partLabel(muzzle) }
    }
    if (suppressor && isHubSuppressor(suppressor)) return { relation: "match", partner: partLabel(suppressor) }
    return neutral
  }

  if (candidate.category === CAT.suppressor) {
    if (candidate.hubCompatible === false && mount) return { relation: "mismatch", partner: partLabel(mount) }
    if (isDirectThreadSuppressor(candidate)) {
      if (muzzle) return { relation: "mismatch", partner: partLabel(muzzle) }
      return neutral
    }
    if (isHubSuppressor(candidate)) {
      if (mount?.mountSystem?.startsWith("Direct Thread")) {
        return muzzle ? { relation: "mismatch", partner: partLabel(muzzle) } : { relation: "match", partner: partLabel(mount) }
      }
      if (mount && muzzle?.mountSystem && isQdMountSystem(muzzle.mountSystem)) {
        if (sameSystem(mount.mountSystem, muzzle.mountSystem)) return { relation: "match", partner: partLabel(mount) }
        return { relation: "mismatch", partner: partLabel(mount) }
      }
      if (mount) return { relation: "match", partner: partLabel(mount) }
      return neutral
    }
    if (muzzle?.mountSystem) {
      if (sameSystem(candidate.mountSystem, muzzle.mountSystem)) return { relation: "match", partner: partLabel(muzzle) }
      return { relation: "mismatch", partner: partLabel(muzzle) }
    }
    return neutral
  }

  return neutral
}

/** Suppressor, including a HUB can, can mount on this QD muzzle device. */
export function suppressorFitsMuzzle(suppressor: Part, muzzle: Part): boolean {
  const muzzleEco = ecosystem(muzzle)
  if (!muzzleEco || !isQdMountSystem(muzzle.mountSystem ?? ECO_LABEL[muzzleEco])) return false
  if (isHubSuppressor(suppressor)) return HUB_ADAPTERS.has(muzzleEco)
  return ecosystem(suppressor) === muzzleEco
}

function directThread(part: Part): string | null {
  if (part.category !== CAT.suppressorMount) return null
  const pitch = part.thread_pitch ?? ""
  // QD adapters name an ecosystem in thread_pitch (Plan-B, KeyMo, YHM).
  // Direct-thread caps name a barrel thread such as 1/2x28, which itself contains a slash.
  if (matchEco(pitch)) return null
  const threads = [...pitch.matchAll(/(\d\/\d+)\s*x\s*(\d+)/gi)].map(
    (match) => `${match[1].toLowerCase()}x${match[2].toLowerCase()}`,
  )
  return threads.at(-1) ?? null
}

function shipsWithDevice(part: Part): boolean {
  return /includes/i.test(`${part.model} ${part.notes ?? ""}`)
}

function isBrace(part: Part): boolean {
  return /brace|pistol stabil/i.test(`${part.model} ${part.notes ?? ""}`)
}

function tubeSize(part: Part): string | null {
  return part.opticTube ?? statedOpticTube(`${part.model} ${part.notes ?? ""}`)
}

function partFamily(part: Part): ReturnType<typeof boreFamily> {
  return boreFamily(part.caliber ?? `${part.model} ${part.notes ?? ""}`)
}

function lpkOmitsTrigger(part: Part): boolean {
  return /no fcg|without fcg|does not include (?:the )?fire control/i.test(specText(part))
}

function lpkIncludesTrigger(part: Part): boolean {
  return /w\/\s*(?:an?\s+)?(?:act\s+)?trigger|with\s+(?:an?\s+)?(?:act\s+)?trigger|includes\s+(?:an?\s+)?(?:fire control|trigger)/i.test(specText(part))
}

function stockFitsTube(stock: Part, tube: Part): boolean {
  if (stock.tubeType && tube.tubeType && stock.tubeType !== tube.tubeType) return false
  const stockSystem = token(stock.buffer_system)
  const tubeSystem = token(tube.buffer_system)
  if (!stockSystem || !tubeSystem) return true
  if (tubeSystem === "a5") return stockSystem === "carbine" || stockSystem === "a5"
  return stockSystem === tubeSystem
}

function statusOf(issues: Issue[]): Status {
  let status: Status = "compatible"
  for (const issue of issues) {
    const next: Status =
      issue.severity === "error" ? "incompatible" : issue.severity === "warning" ? "warning" : "compatible"
    if (STATUS_RANK[next] > STATUS_RANK[status]) status = next
  }
  return status
}

export function evaluate(loadout: Loadout): Evaluation {
  const issues: Issue[] = []
  const barrel = pick(loadout, CAT.barrel)
  const gasTube = pick(loadout, CAT.gasTube)
  const gasBlock = pick(loadout, CAT.gasBlock)
  const handguard = pick(loadout, CAT.handguard)
  const muzzle = pick(loadout, CAT.muzzle)
  const suppressor = pick(loadout, CAT.suppressor)
  const mount = pick(loadout, CAT.suppressorMount)
  const optic = pick(loadout, CAT.optic)
  const opticMount = pick(loadout, CAT.opticMount)
  const bufferTube = pick(loadout, CAT.bufferTube)
  const buffer = pick(loadout, CAT.buffer)
  const stock = pick(loadout, CAT.stock)
  const lower = pick(loadout, CAT.lower)

  if (barrel?.gas_length && gasTube?.gas_length && token(barrel.gas_length) !== token(gasTube.gas_length)) {
    issues.push({
      id: "gas-length",
      severity: "error",
      title: "Gas system mismatch",
      detail: `The barrel is ${barrel.gas_length} gas and the gas tube is ${gasTube.gas_length}. Those lengths have to match.`,
      slots: [CAT.barrel, CAT.gasTube],
    })
  }

  if (
    barrel?.gas_journal_in != null &&
    gasBlock?.gas_journal_in != null &&
    Math.abs(barrel.gas_journal_in - gasBlock.gas_journal_in) >= 0.005
  ) {
    issues.push({
      id: "gas-journal",
      severity: "error",
      title: "Gas block journal mismatch",
      detail: `The barrel journal is ${barrel.gas_journal_in.toFixed(3)} in and the gas block is ${gasBlock.gas_journal_in.toFixed(3)} in.`,
      slots: [CAT.barrel, CAT.gasBlock],
    })
  }

  if (handguard) checkRailMounts(issues, handguard, loadout)

  if (barrel?.barrel_length_in != null && handguard?.handguard_length_in != null) {
    if (handguard.handguard_length_in >= barrel.barrel_length_in && !suppressor) {
      issues.push({
        id: "handguard-length",
        severity: "warning",
        title: "Handguard reaches the muzzle",
        detail: `The ${handguard.handguard_length_in} in rail is as long as or longer than the ${barrel.barrel_length_in} in barrel. It will pass the muzzle unless it is tucked under a suppressor.`,
        slots: [CAT.handguard, CAT.barrel],
      })
    }

    const cover = GAS_BLOCK_COVER_IN[token(barrel.gas_length)]
    const fixedSight =
      !!gasBlock && /front sight|\bfsb\b|\ba2 front\b/i.test(`${gasBlock.model} ${gasBlock.notes ?? ""}`)
    if (cover != null && handguard.handguard_length_in < cover && !fixedSight) {
      issues.push({
        id: "gas-block-exposed",
        severity: "warning",
        title: "Gas block likely exposed",
        detail: `A ${barrel.gas_length} gas system usually needs about ${cover} in of rail to cover a low-profile block. This rail is ${handguard.handguard_length_in} in.`,
        slots: [CAT.handguard, CAT.barrel],
      })
    }
  }

  const barrelThread = fractionThread(barrel?.thread_pitch)
  const muzzleThread = fractionThread(muzzle?.thread_pitch)
  if (barrel && muzzle && barrelThread && muzzleThread && barrelThread !== muzzleThread) {
    issues.push({
      id: "muzzle-thread",
      severity: "error",
      title: "Muzzle thread mismatch",
      detail: `The barrel is threaded ${barrelThread} and the muzzle device is ${muzzleThread}.`,
      slots: [CAT.barrel, CAT.muzzle],
    })
  }

  if (suppressor && mount && !isHubSuppressor(suppressor)) {
    issues.push({
      id: "mount-on-non-hub",
      severity: "error",
      title: "Suppressor mount only fits a HUB suppressor",
      detail: `${suppressor.brand} ${suppressor.model} uses a ${suppressor.mountSystem ?? "proprietary"} attachment and does not take a separate HUB adapter.`,
      slots: [CAT.suppressor, CAT.suppressorMount],
    })
  }

  if (suppressor && isDirectThreadSuppressor(suppressor) && muzzle) {
    issues.push({
      id: "direct-thread-with-muzzle",
      severity: "error",
      title: "Remove muzzle device when using a direct-thread suppressor/mount",
      detail: `${suppressor.brand} ${suppressor.model} threads onto the barrel, so the muzzle device has to come off.`,
      slots: [CAT.suppressor, CAT.muzzle],
    })
  }

  if (suppressor && isHubSuppressor(suppressor)) {
    checkHub(issues, suppressor, mount, muzzle, barrelThread)
  } else if (suppressor) {
    checkProprietaryCan(issues, suppressor, muzzle)
  } else if (mount) {
    issues.push({
      id: "mount-without-can",
      severity: "warning",
      title: "Suppressor mount needs a suppressor",
      detail: "This adapter has nothing to thread into yet. Add a HUB suppressor or remove the mount.",
      slots: [CAT.suppressorMount],
    })
  }

  const kind = optic ? opticClass(optic) : null
  const opticSize = optic && kind === "tube" ? tubeSize(optic) : null
  const mountSize = opticMount ? tubeSize(opticMount) : null
  if (kind === "integrated" && opticMount) {
    issues.push({
      id: "optic-mount-unneeded",
      severity: "error",
      title: "Not needed — selected optic already has an integrated mount",
      detail: `${optic?.brand} ${optic?.model} includes its own Picatinny mount. A separate 1", 30mm, 34mm, or 35mm scope mount is not used with this optic.`,
      slots: [CAT.optic, CAT.opticMount],
    })
  } else if (kind === "tube" && opticSize && mountSize && opticSize !== mountSize) {
    issues.push({
      id: "optic-tube",
      severity: "error",
      title: "Scope tube does not match the mount",
      detail: `The optic is a ${opticSize} tube and the mount is ${mountSize}.`,
      slots: [CAT.optic, CAT.opticMount],
    })
  } else if (kind === "tube" && optic && !opticMount) {
    issues.push({
      id: "optic-mount",
      severity: "warning",
      title: opticSize ? `${opticSize} scope needs a mount` : "Scope needs a mount",
      detail: opticSize
        ? `This optic uses a ${opticSize} tube. Add a ${opticSize} scope mount before you treat the build as ready to assemble.`
        : `This scope needs a scope mount. Match the tube diameter: 1", 30mm, 34mm, or 35mm.`,
      slots: [CAT.optic, CAT.opticMount],
    })
  } else if (kind === "tube" && optic && opticMount && (!opticSize || !mountSize)) {
    issues.push({
      id: "optic-tube-unverified",
      severity: "warning",
      title: "Confirm the scope tube matches the mount",
      detail: opticSize
        ? `The optic is a ${opticSize} tube. ${opticMount.brand} ${opticMount.model} does not state a ring size.`
        : `This scope does not state a tube diameter. Use a mount that matches it: 1", 30mm, 34mm, or 35mm.`,
      slots: [CAT.optic, CAT.opticMount],
    })
  }

  const barrelFamily = barrel ? partFamily(barrel) : null
  if (barrelFamily && muzzle) {
    const muzzleFamily = partFamily(muzzle)
    if (muzzleFamily && muzzleFamily !== barrelFamily) {
      issues.push({
        id: "caliber-mismatch",
        severity: "error",
        title: "Muzzle device caliber does not match the barrel",
        detail: `The barrel is ${barrel?.caliber ?? barrelFamily} and ${muzzle.brand} ${muzzle.model} is ${muzzle.caliber ?? muzzleFamily}. Matching threads are not the same as a matching bore.`,
        slots: [CAT.barrel, CAT.muzzle],
      })
    }
  }
  const bcg = pick(loadout, CAT.bcg)
  if (barrelFamily && bcg) {
    const bcgFamily = partFamily(bcg)
    const bcgFits = bcgFamily === barrelFamily || (bcgFamily === "556" && barrelFamily === "300")
    if (bcgFamily && !bcgFits) {
      issues.push({
        id: "bcg-caliber",
        severity: "error",
        title: "Bolt carrier group caliber does not match the barrel",
        detail: `The barrel is ${barrel?.caliber ?? barrelFamily} and ${bcg.brand} ${bcg.model} is ${bcg.caliber ?? bcgFamily}. A 5.56 carrier also runs .300 BLK. A 9mm carrier does not.`,
        slots: [CAT.barrel, CAT.bcg],
      })
    }
  }
  const magazine = pick(loadout, CAT.magazine)
  if (barrelFamily && magazine) {
    const magazineFamily = partFamily(magazine)
    const magazineFits = magazineFamily === barrelFamily || (magazineFamily === "556" && barrelFamily === "300")
    if (magazineFamily && !magazineFits) {
      issues.push({
        id: "magazine-caliber",
        severity: "error",
        title: "Magazine caliber does not match the barrel",
        detail: `The barrel is ${barrel?.caliber ?? barrelFamily} and ${magazine.brand} ${magazine.model} is ${magazine.caliber ?? magazineFamily}.`,
        slots: [CAT.barrel, CAT.magazine],
      })
    }
  }

  if (
    bufferTube?.buffer_system &&
    buffer?.buffer_system &&
    token(bufferTube.buffer_system) !== token(buffer.buffer_system)
  ) {
    issues.push({
      id: "buffer-system",
      severity: "error",
      title: "Buffer system mismatch",
      detail: `The buffer tube is ${bufferTube.buffer_system} and the buffer & spring is ${buffer.buffer_system}. Carbine, A5, and rifle systems are not interchangeable.`,
      slots: [CAT.bufferTube, CAT.buffer],
    })
  }

  if (bufferTube && stock && !stockFitsTube(stock, bufferTube)) {
    const diameterMismatch = !!stock.tubeType && !!bufferTube.tubeType && stock.tubeType !== bufferTube.tubeType
    issues.push({
      id: "stock-tube",
      severity: "error",
      title: "Stock does not fit this buffer tube",
      detail: diameterMismatch
        ? `The stock is ${stock.tubeType} and the buffer tube is ${bufferTube.tubeType}. Mil-Spec and Commercial diameters are not interchangeable.`
        : `The stock is a ${stock.buffer_system} pattern and the tube is ${bufferTube.buffer_system}. A5 tubes accept Mil-Spec carbine stocks; rifle stocks need a rifle tube.`,
      slots: [CAT.stock, CAT.bufferTube],
    })
  }

  const lpk = pick(loadout, CAT.lpk)
  const trigger = pick(loadout, CAT.trigger)
  if (lpk && lpkIncludesTrigger(lpk) && trigger) {
    issues.push({
      id: "lpk-trigger",
      severity: "warning",
      title: "Lower parts kit already includes a trigger",
      detail: `${lpk.brand} ${lpk.model} includes a fire control group. The separate trigger replaces it only if you leave the kit's trigger out.`,
      slots: [CAT.lpk, CAT.trigger],
    })
  } else if (lpk && lpkOmitsTrigger(lpk) && !trigger) {
    issues.push({
      id: "lpk-needs-trigger",
      severity: "warning",
      title: "Lower parts kit does not include a trigger",
      detail: `${lpk.brand} ${lpk.model} leaves out the fire control group. Add a trigger.`,
      slots: [CAT.lpk, CAT.trigger],
    })
  }

  if (stock && isBrace(stock) && bufferTube && /tube/i.test(`${stock.model} ${stock.notes ?? ""}`) && shipsWithDevice(stock)) {
    issues.push({
      id: "brace-tube",
      severity: "info",
      title: "Brace includes a buffer tube",
      detail: "This brace ships with a Mil-Spec tube. The separate buffer tube is only needed if you leave the included tube off.",
      slots: [CAT.stock, CAT.bufferTube],
    })
  }

  if (lower && /carbine/i.test(lower.buffer_system ?? "")) {
    issues.push({
      id: "complete-lower",
      severity: "info",
      title: "Complete lower already includes these parts",
      detail: `${lower.brand} ${lower.model} is a complete carbine lower. The pistol grip, buffer tube, buffer and spring, and stock are already included. Trigger and lower parts kit are included and stay available as optional upgrades.`,
      slots: COMPLETE_LOWER_SLOTS.filter((category) => category !== CAT.trigger && category !== CAT.lpk),
    })
  }

  if (barrel?.barrel_length_in != null && barrel.barrel_length_in < 16 && stock && !isBrace(stock)) {
    const pinned = /pin-and-weld|pinned/i.test(barrel.notes ?? "")
    issues.push({
      id: "nfa-sbr",
      severity: "info",
      title: "Short-barreled rifle notice",
      detail: `A ${barrel.barrel_length_in} in barrel on a rifle stock is an SBR under the National Firearms Act unless a muzzle device is permanently pinned and welded to at least 16 in.${pinned ? " This barrel's notes mention a pin-and-weld path to 16 in." : ""} Confirm the current rules before you build.`,
      slots: [CAT.barrel, CAT.stock],
      badge: "SBR",
    })
  }

  if (suppressor) {
    issues.push({
      id: "nfa-can",
      severity: "info",
      title: "Suppressor notice",
      detail: "A suppressor is an NFA item. A Form 4 transfer (or another lawful path) has to be approved before possession.",
      slots: [CAT.suppressor],
      badge: "NFA",
    })
  }

  let weightOz = 0
  let price = 0
  let msrp = 0
  let ownedCount = 0
  for (const selection of Object.values(loadout)) {
    if (!selection) continue
    weightOz += partWeightOz(selection.part)
    if (selection.owned) ownedCount += 1
    else {
      price += selection.part.price ?? selection.part.lowest_price ?? 0
      msrp += selection.part.msrp ?? selection.part.price ?? selection.part.lowest_price ?? 0
    }
  }

  return { issues, status: statusOf(issues), weightOz, price, msrp, ownedCount }
}

const RAIL_ACCESSORIES = [CAT.light, CAT.foregrip, CAT.bipod, CAT.rail, CAT.slingHw]

function specBlob(part: Part): string {
  return `${part.model} ${part.notes ?? ""} ${part.receiver_spec ?? ""}`
}

/** M-LOK or KeyMod rail section that adds a Picatinny strip for other accessories. */
export function providesPicatinnyRail(part: Part, guardMount: string): boolean {
  if (part.category !== CAT.rail) return false
  if (guardMount !== RAIL.mlok && guardMount !== RAIL.keymod) return false
  if (!/picatinny|\b1913\b|rail section/i.test(specBlob(part))) return false
  return railInterfaces(part).includes(guardMount)
}

function mountNames(part: Part): string[] {
  return railInterfaces(part).map((name) => normalizeRail(name) ?? name)
}

export function railFits(accessory: Part, handguard: Part, loadout: Loadout): boolean {
  const guards = mountNames(handguard)
  const mounts = mountNames(accessory)
  if (guards.length === 0 || mounts.length === 0) return true
  if (mounts.some((mount) => guards.includes(mount))) return true
  if (!mounts.includes(RAIL.picatinny) || guards.includes(RAIL.picatinny)) return false
  const text = specBlob(accessory)
  const carriesAdapter =
    (guards.includes(RAIL.mlok) && /m[\s-]?lok/i.test(text)) || (guards.includes(RAIL.keymod) && /key[\s-]?mod/i.test(text))
  if (carriesAdapter) return true
  const section = pick(loadout, CAT.rail)
  if (!section || section.part_id === accessory.part_id) return false
  return (
    (guards.includes(RAIL.mlok) && providesPicatinnyRail(section, RAIL.mlok)) ||
    (guards.includes(RAIL.keymod) && providesPicatinnyRail(section, RAIL.keymod))
  )
}

function railMismatchTitle(accessoryMount: string, guardMount: string): string {
  if (accessoryMount === RAIL.picatinny && guardMount === RAIL.mlok) {
    return "Incompatible mount: Picatinny accessory requires a Picatinny/quad rail (or M-LOK adapter), not an M-LOK handguard"
  }
  if (accessoryMount === RAIL.picatinny && guardMount === RAIL.keymod) {
    return "Incompatible mount: Picatinny accessory requires a Picatinny/quad rail (or KeyMod adapter), not a KeyMod handguard"
  }
  if (accessoryMount === RAIL.mlok && guardMount === RAIL.picatinny) {
    return "Incompatible mount: M-LOK accessory requires an M-LOK handguard, not a Picatinny/quad rail"
  }
  if (accessoryMount === RAIL.keymod && guardMount === RAIL.picatinny) {
    return "Incompatible mount: KeyMod accessory requires a KeyMod handguard, not a Picatinny/quad rail"
  }
  return `${accessoryMount} accessory is incompatible with ${guardMount} handguard`
}

function checkRailMounts(issues: Issue[], handguard: Part, loadout: Loadout) {
  const guards = mountNames(handguard)
  if (guards.length === 0) return
  for (const category of RAIL_ACCESSORIES) {
    const accessory = pick(loadout, category)
    if (!accessory || railFits(accessory, handguard, loadout)) continue
    const mounts = mountNames(accessory)
    const accessoryMount = mounts.includes(RAIL.picatinny)
      ? RAIL.picatinny
      : mounts.includes(RAIL.mlok)
        ? RAIL.mlok
        : (mounts[0] ?? "Rail")
    const guardMount = guards.includes(RAIL.picatinny) && accessoryMount !== RAIL.picatinny
      ? RAIL.picatinny
      : guards.includes(RAIL.mlok)
        ? RAIL.mlok
        : (guards[0] ?? "handguard")
    issues.push({
      id: `rail-mount:${category}`,
      severity: "error",
      title: railMismatchTitle(accessoryMount, guardMount),
      detail: `${accessory.brand} ${accessory.model} mounts on ${mounts.join(" or ")}. ${handguard.brand} ${handguard.model} provides ${guards.join(" and ")}.`,
      slots: [category, CAT.handguard],
    })
  }
}

function checkProprietaryCan(issues: Issue[], suppressor: Part, muzzle: Part | null) {
  const eco = ecosystem(suppressor)
  if (!eco) return
  const label = ECO_LABEL[eco]
  if (!muzzle) {
    issues.push({
      id: shipsWithDevice(suppressor) ? "suppressor-included" : "suppressor-missing-muzzle",
      severity: shipsWithDevice(suppressor) ? "info" : "warning",
      title: shipsWithDevice(suppressor) ? `${label} device is included` : `${label} muzzle device required`,
      detail: shipsWithDevice(suppressor)
        ? `${suppressor.brand} ${suppressor.model} includes its ${label} muzzle device. A different muzzle device will not mount.`
        : `${suppressor.brand} ${suppressor.model} needs a ${label} muzzle device in the build.`,
      slots: [CAT.suppressor, CAT.muzzle],
    })
    return
  }
  if (ecosystem(muzzle) !== eco) {
    issues.push({
      id: "suppressor-mismatch",
      severity: "error",
      title: "Muzzle device mount does not match selected suppressor",
      detail: `${suppressor.brand} ${suppressor.model} mounts on a ${label} muzzle device. ${muzzle.brand} ${muzzle.model} is not that ecosystem.`,
      slots: [CAT.suppressor, CAT.muzzle],
    })
  }
}

function checkHub(
  issues: Issue[],
  suppressor: Part,
  mount: Part | null,
  muzzle: Part | null,
  barrelThread: string | null,
) {
  if (!mount) {
    issues.push({
      id: "hub-missing-mount",
      severity: "warning",
      title: "HUB suppressor needs a mount",
      detail: `${suppressor.brand} ${suppressor.model} uses 1.375x24 HUB threads. Add a direct-thread mount, or a QD adapter that matches the muzzle device.`,
      slots: [CAT.suppressor, CAT.suppressorMount],
    })
    return
  }

  const direct = directThread(mount)
  if (direct) {
    if (muzzle) {
      issues.push({
        id: "hub-direct-with-muzzle",
        severity: "error",
        title: "Remove muzzle device when using a direct-thread suppressor/mount",
        detail: "A direct-thread HUB mount threads onto the barrel. Remove the muzzle device, or switch to a QD adapter.",
        slots: [CAT.suppressorMount, CAT.muzzle, CAT.suppressor],
      })
    }
    if (barrelThread && barrelThread !== direct) {
      issues.push({
        id: "mount-thread",
        severity: "error",
        title: "Direct-thread mount does not match the barrel",
        detail: `The mount is ${direct} and the barrel is ${barrelThread}.`,
        slots: [CAT.suppressorMount, CAT.barrel],
      })
    }
    return
  }

  const mountEco = ecosystem(mount)
  if (!mountEco) {
    issues.push({
      id: "hub-adapter-unknown",
      severity: "warning",
      title: "Suppressor mount interface is unrecognized",
      detail: "This HUB adapter does not list a Plan-B, KeyMo, YHM, or direct-thread interface, so fitment cannot be confirmed.",
      slots: [CAT.suppressorMount, CAT.suppressor],
    })
    return
  }

  const label = ECO_LABEL[mountEco]
  if (!muzzle) {
    issues.push({
      id: "hub-adapter-missing-muzzle",
      severity: "warning",
      title: `${label} adapter needs a matching muzzle device`,
      detail: `The selected HUB adapter locks onto a ${label} muzzle device. Add that muzzle device, or switch to a direct-thread mount and remove any muzzle device.`,
      slots: [CAT.suppressorMount, CAT.muzzle, CAT.suppressor],
    })
    return
  }

  if (ecosystem(muzzle) !== mountEco) {
    issues.push({
      id: "hub-adapter-mismatch",
      severity: "error",
      title: "Suppressor adapter does not match the muzzle device",
      detail: `The mount is a ${label} HUB adapter. ${muzzle.brand} ${muzzle.model} is not a ${label} muzzle device.`,
      slots: [CAT.suppressorMount, CAT.muzzle, CAT.suppressor],
    })
  }
}

export interface FitmentDelta {
  errors: Issue[]
  warnings: Issue[]
}

/** Issues this candidate would add, ignoring problems the current build already has. */
export function checkCompatibility(candidate: Part, loadout: Loadout): FitmentDelta {
  const baselineIds = new Set(
    evaluate(loadout)
      .issues.filter((issue) => issue.severity === "error" || issue.severity === "warning")
      .map((issue) => issue.id),
  )
  const next = evaluate({
    ...loadout,
    [candidate.category]: { part: candidate, owned: loadout[candidate.category]?.owned ?? false },
  })
  const introduced = next.issues.filter(
    (issue) =>
      (issue.severity === "error" || issue.severity === "warning") &&
      issue.slots.includes(candidate.category) &&
      !baselineIds.has(issue.id),
  )
  return {
    errors: introduced.filter((issue) => issue.severity === "error"),
    warnings: introduced.filter((issue) => issue.severity === "warning"),
  }
}

export function selectionConflict(candidate: Part, loadout: Loadout): string | null {
  return checkCompatibility(candidate, loadout).errors[0]?.title ?? null
}

const PENDING_WARNINGS = new Set(["optic-mount", "hub-missing-mount"])

/** A part may be added only when it does not create a hard conflict or a warning the later slots cannot clear. */
export function candidateFits(part: Part, loadout: Loadout): boolean {
  if (part.category === CAT.opticMount) {
    const optic = pick(loadout, CAT.optic)
    if (!optic || opticClass(optic) !== "tube") return false
    const opticSize = tubeSize(optic)
    const mountSize = tubeSize(part)
    if (!opticSize || !mountSize || opticSize !== mountSize) return false
  }
  const barrel = pick(loadout, CAT.barrel)
  if ((part.category === CAT.gasTube || part.category === CAT.gasBlock) && !barrel) return false
  if (part.category === CAT.gasTube && barrel?.gas_length && !part.gas_length) return false
  if (part.category === CAT.muzzle && barrel) {
    const barrelText = `${barrel.caliber ?? ""} ${barrel.model} ${barrel.notes ?? ""}`
    const muzzleThread = `${part.thread_pitch ?? ""} ${part.model} ${part.notes ?? ""}`
    const barrelIs556 = /5\.56|\.223/.test(barrelText)
    const muzzleIs308Thread = /5\/8\s*[-x]\s*24/.test(muzzleThread)
    if (barrelIs556 && muzzleIs308Thread) return false
  }
  const handguard = pick(loadout, CAT.handguard)
  if (handguard && (RAIL_ACCESSORIES as readonly string[]).includes(part.category) && railInterfaces(part).length === 0) return false
  const fit = checkCompatibility(part, loadout)
  if (fit.errors.length > 0) return false
  return !fit.warnings.some((issue) => !PENDING_WARNINGS.has(issue.id))
}

function specText(part: Part): string {
  return `${part.model} ${part.notes ?? ""} ${part.receiver_spec ?? ""}`
}

export function isCompleteLower(part: Part): boolean {
  if (part.category !== CAT.lower) return false
  if (/complete\s+lower|lower\s+receiver\s+group/i.test(specText(part))) return true
  return /carbine/i.test(part.buffer_system ?? "")
}

export function isCompleteUpper(part: Part): boolean {
  if (part.category !== CAT.upper) return false
  return /complete\s+upper|upper\s+receiver\s+group/i.test(specText(part))
}

function mentionsIncluded(part: Part, noun: string): boolean {
  const pattern = new RegExp(
    `includ\\w*[^.]{0,60}${noun}|${noun}[^.]{0,40}includ|comes with[^.]{0,40}${noun}|ships with[^.]{0,40}${noun}|(?:\\bwith\\b|w\\/)[^.]{0,40}${noun}`,
    "i",
  )
  return pattern.test(specText(part))
}

function isPistonSystem(part: Part): boolean {
  return /piston\s+(?:upper|driven|system|kit|conversion)|piston\s+conversion/i.test(specText(part))
}

/** Empty slots a complete assembly or piston system already covers. Populated slots stay visible. */
export function hiddenCategories(loadout: Loadout): Set<string> {
  const hidden = new Set<string>()
  const conceal = (categories: readonly string[]) => {
    for (const category of categories) {
      if (!loadout[category]) hidden.add(category)
    }
  }

  const lower = pick(loadout, CAT.lower)
  if (lower && isCompleteLower(lower)) {
    conceal(COMPLETE_LOWER_SLOTS.filter((category) => category !== CAT.trigger && category !== CAT.lpk))
  }

  const upper = pick(loadout, CAT.upper)
  if (upper && (isCompleteUpper(upper) || upper.barrel_length_in != null)) {
    conceal(COMPLETE_UPPER_SLOTS)
    if (mentionsIncluded(upper, "(?:\\bbcg\\b|bolt carrier(?: group)?)")) conceal([CAT.bcg])
    if (mentionsIncluded(upper, "(?:charging handle|\\bch\\b)")) conceal([CAT.charging])
  }

  const piston = Object.values(loadout).some((slot) => slot && isPistonSystem(slot.part))
  if (piston) conceal([CAT.gasTube])

  const suppressor = pick(loadout, CAT.suppressor)
  if (suppressor?.hubCompatible === false) hidden.add(CAT.suppressorMount)

  return hidden
}

export function toLoadout(build: Partial<Record<string, { partId: string; owned: boolean }>>, byId: Map<string, Part>): Loadout {
  const loadout: Loadout = {}
  for (const [category, slot] of Object.entries(build)) {
    if (!slot) continue
    const part = byId.get(slot.partId)
    if (!part) continue
    loadout[category] = { part, owned: slot.owned }
  }
  return loadout
}
