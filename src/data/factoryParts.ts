import { CAT } from "../categories"
import type { Part } from "../types"
import { PRESET_RIFLES, slotsFor, type FactoryRifle } from "./presetRifles"

const PICATINNY = "Picatinny (1913)"

function part(input: {
  partId: string
  category: string
  brand: string
  model: string
  weightOz: number
  price: number
  barrelLength?: number
  gasLength?: string
  handguardLength?: number
  threadPitch?: string
  railInterface?: string
  railMount?: string
  bufferSystem?: string
  bufferWeight?: string
  tubeType?: "Mil-Spec" | "Commercial"
  notes?: string
  journal?: boolean
  url?: string
}): Part {
  return {
    part_id: input.partId,
    category: input.category,
    brand: input.brand,
    model: input.model,
    platform: "AR-15",
    receiver_spec: null,
    barrel_length_in: input.barrelLength ?? null,
    gas_length: input.gasLength ?? null,
    gas_journal_in: input.journal ? 0.75 : null,
    handguard_length_in: input.handguardLength ?? null,
    thread_pitch: input.threadPitch ?? null,
    buffer_system: input.bufferSystem ?? null,
    weight_oz: input.weightOz,
    lowest_price: input.price,
    msrp: input.price,
    retailer_name: input.brand,
    retailer_url: input.url ?? "",
    price_updated_at: null,
    rating: null,
    review_count: null,
    image_url: null,
    image: null,
    notes: input.notes ?? null,
    isOemStock: true,
    railInterface: input.railInterface ?? null,
    railMount: input.railMount ?? null,
    bufferWeight: input.bufferWeight ?? null,
    tubeType: input.tubeType ?? null,
  }
}

function barrelWeight(length: number): number {
  return Math.round(length * 1.65 * 10) / 10
}

function railWeight(rifle: FactoryRifle): number {
  if (rifle.rail === "Picatinny") return 16.4
  if (rifle.rail === "Drop-In") return 8.4
  return Math.round((8 + rifle.railIn * 0.28) * 10) / 10
}

function railNotes(rifle: FactoryRifle): string {
  if (rifle.rail === "Drop-In") return "Drop-In handguard"
  if (rifle.rail === "Picatinny") return "Picatinny quad rail"
  return "M-LOK free-float rail"
}

function sharedParts(): Part[] {
  return [
    part({
      partId: "oem-gb-fsb",
      category: CAT.gasBlock,
      brand: "Mil-Spec",
      model: "A2 Front Sight Base",
      weightOz: 2.6,
      price: 28,
      notes: "Fixed A2 front sight and gas block",
      journal: true,
      url: "https://palmettostatearmory.com/psa-a2-front-sight-post-gas-block.html",
    }),
    part({
      partId: "oem-gb-lp",
      category: CAT.gasBlock,
      brand: "Mil-Spec",
      model: "Low-Profile Gas Block .750",
      weightOz: 1.4,
      price: 22,
      notes: "Low-profile .750 gas block",
      journal: true,
      url: "https://www.primaryarms.com/aero-precision-ar15-low-profile-gas-block",
    }),
    part({
      partId: "oem-gas-carbine",
      category: CAT.gasTube,
      brand: "Mil-Spec",
      model: "Carbine Gas Tube",
      weightOz: 1.1,
      price: 12,
      gasLength: "Carbine",
      url: "https://www.brownells.com/gun-parts/rifle-parts/rifle-gas-tubes-parts/ar-15-m16-gas-tube/",
    }),
    part({
      partId: "oem-gas-mid",
      category: CAT.gasTube,
      brand: "Mil-Spec",
      model: "Mid-Length Gas Tube",
      weightOz: 1.3,
      price: 14,
      gasLength: "Mid-Length",
      url: "https://www.primaryarms.com/aero-precision-ar15-mid-length-gas-tube",
    }),
    part({
      partId: "oem-gas-rifle",
      category: CAT.gasTube,
      brand: "Mil-Spec",
      model: "Rifle-Length Gas Tube",
      weightOz: 1.6,
      price: 16,
      gasLength: "Rifle",
      url: "https://www.brownells.com/gun-parts/rifle-parts/rifle-gas-tubes-parts/ar-15-m16-gas-tube/",
    }),
    part({
      partId: "oem-a2-fh",
      category: CAT.muzzle,
      brand: "Mil-Spec",
      model: "A2 Birdcage Flash Hider",
      weightOz: 1.6,
      price: 8,
      threadPitch: "1/2x28",
      notes: "A2 birdcage flash hider",
      url: "https://palmettostatearmory.com/psa-a2-birdcage-flash-hider-1-2-28.html",
    }),
    part({
      partId: "oem-bcg",
      category: CAT.bcg,
      brand: "Mil-Spec",
      model: "MPI Full-Auto Bolt Carrier Group",
      weightOz: 11.6,
      price: 89,
      url: "https://www.primaryarms.com/toolcraft-556-mpi-bolt-carrier-group",
    }),
    part({
      partId: "oem-ch",
      category: CAT.charging,
      brand: "Mil-Spec",
      model: "Charging Handle",
      weightOz: 1.3,
      price: 16,
      url: "https://www.primaryarms.com/aero-precision-ar15-charging-handle",
    }),
    part({
      partId: "oem-lpk",
      category: CAT.lpk,
      brand: "Mil-Spec",
      model: "Lower Parts Kit",
      weightOz: 4.1,
      price: 32,
      notes: "Factory lower parts minus the trigger, grip, and stock",
      url: "https://www.primaryarms.com/aero-precision-ar15-lower-parts-kit-minus-fcg-grip",
    }),
    part({
      partId: "oem-tube-ms",
      category: CAT.bufferTube,
      brand: "Mil-Spec",
      model: "Carbine Buffer Tube",
      weightOz: 4.2,
      price: 24,
      bufferSystem: "Carbine",
      tubeType: "Mil-Spec",
      notes: "Mil-Spec carbine receiver extension",
      url: "https://www.brownells.com/gun-parts/rifle-parts/rifle-receiver-extensions/ar-15-m16-carbine-receiver-extension/",
    }),
    part({
      partId: "oem-buf-carbine",
      category: CAT.buffer,
      brand: "Mil-Spec",
      model: "Carbine Buffer & Spring",
      weightOz: 4.9,
      price: 22,
      bufferSystem: "Carbine",
      bufferWeight: "Carbine",
      url: "https://www.primaryarms.com/aero-precision-ar15-carbine-buffer-kit",
    }),
    part({
      partId: "oem-buf-h",
      category: CAT.buffer,
      brand: "Mil-Spec",
      model: "H Buffer & Spring",
      weightOz: 5.6,
      price: 28,
      bufferSystem: "Carbine",
      bufferWeight: "H",
      url: "https://www.primaryarms.com/aero-precision-h-buffer-kit",
    }),
    part({
      partId: "oem-buf-h2",
      category: CAT.buffer,
      brand: "Mil-Spec",
      model: "H2 Buffer & Spring",
      weightOz: 6.2,
      price: 32,
      bufferSystem: "Carbine",
      bufferWeight: "H2",
      url: "https://www.brownells.com/gun-parts/rifle-parts/rifle-recoil-springs-buffers/ar-15-h2-buffer/",
    }),
    part({
      partId: "oem-mbus-rear",
      category: CAT.irons,
      brand: "Magpul",
      model: "MBUS Rear Sight",
      weightOz: 1.2,
      price: 40,
      notes: "Factory rear sight. Front sight is the A2 front sight base.",
      url: "https://www.primaryarms.com/magpul-mbus-gen-2-rear-sight",
    }),
  ]
}

const PRODUCT_URLS: Record<string, string> = {
  "GRIP-N-RIP Charging Handle": "https://danieldefense.com/grip-n-rip-ar15-charging-handle.html",
  "BCM PNT Trigger": "https://bravocompanyusa.com/bcm-pnt-trigger-assembly-ar15/",
  "SSA-E X Trigger": "https://geissele.com/super-duty-mod1-rifle-16-5-56mm-black.html",
  "Ultra Duty Lower Parts Kit": "https://geissele.com/super-duty-mod1-rifle-16-5-56mm-black.html",
  "HUXWRX Flash Hider-QD 556": "https://geissele.com/super-duty-mod1-rifle-16-5-56mm-black.html",
}

function productUrl(model: string, fallback: string): string {
  return PRODUCT_URLS[model] ?? fallback
}

function rifleParts(rifle: FactoryRifle): Part[] {
  const slots = slotsFor(rifle)
  const page = rifle.buyUrl
  const parts: Part[] = [
    part({
      partId: slots[CAT.lower],
      category: CAT.lower,
      brand: rifle.brand,
      model: `${rifle.model} Lower Receiver`,
      weightOz: 8.6,
      price: 149,
      url: page,
    }),
    part({
      partId: slots[CAT.upper],
      category: CAT.upper,
      brand: rifle.brand,
      model: `${rifle.model} Upper Receiver`,
      weightOz: 8.1,
      price: 119,
      url: page,
    }),
    part({
      partId: slots[CAT.barrel],
      category: CAT.barrel,
      brand: rifle.brand,
      model: `${rifle.model} ${rifle.barrelIn}" Barrel`,
      weightOz: barrelWeight(rifle.barrelIn),
      price: rifle.barrelIn < 16 ? 260 : 189,
      barrelLength: rifle.barrelIn,
      gasLength: rifle.gas,
      threadPitch: "1/2x28",
      notes: rifle.barrelNote ?? `${rifle.gas} gas, 1/2x28`,
      journal: true,
      url: page,
    }),
    part({
      partId: slots[CAT.handguard],
      category: CAT.handguard,
      brand: rifle.brand,
      model:
        rifle.railName ??
        (rifle.rail === "Drop-In"
          ? `${rifle.model} Drop-In Handguard`
          : rifle.rail === "Picatinny"
            ? `${rifle.model} ${rifle.railIn}" Quad Rail`
            : `${rifle.model} ${rifle.railIn}" M-LOK Rail`),
      weightOz: railWeight(rifle),
      price: rifle.rail === "Drop-In" ? 28 : 189,
      handguardLength: rifle.railIn,
      railInterface: rifle.rail,
      railMount: rifle.rail === "Drop-In" || rifle.rail === "Picatinny" ? PICATINNY : undefined,
      notes: railNotes(rifle),
      url: page,
    }),
    part({
      partId: slots[CAT.trigger],
      category: CAT.trigger,
      brand: rifle.brand,
      model: rifle.trigger,
      weightOz: /2-stage|ssa-e|flat/i.test(rifle.trigger) ? 3.1 : 2.4,
      price: /ssa-e|elite 452|nickel/i.test(rifle.trigger) ? 189 : 45,
      url: productUrl(rifle.trigger, page),
    }),
    part({
      partId: slots[CAT.grip],
      category: CAT.grip,
      brand: rifle.brand,
      model: rifle.grip,
      weightOz: 2.5,
      price: 22,
      url: page,
    }),
    part({
      partId: slots[CAT.stock],
      category: CAT.stock,
      brand: rifle.brand,
      model: rifle.stock,
      weightOz: /brace/i.test(rifle.stock) ? 6.4 : 7.2,
      price: /sopmod|gunfighter|sl-k/i.test(rifle.stock) ? 79 : 45,
      bufferSystem: "Carbine",
      tubeType: "Mil-Spec",
      notes: /brace/i.test(rifle.stock) ? "Pistol brace for the factory SBR/Pistol configuration" : "Mil-Spec carbine stock",
      url: page,
    }),
  ]

  if (rifle.muzzle !== "A2 Flash Hider") {
    parts.push(
      part({
        partId: slots[CAT.muzzle],
        category: CAT.muzzle,
        brand: rifle.brand,
        model: rifle.muzzle,
        weightOz: 2.2,
        price: 49,
        threadPitch: "1/2x28",
        notes: rifle.muzzle,
        url: productUrl(rifle.muzzle, page),
      }),
    )
  }

  if (rifle.lpk) {
    parts.push(
      part({
        partId: slots[CAT.lpk],
        category: CAT.lpk,
        brand: rifle.brand,
        model: rifle.lpk,
        weightOz: 4.1,
        price: 89,
        notes: "Factory lower parts kit included with this rifle",
        url: productUrl(rifle.lpk, page),
      }),
    )
  }

  if (rifle.bcg) {
    parts.push(
      part({
        partId: slots[CAT.bcg],
        category: CAT.bcg,
        brand: rifle.brand,
        model: rifle.bcg,
        weightOz: 11.6,
        price: 149,
        url: page,
      }),
    )
  }

  if (rifle.charging) {
    parts.push(
      part({
        partId: slots[CAT.charging],
        category: CAT.charging,
        brand: rifle.brand,
        model: rifle.charging,
        weightOz: 1.6,
        price: /grip-n-rip/i.test(rifle.charging) ? 125 : 55,
        url: productUrl(rifle.charging, page),
      }),
    )
  }

  if (rifle.sights && rifle.sights !== "Magpul MBUS Rear Sight") {
    parts.push(
      part({
        partId: slots[CAT.irons],
        category: CAT.irons,
        brand: rifle.brand,
        model: rifle.sights,
        weightOz: 1.5,
        price: 49,
        url: page,
      }),
    )
  }

  return parts
}

export const FACTORY_PARTS: Part[] = [...sharedParts(), ...PRESET_RIFLES.flatMap(rifleParts)].filter(
  (item, index, all) => all.findIndex((other) => other.part_id === item.part_id) === index,
)
