import { CAT } from "../categories"
import { applyPartOffer } from "./offers"
import type { Part } from "../types"
import { FACTORY_PARTS } from "./factoryParts"
import { VERIFIED_PARTS } from "./verifiedCatalog"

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
    const labeled = ["H3", "H2", "H1"].filter((weight) => new RegExp(`\\b${weight}\\b`, "i").test(text))
    if (labeled.length === 1) next.bufferWeight = labeled[0]
    else if (/a5h2/i.test(text)) next.bufferWeight = "A5H2"
    else if (/\bh\b/i.test(text) && /buffer/i.test(text)) next.bufferWeight = "H"
    else if (/carbine/i.test(text) && !/heavy/i.test(text)) next.bufferWeight = "Carbine"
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
  "bcg-microbest-chrome": "/parts/bcg-microbest-chrome.jpg",
  "bip-atlas-bt46": "/parts/bip-atlas-bt46.jpg",
  "bip-sportridge-comp": "/parts/bip-sportridge-comp.webp",
  "brl-ba-16-mid": "/parts/brl-ba-16-mid.jpg",
  "brl-bcm-145-elw": "/parts/brl-bcm-145-elw.jpg",
  "brl-criterion-139-core": "/parts/brl-criterion-139-core.jpg",
  "brl-criterion-16-core": "/parts/brl-criterion-16-core.jpg",
  "bt-aero-milspec": "/parts/bt-aero-milspec.jpg",
  "buf-aero-carbine-kit": "/parts/buf-aero-carbine-kit.webp",
  "buf-armaspec-srs-h": "/parts/buf-armaspec-srs-h.jpg",
  "buf-armaspec-srs-h2": "/parts/buf-armaspec-srs-h2.jpg",
  "buf-armaspec-srs-h3": "/parts/buf-armaspec-srs-h3.jpg",
  "buf-jp-scs2-std": "/parts/buf-jp-scs2-std.jpg",
  "ch-aero-breach-lrg": "/parts/ch-aero-breach-lrg.jpg",
  "ch-aero-milspec": "/parts/ch-aero-milspec.jpg",
  "colt-cr6920-barrel": "/parts/colt-cr6920-barrel.webp",
  "colt-cr6920-lower": "/parts/colt-cr6920-lower.webp",
  "colt-cr6920-rail": "/parts/colt-cr6920-rail.webp",
  "colt-cr6920-upper": "/parts/colt-cr6920-upper.webp",
  "fn-15-srp-g2-barrel": "/parts/fn-15-srp-g2-barrel.png",
  "fn-15-srp-g2-lower": "/parts/fn-15-srp-g2-lower.png",
  "fn-15-srp-g2-rail": "/parts/fn-15-srp-g2-rail.png",
  "fn-15-srp-g2-upper": "/parts/fn-15-srp-g2-upper.png",
  "gb-aero-lopro-750": "/parts/gb-aero-lopro-750.jpg",
  "gb-riflespeed-750": "/parts/gb-riflespeed-750.jpg",
  "gb-superlative-750": "/parts/gb-superlative-750.jpg",
  "grp-driven-vcg": "/parts/grp-driven-vcg.webp",
  "hg-aero-atlas-r15": "/parts/hg-aero-atlas-r15.jpg",
  "hw-magpul-mlok-qd": "/parts/hw-magpul-mlok-qd.webp",
  "hw-sportridge-qd-mlok": "/parts/hw-sportridge-qd-mlok.webp",
  "iwi-zion-15-barrel": "/parts/iwi-zion-15-barrel.jpg",
  "iwi-zion-15-lower": "/parts/iwi-zion-15-lower.jpg",
  "iwi-zion-15-rail": "/parts/iwi-zion-15-rail.jpg",
  "iwi-zion-15-upper": "/parts/iwi-zion-15-upper.jpg",
  "lgt-arisaka-600": "/parts/lgt-arisaka-600.jpg",
  "lgt-streamlight-hlx": "/parts/lgt-streamlight-hlx.webp",
  "lpk-aero-complete": "/parts/lpk-aero-complete.jpg",
  "lpk-cmmg-nofcg": "/parts/lpk-cmmg-nofcg.webp",
  "lwr-aero-gen2-blk": "/parts/lwr-aero-gen2-blk.jpg",
  "lwr-aero-m4e1-blk": "/parts/lwr-aero-m4e1-blk.jpg",
  "lwr-anderson-am15-str": "/parts/lwr-anderson-am15-str.webp",
  "mag-duramag-ss30": "/parts/mag-duramag-ss30.jpg",
  "mag-magpul-pmag-m3": "/parts/mag-magpul-pmag-m3.jpg",
  "muz-vg6-gamma556": "/parts/muz-vg6-gamma556.jpg",
  "oem-bravo-company-bcm-pnt-trigger": "/parts/oem-bravo-company-bcm-pnt-trigger.jpg",
  "oem-colt-colt-6-position-stock": "/parts/oem-colt-colt-6-position-stock.webp",
  "oem-colt-colt-a2-grip": "/parts/oem-colt-colt-a2-grip.webp",
  "oem-colt-colt-single-stage-trigger": "/parts/oem-colt-colt-single-stage-trigger.webp",
  "oem-fn-america-fn-collapsible-stock": "/parts/oem-fn-america-fn-collapsible-stock.png",
  "oem-fn-america-fn-pistol-grip": "/parts/oem-fn-america-fn-pistol-grip.png",
  "oem-fn-america-fn-single-stage-trigger": "/parts/oem-fn-america-fn-single-stage-trigger.png",
  "oem-iwi-b5-bravo-stock": "/parts/oem-iwi-b5-bravo-stock.jpg",
  "oem-iwi-b5-p-grip": "/parts/oem-iwi-b5-p-grip.jpg",
  "oem-iwi-iwi-single-stage-trigger": "/parts/oem-iwi-iwi-single-stage-trigger.jpg",
  "oem-ruger-magpul-moe-sl-grip": "/parts/oem-ruger-magpul-moe-sl-grip.png",
  "oem-ruger-magpul-moe-sl-stock": "/parts/oem-ruger-magpul-moe-sl-stock.png",
  "oem-ruger-ruger-6-position-stock": "/parts/oem-ruger-ruger-6-position-stock.png",
  "oem-ruger-ruger-a2-grip": "/parts/oem-ruger-ruger-a2-grip.png",
  "oem-ruger-ruger-elite-452-2-stage-trigger": "/parts/oem-ruger-ruger-elite-452-2-stage-trigger.png",
  "oem-ruger-ruger-radial-port-muzzle-brake": "/parts/oem-ruger-ruger-radial-port-muzzle-brake.png",
  "oem-ruger-ruger-single-stage-trigger": "/parts/oem-ruger-ruger-single-stage-trigger.png",
  "opt-pa-slx-1-6": "/parts/opt-pa-slx-1-6.webp",
  "ruger-ar556-barrel": "/parts/ruger-ar556-barrel.png",
  "ruger-ar556-lower": "/parts/ruger-ar556-lower.png",
  "ruger-ar556-mpr-barrel": "/parts/ruger-ar556-mpr-barrel.png",
  "ruger-ar556-mpr-lower": "/parts/ruger-ar556-mpr-lower.png",
  "ruger-ar556-mpr-rail": "/parts/ruger-ar556-mpr-rail.png",
  "ruger-ar556-mpr-upper": "/parts/ruger-ar556-mpr-upper.png",
  "ruger-ar556-rail": "/parts/ruger-ar556-rail.png",
  "ruger-ar556-sights": "/parts/ruger-ar556-sights.png",
  "ruger-ar556-upper": "/parts/ruger-ar556-upper.png",
  "slg-bfg-vickers": "/parts/slg-bfg-vickers.jpg",
  "slg-sportridge-hk": "/parts/slg-sportridge-hk.jpg",
  "slg-sportridge-qd": "/parts/slg-sportridge-qd.jpg",
  "stk-magpul-ctr": "/parts/stk-magpul-ctr.webp",
  "sup-deadair-sandman-s": "/parts/sup-deadair-sandman-s.webp",
  "sup-huxwrx-flow556k": "/parts/sup-huxwrx-flow556k.jpg",
  "sup-ocl-polonium-556": "/parts/sup-ocl-polonium-556.jpg",
  "sup-q-trashpanda": "/parts/sup-q-trashpanda.webp",
  "sup-surefire-rc2-556": "/parts/sup-surefire-rc2-556.webp",
  "sup-yhm-turbo-t3": "/parts/sup-yhm-turbo-t3.webp",
  "trg-geissele-ssa-e": "/parts/trg-geissele-ssa-e.webp",
  "trg-larue-mbt2s": "/parts/trg-larue-mbt2s.webp",
  "upr-aero-std-asm": "/parts/upr-aero-std-asm.webp",
  "upr-bcm-bcm4-str": "/parts/upr-bcm-bcm4-str.jpg"
}
// catalog-images:end

/**
 * Official manufacturer list prices for catalog parts whose street price is lower.
 * Applied only when the list price is at least $1 and 1% above the selling price.
 */
export const CATALOG_MSRP: Record<string, number> = {
  "lwr-anderson-am15-str": 69.95,
  "lwr-psa-stealth-str": 99.99,
  "lwr-aero-gen2-blk": 135,
  "upr-aero-std-str": 115,
  "ch-aero-milspec": 24,
  "grp-magpul-moe": 21.95,
  "grp-bcm-mod3": 22,
  "opt-sig-romeo5": 139.99,
}

/** Live product pages that replace a dead retailer_url. scripts/audit-catalog.mjs checks these. */
export const RETAILER_URLS: Record<string, string> = {
  "brl-bcm-145-elw": "https://bravocompanyusa.com/bcm-standard-14-5-mid-length-enhanced-light-weight-barrel-stripped-625/",
  "gb-superlative-750": "https://www.primaryarms.com/search?keywords=superlative%20arms%20bleed%20off%20adjustable%20gas%20block%20set%20screw%20750%20melonite",
  "buis-sig-flipup-set": "https://www.primaryarms.com/search?keywords=SIG%20Sauer%20flip-up%20iron%20sights",
  "lpk-cmmg-nofcg": "https://www.primaryarms.com/search?keywords=cmmg%20ar15%20lower%20parts%20kit%20no%20grip%20fcg",
  "slg-sportridge-qd": "https://www.sportridge.com/product-page/1-2-point-rifle-sling-qd",
  "trg-larue-mbt2s": "https://www.primaryarms.com/search?keywords=larue%20tactical%20mbt%202s%20ar%2015%20trigger%20straight%20bow",
  "upr-bcm-mk2-asm": "https://palmettostatearmory.com/catalogsearch/result/?q=bcm%20mk%202%20laser%20engraved%20upper",
  "upr-bcm-bcm4-str": "https://bravocompanyusa.com/bcm-m4-upper-receiver-assembly-w-laser-t-markings/",
}

export const CATALOG_PARTS: Part[] = [
  ...VERIFIED_PARTS.map((part) =>
    applyPartOffer(
      applySpecMetadata(
        applyRailMetadata({
          ...part,
          image: null,
          image_url: null,
          msrp: null,
        }),
      ),
    ),
  ),
  ...FACTORY_PARTS.map((part) => {
    const photo = CATALOG_IMAGES[part.part_id] ?? part.image ?? null
    return applyPartOffer(
      applySpecMetadata(
        applyRailMetadata(
          applyMountMetadata({
            ...part,
            image: photo,
            image_url: photo ?? part.image_url,
            msrp: CATALOG_MSRP[part.part_id] ?? part.msrp,
            retailer_url: RETAILER_URLS[part.part_id] ?? part.retailer_url,
          }),
        ),
      ),
    )
  }),
]
