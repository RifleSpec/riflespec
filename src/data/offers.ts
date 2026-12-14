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
    "priceUpdatedAt": null,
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
    "priceUpdatedAt": null,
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
    "priceUpdatedAt": null,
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
    "priceUpdatedAt": null,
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
    "priceUpdatedAt": null,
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
    "priceUpdatedAt": null,
    "photoVerified": true
  },
  "brl-dd-115-gov": {
    "msrp": null,
    "image": "",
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
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "brl-ros-115-car": {
    "msrp": null,
    "image": "",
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
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "bip-atlas-bt46": {
    "msrp": null,
    "image": "/parts/bip-atlas-bt46.jpg",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": true
  },
  "bip-harris-sbrm": {
    "msrp": null,
    "image": "",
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
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "bip-sportridge-comp": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "bip-magpul-mlok": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "bcg-aero-nitride": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "bcg-bcm-ionbond": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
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
    "priceUpdatedAt": null,
    "photoVerified": true
  },
  "bcg-dd-m16": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "bcg-sionics-np3": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "bcg-solgw-c158": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "bcg-toolcraft-c158": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "buf-aero-carbine-kit": {
    "msrp": null,
    "image": "",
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
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "buf-armaspec-srs-c": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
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
    "priceUpdatedAt": null,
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
    "priceUpdatedAt": null,
    "photoVerified": true
  },
  "buf-armaspec-srs-h3": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "buf-geissele-super42-h1": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "buf-geissele-super42-h2": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "buf-jp-scs2-h2": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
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
    "priceUpdatedAt": null,
    "photoVerified": true
  },
  "buf-sprinco-h1": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "buf-sprinco-h2": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "buf-vltor-a5h2-kit": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "bt-aero-rifle": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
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
    "priceUpdatedAt": null,
    "photoVerified": true
  },
  "bt-bcm-mk2-a5": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "bt-bcm-milspec": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "bt-geissele-premium": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "bt-vltor-a5": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "ch-aero-milspec": {
    "msrp": null,
    "image": "",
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
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "ch-aero-breach-lrg": {
    "msrp": null,
    "image": "",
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
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "ch-bcm-mk2-med": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "ch-geissele-ach": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "ch-pri-gasbuster": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "ch-radian-raptor": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "ch-radian-raptor-sd": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "cln-otis-msr556": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "cln-sportridge-field": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "cln-sportridge-gi-field": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "cln-sportridge-universal": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "gb-aero-lopro-625": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "gb-aero-lopro-750": {
    "msrp": null,
    "image": "",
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
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "gb-bcm-lopro-750": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "gb-geissele-super-750": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "gb-riflespeed-750": {
    "msrp": null,
    "image": "",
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
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "gb-slr-sentry7-750": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "gb-superlative-625": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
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
    "priceUpdatedAt": null,
    "photoVerified": true
  },
  "gt-aero-carbine": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "gt-aero-mid": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "gt-aero-pistol": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "gt-aero-rifle": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "hg-aero-atlas-r15": {
    "msrp": null,
    "image": "",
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
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "hg-bcm-mcmr10": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "hg-bcm-mcmr13": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "hg-bcm-mcmr15": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "hg-dd-ris3-125": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "hg-geissele-mk16-135": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "hg-mi-combat-14": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "hg-mi-combat-925": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "buis-magpul-mbus3": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "buis-magpul-mbus-pro": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "buis-mi-combat": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "buis-sig-flipup-set": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
  },
  "lpk-aero-nofcg": {
    "msrp": null,
    "image": "",
    "retailerUrls": [],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": null,
    "photoVerified": false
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
