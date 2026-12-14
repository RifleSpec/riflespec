import { CAT } from "../categories"
import type { Part } from "../types"
import { FACTORY_PARTS } from "./factoryParts"
import { PART_IMAGES } from "./part-images"

export const MOUNT = {
  socom: "SureFire SOCOM",
  keymo: "Dead Air KeyMo",
  planb: "Rearden / Plan B",
  asr: "SilencerCo ASR",
  huxwrx: "HUXWRX QD",
  yhm: "YHM sRx",
  hub: "HUB (1.375x24)",
  direct: "Direct Thread 1/2x28",
  plain: "Standard A2 / Non-QD",
} as const

export const RAIL = {
  picatinny: "Picatinny (1913)",
  mlok: "M-LOK",
  keymod: "KeyMod",
  direct: "Direct-Mount / Sling Swivel Stud",
} as const

const RAIL_CATEGORIES = new Set<string>([CAT.handguard, CAT.light, CAT.foregrip, CAT.bipod, CAT.rail])

const QD_SYSTEMS = new Set<string>([MOUNT.socom, MOUNT.keymo, MOUNT.planb, MOUNT.asr, MOUNT.huxwrx, MOUNT.yhm])

export function isQdMountSystem(system: string | null | undefined): boolean {
  return !!system && QD_SYSTEMS.has(system)
}

function blob(...values: Array<string | null | undefined>): string {
  return values.filter(Boolean).join(" ")
}

function detectSystem(text: string): string | null {
  if (/socom/i.test(text)) return MOUNT.socom
  if (/keymo/i.test(text)) return MOUNT.keymo
  if (/silencerco|\basr\b/i.test(text)) return MOUNT.asr
  if (/huxwrx/i.test(text)) return MOUNT.huxwrx
  if (/direct[\s-]*thread/i.test(text) && /1\/2\s*x\s*28|5\/8\s*x\s*24/i.test(text)) return MOUNT.direct
  if (/plan-b|plan b|cherry bomb|rearden|\batlas\b/i.test(text)) return MOUNT.planb
  if (/\byhm\b|phantom|\bsrx\b/i.test(text)) return MOUNT.yhm
  if (/\ba2\b|birdcage/i.test(text)) return MOUNT.plain
  return null
}

/** Fills mountSystem and hubCompatible from the specs already stored on the part. */
export function applyMountMetadata(part: Part): Part {
  const threaded = part.category === CAT.suppressor || part.category === CAT.muzzle || part.category === CAT.suppressorMount
  if (!threaded) return part

  const primary = blob(part.brand, part.model, part.thread_pitch)
  const notes = part.notes ?? ""
  const hub = part.category === CAT.suppressor && /hub|1\.375\s*x\s*24/i.test(blob(part.thread_pitch, notes))

  if (part.category === CAT.suppressor && hub) {
    return { ...part, hubCompatible: true, mountSystem: MOUNT.hub }
  }

  let mountSystem = detectSystem(primary) ?? detectSystem(notes)
  if (!mountSystem && part.category === CAT.muzzle) mountSystem = MOUNT.plain
  if (!mountSystem && (part.category === CAT.suppressor || part.category === CAT.suppressorMount)) {
    mountSystem = MOUNT.direct
  }
  if (part.category === CAT.suppressor) {
    return { ...part, hubCompatible: false, mountSystem: mountSystem ?? MOUNT.direct }
  }
  return { ...part, mountSystem: mountSystem ?? MOUNT.plain }
}

export function normalizeRail(value: string | null | undefined): string | null {
  const text = value ?? ""
  if (/key[\s-]?mod/i.test(text)) return RAIL.keymod
  if (/m[\s-]?lok/i.test(text)) return RAIL.mlok
  if (/picatinny|\bm1913\b|\b1913\b/i.test(text)) return RAIL.picatinny
  if (/sling stud|swivel stud|direct[\s-]?mount/i.test(text)) return RAIL.direct
  return null
}

/** The interfaces this part can actually clamp to. Handguards keep their slot type, not the top 1913 rail. */
export function railInterfaces(part: Part): string[] {
  if (!RAIL_CATEGORIES.has(part.category)) return []
  if (part.category === CAT.handguard) {
    const text = `${part.model} ${part.notes ?? ""} ${part.receiver_spec ?? ""}`
    if (/m[\s-]?lok/i.test(text)) return [RAIL.mlok]
    if (/key[\s-]?mod/i.test(text)) return [RAIL.keymod]
    if (/picatinny|\b1913\b|quad[\s-]?rail/i.test(text)) return [RAIL.picatinny]
    return part.railMount ? [part.railMount] : []
  }

  const notes = part.notes ?? ""
  const namedOnModel = normalizeRail(part.model)
  const needsSeparateHardware =
    /requires\b/i.test(notes) && /adapter|sling stud/i.test(notes) && !namedOnModel
  if (needsSeparateHardware) return [part.railMount ?? RAIL.direct]

  const found = new Set<string>()
  if (part.railMount) found.add(part.railMount)
  const text = `${part.model} ${notes} ${part.receiver_spec ?? ""}`
  if (/key[\s-]?mod/i.test(text)) found.add(RAIL.keymod)
  if (/m[\s-]?lok/i.test(text)) found.add(RAIL.mlok)
  if (/picatinny|\bm1913\b|\b1913\b/i.test(text)) found.add(RAIL.picatinny)
  if (/sling stud|swivel stud|direct[\s-]?mount/i.test(text)) found.add(RAIL.direct)
  return [...found]
}

export function applyRailMetadata(part: Part): Part {
  const interfaces = railInterfaces(part)
  if (interfaces.length !== 1 || part.railMount === interfaces[0]) return part
  return { ...part, railMount: interfaces[0] }
}

const CLEANING_WEIGHT_OZ: Record<string, number> = {
  "cln-otis-msr556": 22,
  "cln-sportridge-field": 18,
  "cln-sportridge-gi-field": 20,
  "cln-sportridge-universal": 24,
}

/** Fills tube diameter, buffer weight, and known weights when the stored text already says what they are. */
export function applySpecMetadata(part: Part): Part {
  const next = { ...part }
  if (!next.tubeType && (next.category === CAT.stock || next.category === CAT.bufferTube)) {
    const text = `${next.receiver_spec ?? ""} ${next.model}`
    if (/mil[-\s]?spec/i.test(text)) next.tubeType = "Mil-Spec"
    else if (/commercial/i.test(text)) next.tubeType = "Commercial"
  }
  if (next.category === CAT.buffer && !next.bufferWeight) {
    const text = `${next.model} ${next.notes ?? ""}`
    if (/a5h2/i.test(text)) next.bufferWeight = "A5H2"
    else if (/\bh3\b/i.test(text)) next.bufferWeight = "H3"
    else if (/\bh2\b/i.test(text)) next.bufferWeight = "H2"
    else if (/\bh1\b/i.test(text)) next.bufferWeight = "H1"
    else if (/carbine/i.test(text)) next.bufferWeight = "Carbine"
  }
  if (next.category === CAT.cleaning && !(next.weight_oz != null && next.weight_oz > 0)) {
    const weight = CLEANING_WEIGHT_OZ[next.part_id]
    if (weight) next.weight_oz = weight
  }
  return next
}

/** Local studio photos keyed by part_id. scripts/fetch-part-images.mjs rewrites this map. */
// catalog-images:start
export const CATALOG_IMAGES: Record<string, string> = {
  "acc-arisaka-index-mlok": "/parts/acc-arisaka-index-mlok.jpg",
  "acc-bcm-kag-mlok": "/parts/acc-bcm-kag-mlok.webp",
  "acc-magpul-mlok-panels": "/parts/acc-magpul-mlok-panels.webp",
  "acc-sportridge-ql-adapter": "/parts/acc-sportridge-ql-adapter.webp",
  "bcg-aero-nitride": "/parts/bcg-aero-nitride.webp",
  "bcg-bcm-ionbond": "/parts/bcg-bcm-ionbond.jpg",
  "bcg-dd-m16": "/parts/bcg-dd-m16.webp",
  "bcg-microbest-chrome": "/parts/bcg-microbest-chrome.jpg",
  "bcg-sionics-np3": "/parts/bcg-sionics-np3.jpg",
  "bcg-solgw-c158": "/parts/bcg-solgw-c158.webp",
  "bcg-toolcraft-c158": "/parts/bcg-toolcraft-c158.jpg",
  "bcm-recce-14-barrel": "/parts/bcm-recce-14-barrel.webp",
  "bcm-recce-14-lower": "/parts/bcm-recce-14-lower.webp",
  "bcm-recce-14-rail": "/parts/bcm-recce-14-rail.webp",
  "bcm-recce-14-upper": "/parts/bcm-recce-14-upper.webp",
  "bcm-recce-16-barrel": "/parts/bcm-recce-16-barrel.webp",
  "bcm-recce-16-lower": "/parts/bcm-recce-16-lower.webp",
  "bcm-recce-16-rail": "/parts/bcm-recce-16-rail.webp",
  "bcm-recce-16-upper": "/parts/bcm-recce-16-upper.webp",
  "bip-atlas-bt46": "/parts/bip-atlas-bt46.png",
  "bip-harris-sbrm": "/parts/bip-harris-sbrm.webp",
  "bip-magpul-mlok": "/parts/bip-magpul-mlok.jpg",
  "bip-sportridge-comp": "/parts/bip-sportridge-comp.webp",
  "brl-ba-105-300blk": "/parts/brl-ba-105-300blk.webp",
  "brl-ba-16-hanson": "/parts/brl-ba-16-hanson.webp",
  "brl-ba-16-mid": "/parts/brl-ba-16-mid.jpg",
  "brl-bcm-145-elw": "/parts/brl-bcm-145-elw.jpg",
  "brl-criterion-139-core": "/parts/brl-criterion-139-core.jpg",
  "brl-criterion-16-core": "/parts/brl-criterion-16-core.webp",
  "brl-dd-115-gov": "/parts/brl-dd-115-gov.webp",
  "brl-ros-115-car": "/parts/brl-ros-115-car.jpg",
  "bt-aero-milspec": "/parts/bt-aero-milspec.jpg",
  "bt-aero-rifle": "/parts/bt-aero-rifle.jpg",
  "bt-bcm-milspec": "/parts/bt-bcm-milspec.webp",
  "bt-bcm-mk2-a5": "/parts/bt-bcm-mk2-a5.jpg",
  "bt-geissele-premium": "/parts/bt-geissele-premium.jpg",
  "buf-aero-carbine-kit": "/parts/buf-aero-carbine-kit.webp",
  "buf-armaspec-srs-c": "/parts/buf-armaspec-srs-c.jpg",
  "buf-armaspec-srs-h": "/parts/buf-armaspec-srs-h.webp",
  "buf-armaspec-srs-h2": "/parts/buf-armaspec-srs-h2.webp",
  "buf-geissele-super42-h1": "/parts/buf-geissele-super42-h1.jpg",
  "buf-geissele-super42-h2": "/parts/buf-geissele-super42-h2.webp",
  "buf-jp-scs2-h2": "/parts/buf-jp-scs2-h2.webp",
  "buf-jp-scs2-std": "/parts/buf-jp-scs2-std.webp",
  "buf-sprinco-h1": "/parts/buf-sprinco-h1.jpg",
  "buf-sprinco-h2": "/parts/buf-sprinco-h2.webp",
  "buf-vltor-a5h2-kit": "/parts/buf-vltor-a5h2-kit.jpg",
  "buis-magpul-mbus-pro": "/parts/buis-magpul-mbus-pro.webp",
  "buis-magpul-mbus3": "/parts/buis-magpul-mbus3.webp",
  "buis-mi-combat": "/parts/buis-mi-combat.jpg",
  "buis-sig-flipup-set": "/parts/buis-sig-flipup-set.webp",
  "ch-aero-breach-lrg": "/parts/ch-aero-breach-lrg.jpg",
  "ch-aero-milspec": "/parts/ch-aero-milspec.jpg",
  "ch-geissele-ach": "/parts/ch-geissele-ach.webp",
  "ch-pri-gasbuster": "/parts/ch-pri-gasbuster.webp",
  "ch-radian-raptor": "/parts/ch-radian-raptor.webp",
  "cl-boresnake": "/parts/cl-boresnake.jpg",
  "cl-chamber": "/parts/cl-chamber.webp",
  "cl-ewl": "/parts/cl-ewl.jpg",
  "cl-gunboss": "/parts/cl-gunboss.jpg",
  "cl-mat": "/parts/cl-mat.png",
  "cl-otis-kit": "/parts/cl-otis-kit.webp",
  "cl-picks": "/parts/cl-picks.webp",
  "cl-ripcord": "/parts/cl-ripcord.webp",
  "cln-sportridge-field": "/parts/cln-sportridge-field.webp",
  "cln-sportridge-gi-field": "/parts/cln-sportridge-gi-field.webp",
  "cln-sportridge-universal": "/parts/cln-sportridge-universal.webp",
  "colt-cr6920-barrel": "/parts/colt-cr6920-barrel.webp",
  "colt-cr6920-lower": "/parts/colt-cr6920-lower.webp",
  "colt-cr6920-rail": "/parts/colt-cr6920-rail.webp",
  "colt-cr6920-upper": "/parts/colt-cr6920-upper.webp",
  "dd-ddm4-v7-barrel": "/parts/dd-ddm4-v7-barrel.webp",
  "dd-ddm4-v7-upper": "/parts/dd-ddm4-v7-upper.webp",
  "dd-mk18-lower": "/parts/dd-mk18-lower.jpg",
  "dd-mk18-rail": "/parts/dd-mk18-rail.jpg",
  "dd-mk18-upper": "/parts/dd-mk18-upper.webp",
  "fg-afg": "/parts/fg-afg.jpg",
  "fg-anchor": "/parts/fg-anchor.jpg",
  "fg-bcm-vg": "/parts/fg-bcm-vg.jpg",
  "fg-handbrake": "/parts/fg-handbrake.jpg",
  "fg-handstop": "/parts/fg-handstop.jpg",
  "fg-kag": "/parts/fg-kag.jpg",
  "fg-link": "/parts/fg-link.jpg",
  "fg-mvg": "/parts/fg-mvg.jpg",
  "fg-rvg": "/parts/fg-rvg.jpg",
  "fg-stub": "/parts/fg-stub.jpg",
  "gb-aero-lopro-625": "/parts/gb-aero-lopro-625.webp",
  "gb-bcm-lopro-750": "/parts/gb-bcm-lopro-750.webp",
  "gb-riflespeed-750": "/parts/gb-riflespeed-750.jpg",
  "gb-slr-sentry7-750": "/parts/gb-slr-sentry7-750.webp",
  "gb-superlative-625": "/parts/gb-superlative-625.jpg",
  "gb-superlative-750": "/parts/gb-superlative-750.webp",
  "geissele-super-duty-barrel": "/parts/geissele-super-duty-barrel.webp",
  "geissele-super-duty-rail": "/parts/geissele-super-duty-rail.webp",
  "geissele-super-duty-upper": "/parts/geissele-super-duty-upper.jpg",
  "grp-b5-type23": "/parts/grp-b5-type23.webp",
  "grp-bcm-mod3": "/parts/grp-bcm-mod3.webp",
  "grp-dd-pistol": "/parts/grp-dd-pistol.jpg",
  "grp-driven-vcg": "/parts/grp-driven-vcg.png",
  "grp-magpul-k2plus": "/parts/grp-magpul-k2plus.webp",
  "grp-magpul-moe": "/parts/grp-magpul-moe.webp",
  "gt-aero-carbine": "/parts/gt-aero-carbine.webp",
  "gt-aero-mid": "/parts/gt-aero-mid.webp",
  "gt-aero-pistol": "/parts/gt-aero-pistol.jpg",
  "gt-aero-rifle": "/parts/gt-aero-rifle.webp",
  "hg-aero-atlas-r15": "/parts/hg-aero-atlas-r15.webp",
  "hg-bcm-mcmr10": "/parts/hg-bcm-mcmr10.jpg",
  "hg-bcm-mcmr13": "/parts/hg-bcm-mcmr13.jpg",
  "hg-bcm-mcmr15": "/parts/hg-bcm-mcmr15.jpg",
  "hg-dd-ris3-125": "/parts/hg-dd-ris3-125.webp",
  "hg-geissele-mk16-135": "/parts/hg-geissele-mk16-135.jpg",
  "hg-mi-combat-925": "/parts/hg-mi-combat-925.jpg",
  "hw-bcm-qd-swivel": "/parts/hw-bcm-qd-swivel.jpg",
  "hw-magpul-mlok-qd": "/parts/hw-magpul-mlok-qd.webp",
  "iwi-zion-15-barrel": "/parts/iwi-zion-15-barrel.jpg",
  "iwi-zion-15-lower": "/parts/iwi-zion-15-lower.jpg",
  "iwi-zion-15-rail": "/parts/iwi-zion-15-rail.jpg",
  "iwi-zion-15-upper": "/parts/iwi-zion-15-upper.jpg",
  "lgt-arisaka-600": "/parts/lgt-arisaka-600.jpg",
  "lgt-cloud-rein3": "/parts/lgt-cloud-rein3.jpg",
  "lgt-streamlight-hlx": "/parts/lgt-streamlight-hlx.webp",
  "lgt-surefire-m640dft": "/parts/lgt-surefire-m640dft.webp",
  "lpk-aero-complete": "/parts/lpk-aero-complete.webp",
  "lpk-aero-nofcg": "/parts/lpk-aero-nofcg.jpg",
  "lpk-cmmg-nofcg": "/parts/lpk-cmmg-nofcg.webp",
  "lpk-radian-talon-kit": "/parts/lpk-radian-talon-kit.jpg",
  "lpk-solgw-blaster": "/parts/lpk-solgw-blaster.jpg",
  "lwr-aero-gen2-blk": "/parts/lwr-aero-gen2-blk.jpg",
  "lwr-aero-m4e1-blk": "/parts/lwr-aero-m4e1-blk.jpg",
  "lwr-anderson-am15-str": "/parts/lwr-anderson-am15-str.jpg",
  "lwr-bcm-cosmetic-comp": "/parts/lwr-bcm-cosmetic-comp.jpg",
  "lwr-geissele-superduty": "/parts/lwr-geissele-superduty.webp",
  "lwr-psa-moe-ept-blk": "/parts/lwr-psa-moe-ept-blk.jpg",
  "lwr-psa-stealth-str": "/parts/lwr-psa-stealth-str.webp",
  "lwr-radian-adac15": "/parts/lwr-radian-adac15.webp",
  "mag-duramag-ss30": "/parts/mag-duramag-ss30.jpg",
  "mag-lancer-l5awm": "/parts/mag-lancer-l5awm.jpg",
  "mag-magpul-pmag-m2": "/parts/mag-magpul-pmag-m2.jpg",
  "mag-magpul-pmag-m3": "/parts/mag-magpul-pmag-m3.jpg",
  "mnt-aero-ultralight-30mm": "/parts/mnt-aero-ultralight-30mm.webp",
  "mnt-badger-c1-30mm": "/parts/mnt-badger-c1-30mm.webp",
  "mnt-deadair-keymo-hub": "/parts/mnt-deadair-keymo-hub.jpg",
  "mnt-rearden-atlas-hub": "/parts/mnt-rearden-atlas-hub.jpg",
  "mnt-rearden-dt-12x28": "/parts/mnt-rearden-dt-12x28.jpg",
  "mnt-yhm-phantom-qd-hub": "/parts/mnt-yhm-phantom-qd-hub.webp",
  "muz-a2-30cal-58": "/parts/muz-a2-30cal-58.webp",
  "muz-a2-birdcage": "/parts/muz-a2-birdcage.jpg",
  "muz-deadair-nox": "/parts/muz-deadair-nox.webp",
  "muz-q-cherrybomb-58": "/parts/muz-q-cherrybomb-58.webp",
  "muz-rearden-r2s": "/parts/muz-rearden-r2s.jpg",
  "muz-surefire-3p": "/parts/muz-surefire-3p.webp",
  "muz-surefire-warcomp": "/parts/muz-surefire-warcomp.jpg",
  "muz-vg6-gamma556": "/parts/muz-vg6-gamma556.jpg",
  "oem-a2-fh": "/parts/oem-a2-fh.jpg",
  "oem-bravo-company-bcm-bolt-carrier-group": "/parts/oem-bravo-company-bcm-bolt-carrier-group.webp",
  "oem-bravo-company-bcm-gunfighter-charging-handle": "/parts/oem-bravo-company-bcm-gunfighter-charging-handle.webp",
  "oem-bravo-company-bcm-gunfighter-grip-mod-3": "/parts/oem-bravo-company-bcm-gunfighter-grip-mod-3.webp",
  "oem-bravo-company-bcm-gunfighter-stock": "/parts/oem-bravo-company-bcm-gunfighter-stock.webp",
  "oem-bravo-company-bcm-mod-0-compensator": "/parts/oem-bravo-company-bcm-mod-0-compensator.webp",
  "oem-bravo-company-bcm-mod-1-compensator": "/parts/oem-bravo-company-bcm-mod-1-compensator.webp",
  "oem-bravo-company-bcm-pnt-trigger": "/parts/oem-bravo-company-bcm-pnt-trigger.jpg",
  "oem-buf-carbine": "/parts/oem-buf-carbine.jpg",
  "oem-buf-h": "/parts/oem-buf-h.jpg",
  "oem-buf-h2": "/parts/oem-buf-h2.png",
  "oem-ch": "/parts/oem-ch.jpg",
  "oem-colt-colt-6-position-stock": "/parts/oem-colt-colt-6-position-stock.webp",
  "oem-colt-colt-a2-grip": "/parts/oem-colt-colt-a2-grip.webp",
  "oem-colt-colt-single-stage-trigger": "/parts/oem-colt-colt-single-stage-trigger.webp",
  "oem-daniel-defense-dd-bolt-carrier-group": "/parts/oem-daniel-defense-dd-bolt-carrier-group.jpg",
  "oem-daniel-defense-dd-buttstock": "/parts/oem-daniel-defense-dd-buttstock.jpg",
  "oem-daniel-defense-dd-improved-flash-suppressor": "/parts/oem-daniel-defense-dd-improved-flash-suppressor.jpg",
  "oem-daniel-defense-dd-pistol-brace": "/parts/oem-daniel-defense-dd-pistol-brace.jpg",
  "oem-daniel-defense-dd-pistol-grip": "/parts/oem-daniel-defense-dd-pistol-grip.webp",
  "oem-daniel-defense-grip-n-rip-charging-handle": "/parts/oem-daniel-defense-grip-n-rip-charging-handle.webp",
  "oem-gas-carbine": "/parts/oem-gas-carbine.jpg",
  "oem-gas-mid": "/parts/oem-gas-mid.webp",
  "oem-gb-fsb": "/parts/oem-gb-fsb.webp",
  "oem-gb-lp": "/parts/oem-gb-lp.jpg",
  "oem-geissele-automatics-a17-grip": "/parts/oem-geissele-automatics-a17-grip.webp",
  "oem-geissele-automatics-geissele-airborne-charging-handle": "/parts/oem-geissele-automatics-geissele-airborne-charging-handle.jpg",
  "oem-geissele-automatics-geissele-reliability-enhanced-bcg": "/parts/oem-geissele-automatics-geissele-reliability-enhanced-bcg.webp",
  "oem-geissele-automatics-huxwrx-flash-hider-qd-556": "/parts/oem-geissele-automatics-huxwrx-flash-hider-qd-556.jpg",
  "oem-geissele-automatics-ssa-e-x-trigger": "/parts/oem-geissele-automatics-ssa-e-x-trigger.webp",
  "oem-geissele-automatics-ultra-duty-lower-parts-kit": "/parts/oem-geissele-automatics-ultra-duty-lower-parts-kit.png",
  "oem-iwi-b5-bravo-stock": "/parts/oem-iwi-b5-bravo-stock.jpg",
  "oem-iwi-b5-p-grip": "/parts/oem-iwi-b5-p-grip.jpg",
  "oem-iwi-iwi-single-stage-trigger": "/parts/oem-iwi-iwi-single-stage-trigger.jpg",
  "oem-lpk": "/parts/oem-lpk.jpg",
  "oem-lwrc-lwrc-compact-stock": "/parts/oem-lwrc-lwrc-compact-stock.jpg",
  "oem-lwrc-lwrc-pistol-grip": "/parts/oem-lwrc-lwrc-pistol-grip.jpg",
  "oem-palmetto-state-armory-magpul-moe-grip": "/parts/oem-palmetto-state-armory-magpul-moe-grip.jpg",
  "oem-palmetto-state-armory-magpul-moe-stock": "/parts/oem-palmetto-state-armory-magpul-moe-stock.jpg",
  "oem-palmetto-state-armory-psa-6-position-stock": "/parts/oem-palmetto-state-armory-psa-6-position-stock.jpg",
  "oem-palmetto-state-armory-psa-a2-grip": "/parts/oem-palmetto-state-armory-psa-a2-grip.jpg",
  "oem-palmetto-state-armory-psa-ept-trigger": "/parts/oem-palmetto-state-armory-psa-ept-trigger.jpg",
  "oem-sig-sauer-sig-3-prong-flash-hider": "/parts/oem-sig-sauer-sig-3-prong-flash-hider.jpg",
  "oem-sig-sauer-sig-pistol-grip": "/parts/oem-sig-sauer-sig-pistol-grip.webp",
  "oem-sig-sauer-sig-single-stage-trigger": "/parts/oem-sig-sauer-sig-single-stage-trigger.jpg",
  "oem-smith-wesson-a2-pistol-grip": "/parts/oem-smith-wesson-a2-pistol-grip.jpg",
  "oem-smith-wesson-m-p-6-position-stock": "/parts/oem-smith-wesson-m-p-6-position-stock.jpg",
  "oem-smith-wesson-m-p-pistol-grip": "/parts/oem-smith-wesson-m-p-pistol-grip.webp",
  "oem-smith-wesson-sport-single-stage-trigger": "/parts/oem-smith-wesson-sport-single-stage-trigger.jpg",
  "oem-tube-ms": "/parts/oem-tube-ms.jpg",
  "opt-eotech-exps2": "/parts/opt-eotech-exps2.jpg",
  "opt-holosun-hs510c": "/parts/opt-holosun-hs510c.webp",
  "opt-pa-slx-1-6": "/parts/opt-pa-slx-1-6.webp",
  "opt-vortex-venom-1-6": "/parts/opt-vortex-venom-1-6.webp",
  "psa-pa15-classic-lower": "/parts/psa-pa15-classic-lower.jpg",
  "sig-m400-tread-barrel": "/parts/sig-m400-tread-barrel.webp",
  "sig-m400-tread-lower": "/parts/sig-m400-tread-lower.jpg",
  "sig-m400-tread-rail": "/parts/sig-m400-tread-rail.jpg",
  "slg-bfg-vickers": "/parts/slg-bfg-vickers.jpg",
  "slg-ferro-slingster": "/parts/slg-ferro-slingster.webp",
  "slg-magpul-ms4": "/parts/slg-magpul-ms4.webp",
  "slg-sportridge-hk": "/parts/slg-sportridge-hk.jpg",
  "slg-sportridge-qd": "/parts/slg-sportridge-qd.jpg",
  "stk-bcm-mod0": "/parts/stk-bcm-mod0.jpg",
  "stk-magpul-ctr": "/parts/stk-magpul-ctr.webp",
  "stk-magpul-moe-rifle": "/parts/stk-magpul-moe-rifle.webp",
  "stk-magpul-slk": "/parts/stk-magpul-slk.webp",
  "stk-sba3-brace": "/parts/stk-sba3-brace.jpg",
  "sup-deadair-sandman-s": "/parts/sup-deadair-sandman-s.jpg",
  "sup-huxwrx-flow556k": "/parts/sup-huxwrx-flow556k.jpg",
  "sup-ocl-polonium-556": "/parts/sup-ocl-polonium-556.jpg",
  "sup-q-trashpanda": "/parts/sup-q-trashpanda.jpg",
  "sup-surefire-rc2-556": "/parts/sup-surefire-rc2-556.jpg",
  "sup-yhm-turbo-t3": "/parts/sup-yhm-turbo-t3.jpg",
  "sw-mp15-sport-ii-barrel": "/parts/sw-mp15-sport-ii-barrel.png",
  "sw-mp15-sport-ii-lower": "/parts/sw-mp15-sport-ii-lower.jpg",
  "sw-mp15-sport-iii-barrel": "/parts/sw-mp15-sport-iii-barrel.jpg",
  "sw-mp15-sport-iii-lower": "/parts/sw-mp15-sport-iii-lower.jpg",
  "trg-alg-act": "/parts/trg-alg-act.jpg",
  "trg-cmc-35-flat": "/parts/trg-cmc-35-flat.jpg",
  "trg-franklin-bfs3": "/parts/trg-franklin-bfs3.png",
  "trg-geissele-sd3g": "/parts/trg-geissele-sd3g.webp",
  "trg-geissele-ssa-e": "/parts/trg-geissele-ssa-e.webp",
  "trg-larue-mbt2s": "/parts/trg-larue-mbt2s.webp",
  "upr-aero-m4e1-asm": "/parts/upr-aero-m4e1-asm.webp",
  "upr-aero-std-asm": "/parts/upr-aero-std-asm.webp",
  "upr-aero-std-str": "/parts/upr-aero-std-str.webp",
  "upr-bcm-bcm4-str": "/parts/upr-bcm-bcm4-str.jpg",
  "upr-bcm-mk2-asm": "/parts/upr-bcm-mk2-asm.webp",
  "upr-geissele-superduty": "/parts/upr-geissele-superduty.webp",
  "upr-psa-std-str": "/parts/upr-psa-std-str.jpg",
  "upr-solgw-m4-str": "/parts/upr-solgw-m4-str.jpg"
}
// catalog-images:end

/** Live product pages that replace a dead retailer_url. scripts/audit-catalog.mjs checks these. */
export const RETAILER_URLS: Record<string, string> = {
  "brl-bcm-145-elw": "https://bravocompanyusa.com/bcm-standard-14-5-mid-length-enhanced-light-weight-barrel-stripped-625/",
  "gb-superlative-750": "https://www.primaryarms.com/superlative-arms-bleed-off-adjustable-gas-block-set-screw-750-melonite",
  "buis-sig-flipup-set": "https://www.sigsauer.com/sig-sauer-flip-up-iron-sights.html",
  "lpk-cmmg-nofcg": "https://www.primaryarms.com/cmmg-ar15-lower-parts-kit-no-grip-fcg",
  "slg-sportridge-qd": "https://www.sportridge.com/product-page/1-2-point-rifle-sling-qd",
  "trg-larue-mbt2s": "https://www.primaryarms.com/larue-tactical-mbt-2s-ar-15-trigger-straight-bow",
  "upr-bcm-mk2-asm": "https://palmettostatearmory.com/bcm-mk-2-laser-engraved-ar-15-upper-receiver-black-bcm-4-ur-mk2-upper-assby-flatt.html",
  "upr-bcm-bcm4-str": "https://bravocompanyusa.com/bcm-m4-upper-receiver-assembly-w-laser-t-markings/",
}

function searchUrl(query: string): string {
  return `https://www.primaryarms.com/search?q=${encodeURIComponent(query)}`
}

function listedPart(
  partId: string,
  category: string,
  brand: string,
  model: string,
  weightOz: number,
  price: number,
  msrp: number,
  mount: string,
  query: string,
  image: string | null = null,
): Part {
  return {
    part_id: partId,
    category,
    brand,
    model,
    platform: "AR-15",
    receiver_spec: mount,
    barrel_length_in: null,
    gas_length: null,
    gas_journal_in: null,
    handguard_length_in: null,
    thread_pitch: null,
    buffer_system: null,
    weight_oz: weightOz,
    lowest_price: price,
    msrp,
    retailer_name: "Primary Arms",
    retailer_url: searchUrl(query),
    price_updated_at: null,
    rating: null,
    review_count: null,
    image_url: CATALOG_IMAGES[partId] ?? image ?? PART_IMAGES[partId] ?? null,
    image: CATALOG_IMAGES[partId] ?? image,
    railMount: normalizeRail(mount),
    notes: mount,
  }
}

/** Foregrips, cleaning gear, and factory OEM parts merged with the Parts table. */
export const CATALOG_PARTS: Part[] = [
  listedPart("fg-mvg", CAT.foregrip, "Magpul", "MVG MOE Vertical Grip", 1.6, 21.95, 26.95, "M-LOK", "Magpul MVG MOE vertical grip M-LOK", "/parts/fg-mvg.jpg"),
  listedPart("fg-rvg", CAT.foregrip, "Magpul", "RVG Rail Vertical Grip", 2.9, 24.95, 34.95, "Picatinny", "Magpul RVG rail vertical grip", "/parts/fg-rvg.jpg"),
  listedPart("fg-afg", CAT.foregrip, "Magpul", "AFG-2 Angled Fore Grip", 2.2, 24.95, 34.95, "M-LOK", "Magpul AFG-2 angled fore grip M-LOK", "/parts/fg-afg.jpg"),
  listedPart("fg-bcm-vg", CAT.foregrip, "Bravo Company", "Gunfighter Vertical Grip Mod 3", 1.9, 19.95, 24.95, "M-LOK", "BCM Gunfighter vertical grip Mod 3 M-LOK", "/parts/fg-bcm-vg.jpg"),
  listedPart("fg-kag", CAT.foregrip, "Bravo Company", "KAG Kinesthetic Angled Grip", 1.7, 19.95, 24.95, "M-LOK", "BCM KAG angled grip M-LOK", "/parts/fg-kag.jpg"),
  listedPart("fg-handstop", CAT.foregrip, "Magpul", "M-LOK Hand Stop Kit", 1.2, 18.95, 24.95, "M-LOK", "Magpul M-LOK hand stop kit", "/parts/fg-handstop.jpg"),
  listedPart("fg-anchor", CAT.foregrip, "RailScales", "Anchor Handstop", 0.6, 35.95, 42, "M-LOK", "RailScales Anchor handstop M-LOK"),
  listedPart("fg-handbrake", CAT.foregrip, "Emissary Development", "Handbrake M-LOK Handstop", 1.4, 32, 36, "M-LOK", "Emissary Handbrake M-LOK", "/parts/fg-handbrake.jpg"),
  listedPart("fg-stub", CAT.foregrip, "TangoDown", "BGV-MK46K Stubby Vertical Foregrip", 2.4, 31, 39, "Picatinny", "TangoDown BGV-MK46K stubby vertical grip"),
  listedPart("fg-link", CAT.foregrip, "Strike Industries", "LINK Angled Foregrip", 2.1, 27.95, 34.95, "M-LOK", "Strike Industries LINK angled foregrip M-LOK", "/parts/fg-link.jpg"),
  listedPart("cl-boresnake", CAT.cleaning, "Hoppe's", "BoreSnake 5.56/.223", 1.5, 14.99, 17.99, "Bore snake", "Hoppe's BoreSnake 5.56", "/parts/cl-boresnake.jpg"),
  listedPart("cl-ripcord", CAT.cleaning, "Otis Technology", "Ripcord .223/5.56", 1.2, 16.99, 19.99, "Bore snake", "Otis Ripcord 223 5.56"),
  listedPart("cl-clp", CAT.cleaning, "Breakthrough Clean", "Battle Born CLP 4 oz", 6, 12.99, 15.95, "CLP", "Breakthrough Clean Battle Born CLP"),
  listedPart("cl-ewl", CAT.cleaning, "Slip 2000", "EWL Lubricant 4 oz", 6, 11.99, 14.95, "Lubricant", "Slip 2000 EWL 4oz", "/parts/cl-ewl.jpg"),
  listedPart("cl-gunboss", CAT.cleaning, "Real Avid", "Gun Boss AR-15 Cleaning Kit", 18, 34.99, 39.99, "Cleaning kit", "Real Avid Gun Boss AR-15 cleaning kit", "/parts/cl-gunboss.jpg"),
  listedPart("cl-otis-kit", CAT.cleaning, "Otis Technology", "Elite AR Cleaning Kit", 24, 49.99, 59.99, "Cleaning kit", "Otis Elite AR cleaning kit"),
  listedPart("cl-chamber", CAT.cleaning, "Dewey", "AR-15 Chamber Brush", 0.8, 8.99, 11.99, "Chamber brush", "Dewey AR-15 chamber brush"),
  listedPart("cl-picks", CAT.cleaning, "Real Avid", "Accu-Grip Picks", 1.5, 12.99, 14.99, "Picks", "Real Avid Accu-Grip picks"),
  listedPart("cl-mat", CAT.cleaning, "Real Avid", "Universal Smart Cleaning Mat", 28, 29.99, 34.99, "Cleaning mat", "Real Avid Universal Smart Mat"),
  ...FACTORY_PARTS,
].map((part) => {
  const photo = CATALOG_IMAGES[part.part_id] ?? part.image ?? null
  return applySpecMetadata(
    applyRailMetadata(
      applyMountMetadata({
        ...part,
        image: photo,
        image_url: photo ?? part.image_url,
        retailer_url: RETAILER_URLS[part.part_id] ?? part.retailer_url,
      }),
    ),
  )
})
