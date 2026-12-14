import type { Part, RetailerLink } from "../types"

export interface PartOffer {
  msrp: number | null
  image: string | null
  photoVerified?: boolean
  retailerUrls: RetailerLink[]
  price: number | null
  bestRetailer: string | null
  buyUrl: string | null
  inStock: boolean
  priceUpdatedAt: string | null
}

// offers:start
export const PART_OFFERS: Record<string, PartOffer> = {
  "brl-ba-16-hanson": {
    "msrp": null,
    "image": "/parts/renders/barrel-black.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/ballistic-advantage-16in-556-hanson-midlength-barrel-w-lo-pro-gas-block"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/ballistic-advantage-16in-556-hanson-midlength-barrel-w-lo-pro-gas-block",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "brl-ba-105-300blk": {
    "msrp": null,
    "image": "/parts/renders/barrel-black.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/ballistic-advantage-10-5in-300-blackout-pistol-length-ar15-barrel-modern-series"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/ballistic-advantage-10-5in-300-blackout-pistol-length-ar15-barrel-modern-series",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "brl-ba-16-mid": {
    "msrp": null,
    "image": "/parts/brl-ba-16-mid.png",
    "retailerUrls": [
      {
        "retailer": "ar15discounts",
        "url": "https://ar15discounts.com/products/ballistic-advantage-16-5-56-government-profile-midlength-ar-15-barrel-modern-series-w-fsb-circular-handguard-cap-and-delta-ring-assembly/"
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/products/ballistic-advantage-16-5-56-government-profile-midlength-ar-15-barrel-modern-series-w-fsb-circular-handguard-cap-and-delta-ring-assembly/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "brl-bcm-145-elw": {
    "msrp": null,
    "image": "/parts/brl-bcm-145-elw.jpg",
    "retailerUrls": [
      {
        "retailer": "bravocompanyusa",
        "url": "https://bravocompanyusa.com/bcm-standard-14-5-mid-length-enhanced-light-weight-barrel-stripped-625/"
      }
    ],
    "price": null,
    "bestRetailer": "bravocompanyusa",
    "buyUrl": "https://bravocompanyusa.com/bcm-standard-14-5-mid-length-enhanced-light-weight-barrel-stripped-625/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "brl-criterion-139-core": {
    "msrp": null,
    "image": "/parts/brl-criterion-139-core.jpg",
    "retailerUrls": [
      {
        "retailer": "ar15discounts",
        "url": "https://ar15discounts.com/products/criterion-barrels-13-9-223-wylde-core-phosphate-chrome-lined-midlength-barrel/"
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/products/criterion-barrels-13-9-223-wylde-core-phosphate-chrome-lined-midlength-barrel/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "brl-criterion-16-core": {
    "msrp": null,
    "image": "/parts/brl-criterion-16-core.jpg",
    "retailerUrls": [
      {
        "retailer": "ar15discounts",
        "url": "https://ar15discounts.com/products/criterion-barrels-16-223-wylde-core-phosphate-chrome-lined-midlength-barrel/"
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/products/criterion-barrels-16-223-wylde-core-phosphate-chrome-lined-midlength-barrel/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "brl-dd-115-gov": {
    "msrp": null,
    "image": "/parts/renders/barrel-black.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/daniel-defense-11-5-5-56-nato-cold-hammer-forged-carbine-barrel"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/daniel-defense-11-5-5-56-nato-cold-hammer-forged-carbine-barrel",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "brl-ros-115-car": {
    "msrp": null,
    "image": "/parts/renders/barrel-black.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/rosco-manufacturing-bloodline-11-5-556-government-profile-carbine-barrel"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/rosco-manufacturing-bloodline-11-5-556-government-profile-carbine-barrel",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "bip-atlas-bt46": {
    "msrp": null,
    "image": "/parts/bip-atlas-bt46.jpg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/atlas-bipods-bt46-lw17-psr-bipod-with-adm-170-s-lever"
      }
    ],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "bip-harris-sbrm": {
    "msrp": null,
    "image": "/parts/renders/bipod.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/harris-s-brm-hinged-base-6-9in-bipod-notched-legs"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/harris-s-brm-hinged-base-6-9in-bipod-notched-legs",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "bip-sportridge-comp": {
    "msrp": null,
    "image": "/parts/bip-sportridge-comp.webp",
    "retailerUrls": [
      {
        "retailer": "doubledhunting",
        "url": "https://doubledhunting.com/shooting/firearm-accessories/rifle-bipods/precision-bipods/"
      }
    ],
    "price": null,
    "bestRetailer": "doubledhunting",
    "buyUrl": "https://doubledhunting.com/shooting/firearm-accessories/rifle-bipods/precision-bipods/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "bip-magpul-mlok": {
    "msrp": null,
    "image": "/parts/renders/bipod.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/magpul-bipod-for-m-lok-black-mag933-blk"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/magpul-bipod-for-m-lok-black-mag933-blk",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "bcg-aero-nitride": {
    "msrp": null,
    "image": "/parts/renders/bcg-black.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/aero-precision-5-56-bolt-carrier-group-no-logo-black-nitride"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/aero-precision-5-56-bolt-carrier-group-no-logo-black-nitride",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "bcg-bcm-ionbond": {
    "msrp": null,
    "image": "/parts/renders/bcg-black.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/bravo-company-mfg-bolt-carrier-group-mpi-auto"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/bravo-company-mfg-bolt-carrier-group-mpi-auto",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "bcg-microbest-chrome": {
    "msrp": null,
    "image": "/parts/bcg-microbest-chrome.jpg",
    "retailerUrls": [
      {
        "retailer": "ar15discounts",
        "url": "https://ar15discounts.com/products/microbest-c158-hpt-mpi-5-56-bolt-carrier-group-chrome/"
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/products/microbest-c158-hpt-mpi-5-56-bolt-carrier-group-chrome/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "bcg-dd-m16": {
    "msrp": null,
    "image": "/parts/renders/bcg-nickel.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/daniel-defense-complete-bolt-carrier-group-556"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/daniel-defense-complete-bolt-carrier-group-556",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "bcg-sionics-np3": {
    "msrp": null,
    "image": "/parts/renders/bcg-nickel.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/sionics-weapon-systems-np3-coated-bolt-carrier-group"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/sionics-weapon-systems-np3-coated-bolt-carrier-group",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "bcg-solgw-c158": {
    "msrp": null,
    "image": "/parts/renders/bcg-nickel.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/sons-of-liberty-gun-works-bolt-carrier-group-5-56"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/sons-of-liberty-gun-works-bolt-carrier-group-5-56",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "bcg-toolcraft-c158": {
    "msrp": null,
    "image": "/parts/renders/bcg-black.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/toolcraft-logo-d-carpenter-158-nitride-full-auto-bolt-carrier-group.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/toolcraft-logo-d-carpenter-158-nitride-full-auto-bolt-carrier-group.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "buf-aero-carbine-kit": {
    "msrp": null,
    "image": "/parts/buf-aero-carbine-kit.webp",
    "retailerUrls": [
      {
        "retailer": "ar15discounts",
        "url": "https://ar15discounts.com/products/aero-precision-ar-15-enhanced-carbine-buffer-kit-w-carbine-buffer/"
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/products/aero-precision-ar-15-enhanced-carbine-buffer-kit-w-carbine-buffer/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "buf-armaspec-srs-c": {
    "msrp": null,
    "image": "/parts/renders/buffer.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/armaspec-stealth-ar-15-recoil-spring-carbine-3-3-oz-gen-4"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/armaspec-stealth-ar-15-recoil-spring-carbine-3-3-oz-gen-4",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "buf-armaspec-srs-h": {
    "msrp": null,
    "image": "/parts/buf-armaspec-srs-h.jpg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/armaspec-stealth-ar-15-recoil-spring-h-3-8-oz-gen-4"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/armaspec-stealth-ar-15-recoil-spring-h-3-8-oz-gen-4",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "buf-armaspec-srs-h2": {
    "msrp": null,
    "image": "/parts/buf-armaspec-srs-h2.jpg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/armaspec-stealth-ar-15-recoil-spring-h2-4-7-oz-gen-4"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/armaspec-stealth-ar-15-recoil-spring-h2-4-7-oz-gen-4",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "buf-armaspec-srs-h3": {
    "msrp": null,
    "image": "/parts/renders/buffer.svg",
    "retailerUrls": [
      {
        "retailer": "MidwayUSA",
        "url": "https://www.midwayusa.com/product/102597809"
      }
    ],
    "price": null,
    "bestRetailer": "MidwayUSA",
    "buyUrl": "https://www.midwayusa.com/product/102597809",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "buf-geissele-super42-h1": {
    "msrp": null,
    "image": "/parts/renders/buffer.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/geissele-automatics-super-42-braided-wire-buffer-spring-and-buffer-combo-h1"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/geissele-automatics-super-42-braided-wire-buffer-spring-and-buffer-combo-h1",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "buf-geissele-super42-h2": {
    "msrp": null,
    "image": "/parts/renders/buffer.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/geissele-automatics-super-42-braided-wire-buffer-spring-and-buffer-combo-h2"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/geissele-automatics-super-42-braided-wire-buffer-spring-and-buffer-combo-h2",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "buf-jp-scs2-h2": {
    "msrp": null,
    "image": "/parts/renders/buffer.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/jp-silent-captured-spring-for-ar15-gen-2-heavy-h2"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/jp-silent-captured-spring-for-ar15-gen-2-heavy-h2",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "buf-jp-scs2-std": {
    "msrp": null,
    "image": "/parts/buf-jp-scs2-std.jpg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/jp-silent-captured-spring-for-ar15-gen-2"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/jp-silent-captured-spring-for-ar15-gen-2",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "buf-sprinco-h1": {
    "msrp": null,
    "image": "/parts/renders/buffer.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/sprinco-m4-ar15-blue-enhanced-power-carbine-buffer-spring"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/sprinco-m4-ar15-blue-enhanced-power-carbine-buffer-spring",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "buf-sprinco-h2": {
    "msrp": null,
    "image": "/parts/renders/buffer.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/expo-arms-h2-carbine-buffer-4-6-oz"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/expo-arms-h2-carbine-buffer-4-6-oz",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "buf-vltor-a5h2-kit": {
    "msrp": null,
    "image": "/parts/renders/buffer.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/vltor-a5-buffer-a5h2-5-33oz"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/vltor-a5-buffer-a5h2-5-33oz",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "bt-aero-rifle": {
    "msrp": null,
    "image": "/parts/renders/buffer-tube.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/aero-precision-a2-rifle-buffer-tube"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/aero-precision-a2-rifle-buffer-tube",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "bt-aero-milspec": {
    "msrp": null,
    "image": "/parts/bt-aero-milspec.jpg",
    "retailerUrls": [
      {
        "retailer": "ar15discounts",
        "url": "https://ar15discounts.com/products/aero-precision-ar-15-ar-10-enhanced-carbine-buffer-tube/"
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/products/aero-precision-ar-15-ar-10-enhanced-carbine-buffer-tube/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "bt-bcm-mk2-a5": {
    "msrp": null,
    "image": "/parts/renders/buffer-tube.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/bravo-company-mfg-mk2-receiver-extension-a5-length"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/bravo-company-mfg-mk2-receiver-extension-a5-length",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "bt-bcm-milspec": {
    "msrp": null,
    "image": "/parts/renders/buffer-tube.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/bravo-company-mfg-mil-spec-carbine-stock-hardware-mounting-kit-6-position"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/bravo-company-mfg-mil-spec-carbine-stock-hardware-mounting-kit-6-position",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "bt-geissele-premium": {
    "msrp": null,
    "image": "/parts/renders/buffer-tube.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/geissele-automatics-premium-mil-spec-buffer-tube-black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/geissele-automatics-premium-mil-spec-buffer-tube-black",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "bt-vltor-a5": {
    "msrp": null,
    "image": "/parts/renders/buffer-tube.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/vltor-re-a5-receiver-extension-7-position"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/vltor-re-a5-receiver-extension-7-position",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "ch-aero-milspec": {
    "msrp": null,
    "image": "/parts/ch-aero-milspec.webp",
    "retailerUrls": [
      {
        "retailer": "ar15discounts",
        "url": "https://ar15discounts.com/products/aero-precision-ar-15-breach-ambidextrous-charging-handle/"
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/products/aero-precision-ar-15-breach-ambidextrous-charging-handle/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "ch-aero-breach-lrg": {
    "msrp": null,
    "image": "/parts/ch-aero-breach-lrg.webp",
    "retailerUrls": [
      {
        "retailer": "ar15discounts",
        "url": "https://ar15discounts.com/products/aero-precision-ar-10-breach-ambi-charging-handle-w-large-lever-black-kodiak-brown/"
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/products/aero-precision-ar-10-breach-ambi-charging-handle-w-large-lever-black-kodiak-brown/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "ch-bcm-mk2-med": {
    "msrp": null,
    "image": "/parts/renders/charging.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/bravo-company-mfg-mk2-ambidextrous-charging-handle-medium-latch"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/bravo-company-mfg-mk2-ambidextrous-charging-handle-medium-latch",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "ch-geissele-ach": {
    "msrp": null,
    "image": "/parts/renders/charging.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/geissele-automatics-airborne-charging-handle-black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/geissele-automatics-airborne-charging-handle-black",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "ch-pri-gasbuster": {
    "msrp": null,
    "image": "/parts/renders/charging.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/pri-m84-gas-buster-charging-handle-combat-latch"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/pri-m84-gas-buster-charging-handle-combat-latch",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "ch-radian-raptor": {
    "msrp": null,
    "image": "/parts/renders/charging.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/radian-raptor-ambidextrous-charging-handle-black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/radian-raptor-ambidextrous-charging-handle-black",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "ch-radian-raptor-sd": {
    "msrp": null,
    "image": "/parts/renders/charging.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/radian-raptor-sd-ambidextrous-charging-handle-black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/radian-raptor-sd-ambidextrous-charging-handle-black",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "cln-otis-msr556": {
    "msrp": null,
    "image": "/parts/renders/cleaning.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/otis-technology-msr-ar-cleaning-kit-223-5-56mm"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/otis-technology-msr-ar-cleaning-kit-223-5-56mm",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "cln-sportridge-field": {
    "msrp": null,
    "image": "/parts/renders/cleaning.svg",
    "retailerUrls": [
      {
        "retailer": "shop.chandlertactical",
        "url": "https://shop.chandlertactical.com/manufacturer/SPORT%20RIDGE/eb538cfb-b08a-4fcf-b485-6ae56fae8cf9"
      }
    ],
    "price": null,
    "bestRetailer": "shop.chandlertactical",
    "buyUrl": "https://shop.chandlertactical.com/manufacturer/SPORT%20RIDGE/eb538cfb-b08a-4fcf-b485-6ae56fae8cf9",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "cln-sportridge-gi-field": {
    "msrp": null,
    "image": "/parts/renders/cleaning.svg",
    "retailerUrls": [
      {
        "retailer": "shop.chandlertactical",
        "url": "https://shop.chandlertactical.com/manufacturer/SPORT%20RIDGE/eb538cfb-b08a-4fcf-b485-6ae56fae8cf9"
      }
    ],
    "price": null,
    "bestRetailer": "shop.chandlertactical",
    "buyUrl": "https://shop.chandlertactical.com/manufacturer/SPORT%20RIDGE/eb538cfb-b08a-4fcf-b485-6ae56fae8cf9",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "cln-sportridge-universal": {
    "msrp": null,
    "image": "/parts/renders/cleaning.svg",
    "retailerUrls": [
      {
        "retailer": "shop.chandlertactical",
        "url": "https://shop.chandlertactical.com/manufacturer/SPORT%20RIDGE/eb538cfb-b08a-4fcf-b485-6ae56fae8cf9"
      }
    ],
    "price": null,
    "bestRetailer": "shop.chandlertactical",
    "buyUrl": "https://shop.chandlertactical.com/manufacturer/SPORT%20RIDGE/eb538cfb-b08a-4fcf-b485-6ae56fae8cf9",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "gb-aero-lopro-625": {
    "msrp": null,
    "image": "/parts/renders/gas-block.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/aero-precision-625-low-profile-gas-block-nitride"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/aero-precision-625-low-profile-gas-block-nitride",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "gb-aero-lopro-750": {
    "msrp": null,
    "image": "/parts/gb-aero-lopro-750.jpg",
    "retailerUrls": [
      {
        "retailer": "ar15discounts",
        "url": "https://ar15discounts.com/products/aero-precision-750-low-profile-gas-block-black-nitride/"
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/products/aero-precision-750-low-profile-gas-block-black-nitride/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "gb-bcm-lopro-750": {
    "msrp": null,
    "image": "/parts/renders/gas-block.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/bravo-company-mfg-low-profile-gas-block-750"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/bravo-company-mfg-low-profile-gas-block-750",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "gb-geissele-super-750": {
    "msrp": null,
    "image": "/parts/renders/gas-block.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/geissele-automatics-super-gas-block-750-nitride"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/geissele-automatics-super-gas-block-750-nitride",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "gb-riflespeed-750": {
    "msrp": null,
    "image": "/parts/gb-riflespeed-750.jpg",
    "retailerUrls": [
      {
        "retailer": "riflespeed",
        "url": "https://www.riflespeed.com/RIFLESPEED-Gas-Controls-750_p_12.html"
      }
    ],
    "price": null,
    "bestRetailer": "riflespeed",
    "buyUrl": "https://www.riflespeed.com/RIFLESPEED-Gas-Controls-750_p_12.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "gb-slr-sentry7-750": {
    "msrp": null,
    "image": "/parts/renders/gas-block.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/slr-rifleworks-sentry-7-set-screw-adjustable-gas-block-750-melonite"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/slr-rifleworks-sentry-7-set-screw-adjustable-gas-block-750-melonite",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "gb-superlative-625": {
    "msrp": null,
    "image": "/parts/renders/gas-block.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/superlative-arms-625-adjustable-gas-block-solid-melonite"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/superlative-arms-625-adjustable-gas-block-solid-melonite",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "gb-superlative-750": {
    "msrp": null,
    "image": "/parts/gb-superlative-750.jpg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/superlative-arms-bleed-off-adjustable-gas-block-set-screw-750-melonite"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/superlative-arms-bleed-off-adjustable-gas-block-set-screw-750-melonite",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "gt-aero-carbine": {
    "msrp": null,
    "image": "/parts/renders/gas-tube.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/aero-precision-melonite-gas-tubes-carbine"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/aero-precision-melonite-gas-tubes-carbine",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "gt-aero-mid": {
    "msrp": null,
    "image": "/parts/renders/gas-tube.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/aero-precision-melonite-gas-tubes-mid-length"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/aero-precision-melonite-gas-tubes-mid-length",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "gt-aero-pistol": {
    "msrp": null,
    "image": "/parts/renders/gas-tube.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/aero-precision-melonite-gas-tubes-pistol"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/aero-precision-melonite-gas-tubes-pistol",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "gt-aero-rifle": {
    "msrp": null,
    "image": "/parts/renders/gas-tube.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/aero-precision-melonite-gas-tubes-rifle"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/aero-precision-melonite-gas-tubes-rifle",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "hg-aero-atlas-r15": {
    "msrp": null,
    "image": "/parts/hg-aero-atlas-r15.webp",
    "retailerUrls": [
      {
        "retailer": "ar15discounts",
        "url": "https://ar15discounts.com/products/aero-precision-m4e1-builder-set-w-9-atlas-s-one-m-lok-handguard-anodized-black/"
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/products/aero-precision-m4e1-builder-set-w-9-atlas-s-one-m-lok-handguard-anodized-black/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "hg-bcm-mcmr10": {
    "msrp": null,
    "image": "/parts/renders/handguard-mlok.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/bravo-company-mfg-mcmr-10-m-lok-handguard-black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/bravo-company-mfg-mcmr-10-m-lok-handguard-black",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "hg-bcm-mcmr13": {
    "msrp": null,
    "image": "/parts/renders/handguard-mlok.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/bravo-company-mfg-mcmr-13-m-lok-handguard-black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/bravo-company-mfg-mcmr-13-m-lok-handguard-black",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "hg-bcm-mcmr15": {
    "msrp": null,
    "image": "/parts/renders/handguard-mlok.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/bravo-company-mfg-mcmr-15-m-lok-handguard-black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/bravo-company-mfg-mcmr-15-m-lok-handguard-black",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "hg-dd-ris3-125": {
    "msrp": null,
    "image": "/parts/renders/handguard-quad.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/daniel-defense-ris-iii-12-5-m-lok-rail-black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/daniel-defense-ris-iii-12-5-m-lok-rail-black",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "hg-geissele-mk16-135": {
    "msrp": null,
    "image": "/parts/renders/handguard-mlok.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/geissele-automatics-super-modular-rail-mk16-m-lok-13-5-black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/geissele-automatics-super-modular-rail-mk16-m-lok-13-5-black",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "hg-mi-combat-14": {
    "msrp": null,
    "image": "/parts/renders/handguard-mlok.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/midwest-industries-combat-rail-m-lok-handguard-14in"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/midwest-industries-combat-rail-m-lok-handguard-14in",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "hg-mi-combat-925": {
    "msrp": null,
    "image": "/parts/renders/handguard-mlok.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/midwest-industries-combat-rail-m-lok-handguard-9-25in"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/midwest-industries-combat-rail-m-lok-handguard-9-25in",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "buis-magpul-mbus3": {
    "msrp": null,
    "image": "/parts/renders/irons.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/magpul-mbus-3-front-rear-sight-set-black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/magpul-mbus-3-front-rear-sight-set-black",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "buis-magpul-mbus-pro": {
    "msrp": null,
    "image": "/parts/renders/irons.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/magpul-mbus-pro-front-rear-sight-set-black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/magpul-mbus-pro-front-rear-sight-set-black",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "buis-mi-combat": {
    "msrp": null,
    "image": "/parts/renders/irons.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/midwest-industries-combat-rifle-sight-set"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/midwest-industries-combat-rifle-sight-set",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "buis-sig-flipup-set": {
    "msrp": null,
    "image": "/parts/renders/irons.svg",
    "retailerUrls": [
      {
        "retailer": "sigsauer",
        "url": "https://www.sigsauer.com/sig-sauer-flip-up-iron-sights.html"
      }
    ],
    "price": null,
    "bestRetailer": "sigsauer",
    "buyUrl": "https://www.sigsauer.com/sig-sauer-flip-up-iron-sights.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "lpk-aero-nofcg": {
    "msrp": null,
    "image": "/parts/renders/lpk.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/aero-precision-ar15-lpk-minus-fcg-trigger-guard-pistol-grip"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/aero-precision-ar15-lpk-minus-fcg-trigger-guard-pistol-grip",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "lpk-geissele-ultra": {
    "msrp": null,
    "image": "/parts/renders/lpk.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/geissele-automatics-ultra-duty-lower-parts-kit-black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/geissele-automatics-ultra-duty-lower-parts-kit-black",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "lpk-radian-talon-kit": {
    "msrp": null,
    "image": "/parts/renders/lpk.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/radian-weapons-ar15-lower-parts-kit-without-trigger-or-grip"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/radian-weapons-ar15-lower-parts-kit-without-trigger-or-grip",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "lwr-aero-gen2-blk": {
    "msrp": null,
    "image": "/parts/lwr-aero-gen2-blk.webp",
    "retailerUrls": [
      {
        "retailer": "ar15discounts",
        "url": "https://ar15discounts.com/products/aero-precision-ar-15-stripped-lower-receiver/"
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/products/aero-precision-ar-15-stripped-lower-receiver/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "lpk-solgw-blaster": {
    "msrp": null,
    "image": "/parts/renders/lpk.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/sons-of-liberty-gun-works-blaster-guts-lpk-no-fcg-grip"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/sons-of-liberty-gun-works-blaster-guts-lpk-no-fcg-grip",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "lpk-cmmg-nofcg": {
    "msrp": null,
    "image": "/parts/lpk-cmmg-nofcg.webp",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/cmmg-ar15-lower-parts-kit-no-grip-fcg"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/cmmg-ar15-lower-parts-kit-no-grip-fcg",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "lpk-aero-complete": {
    "msrp": null,
    "image": "/parts/lpk-aero-complete.webp",
    "retailerUrls": [
      {
        "retailer": "ar15discounts",
        "url": "https://ar15discounts.com/products/aero-precision-ar-15-moe-sl-lower-parts-kit-minus-fcg/"
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/products/aero-precision-ar-15-moe-sl-lower-parts-kit-minus-fcg/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "lwr-aero-m4e1-blk": {
    "msrp": null,
    "image": "/parts/lwr-aero-m4e1-blk.webp",
    "retailerUrls": [
      {
        "retailer": "ar15discounts",
        "url": "https://ar15discounts.com/products/aero-precision-m4e1-stripped-lower-receiver/"
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/products/aero-precision-m4e1-stripped-lower-receiver/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "lwr-psa-moe-ept-blk": {
    "msrp": null,
    "image": "/parts/renders/lower-forged.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/psa-ar15-complete-moe-ept-stealth-lower-black.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/psa-ar15-complete-moe-ept-stealth-lower-black.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "lwr-psa-stealth-str": {
    "msrp": null,
    "image": "/parts/renders/lower-forged.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/psa-stealth-lower.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/psa-stealth-lower.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "lwr-bcm-cosmetic-comp": {
    "msrp": null,
    "image": "/parts/renders/lower-forged.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/bravo-company-mfg-lower-receiver-group-w-mod-0-stock-black-cosmetic-blem"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/bravo-company-mfg-lower-receiver-group-w-mod-0-stock-black-cosmetic-blem",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "lwr-geissele-superduty": {
    "msrp": null,
    "image": "/parts/renders/lower-forged.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/geissele-automatics-super-duty-stripped-ar15-lower-receiver-black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/geissele-automatics-super-duty-stripped-ar15-lower-receiver-black",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "lwr-radian-adac15": {
    "msrp": null,
    "image": "/parts/renders/lower-billet.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/radian-weapons-ax556-lower-receiver-black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/radian-weapons-ax556-lower-receiver-black",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "mag-magpul-pmag-m2": {
    "msrp": null,
    "image": "/parts/renders/magazine.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/magpul-pmag-30-ar-m4-gen-m2-moe-5-56-magazine-black-mag571-blk"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/magpul-pmag-30-ar-m4-gen-m2-moe-5-56-magazine-black-mag571-blk",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "mag-lancer-l5awm": {
    "msrp": null,
    "image": "/parts/renders/magazine.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/lancer-systems-l5awm-30-round-5-56-magazine-translucent-smoke"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/lancer-systems-l5awm-30-round-5-56-magazine-translucent-smoke",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "mag-magpul-pmag-m3": {
    "msrp": null,
    "image": "/parts/mag-magpul-pmag-m3.jpg",
    "retailerUrls": [
      {
        "retailer": "magpul",
        "url": "https://magpul.com/pmag-30-ar-m4-gen-m3.html"
      }
    ],
    "price": null,
    "bestRetailer": "magpul",
    "buyUrl": "https://magpul.com/pmag-30-ar-m4-gen-m3.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "muz-a2-30cal-58": {
    "msrp": null,
    "image": "/parts/renders/muzzle-a2.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/aero-precision-a2-birdcage-flash-hider-308"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/aero-precision-a2-birdcage-flash-hider-308",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "muz-deadair-nox": {
    "msrp": null,
    "image": "/parts/renders/muzzle-brake.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/dead-air-armament-keymount-nox-muzzle-device-1-2x28"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/dead-air-armament-keymount-nox-muzzle-device-1-2x28",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "muz-a2-birdcage": {
    "msrp": null,
    "image": "/parts/renders/muzzle-a2.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/aero-precision-a2-birdcage-flash-hider-556"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/aero-precision-a2-birdcage-flash-hider-556",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "mag-duramag-ss30": {
    "msrp": null,
    "image": "/parts/mag-duramag-ss30.webp",
    "retailerUrls": [
      {
        "retailer": "ar15discounts",
        "url": "https://ar15discounts.com/products/c-products-defense-duramag-5-56-30-round-aluminum-magazine-red/"
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/products/c-products-defense-duramag-5-56-30-round-aluminum-magazine-red/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "muz-q-cherrybomb-58": {
    "msrp": null,
    "image": "/parts/renders/muzzle-brake.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/q-cherry-bomb-muzzle-brake-5-8x24"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/q-cherry-bomb-muzzle-brake-5-8x24",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "muz-surefire-3p": {
    "msrp": null,
    "image": "/parts/renders/muzzle-a2.svg",
    "retailerUrls": [
      {
        "retailer": "Brownells",
        "url": "https://www.brownells.com/gun-parts/rifle-parts/rifle-muzzle-devices/ar-15-socom-3-prong-flash-hider-2235.56/"
      }
    ],
    "price": null,
    "bestRetailer": "Brownells",
    "buyUrl": "https://www.brownells.com/gun-parts/rifle-parts/rifle-muzzle-devices/ar-15-socom-3-prong-flash-hider-2235.56/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "muz-rearden-r2s": {
    "msrp": null,
    "image": "/parts/renders/muzzle-a2.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/rearden-manufacturing-r2s-flash-hider-1-2x28-nitride"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/rearden-manufacturing-r2s-flash-hider-1-2x28-nitride",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "muz-surefire-warcomp": {
    "msrp": null,
    "image": "/parts/renders/muzzle-a2.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/surefire-warcomp-flash-hider-suppressor-adapter-556-1-2x28"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/surefire-warcomp-flash-hider-suppressor-adapter-556-1-2x28",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "opt-eotech-exps2": {
    "msrp": null,
    "image": "/parts/renders/optic-reddot.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/eotech-exps2-0-holographic-weapon-sight-black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/eotech-exps2-0-holographic-weapon-sight-black",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "opt-holosun-hs510c": {
    "msrp": null,
    "image": "/parts/renders/optic-reddot.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/holosun-hs510c-open-reflex-circle-dot-sight-red"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/holosun-hs510c-open-reflex-circle-dot-sight-red",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "opt-pa-plxc-1-8": {
    "msrp": null,
    "image": "/parts/renders/optic-lpvo.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/primary-arms-compact-plxc-1-8x24-ffp-rifle-scope-illuminated-acss-raptor-m8-556-308-reticle"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/primary-arms-compact-plxc-1-8x24-ffp-rifle-scope-illuminated-acss-raptor-m8-556-308-reticle",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "opt-sig-romeo5": {
    "msrp": null,
    "image": "/parts/renders/optic-reddot.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/sig-sauer-romeo5-1x20mm-compact-red-dot-sight-2-moa-dot"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/sig-sauer-romeo5-1x20mm-compact-red-dot-sight-2-moa-dot",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "lwr-anderson-am15-str": {
    "msrp": null,
    "image": "/parts/lwr-anderson-am15-str.webp",
    "retailerUrls": [
      {
        "retailer": "ar15discounts",
        "url": "https://ar15discounts.com/products/anderson-manufacturing-am-15-stripped-lower-receiver-open-223-markings/"
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/products/anderson-manufacturing-am-15-stripped-lower-receiver-open-223-markings/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "mnt-aero-ultralight-30mm": {
    "msrp": null,
    "image": "/parts/renders/optic-mount.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/aero-precision-ultralight-30mm-scope-mount-extended-anodized-black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/aero-precision-ultralight-30mm-scope-mount-extended-anodized-black",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "opt-vortex-venom-1-6": {
    "msrp": null,
    "image": "/parts/renders/optic-lpvo.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/vortex-optics-venom-1-6x24-sfp-rifle-scope-illuminated-ar-bdc3-reticle"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/vortex-optics-venom-1-6x24-sfp-rifle-scope-illuminated-ar-bdc3-reticle",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "mnt-adm-recon-30mm": {
    "msrp": null,
    "image": "/parts/renders/optic-mount.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/american-defense-ad-recon-30mm-scope-mount-standard-lever"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/american-defense-ad-recon-30mm-scope-mount-standard-lever",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "mnt-badger-c1-30mm": {
    "msrp": null,
    "image": "/parts/renders/optic-mount.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/badger-ordnance-condition-one-modular-mount-30mm-1-70-black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/badger-ordnance-condition-one-modular-mount-30mm-1-70-black",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "grp-bcm-mod3": {
    "msrp": null,
    "image": "/parts/renders/grip-magpul.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/bravo-company-mfg-gunfighter-grip-mod-3-black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/bravo-company-mfg-gunfighter-grip-mod-3-black",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "opt-pa-slx-1-6": {
    "msrp": null,
    "image": "/parts/opt-pa-slx-1-6.webp",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/primary-arms-slx-1-6x24mm-sfp-rifle-scope-gen-4-illuminated-acss-nova-fiber-wire-reticle"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/primary-arms-slx-1-6x24mm-sfp-rifle-scope-gen-4-illuminated-acss-nova-fiber-wire-reticle",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "muz-vg6-gamma556": {
    "msrp": null,
    "image": "/parts/muz-vg6-gamma556.webp",
    "retailerUrls": [
      {
        "retailer": "ar15discounts",
        "url": "https://ar15discounts.com/products/nbs-14-5-16-overall-mid-length-5-56-nato-17-complete-upper-w-fsb-and-pinned-vg6-precision-epsilon-muzzle-brake/"
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/products/nbs-14-5-16-overall-mid-length-5-56-nato-17-complete-upper-w-fsb-and-pinned-vg6-precision-epsilon-muzzle-brake/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "grp-b5-type23": {
    "msrp": null,
    "image": "/parts/renders/grip-magpul.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/b5-systems-type-23-p-grip-black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/b5-systems-type-23-p-grip-black",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "grp-dd-pistol": {
    "msrp": null,
    "image": "/parts/renders/grip-magpul.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/daniel-defense-pistol-grip-black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/daniel-defense-pistol-grip-black",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "grp-magpul-moe": {
    "msrp": null,
    "image": "/parts/renders/grip-magpul.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/magpul-moe-grip-ar15-m4-black-mag415-blk"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/magpul-moe-grip-ar15-m4-black-mag415-blk",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "grp-magpul-k2plus": {
    "msrp": null,
    "image": "/parts/renders/grip-magpul.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/magpul-moe-k2-plus-grip-ar15-m4-black-mag532-blk"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/magpul-moe-k2-plus-grip-ar15-m4-black-mag532-blk",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "acc-bcm-kag-mlok": {
    "msrp": null,
    "image": "/parts/renders/rail.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/bravo-company-mfg-kinesthetic-angled-grip-m-lok-black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/bravo-company-mfg-kinesthetic-angled-grip-m-lok-black",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "acc-arisaka-index-mlok": {
    "msrp": null,
    "image": "/parts/renders/rail.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/arisaka-defense-indexer-m-lok-black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/arisaka-defense-indexer-m-lok-black",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "acc-magpul-mlok-panels": {
    "msrp": null,
    "image": "/parts/renders/rail.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/magpul-m-lok-rail-covers-type-2-black-mag603-blk"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/magpul-m-lok-rail-covers-type-2-black-mag603-blk",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "acc-sportridge-ql-adapter": {
    "msrp": null,
    "image": "/parts/renders/rail.svg",
    "retailerUrls": [
      {
        "retailer": "midlandarmory",
        "url": "https://midlandarmory.com/manufacturer/SPORT%20RIDGE/eb538cfb-b08a-4fcf-b485-6ae56fae8cf9"
      }
    ],
    "price": null,
    "bestRetailer": "midlandarmory",
    "buyUrl": "https://midlandarmory.com/manufacturer/SPORT%20RIDGE/eb538cfb-b08a-4fcf-b485-6ae56fae8cf9",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "slg-ferro-slingster": {
    "msrp": null,
    "image": "/parts/renders/sling.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/ferro-concepts-the-slingster-ranger-green"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/ferro-concepts-the-slingster-ranger-green",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "slg-magpul-ms4": {
    "msrp": null,
    "image": "/parts/renders/sling.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/magpul-ms4-dual-qd-sling-gen-2-black-mag518-blk"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/magpul-ms4-dual-qd-sling-gen-2-black-mag518-blk",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "slg-bfg-vickers": {
    "msrp": null,
    "image": "/parts/slg-bfg-vickers.jpg",
    "retailerUrls": [
      {
        "retailer": "blueforcegear",
        "url": "https://blueforcegear.com/vickers-sling"
      }
    ],
    "price": null,
    "bestRetailer": "blueforcegear",
    "buyUrl": "https://blueforcegear.com/vickers-sling",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "slg-sportridge-qd": {
    "msrp": null,
    "image": "/parts/slg-sportridge-qd.jpg",
    "retailerUrls": [
      {
        "retailer": "sportridge",
        "url": "https://www.sportridge.com/product-page/1-2-point-rifle-sling-qd"
      }
    ],
    "price": 32.99,
    "bestRetailer": "sportridge",
    "buyUrl": "https://www.sportridge.com/product-page/1-2-point-rifle-sling-qd",
    "inStock": true,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "hw-bcm-qd-swivel": {
    "msrp": null,
    "image": "/parts/renders/sling-hw.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/bravo-company-mfg-heavy-duty-quick-detach-sling-swivel"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/bravo-company-mfg-heavy-duty-quick-detach-sling-swivel",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "hw-bcm-qd-endplate": {
    "msrp": null,
    "image": "/parts/renders/sling-hw.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/bravo-company-mfg-qd-end-plate"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/bravo-company-mfg-qd-end-plate",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "hw-sportridge-qd-mlok": {
    "msrp": null,
    "image": "/parts/hw-sportridge-qd-mlok.webp",
    "retailerUrls": [
      {
        "retailer": "sportridge",
        "url": "https://www.sportridge.com/shop"
      }
    ],
    "price": null,
    "bestRetailer": "sportridge",
    "buyUrl": "https://www.sportridge.com/shop",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "stk-b5-bravo": {
    "msrp": null,
    "image": "/parts/renders/stock-sopmod.svg",
    "retailerUrls": [
      {
        "retailer": "Brownells",
        "url": "https://www.brownells.com/gun-parts/rifle-parts/rifle-stocks-parts/ar-15-bravo-stock-collapsible-mil-spec/"
      }
    ],
    "price": null,
    "bestRetailer": "Brownells",
    "buyUrl": "https://www.brownells.com/gun-parts/rifle-parts/rifle-stocks-parts/ar-15-bravo-stock-collapsible-mil-spec/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "slg-sportridge-hk": {
    "msrp": null,
    "image": "/parts/slg-sportridge-hk.jpg",
    "retailerUrls": [
      {
        "retailer": "lockedloaded",
        "url": "https://www.lockedloaded.com/tacshield-sport-ridge-2-point-rifle-sling-1-wide-hk-snap-hooks-coyote-brown"
      }
    ],
    "price": 14.29,
    "bestRetailer": "lockedloaded",
    "buyUrl": "https://www.lockedloaded.com/tacshield-sport-ridge-2-point-rifle-sling-1-wide-hk-snap-hooks-coyote-brown",
    "inStock": true,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "grp-driven-vcg": {
    "msrp": 44.95,
    "image": "/parts/grp-driven-vcg.webp",
    "retailerUrls": [
      {
        "retailer": "drivenarmsco",
        "url": "https://drivenarmsco.com/product/vertical-crossover-grip-vcg/"
      }
    ],
    "price": 39.95,
    "bestRetailer": "drivenarmsco",
    "buyUrl": "https://drivenarmsco.com/product/vertical-crossover-grip-vcg/",
    "inStock": true,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "stk-b5-sopmod": {
    "msrp": null,
    "image": "/parts/renders/stock-sopmod.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/b5-systems-enhanced-sopmod-stock-mil-spec-black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/b5-systems-enhanced-sopmod-stock-mil-spec-black",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "hw-magpul-mlok-qd": {
    "msrp": null,
    "image": "/parts/hw-magpul-mlok-qd.webp",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/magpul-m-lok-qd-sling-mount-mag606"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/magpul-m-lok-qd-sling-mount-mag606",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "stk-bcm-mod0": {
    "msrp": null,
    "image": "/parts/renders/stock-sopmod.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/bravo-company-mfg-gunfighter-stock-mod-0-black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/bravo-company-mfg-gunfighter-stock-mod-0-black",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "stk-magpul-slk": {
    "msrp": null,
    "image": "/parts/renders/stock-sopmod.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/magpul-moe-sl-k-carbine-stock-mil-spec-black-mag626-blk"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/magpul-moe-sl-k-carbine-stock-mil-spec-black-mag626-blk",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "stk-magpul-ctr": {
    "msrp": null,
    "image": "/parts/stk-magpul-ctr.webp",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/magpul-ctr-carbine-stock-mil-spec-black-mag310-blk"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/magpul-ctr-carbine-stock-mil-spec-black-mag310-blk",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "stk-magpul-moe-rifle": {
    "msrp": null,
    "image": "/parts/renders/stock-sopmod.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/magpul-moe-rifle-stock-black-mag404-blk"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/magpul-moe-rifle-stock-black-mag404-blk",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "stk-sba3-brace": {
    "msrp": null,
    "image": "/parts/renders/stock-carbine.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/sb-tactical-sba3-pistol-stabilizing-brace-black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/sb-tactical-sba3-pistol-stabilizing-brace-black",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "sup-q-trashpanda": {
    "msrp": null,
    "image": "/parts/sup-q-trashpanda.webp",
    "retailerUrls": [
      {
        "retailer": "silencershop",
        "url": "https://www.silencershop.com/q-trash-panda-2.html"
      }
    ],
    "price": null,
    "bestRetailer": "silencershop",
    "buyUrl": "https://www.silencershop.com/q-trash-panda-2.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "sup-deadair-sandman-s": {
    "msrp": null,
    "image": "/parts/sup-deadair-sandman-s.webp",
    "retailerUrls": [
      {
        "retailer": "silencershop",
        "url": "https://www.silencershop.com/dead-air-sandman-s.html"
      }
    ],
    "price": 849,
    "bestRetailer": "silencershop",
    "buyUrl": "https://www.silencershop.com/dead-air-sandman-s.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "sup-ocl-polonium-556": {
    "msrp": null,
    "image": "/parts/sup-ocl-polonium-556.jpg",
    "retailerUrls": [
      {
        "retailer": "silencershop",
        "url": "https://www.silencershop.com/otter-creek-labs-polonium.html"
      }
    ],
    "price": 532,
    "bestRetailer": "silencershop",
    "buyUrl": "https://www.silencershop.com/otter-creek-labs-polonium.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "sup-huxwrx-flow556k": {
    "msrp": null,
    "image": "/parts/sup-huxwrx-flow556k.webp",
    "retailerUrls": [
      {
        "retailer": "silencershop",
        "url": "https://www.silencershop.com/huxwrx-flow-556k.html"
      }
    ],
    "price": 1099,
    "bestRetailer": "silencershop",
    "buyUrl": "https://www.silencershop.com/huxwrx-flow-556k.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "mnt-deadair-keymo-hub": {
    "msrp": null,
    "image": "/parts/renders/suppressor-mount.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/dead-air-armament-keymo-adapter-for-omega-hub"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/dead-air-armament-keymo-adapter-for-omega-hub",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "mnt-rearden-atlas-hub": {
    "msrp": null,
    "image": "/parts/renders/suppressor-mount.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/rearden-manufacturing-atlas-suppressor-mount-nitride"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/rearden-manufacturing-atlas-suppressor-mount-nitride",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "mnt-rearden-dt-12x28": {
    "msrp": null,
    "image": "/parts/renders/suppressor-mount.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/rearden-manufacturing-direct-thread-mount-1-2x28-nitride"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/rearden-manufacturing-direct-thread-mount-1-2x28-nitride",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "mnt-yhm-phantom-qd-hub": {
    "msrp": null,
    "image": "/parts/renders/suppressor-mount.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/yhm-phantom-qd-adapter-for-turbo-k-resonator-k"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/yhm-phantom-qd-adapter-for-turbo-k-resonator-k",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "trg-alg-act": {
    "msrp": null,
    "image": "/parts/renders/trigger-curved.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/alg-defense-advanced-combat-trigger-act"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/alg-defense-advanced-combat-trigger-act",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "trg-bcm-pnt": {
    "msrp": null,
    "image": "/parts/renders/trigger-curved.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/bravo-company-mfg-pnt-trigger-assembly-ar15"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/bravo-company-mfg-pnt-trigger-assembly-ar15",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "trg-cmc-35-flat": {
    "msrp": null,
    "image": "/parts/renders/trigger-flat.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/cmc-triggers-ar-15-ar-10-drop-in-single-stage-3-5lb-flat-trigger"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/cmc-triggers-ar-15-ar-10-drop-in-single-stage-3-5lb-flat-trigger",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "trg-franklin-bfs3": {
    "msrp": null,
    "image": "/parts/renders/trigger-curved.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/franklin-armory-bfsiii-ar-c1-binary-firing-system-trigger-curved"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/franklin-armory-bfsiii-ar-c1-binary-firing-system-trigger-curved",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "sup-surefire-rc2-556": {
    "msrp": null,
    "image": "/parts/sup-surefire-rc2-556.webp",
    "retailerUrls": [
      {
        "retailer": "silencershop",
        "url": "https://www.silencershop.com/surefire-socom556-rc2-1.html"
      }
    ],
    "price": 1196,
    "bestRetailer": "silencershop",
    "buyUrl": "https://www.silencershop.com/surefire-socom556-rc2-1.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "trg-geissele-sd3g": {
    "msrp": null,
    "image": "/parts/renders/trigger-flat.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/geissele-automatics-super-dynamic-3-gun-sd3g-trigger"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/geissele-automatics-super-dynamic-3-gun-sd3g-trigger",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "sup-yhm-turbo-t3": {
    "msrp": null,
    "image": "/parts/sup-yhm-turbo-t3.webp",
    "retailerUrls": [
      {
        "retailer": "silencershop",
        "url": "https://www.silencershop.com/yhm-turbo-t3.html"
      }
    ],
    "price": 569,
    "bestRetailer": "silencershop",
    "buyUrl": "https://www.silencershop.com/yhm-turbo-t3.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "upr-aero-std-str": {
    "msrp": null,
    "image": "/parts/renders/upper.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/aero-precision-ar15-stripped-upper-receiver-anodized-black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/aero-precision-ar15-stripped-upper-receiver-anodized-black",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "upr-aero-m4e1-asm": {
    "msrp": null,
    "image": "/parts/renders/upper.svg",
    "retailerUrls": [
      {
        "retailer": "Brownells",
        "url": "https://www.brownells.com/gun-parts/rifle-parts/rifle-receivers-parts/ar-15-m4e1-threaded-assembled-upper-receiver/"
      }
    ],
    "price": null,
    "bestRetailer": "Brownells",
    "buyUrl": "https://www.brownells.com/gun-parts/rifle-parts/rifle-receivers-parts/ar-15-m4e1-threaded-assembled-upper-receiver/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "upr-bcm-mk2-asm": {
    "msrp": null,
    "image": "/parts/renders/upper.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/bcm-mk-2-laser-engraved-ar-15-upper-receiver-black-bcm-4-ur-mk2-upper-assby-flatt.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/bcm-mk-2-laser-engraved-ar-15-upper-receiver-black-bcm-4-ur-mk2-upper-assby-flatt.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "trg-geissele-ssa-e": {
    "msrp": null,
    "image": "/parts/trg-geissele-ssa-e.webp",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/geissele-automatics-super-semi-automatic-enhanced-ssa-e-two-stage-ar-15-trigger-.154in"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/geissele-automatics-super-semi-automatic-enhanced-ssa-e-two-stage-ar-15-trigger-.154in",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "trg-larue-mbt2s": {
    "msrp": null,
    "image": "/parts/trg-larue-mbt2s.webp",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/larue-tactical-mbt-2s-ar-15-trigger-straight-bow"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/larue-tactical-mbt-2s-ar-15-trigger-straight-bow",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "upr-psa-std-str": {
    "msrp": null,
    "image": "/parts/renders/upper.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/psa-ar15-stripped-upper-receiver.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/psa-ar15-stripped-upper-receiver.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "upr-geissele-superduty": {
    "msrp": null,
    "image": "/parts/renders/upper.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/geissele-automatics-super-duty-stripped-ar15-upper-receiver-black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/geissele-automatics-super-duty-stripped-ar15-upper-receiver-black",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "upr-aero-std-asm": {
    "msrp": null,
    "image": "/parts/upr-aero-std-asm.webp",
    "retailerUrls": [
      {
        "retailer": "ar15discounts",
        "url": "https://ar15discounts.com/products/aero-precision-ar-15-assembled-upper-receiver-burnt-bronze/"
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/products/aero-precision-ar-15-assembled-upper-receiver-burnt-bronze/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "upr-bcm-bcm4-str": {
    "msrp": null,
    "image": "/parts/upr-bcm-bcm4-str.jpg",
    "retailerUrls": [
      {
        "retailer": "bravocompanyusa",
        "url": "https://bravocompanyusa.com/bcm-m4-upper-receiver-assembly-w-laser-t-markings/"
      }
    ],
    "price": null,
    "bestRetailer": "bravocompanyusa",
    "buyUrl": "https://bravocompanyusa.com/bcm-m4-upper-receiver-assembly-w-laser-t-markings/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "upr-solgw-m4-str": {
    "msrp": null,
    "image": "/parts/renders/upper.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/sons-of-liberty-gun-works-stripped-ar15-upper-receiver"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/sons-of-liberty-gun-works-stripped-ar15-upper-receiver",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "lgt-cloud-rein3": {
    "msrp": null,
    "image": "/parts/renders/light.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/cloud-defensive-rein-3-0-weapon-light-kit-black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/cloud-defensive-rein-3-0-weapon-light-kit-black",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "fg-mvg": {
    "msrp": null,
    "image": "/parts/renders/foregrip.svg",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "fg-rvg": {
    "msrp": null,
    "image": "/parts/renders/foregrip.svg",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "fg-afg": {
    "msrp": null,
    "image": "/parts/renders/foregrip.svg",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "fg-bcm-vg": {
    "msrp": null,
    "image": "/parts/renders/foregrip.svg",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "fg-kag": {
    "msrp": null,
    "image": "/parts/renders/foregrip.svg",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "fg-handstop": {
    "msrp": null,
    "image": "/parts/renders/foregrip.svg",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "fg-anchor": {
    "msrp": null,
    "image": "/parts/renders/foregrip.svg",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "fg-handbrake": {
    "msrp": null,
    "image": "/parts/renders/foregrip.svg",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "fg-stub": {
    "msrp": null,
    "image": "/parts/renders/foregrip.svg",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "fg-link": {
    "msrp": null,
    "image": "/parts/renders/foregrip.svg",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "cl-boresnake": {
    "msrp": null,
    "image": "/parts/renders/cleaning.svg",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "cl-ripcord": {
    "msrp": null,
    "image": "/parts/renders/cleaning.svg",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "cl-clp": {
    "msrp": null,
    "image": "/parts/renders/cleaning.svg",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "cl-ewl": {
    "msrp": null,
    "image": "/parts/renders/cleaning.svg",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "cl-gunboss": {
    "msrp": null,
    "image": "/parts/renders/cleaning.svg",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "cl-otis-kit": {
    "msrp": null,
    "image": "/parts/renders/cleaning.svg",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "cl-chamber": {
    "msrp": null,
    "image": "/parts/renders/cleaning.svg",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "cl-picks": {
    "msrp": null,
    "image": "/parts/renders/cleaning.svg",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "cl-mat": {
    "msrp": null,
    "image": "/parts/renders/cleaning.svg",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "oem-gb-fsb": {
    "msrp": null,
    "image": "/parts/renders/gas-block.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/psa-a2-front-sight-post-gas-block.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/psa-a2-front-sight-post-gas-block.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "lgt-arisaka-600": {
    "msrp": null,
    "image": "/parts/lgt-arisaka-600.jpg",
    "retailerUrls": [
      {
        "retailer": "arisakadefense",
        "url": "https://arisakadefense.com/600-series-light/"
      }
    ],
    "price": null,
    "bestRetailer": "arisakadefense",
    "buyUrl": "https://arisakadefense.com/600-series-light/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "oem-gas-carbine": {
    "msrp": null,
    "image": "/parts/renders/gas-tube.svg",
    "retailerUrls": [
      {
        "retailer": "Brownells",
        "url": "https://www.brownells.com/gun-parts/rifle-parts/rifle-gas-tubes-parts/ar-15-m16-gas-tube/"
      }
    ],
    "price": null,
    "bestRetailer": "Brownells",
    "buyUrl": "https://www.brownells.com/gun-parts/rifle-parts/rifle-gas-tubes-parts/ar-15-m16-gas-tube/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-gb-lp": {
    "msrp": null,
    "image": "/parts/renders/gas-block.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/aero-precision-ar15-low-profile-gas-block"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/aero-precision-ar15-low-profile-gas-block",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-gas-rifle": {
    "msrp": null,
    "image": "/parts/renders/gas-tube.svg",
    "retailerUrls": [
      {
        "retailer": "Brownells",
        "url": "https://www.brownells.com/gun-parts/rifle-parts/rifle-gas-tubes-parts/ar-15-m16-gas-tube/"
      }
    ],
    "price": null,
    "bestRetailer": "Brownells",
    "buyUrl": "https://www.brownells.com/gun-parts/rifle-parts/rifle-gas-tubes-parts/ar-15-m16-gas-tube/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-a2-fh": {
    "msrp": null,
    "image": "/parts/renders/muzzle-a2.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/psa-a2-birdcage-flash-hider-1-2-28.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/psa-a2-birdcage-flash-hider-1-2-28.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "lgt-surefire-m640dft": {
    "msrp": null,
    "image": "/parts/renders/light.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/surefire-m640dft-pro-dual-fuel-turbo-scout-light-pro-black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/surefire-m640dft-pro-dual-fuel-turbo-scout-light-pro-black",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "lgt-streamlight-hlx": {
    "msrp": null,
    "image": "/parts/lgt-streamlight-hlx.webp",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/streamlight-protac-rail-mount-hl-x-1000-lumen-weapon-light-tapeswitch"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/streamlight-protac-rail-mount-hl-x-1000-lumen-weapon-light-tapeswitch",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "oem-gas-mid": {
    "msrp": null,
    "image": "/parts/renders/gas-tube.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/aero-precision-ar15-mid-length-gas-tube"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/aero-precision-ar15-mid-length-gas-tube",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-tube-ms": {
    "msrp": null,
    "image": "/parts/renders/buffer-tube.svg",
    "retailerUrls": [
      {
        "retailer": "Brownells",
        "url": "https://www.brownells.com/gun-parts/rifle-parts/rifle-receiver-extensions/ar-15-m16-carbine-receiver-extension/"
      }
    ],
    "price": null,
    "bestRetailer": "Brownells",
    "buyUrl": "https://www.brownells.com/gun-parts/rifle-parts/rifle-receiver-extensions/ar-15-m16-carbine-receiver-extension/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-bcg": {
    "msrp": null,
    "image": "/parts/renders/bcg-black.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/toolcraft-556-mpi-bolt-carrier-group"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/toolcraft-556-mpi-bolt-carrier-group",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-ch": {
    "msrp": null,
    "image": "/parts/renders/charging.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/aero-precision-ar15-charging-handle"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/aero-precision-ar15-charging-handle",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-lpk": {
    "msrp": null,
    "image": "/parts/renders/lpk.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/aero-precision-ar15-lower-parts-kit-minus-fcg-grip"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/aero-precision-ar15-lower-parts-kit-minus-fcg-grip",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-buf-carbine": {
    "msrp": null,
    "image": "/parts/renders/buffer.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/aero-precision-ar15-carbine-buffer-kit"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/aero-precision-ar15-carbine-buffer-kit",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-buf-h2": {
    "msrp": null,
    "image": "/parts/renders/buffer.svg",
    "retailerUrls": [
      {
        "retailer": "Brownells",
        "url": "https://www.brownells.com/gun-parts/rifle-parts/rifle-recoil-springs-buffers/ar-15-h2-buffer/"
      }
    ],
    "price": null,
    "bestRetailer": "Brownells",
    "buyUrl": "https://www.brownells.com/gun-parts/rifle-parts/rifle-recoil-springs-buffers/ar-15-h2-buffer/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-mbus-rear": {
    "msrp": null,
    "image": "/parts/renders/irons.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/magpul-mbus-gen-2-rear-sight"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/magpul-mbus-gen-2-rear-sight",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-buf-h": {
    "msrp": null,
    "image": "/parts/renders/buffer.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/aero-precision-h-buffer-kit"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/aero-precision-h-buffer-kit",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "sw-mp15-sport-ii-rail": {
    "msrp": null,
    "image": "/parts/renders/handguard-mlok.svg",
    "retailerUrls": [
      {
        "retailer": "smith-wesson",
        "url": "https://www.smith-wesson.com/product/m-p-15-sport-ii"
      }
    ],
    "price": null,
    "bestRetailer": "smith-wesson",
    "buyUrl": "https://www.smith-wesson.com/product/m-p-15-sport-ii",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "sw-mp15-sport-ii-lower": {
    "msrp": null,
    "image": "/parts/renders/lower-forged.svg",
    "retailerUrls": [
      {
        "retailer": "smith-wesson",
        "url": "https://www.smith-wesson.com/product/m-p-15-sport-ii"
      }
    ],
    "price": null,
    "bestRetailer": "smith-wesson",
    "buyUrl": "https://www.smith-wesson.com/product/m-p-15-sport-ii",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "sw-mp15-sport-ii-barrel": {
    "msrp": null,
    "image": "/parts/renders/barrel-black.svg",
    "retailerUrls": [
      {
        "retailer": "smith-wesson",
        "url": "https://www.smith-wesson.com/product/m-p-15-sport-ii"
      }
    ],
    "price": null,
    "bestRetailer": "smith-wesson",
    "buyUrl": "https://www.smith-wesson.com/product/m-p-15-sport-ii",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "sw-mp15-sport-ii-upper": {
    "msrp": null,
    "image": "/parts/renders/upper.svg",
    "retailerUrls": [
      {
        "retailer": "smith-wesson",
        "url": "https://www.smith-wesson.com/product/m-p-15-sport-ii"
      }
    ],
    "price": null,
    "bestRetailer": "smith-wesson",
    "buyUrl": "https://www.smith-wesson.com/product/m-p-15-sport-ii",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-smith-wesson-sport-single-stage-trigger": {
    "msrp": null,
    "image": "/parts/renders/trigger-curved.svg",
    "retailerUrls": [
      {
        "retailer": "smith-wesson",
        "url": "https://www.smith-wesson.com/product/m-p-15-sport-ii"
      }
    ],
    "price": null,
    "bestRetailer": "smith-wesson",
    "buyUrl": "https://www.smith-wesson.com/product/m-p-15-sport-ii",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-smith-wesson-a2-pistol-grip": {
    "msrp": null,
    "image": "/parts/renders/grip-magpul.svg",
    "retailerUrls": [
      {
        "retailer": "smith-wesson",
        "url": "https://www.smith-wesson.com/product/m-p-15-sport-ii"
      }
    ],
    "price": null,
    "bestRetailer": "smith-wesson",
    "buyUrl": "https://www.smith-wesson.com/product/m-p-15-sport-ii",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-smith-wesson-m-p-6-position-stock": {
    "msrp": null,
    "image": "/parts/renders/stock-carbine.svg",
    "retailerUrls": [
      {
        "retailer": "smith-wesson",
        "url": "https://www.smith-wesson.com/product/m-p-15-sport-ii"
      }
    ],
    "price": null,
    "bestRetailer": "smith-wesson",
    "buyUrl": "https://www.smith-wesson.com/product/m-p-15-sport-ii",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "sw-mp15-sport-iii-lower": {
    "msrp": null,
    "image": "/parts/renders/lower-forged.svg",
    "retailerUrls": [
      {
        "retailer": "smith-wesson",
        "url": "https://www.smith-wesson.com/product/mp-15-sport-iii"
      }
    ],
    "price": null,
    "bestRetailer": "smith-wesson",
    "buyUrl": "https://www.smith-wesson.com/product/mp-15-sport-iii",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "sw-mp15-sport-iii-upper": {
    "msrp": null,
    "image": "/parts/renders/upper.svg",
    "retailerUrls": [
      {
        "retailer": "smith-wesson",
        "url": "https://www.smith-wesson.com/product/mp-15-sport-iii"
      }
    ],
    "price": null,
    "bestRetailer": "smith-wesson",
    "buyUrl": "https://www.smith-wesson.com/product/mp-15-sport-iii",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "sw-mp15-sport-iii-barrel": {
    "msrp": null,
    "image": "/parts/renders/barrel-black.svg",
    "retailerUrls": [
      {
        "retailer": "smith-wesson",
        "url": "https://www.smith-wesson.com/product/mp-15-sport-iii"
      }
    ],
    "price": null,
    "bestRetailer": "smith-wesson",
    "buyUrl": "https://www.smith-wesson.com/product/mp-15-sport-iii",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "dd-ddm4-v7-lower": {
    "msrp": null,
    "image": "/parts/renders/lower-forged.svg",
    "retailerUrls": [
      {
        "retailer": "danieldefense",
        "url": "https://danieldefense.com/ddm4-v7.html"
      }
    ],
    "price": null,
    "bestRetailer": "danieldefense",
    "buyUrl": "https://danieldefense.com/ddm4-v7.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "dd-ddm4-v7-upper": {
    "msrp": null,
    "image": "/parts/renders/upper.svg",
    "retailerUrls": [
      {
        "retailer": "danieldefense",
        "url": "https://danieldefense.com/ddm4-v7.html"
      }
    ],
    "price": null,
    "bestRetailer": "danieldefense",
    "buyUrl": "https://danieldefense.com/ddm4-v7.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "dd-ddm4-v7-barrel": {
    "msrp": null,
    "image": "/parts/renders/barrel-black.svg",
    "retailerUrls": [
      {
        "retailer": "danieldefense",
        "url": "https://danieldefense.com/ddm4-v7.html"
      }
    ],
    "price": null,
    "bestRetailer": "danieldefense",
    "buyUrl": "https://danieldefense.com/ddm4-v7.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-smith-wesson-m-p-pistol-grip": {
    "msrp": null,
    "image": "/parts/renders/grip-magpul.svg",
    "retailerUrls": [
      {
        "retailer": "smith-wesson",
        "url": "https://www.smith-wesson.com/product/mp-15-sport-iii"
      }
    ],
    "price": null,
    "bestRetailer": "smith-wesson",
    "buyUrl": "https://www.smith-wesson.com/product/mp-15-sport-iii",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "dd-ddm4-v7-rail": {
    "msrp": null,
    "image": "/parts/renders/handguard-mlok.svg",
    "retailerUrls": [
      {
        "retailer": "danieldefense",
        "url": "https://danieldefense.com/ddm4-v7.html"
      }
    ],
    "price": null,
    "bestRetailer": "danieldefense",
    "buyUrl": "https://danieldefense.com/ddm4-v7.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "sw-mp15-sport-iii-rail": {
    "msrp": null,
    "image": "/parts/renders/handguard-mlok.svg",
    "retailerUrls": [
      {
        "retailer": "smith-wesson",
        "url": "https://www.smith-wesson.com/product/mp-15-sport-iii"
      }
    ],
    "price": null,
    "bestRetailer": "smith-wesson",
    "buyUrl": "https://www.smith-wesson.com/product/mp-15-sport-iii",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-daniel-defense-dd-single-stage-trigger": {
    "msrp": null,
    "image": "/parts/renders/trigger-curved.svg",
    "retailerUrls": [
      {
        "retailer": "danieldefense",
        "url": "https://danieldefense.com/ddm4-v7.html"
      }
    ],
    "price": null,
    "bestRetailer": "danieldefense",
    "buyUrl": "https://danieldefense.com/ddm4-v7.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-daniel-defense-dd-buttstock": {
    "msrp": null,
    "image": "/parts/renders/stock-carbine.svg",
    "retailerUrls": [
      {
        "retailer": "danieldefense",
        "url": "https://danieldefense.com/ddm4-v7.html"
      }
    ],
    "price": null,
    "bestRetailer": "danieldefense",
    "buyUrl": "https://danieldefense.com/ddm4-v7.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-daniel-defense-dd-pistol-grip": {
    "msrp": null,
    "image": "/parts/renders/grip-magpul.svg",
    "retailerUrls": [
      {
        "retailer": "danieldefense",
        "url": "https://danieldefense.com/ddm4-v7.html"
      }
    ],
    "price": null,
    "bestRetailer": "danieldefense",
    "buyUrl": "https://danieldefense.com/ddm4-v7.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-daniel-defense-dd-bolt-carrier-group": {
    "msrp": null,
    "image": "/parts/renders/bcg-black.svg",
    "retailerUrls": [
      {
        "retailer": "danieldefense",
        "url": "https://danieldefense.com/ddm4-v7.html"
      }
    ],
    "price": null,
    "bestRetailer": "danieldefense",
    "buyUrl": "https://danieldefense.com/ddm4-v7.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-daniel-defense-dd-improved-flash-suppressor": {
    "msrp": null,
    "image": "/parts/renders/muzzle-a2.svg",
    "retailerUrls": [
      {
        "retailer": "danieldefense",
        "url": "https://danieldefense.com/ddm4-v7.html"
      }
    ],
    "price": null,
    "bestRetailer": "danieldefense",
    "buyUrl": "https://danieldefense.com/ddm4-v7.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "dd-mk18-lower": {
    "msrp": null,
    "image": "/parts/renders/lower-forged.svg",
    "retailerUrls": [
      {
        "retailer": "danieldefense",
        "url": "https://danieldefense.com/mk18.html"
      }
    ],
    "price": null,
    "bestRetailer": "danieldefense",
    "buyUrl": "https://danieldefense.com/mk18.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "dd-mk18-barrel": {
    "msrp": null,
    "image": "/parts/renders/barrel-black.svg",
    "retailerUrls": [
      {
        "retailer": "danieldefense",
        "url": "https://danieldefense.com/mk18.html"
      }
    ],
    "price": null,
    "bestRetailer": "danieldefense",
    "buyUrl": "https://danieldefense.com/mk18.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "dd-mk18-upper": {
    "msrp": null,
    "image": "/parts/renders/upper.svg",
    "retailerUrls": [
      {
        "retailer": "danieldefense",
        "url": "https://danieldefense.com/mk18.html"
      }
    ],
    "price": null,
    "bestRetailer": "danieldefense",
    "buyUrl": "https://danieldefense.com/mk18.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-daniel-defense-grip-n-rip-charging-handle": {
    "msrp": null,
    "image": "/parts/renders/charging.svg",
    "retailerUrls": [
      {
        "retailer": "danieldefense",
        "url": "https://danieldefense.com/grip-n-rip-ar15-charging-handle.html"
      }
    ],
    "price": null,
    "bestRetailer": "danieldefense",
    "buyUrl": "https://danieldefense.com/grip-n-rip-ar15-charging-handle.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "dd-mk18-rail": {
    "msrp": null,
    "image": "/parts/renders/handguard-quad.svg",
    "retailerUrls": [
      {
        "retailer": "danieldefense",
        "url": "https://danieldefense.com/mk18.html"
      }
    ],
    "price": null,
    "bestRetailer": "danieldefense",
    "buyUrl": "https://danieldefense.com/mk18.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-daniel-defense-dd-pistol-brace": {
    "msrp": null,
    "image": "/parts/renders/stock-carbine.svg",
    "retailerUrls": [
      {
        "retailer": "danieldefense",
        "url": "https://danieldefense.com/mk18.html"
      }
    ],
    "price": null,
    "bestRetailer": "danieldefense",
    "buyUrl": "https://danieldefense.com/mk18.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "bcm-recce-16-lower": {
    "msrp": null,
    "image": "/parts/renders/lower-forged.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/bcm-recce-16-mcmr-556-nato-16-ar-15-rifle-1x-30rd-mag"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/bcm-recce-16-mcmr-556-nato-16-ar-15-rifle-1x-30rd-mag",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "bcm-recce-16-rail": {
    "msrp": null,
    "image": "/parts/renders/handguard-mlok.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/bcm-recce-16-mcmr-556-nato-16-ar-15-rifle-1x-30rd-mag"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/bcm-recce-16-mcmr-556-nato-16-ar-15-rifle-1x-30rd-mag",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "bcm-recce-16-upper": {
    "msrp": null,
    "image": "/parts/renders/upper.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/bcm-recce-16-mcmr-556-nato-16-ar-15-rifle-1x-30rd-mag"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/bcm-recce-16-mcmr-556-nato-16-ar-15-rifle-1x-30rd-mag",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-bravo-company-bcm-gunfighter-grip-mod-3": {
    "msrp": null,
    "image": "/parts/renders/grip-magpul.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/bcm-recce-16-mcmr-556-nato-16-ar-15-rifle-1x-30rd-mag"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/bcm-recce-16-mcmr-556-nato-16-ar-15-rifle-1x-30rd-mag",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-bravo-company-bcm-gunfighter-stock": {
    "msrp": null,
    "image": "/parts/renders/stock-sopmod.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/bcm-recce-16-mcmr-556-nato-16-ar-15-rifle-1x-30rd-mag"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/bcm-recce-16-mcmr-556-nato-16-ar-15-rifle-1x-30rd-mag",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "bcm-recce-16-barrel": {
    "msrp": null,
    "image": "/parts/renders/barrel-black.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/bcm-recce-16-mcmr-556-nato-16-ar-15-rifle-1x-30rd-mag"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/bcm-recce-16-mcmr-556-nato-16-ar-15-rifle-1x-30rd-mag",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-bravo-company-bcm-mod-0-compensator": {
    "msrp": null,
    "image": "/parts/renders/muzzle-brake.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/bcm-recce-16-mcmr-556-nato-16-ar-15-rifle-1x-30rd-mag"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/bcm-recce-16-mcmr-556-nato-16-ar-15-rifle-1x-30rd-mag",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-bravo-company-bcm-bolt-carrier-group": {
    "msrp": null,
    "image": "/parts/renders/bcg-black.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/bcm-recce-16-mcmr-556-nato-16-ar-15-rifle-1x-30rd-mag"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/bcm-recce-16-mcmr-556-nato-16-ar-15-rifle-1x-30rd-mag",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "bcm-recce-14-lower": {
    "msrp": null,
    "image": "/parts/renders/lower-forged.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/bcm-recce-14-mcmr-556-nato-145-ar15-rifle-1x-30rd-mag"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/bcm-recce-14-mcmr-556-nato-145-ar15-rifle-1x-30rd-mag",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-bravo-company-bcm-gunfighter-charging-handle": {
    "msrp": null,
    "image": "/parts/renders/charging.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/bcm-recce-16-mcmr-556-nato-16-ar-15-rifle-1x-30rd-mag"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/bcm-recce-16-mcmr-556-nato-16-ar-15-rifle-1x-30rd-mag",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "bcm-recce-14-upper": {
    "msrp": null,
    "image": "/parts/renders/upper.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/bcm-recce-14-mcmr-556-nato-145-ar15-rifle-1x-30rd-mag"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/bcm-recce-14-mcmr-556-nato-145-ar15-rifle-1x-30rd-mag",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "bcm-recce-14-barrel": {
    "msrp": null,
    "image": "/parts/renders/barrel-black.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/bcm-recce-14-mcmr-556-nato-145-ar15-rifle-1x-30rd-mag"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/bcm-recce-14-mcmr-556-nato-145-ar15-rifle-1x-30rd-mag",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "bcm-recce-14-rail": {
    "msrp": null,
    "image": "/parts/renders/handguard-mlok.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/bcm-recce-14-mcmr-556-nato-145-ar15-rifle-1x-30rd-mag"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/bcm-recce-14-mcmr-556-nato-145-ar15-rifle-1x-30rd-mag",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-bravo-company-bcm-mod-1-compensator": {
    "msrp": null,
    "image": "/parts/renders/muzzle-brake.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/bcm-recce-14-mcmr-556-nato-145-ar15-rifle-1x-30rd-mag"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/bcm-recce-14-mcmr-556-nato-145-ar15-rifle-1x-30rd-mag",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-bravo-company-bcm-pnt-trigger": {
    "msrp": null,
    "image": "/parts/oem-bravo-company-bcm-pnt-trigger.jpg",
    "retailerUrls": [
      {
        "retailer": "bravocompanyusa",
        "url": "https://bravocompanyusa.com/bcm-pnt-trigger-assembly-ar15/"
      }
    ],
    "price": null,
    "bestRetailer": "bravocompanyusa",
    "buyUrl": "https://bravocompanyusa.com/bcm-pnt-trigger-assembly-ar15/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "aero-m4e1-upper": {
    "msrp": null,
    "image": "/parts/renders/upper.svg",
    "retailerUrls": [
      {
        "retailer": "aeroprecisionusa",
        "url": "https://www.aeroprecisionusa.com/ar15"
      }
    ],
    "price": null,
    "bestRetailer": "aeroprecisionusa",
    "buyUrl": "https://www.aeroprecisionusa.com/ar15",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "aero-m4e1-barrel": {
    "msrp": null,
    "image": "/parts/renders/barrel-black.svg",
    "retailerUrls": [
      {
        "retailer": "aeroprecisionusa",
        "url": "https://www.aeroprecisionusa.com/ar15"
      }
    ],
    "price": null,
    "bestRetailer": "aeroprecisionusa",
    "buyUrl": "https://www.aeroprecisionusa.com/ar15",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "aero-m4e1-rail": {
    "msrp": null,
    "image": "/parts/renders/handguard-mlok.svg",
    "retailerUrls": [
      {
        "retailer": "aeroprecisionusa",
        "url": "https://www.aeroprecisionusa.com/ar15"
      }
    ],
    "price": null,
    "bestRetailer": "aeroprecisionusa",
    "buyUrl": "https://www.aeroprecisionusa.com/ar15",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-aero-precision-aero-single-stage-trigger": {
    "msrp": null,
    "image": "/parts/renders/trigger-curved.svg",
    "retailerUrls": [
      {
        "retailer": "aeroprecisionusa",
        "url": "https://www.aeroprecisionusa.com/ar15"
      }
    ],
    "price": null,
    "bestRetailer": "aeroprecisionusa",
    "buyUrl": "https://www.aeroprecisionusa.com/ar15",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-aero-precision-magpul-sl-stock": {
    "msrp": null,
    "image": "/parts/renders/stock-carbine.svg",
    "retailerUrls": [
      {
        "retailer": "aeroprecisionusa",
        "url": "https://www.aeroprecisionusa.com/ar15"
      }
    ],
    "price": null,
    "bestRetailer": "aeroprecisionusa",
    "buyUrl": "https://www.aeroprecisionusa.com/ar15",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "ruger-ar556-upper": {
    "msrp": null,
    "image": "/parts/ruger-ar556-upper.png",
    "retailerUrls": [
      {
        "retailer": "ruger",
        "url": "https://ruger.com/errorPages/404.html"
      }
    ],
    "price": null,
    "bestRetailer": "ruger",
    "buyUrl": "https://ruger.com/errorPages/404.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "ruger-ar556-barrel": {
    "msrp": null,
    "image": "/parts/ruger-ar556-barrel.png",
    "retailerUrls": [
      {
        "retailer": "ruger",
        "url": "https://ruger.com/errorPages/404.html"
      }
    ],
    "price": null,
    "bestRetailer": "ruger",
    "buyUrl": "https://ruger.com/errorPages/404.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "ruger-ar556-lower": {
    "msrp": null,
    "image": "/parts/ruger-ar556-lower.png",
    "retailerUrls": [
      {
        "retailer": "ruger",
        "url": "https://ruger.com/errorPages/404.html"
      }
    ],
    "price": null,
    "bestRetailer": "ruger",
    "buyUrl": "https://ruger.com/errorPages/404.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "ruger-ar556-rail": {
    "msrp": null,
    "image": "/parts/ruger-ar556-rail.png",
    "retailerUrls": [
      {
        "retailer": "ruger",
        "url": "https://ruger.com/errorPages/404.html"
      }
    ],
    "price": null,
    "bestRetailer": "ruger",
    "buyUrl": "https://ruger.com/errorPages/404.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "oem-ruger-ruger-single-stage-trigger": {
    "msrp": null,
    "image": "/parts/oem-ruger-ruger-single-stage-trigger.png",
    "retailerUrls": [
      {
        "retailer": "ruger",
        "url": "https://ruger.com/errorPages/404.html"
      }
    ],
    "price": null,
    "bestRetailer": "ruger",
    "buyUrl": "https://ruger.com/errorPages/404.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "oem-ruger-ruger-a2-grip": {
    "msrp": null,
    "image": "/parts/oem-ruger-ruger-a2-grip.png",
    "retailerUrls": [
      {
        "retailer": "ruger",
        "url": "https://ruger.com/errorPages/404.html"
      }
    ],
    "price": null,
    "bestRetailer": "ruger",
    "buyUrl": "https://ruger.com/errorPages/404.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "oem-aero-precision-magpul-moe-sl-grip": {
    "msrp": null,
    "image": "/parts/renders/grip-magpul.svg",
    "retailerUrls": [
      {
        "retailer": "aeroprecisionusa",
        "url": "https://www.aeroprecisionusa.com/ar15"
      }
    ],
    "price": null,
    "bestRetailer": "aeroprecisionusa",
    "buyUrl": "https://www.aeroprecisionusa.com/ar15",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-ruger-ruger-6-position-stock": {
    "msrp": null,
    "image": "/parts/oem-ruger-ruger-6-position-stock.png",
    "retailerUrls": [
      {
        "retailer": "ruger",
        "url": "https://ruger.com/errorPages/404.html"
      }
    ],
    "price": null,
    "bestRetailer": "ruger",
    "buyUrl": "https://ruger.com/errorPages/404.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "ruger-ar556-mpr-upper": {
    "msrp": null,
    "image": "/parts/ruger-ar556-mpr-upper.png",
    "retailerUrls": [
      {
        "retailer": "ruger",
        "url": "https://ruger.com/errorPages/404.html"
      }
    ],
    "price": null,
    "bestRetailer": "ruger",
    "buyUrl": "https://ruger.com/errorPages/404.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "ruger-ar556-sights": {
    "msrp": null,
    "image": "/parts/ruger-ar556-sights.png",
    "retailerUrls": [
      {
        "retailer": "ruger",
        "url": "https://ruger.com/errorPages/404.html"
      }
    ],
    "price": null,
    "bestRetailer": "ruger",
    "buyUrl": "https://ruger.com/errorPages/404.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "ruger-ar556-mpr-barrel": {
    "msrp": null,
    "image": "/parts/ruger-ar556-mpr-barrel.png",
    "retailerUrls": [
      {
        "retailer": "ruger",
        "url": "https://ruger.com/errorPages/404.html"
      }
    ],
    "price": null,
    "bestRetailer": "ruger",
    "buyUrl": "https://ruger.com/errorPages/404.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "ruger-ar556-mpr-rail": {
    "msrp": null,
    "image": "/parts/ruger-ar556-mpr-rail.png",
    "retailerUrls": [
      {
        "retailer": "ruger",
        "url": "https://ruger.com/errorPages/404.html"
      }
    ],
    "price": null,
    "bestRetailer": "ruger",
    "buyUrl": "https://ruger.com/errorPages/404.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "ruger-ar556-mpr-lower": {
    "msrp": null,
    "image": "/parts/ruger-ar556-mpr-lower.png",
    "retailerUrls": [
      {
        "retailer": "ruger",
        "url": "https://ruger.com/errorPages/404.html"
      }
    ],
    "price": null,
    "bestRetailer": "ruger",
    "buyUrl": "https://ruger.com/errorPages/404.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "oem-ruger-magpul-moe-sl-grip": {
    "msrp": null,
    "image": "/parts/oem-ruger-magpul-moe-sl-grip.png",
    "retailerUrls": [
      {
        "retailer": "ruger",
        "url": "https://ruger.com/errorPages/404.html"
      }
    ],
    "price": null,
    "bestRetailer": "ruger",
    "buyUrl": "https://ruger.com/errorPages/404.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "oem-ruger-ruger-elite-452-2-stage-trigger": {
    "msrp": null,
    "image": "/parts/oem-ruger-ruger-elite-452-2-stage-trigger.png",
    "retailerUrls": [
      {
        "retailer": "ruger",
        "url": "https://ruger.com/errorPages/404.html"
      }
    ],
    "price": null,
    "bestRetailer": "ruger",
    "buyUrl": "https://ruger.com/errorPages/404.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "oem-ruger-magpul-moe-sl-stock": {
    "msrp": null,
    "image": "/parts/oem-ruger-magpul-moe-sl-stock.png",
    "retailerUrls": [
      {
        "retailer": "ruger",
        "url": "https://ruger.com/errorPages/404.html"
      }
    ],
    "price": null,
    "bestRetailer": "ruger",
    "buyUrl": "https://ruger.com/errorPages/404.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "oem-ruger-ruger-radial-port-muzzle-brake": {
    "msrp": null,
    "image": "/parts/oem-ruger-ruger-radial-port-muzzle-brake.png",
    "retailerUrls": [
      {
        "retailer": "ruger",
        "url": "https://ruger.com/errorPages/404.html"
      }
    ],
    "price": null,
    "bestRetailer": "ruger",
    "buyUrl": "https://ruger.com/errorPages/404.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "aero-m4e1-lower": {
    "msrp": null,
    "image": "/parts/renders/lower-billet.svg",
    "retailerUrls": [
      {
        "retailer": "aeroprecisionusa",
        "url": "https://www.aeroprecisionusa.com/ar15"
      }
    ],
    "price": null,
    "bestRetailer": "aeroprecisionusa",
    "buyUrl": "https://www.aeroprecisionusa.com/ar15",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "springfield-saint-victor-barrel": {
    "msrp": null,
    "image": "/parts/renders/barrel-black.svg",
    "retailerUrls": [
      {
        "retailer": "springfield-armory",
        "url": "https://www.springfield-armory.com/ar-series/saint-victor-ar-15-rifles/saint-victor-556-ar-15-rifle-v2/"
      }
    ],
    "price": null,
    "bestRetailer": "springfield-armory",
    "buyUrl": "https://www.springfield-armory.com/ar-series/saint-victor-ar-15-rifles/saint-victor-556-ar-15-rifle-v2/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "springfield-saint-victor-lower": {
    "msrp": null,
    "image": "/parts/renders/lower-forged.svg",
    "retailerUrls": [
      {
        "retailer": "springfield-armory",
        "url": "https://www.springfield-armory.com/ar-series/saint-victor-ar-15-rifles/saint-victor-556-ar-15-rifle-v2/"
      }
    ],
    "price": null,
    "bestRetailer": "springfield-armory",
    "buyUrl": "https://www.springfield-armory.com/ar-series/saint-victor-ar-15-rifles/saint-victor-556-ar-15-rifle-v2/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "springfield-saint-victor-upper": {
    "msrp": null,
    "image": "/parts/renders/upper.svg",
    "retailerUrls": [
      {
        "retailer": "springfield-armory",
        "url": "https://www.springfield-armory.com/ar-series/saint-victor-ar-15-rifles/saint-victor-556-ar-15-rifle-v2/"
      }
    ],
    "price": null,
    "bestRetailer": "springfield-armory",
    "buyUrl": "https://www.springfield-armory.com/ar-series/saint-victor-ar-15-rifles/saint-victor-556-ar-15-rifle-v2/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "springfield-saint-victor-rail": {
    "msrp": null,
    "image": "/parts/renders/handguard-mlok.svg",
    "retailerUrls": [
      {
        "retailer": "springfield-armory",
        "url": "https://www.springfield-armory.com/ar-series/saint-victor-ar-15-rifles/saint-victor-556-ar-15-rifle-v2/"
      }
    ],
    "price": null,
    "bestRetailer": "springfield-armory",
    "buyUrl": "https://www.springfield-armory.com/ar-series/saint-victor-ar-15-rifles/saint-victor-556-ar-15-rifle-v2/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-springfield-armory-b5-type-23-grip": {
    "msrp": null,
    "image": "/parts/renders/grip-magpul.svg",
    "retailerUrls": [
      {
        "retailer": "springfield-armory",
        "url": "https://www.springfield-armory.com/ar-series/saint-victor-ar-15-rifles/saint-victor-556-ar-15-rifle-v2/"
      }
    ],
    "price": null,
    "bestRetailer": "springfield-armory",
    "buyUrl": "https://www.springfield-armory.com/ar-series/saint-victor-ar-15-rifles/saint-victor-556-ar-15-rifle-v2/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-springfield-armory-b5-enhanced-sopmod-stock": {
    "msrp": null,
    "image": "/parts/renders/stock-sopmod.svg",
    "retailerUrls": [
      {
        "retailer": "springfield-armory",
        "url": "https://www.springfield-armory.com/ar-series/saint-victor-ar-15-rifles/saint-victor-556-ar-15-rifle-v2/"
      }
    ],
    "price": null,
    "bestRetailer": "springfield-armory",
    "buyUrl": "https://www.springfield-armory.com/ar-series/saint-victor-ar-15-rifles/saint-victor-556-ar-15-rifle-v2/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-springfield-armory-nickel-boron-flat-trigger": {
    "msrp": null,
    "image": "/parts/renders/trigger-flat.svg",
    "retailerUrls": [
      {
        "retailer": "springfield-armory",
        "url": "https://www.springfield-armory.com/ar-series/saint-victor-ar-15-rifles/saint-victor-556-ar-15-rifle-v2/"
      }
    ],
    "price": null,
    "bestRetailer": "springfield-armory",
    "buyUrl": "https://www.springfield-armory.com/ar-series/saint-victor-ar-15-rifles/saint-victor-556-ar-15-rifle-v2/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-springfield-armory-sa-4-prong-flash-hider": {
    "msrp": null,
    "image": "/parts/renders/muzzle-a2.svg",
    "retailerUrls": [
      {
        "retailer": "springfield-armory",
        "url": "https://www.springfield-armory.com/ar-series/saint-victor-ar-15-rifles/saint-victor-556-ar-15-rifle-v2/"
      }
    ],
    "price": null,
    "bestRetailer": "springfield-armory",
    "buyUrl": "https://www.springfield-armory.com/ar-series/saint-victor-ar-15-rifles/saint-victor-556-ar-15-rifle-v2/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "psa-pa15-classic-lower": {
    "msrp": null,
    "image": "/parts/renders/lower-forged.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/psa-pa-15-16-nitride-m4-carbine-5-56-nato-classic-rifle.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/psa-pa-15-16-nitride-m4-carbine-5-56-nato-classic-rifle.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "psa-pa15-classic-upper": {
    "msrp": null,
    "image": "/parts/renders/upper.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/psa-pa-15-16-nitride-m4-carbine-5-56-nato-classic-rifle.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/psa-pa-15-16-nitride-m4-carbine-5-56-nato-classic-rifle.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "psa-pa15-classic-barrel": {
    "msrp": null,
    "image": "/parts/renders/barrel-black.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/psa-pa-15-16-nitride-m4-carbine-5-56-nato-classic-rifle.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/psa-pa-15-16-nitride-m4-carbine-5-56-nato-classic-rifle.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-palmetto-state-armory-psa-classic-trigger": {
    "msrp": null,
    "image": "/parts/renders/trigger-curved.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/psa-pa-15-16-nitride-m4-carbine-5-56-nato-classic-rifle.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/psa-pa-15-16-nitride-m4-carbine-5-56-nato-classic-rifle.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "psa-pa15-classic-rail": {
    "msrp": null,
    "image": "/parts/renders/handguard-mlok.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/psa-pa-15-16-nitride-m4-carbine-5-56-nato-classic-rifle.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/psa-pa-15-16-nitride-m4-carbine-5-56-nato-classic-rifle.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-palmetto-state-armory-psa-a2-grip": {
    "msrp": null,
    "image": "/parts/renders/grip-magpul.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/psa-pa-15-16-nitride-m4-carbine-5-56-nato-classic-rifle.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/psa-pa-15-16-nitride-m4-carbine-5-56-nato-classic-rifle.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-palmetto-state-armory-psa-6-position-stock": {
    "msrp": null,
    "image": "/parts/renders/stock-carbine.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/psa-pa-15-16-nitride-m4-carbine-5-56-nato-classic-rifle.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/psa-pa-15-16-nitride-m4-carbine-5-56-nato-classic-rifle.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-springfield-armory-radian-raptor-lt-charging-handle": {
    "msrp": null,
    "image": "/parts/renders/charging.svg",
    "retailerUrls": [
      {
        "retailer": "springfield-armory",
        "url": "https://www.springfield-armory.com/ar-series/saint-victor-ar-15-rifles/saint-victor-556-ar-15-rifle-v2/"
      }
    ],
    "price": null,
    "bestRetailer": "springfield-armory",
    "buyUrl": "https://www.springfield-armory.com/ar-series/saint-victor-ar-15-rifles/saint-victor-556-ar-15-rifle-v2/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "springfield-saint-victor-sights": {
    "msrp": null,
    "image": "/parts/renders/irons.svg",
    "retailerUrls": [
      {
        "retailer": "springfield-armory",
        "url": "https://www.springfield-armory.com/ar-series/saint-victor-ar-15-rifles/saint-victor-556-ar-15-rifle-v2/"
      }
    ],
    "price": null,
    "bestRetailer": "springfield-armory",
    "buyUrl": "https://www.springfield-armory.com/ar-series/saint-victor-ar-15-rifles/saint-victor-556-ar-15-rifle-v2/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "psa-pa15-mlok-lower": {
    "msrp": null,
    "image": "/parts/renders/lower-forged.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/psa-pa-15-16-mid-length-5-56-nato-1-7-nitride-moe-ept-rifle.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/psa-pa-15-16-mid-length-5-56-nato-1-7-nitride-moe-ept-rifle.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "psa-pa15-mlok-upper": {
    "msrp": null,
    "image": "/parts/renders/upper.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/psa-pa-15-16-mid-length-5-56-nato-1-7-nitride-moe-ept-rifle.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/psa-pa-15-16-mid-length-5-56-nato-1-7-nitride-moe-ept-rifle.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "psa-pa15-mlok-barrel": {
    "msrp": null,
    "image": "/parts/renders/barrel-black.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/psa-pa-15-16-mid-length-5-56-nato-1-7-nitride-moe-ept-rifle.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/psa-pa-15-16-mid-length-5-56-nato-1-7-nitride-moe-ept-rifle.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "psa-pa15-mlok-rail": {
    "msrp": null,
    "image": "/parts/renders/handguard-mlok.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/psa-pa-15-16-mid-length-5-56-nato-1-7-nitride-moe-ept-rifle.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/psa-pa-15-16-mid-length-5-56-nato-1-7-nitride-moe-ept-rifle.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-palmetto-state-armory-psa-ept-trigger": {
    "msrp": null,
    "image": "/parts/renders/trigger-curved.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/psa-pa-15-16-mid-length-5-56-nato-1-7-nitride-moe-ept-rifle.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/psa-pa-15-16-mid-length-5-56-nato-1-7-nitride-moe-ept-rifle.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-palmetto-state-armory-magpul-moe-grip": {
    "msrp": null,
    "image": "/parts/renders/grip-magpul.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/psa-pa-15-16-mid-length-5-56-nato-1-7-nitride-moe-ept-rifle.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/psa-pa-15-16-mid-length-5-56-nato-1-7-nitride-moe-ept-rifle.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-palmetto-state-armory-magpul-moe-stock": {
    "msrp": null,
    "image": "/parts/renders/stock-sopmod.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/psa-pa-15-16-mid-length-5-56-nato-1-7-nitride-moe-ept-rifle.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/psa-pa-15-16-mid-length-5-56-nato-1-7-nitride-moe-ept-rifle.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "sig-m400-tread-lower": {
    "msrp": null,
    "image": "/parts/renders/lower-forged.svg",
    "retailerUrls": [
      {
        "retailer": "sigsauer",
        "url": "https://www.sigsauer.com/m400-tread.html"
      }
    ],
    "price": null,
    "bestRetailer": "sigsauer",
    "buyUrl": "https://www.sigsauer.com/m400-tread.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "sig-m400-tread-upper": {
    "msrp": null,
    "image": "/parts/renders/upper.svg",
    "retailerUrls": [
      {
        "retailer": "sigsauer",
        "url": "https://www.sigsauer.com/m400-tread.html"
      }
    ],
    "price": null,
    "bestRetailer": "sigsauer",
    "buyUrl": "https://www.sigsauer.com/m400-tread.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "sig-m400-tread-rail": {
    "msrp": null,
    "image": "/parts/renders/handguard-mlok.svg",
    "retailerUrls": [
      {
        "retailer": "sigsauer",
        "url": "https://www.sigsauer.com/m400-tread.html"
      }
    ],
    "price": null,
    "bestRetailer": "sigsauer",
    "buyUrl": "https://www.sigsauer.com/m400-tread.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "sig-m400-tread-barrel": {
    "msrp": null,
    "image": "/parts/renders/barrel-black.svg",
    "retailerUrls": [
      {
        "retailer": "sigsauer",
        "url": "https://www.sigsauer.com/m400-tread.html"
      }
    ],
    "price": null,
    "bestRetailer": "sigsauer",
    "buyUrl": "https://www.sigsauer.com/m400-tread.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-sig-sauer-sig-single-stage-trigger": {
    "msrp": null,
    "image": "/parts/renders/trigger-curved.svg",
    "retailerUrls": [
      {
        "retailer": "sigsauer",
        "url": "https://www.sigsauer.com/m400-tread.html"
      }
    ],
    "price": null,
    "bestRetailer": "sigsauer",
    "buyUrl": "https://www.sigsauer.com/m400-tread.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-sig-sauer-sig-pistol-grip": {
    "msrp": null,
    "image": "/parts/renders/grip-magpul.svg",
    "retailerUrls": [
      {
        "retailer": "sigsauer",
        "url": "https://www.sigsauer.com/m400-tread.html"
      }
    ],
    "price": null,
    "bestRetailer": "sigsauer",
    "buyUrl": "https://www.sigsauer.com/m400-tread.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-sig-sauer-magpul-sl-k-stock": {
    "msrp": null,
    "image": "/parts/renders/stock-carbine.svg",
    "retailerUrls": [
      {
        "retailer": "sigsauer",
        "url": "https://www.sigsauer.com/m400-tread.html"
      }
    ],
    "price": null,
    "bestRetailer": "sigsauer",
    "buyUrl": "https://www.sigsauer.com/m400-tread.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-sig-sauer-sig-3-prong-flash-hider": {
    "msrp": null,
    "image": "/parts/renders/muzzle-a2.svg",
    "retailerUrls": [
      {
        "retailer": "sigsauer",
        "url": "https://www.sigsauer.com/m400-tread.html"
      }
    ],
    "price": null,
    "bestRetailer": "sigsauer",
    "buyUrl": "https://www.sigsauer.com/m400-tread.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "colt-cr6920-rail": {
    "msrp": null,
    "image": "/parts/colt-cr6920-rail.webp",
    "retailerUrls": [
      {
        "retailer": "colt",
        "url": "https://www.colt.com/detail-page/msr/?attribute_pa_variant=carbine-cr6920"
      }
    ],
    "price": null,
    "bestRetailer": "colt",
    "buyUrl": "https://www.colt.com/detail-page/msr/?attribute_pa_variant=carbine-cr6920",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "colt-cr6920-barrel": {
    "msrp": null,
    "image": "/parts/colt-cr6920-barrel.webp",
    "retailerUrls": [
      {
        "retailer": "colt",
        "url": "https://www.colt.com/detail-page/msr/?attribute_pa_variant=carbine-cr6920"
      }
    ],
    "price": null,
    "bestRetailer": "colt",
    "buyUrl": "https://www.colt.com/detail-page/msr/?attribute_pa_variant=carbine-cr6920",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "colt-cr6920-lower": {
    "msrp": null,
    "image": "/parts/colt-cr6920-lower.webp",
    "retailerUrls": [
      {
        "retailer": "colt",
        "url": "https://www.colt.com/detail-page/msr/?attribute_pa_variant=carbine-cr6920"
      }
    ],
    "price": null,
    "bestRetailer": "colt",
    "buyUrl": "https://www.colt.com/detail-page/msr/?attribute_pa_variant=carbine-cr6920",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "colt-cr6920-upper": {
    "msrp": null,
    "image": "/parts/colt-cr6920-upper.webp",
    "retailerUrls": [
      {
        "retailer": "colt",
        "url": "https://www.colt.com/detail-page/msr/?attribute_pa_variant=carbine-cr6920"
      }
    ],
    "price": null,
    "bestRetailer": "colt",
    "buyUrl": "https://www.colt.com/detail-page/msr/?attribute_pa_variant=carbine-cr6920",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "oem-colt-colt-single-stage-trigger": {
    "msrp": null,
    "image": "/parts/oem-colt-colt-single-stage-trigger.webp",
    "retailerUrls": [
      {
        "retailer": "colt",
        "url": "https://www.colt.com/detail-page/msr/?attribute_pa_variant=carbine-cr6920"
      }
    ],
    "price": null,
    "bestRetailer": "colt",
    "buyUrl": "https://www.colt.com/detail-page/msr/?attribute_pa_variant=carbine-cr6920",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "oem-colt-colt-a2-grip": {
    "msrp": null,
    "image": "/parts/oem-colt-colt-a2-grip.webp",
    "retailerUrls": [
      {
        "retailer": "colt",
        "url": "https://www.colt.com/detail-page/msr/?attribute_pa_variant=carbine-cr6920"
      }
    ],
    "price": null,
    "bestRetailer": "colt",
    "buyUrl": "https://www.colt.com/detail-page/msr/?attribute_pa_variant=carbine-cr6920",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "oem-colt-colt-6-position-stock": {
    "msrp": null,
    "image": "/parts/oem-colt-colt-6-position-stock.webp",
    "retailerUrls": [
      {
        "retailer": "colt",
        "url": "https://www.colt.com/detail-page/msr/?attribute_pa_variant=carbine-cr6920"
      }
    ],
    "price": null,
    "bestRetailer": "colt",
    "buyUrl": "https://www.colt.com/detail-page/msr/?attribute_pa_variant=carbine-cr6920",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "iwi-zion-15-lower": {
    "msrp": null,
    "image": "/parts/iwi-zion-15-lower.jpg",
    "retailerUrls": [
      {
        "retailer": "iwi",
        "url": "https://iwi.us/firearms/zion-15/rifle-5-56-nato/"
      }
    ],
    "price": null,
    "bestRetailer": "iwi",
    "buyUrl": "https://iwi.us/firearms/zion-15/rifle-5-56-nato/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "iwi-zion-15-upper": {
    "msrp": null,
    "image": "/parts/iwi-zion-15-upper.jpg",
    "retailerUrls": [
      {
        "retailer": "iwi",
        "url": "https://iwi.us/firearms/zion-15/rifle-5-56-nato/"
      }
    ],
    "price": null,
    "bestRetailer": "iwi",
    "buyUrl": "https://iwi.us/firearms/zion-15/rifle-5-56-nato/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "iwi-zion-15-barrel": {
    "msrp": null,
    "image": "/parts/iwi-zion-15-barrel.jpg",
    "retailerUrls": [
      {
        "retailer": "iwi",
        "url": "https://iwi.us/firearms/zion-15/rifle-5-56-nato/"
      }
    ],
    "price": null,
    "bestRetailer": "iwi",
    "buyUrl": "https://iwi.us/firearms/zion-15/rifle-5-56-nato/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "iwi-zion-15-rail": {
    "msrp": null,
    "image": "/parts/iwi-zion-15-rail.jpg",
    "retailerUrls": [
      {
        "retailer": "iwi",
        "url": "https://iwi.us/firearms/zion-15/rifle-5-56-nato/"
      }
    ],
    "price": null,
    "bestRetailer": "iwi",
    "buyUrl": "https://iwi.us/firearms/zion-15/rifle-5-56-nato/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "oem-iwi-b5-p-grip": {
    "msrp": null,
    "image": "/parts/oem-iwi-b5-p-grip.jpg",
    "retailerUrls": [
      {
        "retailer": "iwi",
        "url": "https://iwi.us/firearms/zion-15/rifle-5-56-nato/"
      }
    ],
    "price": null,
    "bestRetailer": "iwi",
    "buyUrl": "https://iwi.us/firearms/zion-15/rifle-5-56-nato/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "oem-iwi-iwi-single-stage-trigger": {
    "msrp": null,
    "image": "/parts/oem-iwi-iwi-single-stage-trigger.jpg",
    "retailerUrls": [
      {
        "retailer": "iwi",
        "url": "https://iwi.us/firearms/zion-15/rifle-5-56-nato/"
      }
    ],
    "price": null,
    "bestRetailer": "iwi",
    "buyUrl": "https://iwi.us/firearms/zion-15/rifle-5-56-nato/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "geissele-super-duty-barrel": {
    "msrp": null,
    "image": "/parts/renders/barrel-black.svg",
    "retailerUrls": [
      {
        "retailer": "geissele",
        "url": "https://geissele.com/super-duty-mod1-rifle-16-5-56mm-black.html"
      }
    ],
    "price": null,
    "bestRetailer": "geissele",
    "buyUrl": "https://geissele.com/super-duty-mod1-rifle-16-5-56mm-black.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "geissele-super-duty-upper": {
    "msrp": null,
    "image": "/parts/renders/upper.svg",
    "retailerUrls": [
      {
        "retailer": "geissele",
        "url": "https://geissele.com/super-duty-mod1-rifle-16-5-56mm-black.html"
      }
    ],
    "price": null,
    "bestRetailer": "geissele",
    "buyUrl": "https://geissele.com/super-duty-mod1-rifle-16-5-56mm-black.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "geissele-super-duty-lower": {
    "msrp": null,
    "image": "/parts/renders/lower-forged.svg",
    "retailerUrls": [
      {
        "retailer": "geissele",
        "url": "https://geissele.com/super-duty-mod1-rifle-16-5-56mm-black.html"
      }
    ],
    "price": null,
    "bestRetailer": "geissele",
    "buyUrl": "https://geissele.com/super-duty-mod1-rifle-16-5-56mm-black.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-iwi-b5-bravo-stock": {
    "msrp": null,
    "image": "/parts/oem-iwi-b5-bravo-stock.jpg",
    "retailerUrls": [
      {
        "retailer": "iwi",
        "url": "https://iwi.us/firearms/zion-15/rifle-5-56-nato/"
      }
    ],
    "price": null,
    "bestRetailer": "iwi",
    "buyUrl": "https://iwi.us/firearms/zion-15/rifle-5-56-nato/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "geissele-super-duty-rail": {
    "msrp": null,
    "image": "/parts/renders/handguard-mlok.svg",
    "retailerUrls": [
      {
        "retailer": "geissele",
        "url": "https://geissele.com/super-duty-mod1-rifle-16-5-56mm-black.html"
      }
    ],
    "price": null,
    "bestRetailer": "geissele",
    "buyUrl": "https://geissele.com/super-duty-mod1-rifle-16-5-56mm-black.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-geissele-automatics-ssa-e-x-trigger": {
    "msrp": null,
    "image": "/parts/renders/trigger-flat.svg",
    "retailerUrls": [
      {
        "retailer": "geissele",
        "url": "https://geissele.com/super-duty-mod1-rifle-16-5-56mm-black.html"
      }
    ],
    "price": null,
    "bestRetailer": "geissele",
    "buyUrl": "https://geissele.com/super-duty-mod1-rifle-16-5-56mm-black.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-geissele-automatics-a17-grip": {
    "msrp": null,
    "image": "/parts/renders/grip-magpul.svg",
    "retailerUrls": [
      {
        "retailer": "geissele",
        "url": "https://geissele.com/super-duty-mod1-rifle-16-5-56mm-black.html"
      }
    ],
    "price": null,
    "bestRetailer": "geissele",
    "buyUrl": "https://geissele.com/super-duty-mod1-rifle-16-5-56mm-black.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-geissele-automatics-huxwrx-flash-hider-qd-556": {
    "msrp": null,
    "image": "/parts/renders/muzzle-a2.svg",
    "retailerUrls": [
      {
        "retailer": "geissele",
        "url": "https://geissele.com/super-duty-mod1-rifle-16-5-56mm-black.html"
      }
    ],
    "price": null,
    "bestRetailer": "geissele",
    "buyUrl": "https://geissele.com/super-duty-mod1-rifle-16-5-56mm-black.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-geissele-automatics-ultra-duty-lower-parts-kit": {
    "msrp": null,
    "image": "/parts/renders/lpk.svg",
    "retailerUrls": [
      {
        "retailer": "geissele",
        "url": "https://geissele.com/super-duty-mod1-rifle-16-5-56mm-black.html"
      }
    ],
    "price": null,
    "bestRetailer": "geissele",
    "buyUrl": "https://geissele.com/super-duty-mod1-rifle-16-5-56mm-black.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-geissele-automatics-geissele-reliability-enhanced-bcg": {
    "msrp": null,
    "image": "/parts/renders/bcg-black.svg",
    "retailerUrls": [
      {
        "retailer": "geissele",
        "url": "https://geissele.com/super-duty-mod1-rifle-16-5-56mm-black.html"
      }
    ],
    "price": null,
    "bestRetailer": "geissele",
    "buyUrl": "https://geissele.com/super-duty-mod1-rifle-16-5-56mm-black.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-geissele-automatics-geissele-airborne-charging-handle": {
    "msrp": null,
    "image": "/parts/renders/charging.svg",
    "retailerUrls": [
      {
        "retailer": "geissele",
        "url": "https://geissele.com/super-duty-mod1-rifle-16-5-56mm-black.html"
      }
    ],
    "price": null,
    "bestRetailer": "geissele",
    "buyUrl": "https://geissele.com/super-duty-mod1-rifle-16-5-56mm-black.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-geissele-automatics-b5-enhanced-sopmod-stock": {
    "msrp": null,
    "image": "/parts/renders/stock-sopmod.svg",
    "retailerUrls": [
      {
        "retailer": "geissele",
        "url": "https://geissele.com/super-duty-mod1-rifle-16-5-56mm-black.html"
      }
    ],
    "price": null,
    "bestRetailer": "geissele",
    "buyUrl": "https://geissele.com/super-duty-mod1-rifle-16-5-56mm-black.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "lwrc-ic-di-rail": {
    "msrp": null,
    "image": "/parts/renders/handguard-mlok.svg",
    "retailerUrls": [
      {
        "retailer": "EuroOptic",
        "url": "https://www.eurooptic.com/LWRC-ICDI-Direct-Impingement-556-16-FDE-Rifle-ICDIR5CK16.aspx"
      }
    ],
    "price": null,
    "bestRetailer": "EuroOptic",
    "buyUrl": "https://www.eurooptic.com/LWRC-ICDI-Direct-Impingement-556-16-FDE-Rifle-ICDIR5CK16.aspx",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "lwrc-ic-di-lower": {
    "msrp": null,
    "image": "/parts/renders/lower-forged.svg",
    "retailerUrls": [
      {
        "retailer": "EuroOptic",
        "url": "https://www.eurooptic.com/LWRC-ICDI-Direct-Impingement-556-16-FDE-Rifle-ICDIR5CK16.aspx"
      }
    ],
    "price": null,
    "bestRetailer": "EuroOptic",
    "buyUrl": "https://www.eurooptic.com/LWRC-ICDI-Direct-Impingement-556-16-FDE-Rifle-ICDIR5CK16.aspx",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "lwrc-ic-di-barrel": {
    "msrp": null,
    "image": "/parts/renders/barrel-black.svg",
    "retailerUrls": [
      {
        "retailer": "EuroOptic",
        "url": "https://www.eurooptic.com/LWRC-ICDI-Direct-Impingement-556-16-FDE-Rifle-ICDIR5CK16.aspx"
      }
    ],
    "price": null,
    "bestRetailer": "EuroOptic",
    "buyUrl": "https://www.eurooptic.com/LWRC-ICDI-Direct-Impingement-556-16-FDE-Rifle-ICDIR5CK16.aspx",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-lwrc-lwrc-single-stage-trigger": {
    "msrp": null,
    "image": "/parts/renders/trigger-curved.svg",
    "retailerUrls": [
      {
        "retailer": "EuroOptic",
        "url": "https://www.eurooptic.com/LWRC-ICDI-Direct-Impingement-556-16-FDE-Rifle-ICDIR5CK16.aspx"
      }
    ],
    "price": null,
    "bestRetailer": "EuroOptic",
    "buyUrl": "https://www.eurooptic.com/LWRC-ICDI-Direct-Impingement-556-16-FDE-Rifle-ICDIR5CK16.aspx",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-lwrc-lwrc-compact-stock": {
    "msrp": null,
    "image": "/parts/renders/stock-carbine.svg",
    "retailerUrls": [
      {
        "retailer": "EuroOptic",
        "url": "https://www.eurooptic.com/LWRC-ICDI-Direct-Impingement-556-16-FDE-Rifle-ICDIR5CK16.aspx"
      }
    ],
    "price": null,
    "bestRetailer": "EuroOptic",
    "buyUrl": "https://www.eurooptic.com/LWRC-ICDI-Direct-Impingement-556-16-FDE-Rifle-ICDIR5CK16.aspx",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "lwrc-ic-di-upper": {
    "msrp": null,
    "image": "/parts/renders/upper.svg",
    "retailerUrls": [
      {
        "retailer": "EuroOptic",
        "url": "https://www.eurooptic.com/LWRC-ICDI-Direct-Impingement-556-16-FDE-Rifle-ICDIR5CK16.aspx"
      }
    ],
    "price": null,
    "bestRetailer": "EuroOptic",
    "buyUrl": "https://www.eurooptic.com/LWRC-ICDI-Direct-Impingement-556-16-FDE-Rifle-ICDIR5CK16.aspx",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "oem-lwrc-lwrc-pistol-grip": {
    "msrp": null,
    "image": "/parts/renders/grip-magpul.svg",
    "retailerUrls": [
      {
        "retailer": "EuroOptic",
        "url": "https://www.eurooptic.com/LWRC-ICDI-Direct-Impingement-556-16-FDE-Rifle-ICDIR5CK16.aspx"
      }
    ],
    "price": null,
    "bestRetailer": "EuroOptic",
    "buyUrl": "https://www.eurooptic.com/LWRC-ICDI-Direct-Impingement-556-16-FDE-Rifle-ICDIR5CK16.aspx",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": false
  },
  "fn-15-srp-g2-upper": {
    "msrp": null,
    "image": "/parts/fn-15-srp-g2-upper.png",
    "retailerUrls": [
      {
        "retailer": "fnamerica",
        "url": "https://fnamerica.com/products/fn-15-series/fn-15-srp-g2/"
      }
    ],
    "price": null,
    "bestRetailer": "fnamerica",
    "buyUrl": "https://fnamerica.com/products/fn-15-series/fn-15-srp-g2/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "fn-15-srp-g2-lower": {
    "msrp": null,
    "image": "/parts/fn-15-srp-g2-lower.png",
    "retailerUrls": [
      {
        "retailer": "fnamerica",
        "url": "https://fnamerica.com/products/fn-15-series/fn-15-srp-g2/"
      }
    ],
    "price": null,
    "bestRetailer": "fnamerica",
    "buyUrl": "https://fnamerica.com/products/fn-15-series/fn-15-srp-g2/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "fn-15-srp-g2-barrel": {
    "msrp": null,
    "image": "/parts/fn-15-srp-g2-barrel.png",
    "retailerUrls": [
      {
        "retailer": "fnamerica",
        "url": "https://fnamerica.com/products/fn-15-series/fn-15-srp-g2/"
      }
    ],
    "price": null,
    "bestRetailer": "fnamerica",
    "buyUrl": "https://fnamerica.com/products/fn-15-series/fn-15-srp-g2/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "fn-15-srp-g2-rail": {
    "msrp": null,
    "image": "/parts/fn-15-srp-g2-rail.png",
    "retailerUrls": [
      {
        "retailer": "fnamerica",
        "url": "https://fnamerica.com/products/fn-15-series/fn-15-srp-g2/"
      }
    ],
    "price": null,
    "bestRetailer": "fnamerica",
    "buyUrl": "https://fnamerica.com/products/fn-15-series/fn-15-srp-g2/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "oem-fn-america-fn-single-stage-trigger": {
    "msrp": null,
    "image": "/parts/oem-fn-america-fn-single-stage-trigger.png",
    "retailerUrls": [
      {
        "retailer": "fnamerica",
        "url": "https://fnamerica.com/products/fn-15-series/fn-15-srp-g2/"
      }
    ],
    "price": null,
    "bestRetailer": "fnamerica",
    "buyUrl": "https://fnamerica.com/products/fn-15-series/fn-15-srp-g2/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "oem-fn-america-fn-collapsible-stock": {
    "msrp": null,
    "image": "/parts/oem-fn-america-fn-collapsible-stock.png",
    "retailerUrls": [
      {
        "retailer": "fnamerica",
        "url": "https://fnamerica.com/products/fn-15-series/fn-15-srp-g2/"
      }
    ],
    "price": null,
    "bestRetailer": "fnamerica",
    "buyUrl": "https://fnamerica.com/products/fn-15-series/fn-15-srp-g2/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  },
  "oem-fn-america-fn-pistol-grip": {
    "msrp": null,
    "image": "/parts/oem-fn-america-fn-pistol-grip.png",
    "retailerUrls": [
      {
        "retailer": "fnamerica",
        "url": "https://fnamerica.com/products/fn-15-series/fn-15-srp-g2/"
      }
    ],
    "price": null,
    "bestRetailer": "fnamerica",
    "buyUrl": "https://fnamerica.com/products/fn-15-series/fn-15-srp-g2/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-14",
    "photoVerified": true
  }
}
// offers:end

export function applyPartOffer(part: Part): Part {
  const offer = PART_OFFERS[part.part_id]
  const fallbackLinks: RetailerLink[] = part.retailer_url
    ? [{ retailer: part.retailer_name || "Retailer", url: part.retailer_url }]
    : []
  const verifiedImage = offer?.photoVerified === true && offer.image && !offer.image.startsWith("/parts/renders/") ? offer.image : null
  const renderImage = offer?.image?.startsWith("/parts/renders/") ? offer.image : null
  if (!offer) {
    return {
      ...part,
      image: null,
      image_url: null,
      photoVerified: false,
      retailerUrls: part.retailerUrls?.length ? part.retailerUrls : fallbackLinks,
      price: part.price ?? part.lowest_price,
      bestRetailer: part.bestRetailer ?? part.retailer_name,
      buyUrl: part.buyUrl || part.retailer_url,
      inStock: part.inStock ?? part.lowest_price != null,
      priceUpdatedAt: part.priceUpdatedAt ?? null,
    }
  }
  const price = offer.price ?? part.lowest_price
  const buyUrl = offer.buyUrl || part.retailer_url
  return {
    ...part,
    msrp: offer.msrp ?? part.msrp ?? null,
    photoVerified: Boolean(verifiedImage),
    image: verifiedImage ?? renderImage,
    image_url: verifiedImage,
    retailerUrls: offer.retailerUrls.length ? offer.retailerUrls : fallbackLinks,
    price,
    lowest_price: price,
    bestRetailer: offer.bestRetailer ?? part.retailer_name,
    buyUrl,
    retailer_url: buyUrl,
    retailer_name: offer.bestRetailer ?? part.retailer_name,
    inStock: offer.inStock,
    priceUpdatedAt: offer.priceUpdatedAt,
    price_updated_at: offer.priceUpdatedAt ?? part.price_updated_at,
  }
}
