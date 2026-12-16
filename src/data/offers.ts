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
        "url": "https://www.primaryarms.com/search?keywords=Ballistic%20Advantage%2016%205.56%20BA%20Hanson%20Mid-Length"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Ballistic%20Advantage%2016%205.56%20BA%20Hanson%20Mid-Length",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "brl-ba-105-300blk": {
    "msrp": null,
    "image": "/parts/renders/barrel-black.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Ballistic%20Advantage%2010.5%20.300%20Blackout%20DRP%20Profile"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Ballistic%20Advantage%2010.5%20.300%20Blackout%20DRP%20Profile",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "brl-ba-16-mid": {
    "msrp": null,
    "image": "/parts/brl-ba-16-mid.png",
    "retailerUrls": [
      {
        "retailer": "ar15discounts",
        "url": "https://ar15discounts.com/?s=Ballistic%20Advantage%2016%205.56%20Government%20Profile%20Mid-Length&post_type=product",
    photoVerified: true,
    image: "/parts/brl-ba-16-mid.jpg",
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/?s=Ballistic%20Advantage%2016%205.56%20Government%20Profile%20Mid-Length&post_type=product",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "brl-bcm-145-elw": {
    "msrp": null,
    "image": "/parts/brl-bcm-145-elw.jpg",
    "retailerUrls": [
      {
        "retailer": "bravocompanyusa",
        "url": "https://bravocompanyusa.com/bcm-standard-14-5-mid-length-enhanced-light-weight-barrel-stripped-625/",
    photoVerified: true,
    image: "/parts/brl-bcm-145-elw.jpg",
      }
    ],
    "price": null,
    "bestRetailer": "bravocompanyusa",
    "buyUrl": "https://bravocompanyusa.com/bcm-standard-14-5-mid-length-enhanced-light-weight-barrel-stripped-625/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "brl-criterion-139-core": {
    "msrp": null,
    "image": "/parts/brl-criterion-139-core.jpg",
    "retailerUrls": [
      {
        "retailer": "ar15discounts",
        "url": "https://ar15discounts.com/?s=Criterion%20Barrels%2013.9%20.223%20Wylde%20CORE%20Series&post_type=product",
    photoVerified: true,
    image: "/parts/brl-criterion-139-core.jpg",
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/?s=Criterion%20Barrels%2013.9%20.223%20Wylde%20CORE%20Series&post_type=product",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "brl-criterion-16-core": {
    "msrp": null,
    "image": "/parts/brl-criterion-16-core.jpg",
    "retailerUrls": [
      {
        "retailer": "ar15discounts",
        "url": "https://ar15discounts.com/?s=Criterion%20Barrels%2016%20.223%20Wylde%20CORE%20Series&post_type=product",
    photoVerified: true,
    image: "/parts/brl-criterion-16-core.jpg",
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/?s=Criterion%20Barrels%2016%20.223%20Wylde%20CORE%20Series&post_type=product",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "brl-dd-115-gov": {
    "msrp": null,
    "image": "/parts/renders/barrel-black.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Daniel%20Defense%2011.5%205.56%20Cold%20Hammer%20Forged"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Daniel%20Defense%2011.5%205.56%20Cold%20Hammer%20Forged",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "brl-ros-115-car": {
    "msrp": null,
    "image": "/parts/renders/barrel-black.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Rosco%20Manufacturing%20Bloodline%2011.5%205.56%20Government%20Profile"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Rosco%20Manufacturing%20Bloodline%2011.5%205.56%20Government%20Profile",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "bip-atlas-bt46": {
    "msrp": null,
    "image": "/parts/bip-atlas-bt46.jpg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=B%26T%20Industries%20Atlas%20BT46-LW17%20PSR%20Atlas%20Bipod",
    photoVerified: true,
    image: "/parts/bip-atlas-bt46.jpg",
      }
    ],
    "price": null,
    "bestRetailer": null,
    "buyUrl": null,
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "bip-harris-sbrm": {
    "msrp": null,
    "image": "/parts/renders/bipod.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Harris%20Bipods%20S-BRM%20Hinged%20Base%20Bipod%206"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Harris%20Bipods%20S-BRM%20Hinged%20Base%20Bipod%206",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "bip-sportridge-comp": {
    "msrp": null,
    "image": "/parts/bip-sportridge-comp.webp",
    "retailerUrls": [
      {
        "retailer": "doubledhunting",
        "url": "https://doubledhunting.com/shooting/firearm-accessories/rifle-bipods/precision-bipods/",
    photoVerified: true,
    image: "/parts/bip-sportridge-comp.webp",
      }
    ],
    "price": null,
    "bestRetailer": "doubledhunting",
    "buyUrl": "https://doubledhunting.com/shooting/firearm-accessories/rifle-bipods/precision-bipods/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "bip-magpul-mlok": {
    "msrp": null,
    "image": "/parts/renders/bipod.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Magpul%20Bipod%20for%20M-LOK%206.8%20-10.3"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Magpul%20Bipod%20for%20M-LOK%206.8%20-10.3",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "bcg-aero-nitride": {
    "msrp": null,
    "image": "/parts/renders/bcg-black.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Aero%20Precision%205.56%20Bolt%20Carrier%20Group%20Nitride"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Aero%20Precision%205.56%20Bolt%20Carrier%20Group%20Nitride",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "bcg-bcm-ionbond": {
    "msrp": null,
    "image": "/parts/renders/bcg-black.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20BCM%20Bolt%20Carrier%20Group%20MPI"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20BCM%20Bolt%20Carrier%20Group%20MPI",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "bcg-microbest-chrome": {
    "msrp": null,
    "image": "/parts/bcg-microbest-chrome.jpg",
    "retailerUrls": [
      {
        "retailer": "ar15discounts",
        "url": "https://ar15discounts.com/?s=Microbest%205.56%20All-Chrome%20C158%20HPT%20MPI%20Full-Auto&post_type=product",
    photoVerified: true,
    image: "/parts/bcg-microbest-chrome.jpg",
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/?s=Microbest%205.56%20All-Chrome%20C158%20HPT%20MPI%20Full-Auto&post_type=product",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "bcg-dd-m16": {
    "msrp": null,
    "image": "/parts/renders/bcg-nickel.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Daniel%20Defense%205.56%20Complete%20M16%20Profile%20BCG"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Daniel%20Defense%205.56%20Complete%20M16%20Profile%20BCG",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "bcg-sionics-np3": {
    "msrp": null,
    "image": "/parts/renders/bcg-nickel.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Sionics%20Weapon%20Systems%205.56%20NP3%20Coated%20Bolt"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Sionics%20Weapon%20Systems%205.56%20NP3%20Coated%20Bolt",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "bcg-solgw-c158": {
    "msrp": null,
    "image": "/parts/renders/bcg-nickel.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Sons%20of%20Liberty%20Gun%20Works%205.56%20M16"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Sons%20of%20Liberty%20Gun%20Works%205.56%20M16",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "bcg-toolcraft-c158": {
    "msrp": null,
    "image": "/parts/renders/bcg-black.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/catalogsearch/result/?q=Toolcraft%205.56%20Phosphate%20MPI%20Full-Auto%20BCG%20-"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/catalogsearch/result/?q=Toolcraft%205.56%20Phosphate%20MPI%20Full-Auto%20BCG%20-",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "buf-aero-carbine-kit": {
    "msrp": null,
    "image": "/parts/buf-aero-carbine-kit.webp",
    "retailerUrls": [
      {
        "retailer": "ar15discounts",
        "url": "https://ar15discounts.com/?s=Aero%20Precision%20AR-15%20Carbine%20Buffer%203.0%20oz&post_type=product",
    photoVerified: true,
    image: "/parts/buf-aero-carbine-kit.webp",
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/?s=Aero%20Precision%20AR-15%20Carbine%20Buffer%203.0%20oz&post_type=product",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "buf-armaspec-srs-c": {
    "msrp": null,
    "image": "/parts/renders/buffer.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Armaspec%20Stealth%20Recoil%20Spring%20SRS-C%20Gen%204"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Armaspec%20Stealth%20Recoil%20Spring%20SRS-C%20Gen%204",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "buf-armaspec-srs-h": {
    "msrp": null,
    "image": "/parts/buf-armaspec-srs-h.jpg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Armaspec%20Stealth%20Recoil%20Spring%20SRS-H%20Gen%204",
    photoVerified: true,
    image: "/parts/buf-armaspec-srs-h.jpg",
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Armaspec%20Stealth%20Recoil%20Spring%20SRS-H%20Gen%204",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "buf-armaspec-srs-h2": {
    "msrp": null,
    "image": "/parts/buf-armaspec-srs-h2.jpg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Armaspec%20Stealth%20Recoil%20Spring%20SRS-H2%20Gen%204",
    photoVerified: true,
    image: "/parts/buf-armaspec-srs-h2.jpg",
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Armaspec%20Stealth%20Recoil%20Spring%20SRS-H2%20Gen%204",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "buf-armaspec-srs-h3": {
    "msrp": null,
    "image": "/parts/renders/buffer.svg",
    "retailerUrls": [
      {
        "retailer": "MidwayUSA",
        "url": "https://www.midwayusa.com/s?userSearchQuery=102597809",
    photoVerified: true,
    image: "/parts/buf-armaspec-srs-h3.jpg",
      }
    ],
    "price": null,
    "bestRetailer": "MidwayUSA",
    "buyUrl": "https://www.midwayusa.com/s?userSearchQuery=102597809",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "buf-geissele-super42-h1": {
    "msrp": null,
    "image": "/parts/renders/buffer.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Geissele%20Super%2042%20Braided%20Wire%20Buffer%20Spring"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Geissele%20Super%2042%20Braided%20Wire%20Buffer%20Spring",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "buf-geissele-super42-h2": {
    "msrp": null,
    "image": "/parts/renders/buffer.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Geissele%20Super%2042%20Braided%20Wire%20Buffer%20Spring"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Geissele%20Super%2042%20Braided%20Wire%20Buffer%20Spring",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "buf-jp-scs2-h2": {
    "msrp": null,
    "image": "/parts/renders/buffer.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=JP%20Enterprises%20Silent%20Captured%20Spring%20SCS%20Gen"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=JP%20Enterprises%20Silent%20Captured%20Spring%20SCS%20Gen",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "buf-jp-scs2-std": {
    "msrp": null,
    "image": "/parts/buf-jp-scs2-std.jpg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=JP%20Enterprises%20Silent%20Captured%20Spring%20SCS%20Gen",
    photoVerified: true,
    image: "/parts/buf-jp-scs2-std.jpg",
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=JP%20Enterprises%20Silent%20Captured%20Spring%20SCS%20Gen",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "buf-sprinco-h1": {
    "msrp": null,
    "image": "/parts/renders/buffer.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Sprinco%20Expo%20Arms%20Blue%20Enhanced%20Carbine%20Buffer"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Sprinco%20Expo%20Arms%20Blue%20Enhanced%20Carbine%20Buffer",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "buf-sprinco-h2": {
    "msrp": null,
    "image": "/parts/renders/buffer.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Sprinco%20Expo%20Arms%20Blue%20Enhanced%20Carbine%20Buffer"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Sprinco%20Expo%20Arms%20Blue%20Enhanced%20Carbine%20Buffer",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "buf-vltor-a5h2-kit": {
    "msrp": null,
    "image": "/parts/renders/buffer.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=VLTOR%20Sprinco%20A5H2%20Buffer%205.33%20oz%20%2B"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=VLTOR%20Sprinco%20A5H2%20Buffer%205.33%20oz%20%2B",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "bt-aero-rifle": {
    "msrp": null,
    "image": "/parts/renders/buffer-tube.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Aero%20Precision%20AR-15%20A2%20Rifle%20Receiver%20Extension"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Aero%20Precision%20AR-15%20A2%20Rifle%20Receiver%20Extension",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "bt-aero-milspec": {
    "msrp": null,
    "image": "/parts/bt-aero-milspec.jpg",
    "retailerUrls": [
      {
        "retailer": "ar15discounts",
        "url": "https://ar15discounts.com/?s=Aero%20Precision%20AR-15%20Enhanced%20Carbine%20Buffer%20Tube&post_type=product",
    photoVerified: true,
    image: "/parts/bt-aero-milspec.jpg",
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/?s=Aero%20Precision%20AR-15%20Enhanced%20Carbine%20Buffer%20Tube&post_type=product",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "bt-bcm-mk2-a5": {
    "msrp": null,
    "image": "/parts/renders/buffer-tube.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20BCM%20MK2%20Receiver%20Extension%20Intermediate"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20BCM%20MK2%20Receiver%20Extension%20Intermediate",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "bt-bcm-milspec": {
    "msrp": null,
    "image": "/parts/renders/buffer-tube.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20Mil-Spec%20Carbine%20Receiver%20Extension%206-Position"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20Mil-Spec%20Carbine%20Receiver%20Extension%206-Position",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "bt-geissele-premium": {
    "msrp": null,
    "image": "/parts/renders/buffer-tube.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Geissele%20Premium%20Mil-Spec%206-Position%20Buffer%20Tube"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Geissele%20Premium%20Mil-Spec%206-Position%20Buffer%20Tube",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "bt-vltor-a5": {
    "msrp": null,
    "image": "/parts/renders/buffer-tube.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=VLTOR%20RE-A5%207-Position%20A5%20Receiver%20Extension%20Mil-Spec"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=VLTOR%20RE-A5%207-Position%20A5%20Receiver%20Extension%20Mil-Spec",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "ch-aero-milspec": {
    "msrp": null,
    "image": "/parts/ch-aero-milspec.webp",
    "retailerUrls": [
      {
        "retailer": "ar15discounts",
        "url": "https://ar15discounts.com/?s=Aero%20Precision%20AR-15%20Standard%20Mil-Spec%20Charging%20Handle&post_type=product",
    photoVerified: true,
    image: "/parts/ch-aero-milspec.jpg",
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/?s=Aero%20Precision%20AR-15%20Standard%20Mil-Spec%20Charging%20Handle&post_type=product",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "ch-aero-breach-lrg": {
    "msrp": null,
    "image": "/parts/ch-aero-breach-lrg.webp",
    "retailerUrls": [
      {
        "retailer": "ar15discounts",
        "url": "https://ar15discounts.com/?s=Aero%20Precision%20BREACH%20Ambidextrous%20Charging%20Handle%20Large&post_type=product",
    photoVerified: true,
    image: "/parts/ch-aero-breach-lrg.jpg",
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/?s=Aero%20Precision%20BREACH%20Ambidextrous%20Charging%20Handle%20Large&post_type=product",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "ch-bcm-mk2-med": {
    "msrp": null,
    "image": "/parts/renders/charging.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20BCM%20MK2%20Ambidextrous%20Charging%20Handle"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20BCM%20MK2%20Ambidextrous%20Charging%20Handle",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "ch-geissele-ach": {
    "msrp": null,
    "image": "/parts/renders/charging.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Geissele%20Airborne%20Charging%20Handle%20ACH"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Geissele%20Airborne%20Charging%20Handle%20ACH",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "ch-pri-gasbuster": {
    "msrp": null,
    "image": "/parts/renders/charging.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Precision%20Reflex%20PRI%20M84%20Gas%20Buster%20Charging"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Precision%20Reflex%20PRI%20M84%20Gas%20Buster%20Charging",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "ch-radian-raptor": {
    "msrp": null,
    "image": "/parts/renders/charging.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Radian%20Weapons%20Raptor%20Ambidextrous%20Charging%20Handle"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Radian%20Weapons%20Raptor%20Ambidextrous%20Charging%20Handle",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "ch-radian-raptor-sd": {
    "msrp": null,
    "image": "/parts/renders/charging.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Radian%20Weapons%20Raptor-SD%20Ambidextrous%20Vented%20Charging%20Handle"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Radian%20Weapons%20Raptor-SD%20Ambidextrous%20Vented%20Charging%20Handle",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "cln-otis-msr556": {
    "msrp": null,
    "image": "/parts/renders/cleaning.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Otis%20Technology%20MSR%20AR-15%20Cleaning%20Kit%20.223"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Otis%20Technology%20MSR%20AR-15%20Cleaning%20Kit%20.223",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "gb-aero-lopro-625": {
    "msrp": null,
    "image": "/parts/renders/gas-block.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Aero%20Precision%20.625%20Low%20Profile%20Gas%20Block"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Aero%20Precision%20.625%20Low%20Profile%20Gas%20Block",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "gb-aero-lopro-750": {
    "msrp": null,
    "image": "/parts/gb-aero-lopro-750.jpg",
    "retailerUrls": [
      {
        "retailer": "ar15discounts",
        "url": "https://ar15discounts.com/?s=Aero%20Precision%20.750%20Low%20Profile%20Gas%20Block&post_type=product",
    photoVerified: true,
    image: "/parts/gb-aero-lopro-750.jpg",
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/?s=Aero%20Precision%20.750%20Low%20Profile%20Gas%20Block&post_type=product",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "gb-bcm-lopro-750": {
    "msrp": null,
    "image": "/parts/renders/gas-block.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20BCM%20Low%20Profile%20Gas%20Block"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20BCM%20Low%20Profile%20Gas%20Block",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "gb-geissele-super-750": {
    "msrp": null,
    "image": "/parts/renders/gas-block.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Geissele%20Super%20Gas%20Block%20.750%20-%20Nitride"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Geissele%20Super%20Gas%20Block%20.750%20-%20Nitride",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "gb-riflespeed-750": {
    "msrp": null,
    "image": "/parts/gb-riflespeed-750.jpg",
    "retailerUrls": [
      {
        "retailer": "riflespeed",
        "url": "https://www.riflespeed.com/RIFLESPEED-Gas-Controls-750_p_12.html",
    photoVerified: true,
    image: "/parts/gb-riflespeed-750.jpg",
      }
    ],
    "price": null,
    "bestRetailer": "riflespeed",
    "buyUrl": "https://www.riflespeed.com/RIFLESPEED-Gas-Controls-750_p_12.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "gb-slr-sentry7-750": {
    "msrp": null,
    "image": "/parts/renders/gas-block.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=SLR%20Rifleworks%20Sentry%207%20Set%20Screw%20Adjustable"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=SLR%20Rifleworks%20Sentry%207%20Set%20Screw%20Adjustable",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "gb-superlative-625": {
    "msrp": null,
    "image": "/parts/renders/gas-block.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Superlative%20Arms%20.625%20Adjustable%20Gas%20Block%20-"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Superlative%20Arms%20.625%20Adjustable%20Gas%20Block%20-",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "gb-superlative-750": {
    "msrp": null,
    "image": "/parts/gb-superlative-750.jpg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Superlative%20Arms%20.750%20Adjustable%20Gas%20Block%20-",
    photoVerified: true,
    image: "/parts/gb-superlative-750.jpg",
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Superlative%20Arms%20.750%20Adjustable%20Gas%20Block%20-",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "gt-aero-carbine": {
    "msrp": null,
    "image": "/parts/renders/gas-tube.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Aero%20Precision%20Melonite%20Gas%20Tube%20-%20Carbine"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Aero%20Precision%20Melonite%20Gas%20Tube%20-%20Carbine",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "gt-aero-mid": {
    "msrp": null,
    "image": "/parts/renders/gas-tube.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Aero%20Precision%20Melonite%20Gas%20Tube%20-%20Mid-Length"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Aero%20Precision%20Melonite%20Gas%20Tube%20-%20Mid-Length",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "gt-aero-pistol": {
    "msrp": null,
    "image": "/parts/renders/gas-tube.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Aero%20Precision%20Melonite%20Gas%20Tube%20-%20Pistol"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Aero%20Precision%20Melonite%20Gas%20Tube%20-%20Pistol",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "gt-aero-rifle": {
    "msrp": null,
    "image": "/parts/renders/gas-tube.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Aero%20Precision%20Melonite%20Gas%20Tube%20-%20Rifle"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Aero%20Precision%20Melonite%20Gas%20Tube%20-%20Rifle",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "hg-aero-atlas-r15": {
    "msrp": null,
    "image": "/parts/hg-aero-atlas-r15.webp",
    "retailerUrls": [
      {
        "retailer": "ar15discounts",
        "url": "https://ar15discounts.com/?s=Aero%20Precision%20ATLAS%20R-ONE%2015%20M-LOK%20Handguard&post_type=product",
    photoVerified: true,
    image: "/parts/hg-aero-atlas-r15.jpg",
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/?s=Aero%20Precision%20ATLAS%20R-ONE%2015%20M-LOK%20Handguard&post_type=product",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "hg-bcm-mcmr10": {
    "msrp": null,
    "image": "/parts/renders/handguard-mlok.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20MCMR-10%20M-LOK%20Handguard%2010.5%20Actual"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20MCMR-10%20M-LOK%20Handguard%2010.5%20Actual",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "hg-bcm-mcmr13": {
    "msrp": null,
    "image": "/parts/renders/handguard-mlok.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20MCMR-13%20M-LOK%20Handguard%2013.4%20Actual"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20MCMR-13%20M-LOK%20Handguard%2013.4%20Actual",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "hg-bcm-mcmr15": {
    "msrp": null,
    "image": "/parts/renders/handguard-mlok.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20MCMR-15%20M-LOK%20Handguard"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20MCMR-15%20M-LOK%20Handguard",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "hg-dd-ris3-125": {
    "msrp": null,
    "image": "/parts/renders/handguard-quad.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Daniel%20Defense%20RIS%20III%2012.5%20M-LOK%20Rail"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Daniel%20Defense%20RIS%20III%2012.5%20M-LOK%20Rail",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "hg-geissele-mk16-135": {
    "msrp": null,
    "image": "/parts/renders/handguard-mlok.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Geissele%2013.5%20Super%20Modular%20Rail%20MK16%20M-LOK"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Geissele%2013.5%20Super%20Modular%20Rail%20MK16%20M-LOK",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "hg-mi-combat-14": {
    "msrp": null,
    "image": "/parts/renders/handguard-mlok.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Midwest%20Industries%20Combat%20Rail%2014%20M-LOK%20Handguard"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Midwest%20Industries%20Combat%20Rail%2014%20M-LOK%20Handguard",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "hg-mi-combat-925": {
    "msrp": null,
    "image": "/parts/renders/handguard-mlok.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Midwest%20Industries%20Combat%20Rail%209.25%20M-LOK%20Handguard"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Midwest%20Industries%20Combat%20Rail%209.25%20M-LOK%20Handguard",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "buis-magpul-mbus3": {
    "msrp": null,
    "image": "/parts/renders/irons.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Magpul%20MBUS%203%20Front%20%26%20Rear%20Flip-Up"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Magpul%20MBUS%203%20Front%20%26%20Rear%20Flip-Up",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "buis-magpul-mbus-pro": {
    "msrp": null,
    "image": "/parts/renders/irons.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Magpul%20MBUS%20Pro%20Steel%20Front%20%26%20Rear"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Magpul%20MBUS%20Pro%20Steel%20Front%20%26%20Rear",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "buis-mi-combat": {
    "msrp": null,
    "image": "/parts/renders/irons.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Midwest%20Industries%20Combat%20Rifle%20Flip-Up%20Front%20%26"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Midwest%20Industries%20Combat%20Rifle%20Flip-Up%20Front%20%26",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "lpk-aero-nofcg": {
    "msrp": null,
    "image": "/parts/renders/lpk.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Aero%20Precision%20AR-15%20Lower%20Parts%20Kit%20Minus"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Aero%20Precision%20AR-15%20Lower%20Parts%20Kit%20Minus",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "lpk-geissele-ultra": {
    "msrp": null,
    "image": "/parts/renders/lpk.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Geissele%20Ultra%20Duty%20Lower%20Parts%20Kit%20No"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Geissele%20Ultra%20Duty%20Lower%20Parts%20Kit%20No",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "lpk-radian-talon-kit": {
    "msrp": null,
    "image": "/parts/renders/lpk.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Radian%20Weapons%20Enhanced%20Lower%20Parts%20Kit%20w"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Radian%20Weapons%20Enhanced%20Lower%20Parts%20Kit%20w",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "lwr-aero-gen2-blk": {
    "msrp": null,
    "image": "/parts/lwr-aero-gen2-blk.webp",
    "retailerUrls": [
      {
        "retailer": "ar15discounts",
        "url": "https://ar15discounts.com/?s=Aero%20Precision%20AR-15%20Gen%202%20Stripped%20Lower&post_type=product",
    photoVerified: true,
    image: "/parts/lwr-aero-gen2-blk.jpg",
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/?s=Aero%20Precision%20AR-15%20Gen%202%20Stripped%20Lower&post_type=product",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "lpk-solgw-blaster": {
    "msrp": null,
    "image": "/parts/renders/lpk.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Sons%20of%20Liberty%20Gun%20Works%20Blaster%20Guts"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Sons%20of%20Liberty%20Gun%20Works%20Blaster%20Guts",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "lpk-cmmg-nofcg": {
    "msrp": null,
    "image": "/parts/lpk-cmmg-nofcg.webp",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=CMMG%20AR-15%20Gunbuilder's%20Lower%20Parts%20Kit%20No's%20Lower%20Parts%20Kit%20No's%20Lower%20Parts%20Kit%20No",
    photoVerified: true,
    image: "/parts/lpk-cmmg-nofcg.webp",
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=CMMG%20AR-15%20Gunbuilder's%20Lower%20Parts%20Kit%20No's%20Lower%20Parts%20Kit%20No's%20Lower%20Parts%20Kit%20No",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "lpk-aero-complete": {
    "msrp": null,
    "image": "/parts/lpk-aero-complete.webp",
    "retailerUrls": [
      {
        "retailer": "ar15discounts",
        "url": "https://ar15discounts.com/?s=Aero%20Precision%20AR-15%20Standard%20Lower%20Parts%20Kit&post_type=product",
    photoVerified: true,
    image: "/parts/lpk-aero-complete.jpg",
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/?s=Aero%20Precision%20AR-15%20Standard%20Lower%20Parts%20Kit&post_type=product",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "lwr-aero-m4e1-blk": {
    "msrp": null,
    "image": "/parts/lwr-aero-m4e1-blk.webp",
    "retailerUrls": [
      {
        "retailer": "ar15discounts",
        "url": "https://ar15discounts.com/?s=Aero%20Precision%20M4E1%20Stripped%20Lower%20Receiver&post_type=product",
    photoVerified: true,
    image: "/parts/lwr-aero-m4e1-blk.jpg",
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/?s=Aero%20Precision%20M4E1%20Stripped%20Lower%20Receiver&post_type=product",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "lwr-psa-moe-ept-blk": {
    "msrp": null,
    "image": "/parts/renders/lower-forged.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/catalogsearch/result/?q=Palmetto%20State%20Armory%20PSA%20AR-15%20Complete%20Stealth"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/catalogsearch/result/?q=Palmetto%20State%20Armory%20PSA%20AR-15%20Complete%20Stealth",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "lwr-psa-stealth-str": {
    "msrp": null,
    "image": "/parts/renders/lower-forged.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/catalogsearch/result/?q=Palmetto%20State%20Armory%20PSA%20AR-15%20Stealth%20Stripped"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/catalogsearch/result/?q=Palmetto%20State%20Armory%20PSA%20AR-15%20Stealth%20Stripped",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "lwr-bcm-cosmetic-comp": {
    "msrp": null,
    "image": "/parts/renders/lower-forged.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20BCM%20Lower%20Receiver%20Group%20w"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20BCM%20Lower%20Receiver%20Group%20w",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "lwr-geissele-superduty": {
    "msrp": null,
    "image": "/parts/renders/lower-forged.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Geissele%20Super%20Duty%20Stripped%20Lower%20Receiver"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Geissele%20Super%20Duty%20Stripped%20Lower%20Receiver",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "lwr-radian-adac15": {
    "msrp": null,
    "image": "/parts/renders/lower-billet.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Radian%20Weapons%20AX556%20ADAC%20Stripped%20Ambidextrous%20Lower"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Radian%20Weapons%20AX556%20ADAC%20Stripped%20Ambidextrous%20Lower",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "mag-magpul-pmag-m2": {
    "msrp": null,
    "image": "/parts/renders/magazine.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Magpul%20PMAG%2030%20AR%20M4%20GEN%20M2"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Magpul%20PMAG%2030%20AR%20M4%20GEN%20M2",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "mag-lancer-l5awm": {
    "msrp": null,
    "image": "/parts/renders/magazine.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Lancer%20Systems%20L5AWM%2030-Round%205.56x45mm%20Magazine%20-"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Lancer%20Systems%20L5AWM%2030-Round%205.56x45mm%20Magazine%20-",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "mag-magpul-pmag-m3": {
    "msrp": null,
    "image": "/parts/mag-magpul-pmag-m3.jpg",
    "retailerUrls": [
      {
        "retailer": "magpul",
        "url": "https://magpul.com/pmag-30-ar-m4-gen-m3.html",
    photoVerified: true,
    image: "/parts/mag-magpul-pmag-m3.jpg",
      }
    ],
    "price": null,
    "bestRetailer": "magpul",
    "buyUrl": "https://magpul.com/pmag-30-ar-m4-gen-m3.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "muz-a2-30cal-58": {
    "msrp": null,
    "image": "/parts/renders/muzzle-a2.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Aero%20Precision%20A2%20Birdcage%20Flash%20Hider%20.308"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Aero%20Precision%20A2%20Birdcage%20Flash%20Hider%20.308",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "muz-deadair-nox": {
    "msrp": null,
    "image": "/parts/renders/muzzle-brake.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Dead%20Air%20Silencers%20KeyMo%20NOX%20Flash%20Hider"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Dead%20Air%20Silencers%20KeyMo%20NOX%20Flash%20Hider",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "muz-a2-birdcage": {
    "msrp": null,
    "image": "/parts/renders/muzzle-a2.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Mil-Spec%20Aero%20A2%20Birdcage%20Flash%20Hider%201"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Mil-Spec%20Aero%20A2%20Birdcage%20Flash%20Hider%201",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "mag-duramag-ss30": {
    "msrp": null,
    "image": "/parts/mag-duramag-ss30.webp",
    "retailerUrls": [
      {
        "retailer": "ar15discounts",
        "url": "https://ar15discounts.com/?s=Duramag%20Speed%2030-Round%205.56x45mm%20Aluminum%20Magazine%20Teflon&post_type=product",
    photoVerified: true,
    image: "/parts/mag-duramag-ss30.jpg",
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/?s=Duramag%20Speed%2030-Round%205.56x45mm%20Aluminum%20Magazine%20Teflon&post_type=product",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "muz-q-cherrybomb-58": {
    "msrp": null,
    "image": "/parts/renders/muzzle-brake.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Q%20Cherry%20Bomb%20Muzzle%20Brake%20-%205"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Q%20Cherry%20Bomb%20Muzzle%20Brake%20-%205",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "muz-surefire-3p": {
    "msrp": null,
    "image": "/parts/renders/muzzle-a2.svg",
    "retailerUrls": [
      {
        "retailer": "Brownells",
        "url": "https://www.brownells.com/search/?search=SureFire%203-Prong%20Flash%20Hider%205.56%20-%201"
      }
    ],
    "price": null,
    "bestRetailer": "Brownells",
    "buyUrl": "https://www.brownells.com/search/?search=SureFire%203-Prong%20Flash%20Hider%205.56%20-%201",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "muz-rearden-r2s": {
    "msrp": null,
    "image": "/parts/renders/muzzle-a2.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Rearden%20Manufacturing%20R2S%20Flash%20Hider%20-%201"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Rearden%20Manufacturing%20R2S%20Flash%20Hider%20-%201",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "muz-surefire-warcomp": {
    "msrp": null,
    "image": "/parts/renders/muzzle-a2.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=SureFire%20WARCOMP%205.56%20Flash%20Hider%20Adapter%20-"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=SureFire%20WARCOMP%205.56%20Flash%20Hider%20Adapter%20-",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "opt-eotech-exps2": {
    "msrp": null,
    "image": "/parts/renders/optic-reddot.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=EOTech%20EXPS2-0%20Holographic%20Weapon%20Sight"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=EOTech%20EXPS2-0%20Holographic%20Weapon%20Sight",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "opt-holosun-hs510c": {
    "msrp": null,
    "image": "/parts/renders/optic-reddot.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Holosun%20HS510C%20Open%20Reflex%20Circle-Dot%20Sight%20-"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Holosun%20HS510C%20Open%20Reflex%20Circle-Dot%20Sight%20-",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "opt-pa-plxc-1-8": {
    "msrp": null,
    "image": "/parts/renders/optic-lpvo.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Primary%20Arms%20PLxC%201-8x24mm%20FFP%20Compact%20Rifle"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Primary%20Arms%20PLxC%201-8x24mm%20FFP%20Compact%20Rifle",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "opt-sig-romeo5": {
    "msrp": null,
    "image": "/parts/renders/optic-reddot.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=SIG%20Sauer%20ROMEO5%201x20mm%20Compact%20Red%20Dot"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=SIG%20Sauer%20ROMEO5%201x20mm%20Compact%20Red%20Dot",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "lwr-anderson-am15-str": {
    "msrp": null,
    "image": "/parts/lwr-anderson-am15-str.webp",
    "retailerUrls": [
      {
        "retailer": "ar15discounts",
        "url": "https://ar15discounts.com/?s=Anderson%20Manufacturing%20AM-15%20Stripped%20Lower%20Receiver&post_type=product",
    photoVerified: true,
    image: "/parts/lwr-anderson-am15-str.webp",
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/?s=Anderson%20Manufacturing%20AM-15%20Stripped%20Lower%20Receiver&post_type=product",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "mnt-aero-ultralight-30mm": {
    "msrp": null,
    "image": "/parts/renders/optic-mount.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Aero%20Precision%20Ultralight%2030mm%20Scope%20Mount%2C%20Extended"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Aero%20Precision%20Ultralight%2030mm%20Scope%20Mount%2C%20Extended",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "opt-vortex-venom-1-6": {
    "msrp": null,
    "image": "/parts/renders/optic-lpvo.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Vortex%20Optics%20Venom%201-6x24mm%20SFP%20Rifle%20Scope"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Vortex%20Optics%20Venom%201-6x24mm%20SFP%20Rifle%20Scope",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "mnt-adm-recon-30mm": {
    "msrp": null,
    "image": "/parts/renders/optic-mount.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=American%20Defense%20Mfg%20ADM%20AD-RECON%2030mm%20QD"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=American%20Defense%20Mfg%20ADM%20AD-RECON%2030mm%20QD",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "mnt-badger-c1-30mm": {
    "msrp": null,
    "image": "/parts/renders/optic-mount.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Badger%20Ordnance%20Condition%20One%20Modular%20Mount%2030mm"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Badger%20Ordnance%20Condition%20One%20Modular%20Mount%2030mm",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "grp-bcm-mod3": {
    "msrp": null,
    "image": "/parts/renders/grip-magpul.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20BCM%20Gunfighter%20Grip%20Mod%203"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20BCM%20Gunfighter%20Grip%20Mod%203",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "opt-pa-slx-1-6": {
    "msrp": null,
    "image": "/parts/opt-pa-slx-1-6.webp",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Primary%20Arms%20SLx%201-6x24mm%20SFP%20Rifle%20Scope",
    photoVerified: true,
    image: "/parts/opt-pa-slx-1-6.webp",
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Primary%20Arms%20SLx%201-6x24mm%20SFP%20Rifle%20Scope",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "muz-vg6-gamma556": {
    "msrp": null,
    "image": "/parts/muz-vg6-gamma556.webp",
    "retailerUrls": [
      {
        "retailer": "ar15discounts",
        "url": "https://ar15discounts.com/?s=VG6%20Precision%20Gamma%20556%20Muzzle%20Brake%20-&post_type=product",
    photoVerified: true,
    image: "/parts/muz-vg6-gamma556.jpg",
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/?s=VG6%20Precision%20Gamma%20556%20Muzzle%20Brake%20-&post_type=product",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "grp-b5-type23": {
    "msrp": null,
    "image": "/parts/renders/grip-magpul.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=B5%20Systems%20Type%2023%20P-Grip"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=B5%20Systems%20Type%2023%20P-Grip",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "grp-dd-pistol": {
    "msrp": null,
    "image": "/parts/renders/grip-magpul.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Daniel%20Defense%20AR-15%20Pistol%20Grip%20w%20Oversized"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Daniel%20Defense%20AR-15%20Pistol%20Grip%20w%20Oversized",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "grp-magpul-moe": {
    "msrp": null,
    "image": "/parts/renders/grip-magpul.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Magpul%20MOE%20Pistol%20Grip"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Magpul%20MOE%20Pistol%20Grip",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "grp-magpul-k2plus": {
    "msrp": null,
    "image": "/parts/renders/grip-magpul.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Magpul%20MOE-K2%2B%20Grip"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Magpul%20MOE-K2%2B%20Grip",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "acc-bcm-kag-mlok": {
    "msrp": null,
    "image": "/parts/renders/rail.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20BCM%20Kinesthetic%20Angled%20Grip%20KAG"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20BCM%20Kinesthetic%20Angled%20Grip%20KAG",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "acc-arisaka-index-mlok": {
    "msrp": null,
    "image": "/parts/renders/rail.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Arisaka%20Defense%20Indexer%20Hand%20Stop%20-%20M-LOK"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Arisaka%20Defense%20Indexer%20Hand%20Stop%20-%20M-LOK",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "acc-magpul-mlok-panels": {
    "msrp": null,
    "image": "/parts/renders/rail.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Magpul%20M-LOK%20Rail%20Covers%20Type%202%206-Pack"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Magpul%20M-LOK%20Rail%20Covers%20Type%202%206-Pack",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "slg-ferro-slingster": {
    "msrp": null,
    "image": "/parts/renders/sling.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Ferro%20Concepts%20The%20Slingster%202-Point%20Padded%20Rifle"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Ferro%20Concepts%20The%20Slingster%202-Point%20Padded%20Rifle",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "slg-magpul-ms4": {
    "msrp": null,
    "image": "/parts/renders/sling.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Magpul%20MS4%20Dual%20QD%20Sling%20GEN2"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Magpul%20MS4%20Dual%20QD%20Sling%20GEN2",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "slg-bfg-vickers": {
    "msrp": null,
    "image": "/parts/slg-bfg-vickers.jpg",
    "retailerUrls": [
      {
        "retailer": "blueforcegear",
        "url": "https://blueforcegear.com/vickers-sling",
    photoVerified: true,
    image: "/parts/slg-bfg-vickers.jpg",
      }
    ],
    "price": null,
    "bestRetailer": "blueforcegear",
    "buyUrl": "https://blueforcegear.com/vickers-sling",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "slg-sportridge-qd": {
    "msrp": null,
    "image": "/parts/slg-sportridge-qd.jpg",
    "retailerUrls": [
      {
        "retailer": "sportridge",
        "url": "https://www.sportridge.com/product-page/1-2-point-rifle-sling-qd",
    photoVerified: true,
    image: "/parts/slg-sportridge-qd.jpg",
      }
    ],
    "price": 32.99,
    "bestRetailer": "sportridge",
    "buyUrl": "https://www.sportridge.com/product-page/1-2-point-rifle-sling-qd",
    "inStock": true,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "hw-bcm-qd-swivel": {
    "msrp": null,
    "image": "/parts/renders/sling-hw.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20Heavy%20Duty%20Quick%20Detach%20QD"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20Heavy%20Duty%20Quick%20Detach%20QD",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "hw-bcm-qd-endplate": {
    "msrp": null,
    "image": "/parts/renders/sling-hw.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20BCM%20Gunfighter%20QD%20Receiver%20End"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20BCM%20Gunfighter%20QD%20Receiver%20End",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "hw-sportridge-qd-mlok": {
    "msrp": null,
    "image": "/parts/hw-sportridge-qd-mlok.webp",
    "retailerUrls": [
      {
        "retailer": "sportridge",
        "url": "https://www.sportridge.com/shop",
    photoVerified: true,
    image: "/parts/hw-sportridge-qd-mlok.webp",
      }
    ],
    "price": null,
    "bestRetailer": "sportridge",
    "buyUrl": "https://www.sportridge.com/shop",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "stk-b5-bravo": {
    "msrp": null,
    "image": "/parts/renders/stock-sopmod.svg",
    "retailerUrls": [
      {
        "retailer": "Brownells",
        "url": "https://www.brownells.com/search/?search=B5%20Systems%20Bravo%20Stock%20-%20Mil-Spec%20Black"
      }
    ],
    "price": null,
    "bestRetailer": "Brownells",
    "buyUrl": "https://www.brownells.com/search/?search=B5%20Systems%20Bravo%20Stock%20-%20Mil-Spec%20Black",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "slg-sportridge-hk": {
    "msrp": null,
    "image": "/parts/slg-sportridge-hk.jpg",
    "retailerUrls": [
      {
        "retailer": "lockedloaded",
        "url": "https://www.lockedloaded.com/tacshield-sport-ridge-2-point-rifle-sling-1-wide-hk-snap-hooks-coyote-brown",
    photoVerified: true,
    image: "/parts/slg-sportridge-hk.jpg",
      }
    ],
    "price": 14.29,
    "bestRetailer": "lockedloaded",
    "buyUrl": "https://www.lockedloaded.com/tacshield-sport-ridge-2-point-rifle-sling-1-wide-hk-snap-hooks-coyote-brown",
    "inStock": true,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "grp-driven-vcg": {
    "msrp": 44.95,
    "image": "/parts/grp-driven-vcg.webp",
    "retailerUrls": [
      {
        "retailer": "drivenarmsco",
        "url": "https://drivenarmsco.com/product/vertical-crossover-grip-vcg/",
    photoVerified: true,
    image: "/parts/grp-driven-vcg.webp",
      }
    ],
    "price": 39.95,
    "bestRetailer": "drivenarmsco",
    "buyUrl": "https://drivenarmsco.com/product/vertical-crossover-grip-vcg/",
    "inStock": true,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "stk-b5-sopmod": {
    "msrp": null,
    "image": "/parts/renders/stock-sopmod.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=B5%20Systems%20Enhanced%20SOPMOD%20Stock%20-%20Mil-Spec"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=B5%20Systems%20Enhanced%20SOPMOD%20Stock%20-%20Mil-Spec",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "hw-magpul-mlok-qd": {
    "msrp": null,
    "image": "/parts/hw-magpul-mlok-qd.webp",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Magpul%20M-LOK%20QD%20Sling%20Mount",
    photoVerified: true,
    image: "/parts/hw-magpul-mlok-qd.webp",
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Magpul%20M-LOK%20QD%20Sling%20Mount",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "stk-bcm-mod0": {
    "msrp": null,
    "image": "/parts/renders/stock-sopmod.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20BCM%20Gunfighter%20Stock%20Mod%200"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20BCM%20Gunfighter%20Stock%20Mod%200",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "stk-magpul-slk": {
    "msrp": null,
    "image": "/parts/renders/stock-sopmod.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Magpul%20MOE%20SL-K%20Carbine%20Stock%20-%20Mil-Spec"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Magpul%20MOE%20SL-K%20Carbine%20Stock%20-%20Mil-Spec",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "stk-magpul-ctr": {
    "msrp": null,
    "image": "/parts/stk-magpul-ctr.webp",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Magpul%20CTR%20Carbine%20Stock%20-%20Mil-Spec%20Black",
    photoVerified: true,
    image: "/parts/stk-magpul-ctr.webp",
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Magpul%20CTR%20Carbine%20Stock%20-%20Mil-Spec%20Black",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "stk-magpul-moe-rifle": {
    "msrp": null,
    "image": "/parts/renders/stock-sopmod.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Magpul%20MOE%20Rifle%20Stock%20-%20Fixed%20A2"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Magpul%20MOE%20Rifle%20Stock%20-%20Fixed%20A2",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "stk-sba3-brace": {
    "msrp": null,
    "image": "/parts/renders/stock-carbine.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=SB%20Tactical%20SBA3%20Pistol%20Stabilizing%20Brace%20Includes"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=SB%20Tactical%20SBA3%20Pistol%20Stabilizing%20Brace%20Includes",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "sup-q-trashpanda": {
    "msrp": null,
    "image": "/parts/sup-q-trashpanda.webp",
    "retailerUrls": [
      {
        "retailer": "silencershop",
        "url": "https://www.silencershop.com/q-trash-panda-2.html",
    photoVerified: true,
    image: "/parts/sup-q-trashpanda.webp",
      }
    ],
    "price": null,
    "bestRetailer": "silencershop",
    "buyUrl": "https://www.silencershop.com/q-trash-panda-2.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "sup-deadair-sandman-s": {
    "msrp": null,
    "image": "/parts/sup-deadair-sandman-s.webp",
    "retailerUrls": [
      {
        "retailer": "silencershop",
        "url": "https://www.silencershop.com/dead-air-sandman-s.html",
    photoVerified: true,
    image: "/parts/sup-deadair-sandman-s.webp",
      }
    ],
    "price": 849,
    "bestRetailer": "silencershop",
    "buyUrl": "https://www.silencershop.com/dead-air-sandman-s.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "sup-ocl-polonium-556": {
    "msrp": null,
    "image": "/parts/sup-ocl-polonium-556.jpg",
    "retailerUrls": [
      {
        "retailer": "silencershop",
        "url": "https://www.silencershop.com/otter-creek-labs-polonium.html",
    photoVerified: true,
    image: "/parts/sup-ocl-polonium-556.jpg",
      }
    ],
    "price": 532,
    "bestRetailer": "silencershop",
    "buyUrl": "https://www.silencershop.com/otter-creek-labs-polonium.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "sup-huxwrx-flow556k": {
    "msrp": null,
    "image": "/parts/sup-huxwrx-flow556k.webp",
    "retailerUrls": [
      {
        "retailer": "silencershop",
        "url": "https://www.silencershop.com/huxwrx-flow-556k.html",
    photoVerified: true,
    image: "/parts/sup-huxwrx-flow556k.jpg",
      }
    ],
    "price": 1099,
    "bestRetailer": "silencershop",
    "buyUrl": "https://www.silencershop.com/huxwrx-flow-556k.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "mnt-deadair-keymo-hub": {
    "msrp": null,
    "image": "/parts/renders/suppressor-mount.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Dead%20Air%20Silencers%20KeyMo%20HUB%20Adapter%201.375x24"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Dead%20Air%20Silencers%20KeyMo%20HUB%20Adapter%201.375x24",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "mnt-rearden-atlas-hub": {
    "msrp": null,
    "image": "/parts/renders/suppressor-mount.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Rearden%20Manufacturing%20Atlas%20HUB%20Suppressor%20Mount%20Adapter"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Rearden%20Manufacturing%20Atlas%20HUB%20Suppressor%20Mount%20Adapter",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "mnt-rearden-dt-12x28": {
    "msrp": null,
    "image": "/parts/renders/suppressor-mount.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Rearden%20Manufacturing%20HUB%20Direct%20Thread%20Mount%20-"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Rearden%20Manufacturing%20HUB%20Direct%20Thread%20Mount%20-",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "mnt-yhm-phantom-qd-hub": {
    "msrp": null,
    "image": "/parts/renders/suppressor-mount.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Yankee%20Hill%20Machine%20YHM%20Phantom%20Q.D.%20Adapter"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Yankee%20Hill%20Machine%20YHM%20Phantom%20Q.D.%20Adapter",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "trg-alg-act": {
    "msrp": null,
    "image": "/parts/renders/trigger-curved.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=ALG%20Defense%20Advanced%20Combat%20Trigger%20ACT%20-"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=ALG%20Defense%20Advanced%20Combat%20Trigger%20ACT%20-",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "trg-bcm-pnt": {
    "msrp": null,
    "image": "/parts/renders/trigger-curved.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20BCM%20PNT%20Polished%20Nickel%20Teflon"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20BCM%20PNT%20Polished%20Nickel%20Teflon",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "trg-cmc-35-flat": {
    "msrp": null,
    "image": "/parts/renders/trigger-flat.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=CMC%20Triggers%20AR-15%20Single-Stage%20Drop-In%20Flat%20Trigger"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=CMC%20Triggers%20AR-15%20Single-Stage%20Drop-In%20Flat%20Trigger",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "trg-franklin-bfs3": {
    "msrp": null,
    "image": "/parts/renders/trigger-curved.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Franklin%20Armory%20BFSIII%20AR-C1%20Binary%20Firing%20System"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Franklin%20Armory%20BFSIII%20AR-C1%20Binary%20Firing%20System",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "sup-surefire-rc2-556": {
    "msrp": null,
    "image": "/parts/sup-surefire-rc2-556.webp",
    "retailerUrls": [
      {
        "retailer": "silencershop",
        "url": "https://www.silencershop.com/surefire-socom556-rc2-1.html",
    photoVerified: true,
    image: "/parts/sup-surefire-rc2-556.webp",
      }
    ],
    "price": 1196,
    "bestRetailer": "silencershop",
    "buyUrl": "https://www.silencershop.com/surefire-socom556-rc2-1.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "trg-geissele-sd3g": {
    "msrp": null,
    "image": "/parts/renders/trigger-flat.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Geissele%20Super%20Dynamic%203-Gun%20SD-3G%20Flat%20Bow"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Geissele%20Super%20Dynamic%203-Gun%20SD-3G%20Flat%20Bow",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "sup-yhm-turbo-t3": {
    "msrp": null,
    "image": "/parts/sup-yhm-turbo-t3.webp",
    "retailerUrls": [
      {
        "retailer": "silencershop",
        "url": "https://www.silencershop.com/yhm-turbo-t3.html",
    photoVerified: true,
    image: "/parts/sup-yhm-turbo-t3.webp",
      }
    ],
    "price": 569,
    "bestRetailer": "silencershop",
    "buyUrl": "https://www.silencershop.com/yhm-turbo-t3.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "upr-aero-std-str": {
    "msrp": null,
    "image": "/parts/renders/upper.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Aero%20Precision%20AR-15%20Stripped%20Upper%20Receiver"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Aero%20Precision%20AR-15%20Stripped%20Upper%20Receiver",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "upr-aero-m4e1-asm": {
    "msrp": null,
    "image": "/parts/renders/upper.svg",
    "retailerUrls": [
      {
        "retailer": "Brownells",
        "url": "https://www.brownells.com/search/?search=Aero%20Precision%20M4E1%20Threaded%20Assembled%20Upper%20Receiver"
      }
    ],
    "price": null,
    "bestRetailer": "Brownells",
    "buyUrl": "https://www.brownells.com/search/?search=Aero%20Precision%20M4E1%20Threaded%20Assembled%20Upper%20Receiver",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "upr-bcm-mk2-asm": {
    "msrp": null,
    "image": "/parts/renders/upper.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/catalogsearch/result/?q=Bravo%20Company%20BCM%20MK2%20Standard%20Assembled%20Upper"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/catalogsearch/result/?q=Bravo%20Company%20BCM%20MK2%20Standard%20Assembled%20Upper",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "trg-geissele-ssa-e": {
    "msrp": null,
    "image": "/parts/trg-geissele-ssa-e.webp",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Geissele%20Super%20Semi-Automatic%20Enhanced%20SSA-E%20Two-Stage%20Trigger",
    photoVerified: true,
    image: "/parts/trg-geissele-ssa-e.webp",
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Geissele%20Super%20Semi-Automatic%20Enhanced%20SSA-E%20Two-Stage%20Trigger",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "trg-larue-mbt2s": {
    "msrp": null,
    "image": "/parts/trg-larue-mbt2s.webp",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=LaRue%20Tactical%20MBT-2S%20Two-Stage%20Straight%20Bow%20Trigger",
    photoVerified: true,
    image: "/parts/trg-larue-mbt2s.webp",
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=LaRue%20Tactical%20MBT-2S%20Two-Stage%20Straight%20Bow%20Trigger",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "upr-psa-std-str": {
    "msrp": null,
    "image": "/parts/renders/upper.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/catalogsearch/result/?q=Palmetto%20State%20Armory%20PSA%20AR-15%20Stripped%20Upper"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/catalogsearch/result/?q=Palmetto%20State%20Armory%20PSA%20AR-15%20Stripped%20Upper",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "upr-geissele-superduty": {
    "msrp": null,
    "image": "/parts/renders/upper.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Geissele%20Super%20Duty%20Stripped%20Upper%20Receiver"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Geissele%20Super%20Duty%20Stripped%20Upper%20Receiver",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "upr-aero-std-asm": {
    "msrp": null,
    "image": "/parts/upr-aero-std-asm.webp",
    "retailerUrls": [
      {
        "retailer": "ar15discounts",
        "url": "https://ar15discounts.com/?s=Aero%20Precision%20AR-15%20Assembled%20Upper%20Receiver&post_type=product",
    photoVerified: true,
    image: "/parts/upr-aero-std-asm.webp",
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/?s=Aero%20Precision%20AR-15%20Assembled%20Upper%20Receiver&post_type=product",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "upr-bcm-bcm4-str": {
    "msrp": null,
    "image": "/parts/upr-bcm-bcm4-str.jpg",
    "retailerUrls": [
      {
        "retailer": "bravocompanyusa",
        "url": "https://bravocompanyusa.com/bcm-m4-upper-receiver-assembly-w-laser-t-markings/",
    photoVerified: true,
    image: "/parts/upr-bcm-bcm4-str.jpg",
      }
    ],
    "price": null,
    "bestRetailer": "bravocompanyusa",
    "buyUrl": "https://bravocompanyusa.com/bcm-m4-upper-receiver-assembly-w-laser-t-markings/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "upr-solgw-m4-str": {
    "msrp": null,
    "image": "/parts/renders/upper.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Sons%20of%20Liberty%20Gun%20Works%20M4-76%20Stripped"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Sons%20of%20Liberty%20Gun%20Works%20M4-76%20Stripped",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "lgt-cloud-rein3": {
    "msrp": null,
    "image": "/parts/renders/light.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Cloud%20Defensive%20REIN%203.0%20Complete%20Weapon%20Light"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Cloud%20Defensive%20REIN%203.0%20Complete%20Weapon%20Light",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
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
        "url": "https://palmettostatearmory.com/catalogsearch/result/?q=Mil-Spec%20A2%20Front%20Sight%20Base"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/catalogsearch/result/?q=Mil-Spec%20A2%20Front%20Sight%20Base",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "lgt-arisaka-600": {
    "msrp": null,
    "image": "/parts/lgt-arisaka-600.jpg",
    "retailerUrls": [
      {
        "retailer": "arisakadefense",
        "url": "https://arisakadefense.com/600-series-light/",
    photoVerified: true,
    image: "/parts/lgt-arisaka-600.jpg",
      }
    ],
    "price": null,
    "bestRetailer": "arisakadefense",
    "buyUrl": "https://arisakadefense.com/600-series-light/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "oem-gas-carbine": {
    "msrp": null,
    "image": "/parts/renders/gas-tube.svg",
    "retailerUrls": [
      {
        "retailer": "Brownells",
        "url": "https://www.brownells.com/search/?search=Mil-Spec%20Carbine%20Gas%20Tube"
      }
    ],
    "price": null,
    "bestRetailer": "Brownells",
    "buyUrl": "https://www.brownells.com/search/?search=Mil-Spec%20Carbine%20Gas%20Tube",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "oem-gb-lp": {
    "msrp": null,
    "image": "/parts/renders/gas-block.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Mil-Spec%20Low-Profile%20Gas%20Block%20.750"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Mil-Spec%20Low-Profile%20Gas%20Block%20.750",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "oem-gas-rifle": {
    "msrp": null,
    "image": "/parts/renders/gas-tube.svg",
    "retailerUrls": [
      {
        "retailer": "Brownells",
        "url": "https://www.brownells.com/search/?search=Mil-Spec%20Rifle-Length%20Gas%20Tube"
      }
    ],
    "price": null,
    "bestRetailer": "Brownells",
    "buyUrl": "https://www.brownells.com/search/?search=Mil-Spec%20Rifle-Length%20Gas%20Tube",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "oem-a2-fh": {
    "msrp": null,
    "image": "/parts/renders/muzzle-a2.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/catalogsearch/result/?q=Mil-Spec%20A2%20Birdcage%20Flash%20Hider"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/catalogsearch/result/?q=Mil-Spec%20A2%20Birdcage%20Flash%20Hider",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "lgt-surefire-m640dft": {
    "msrp": null,
    "image": "/parts/renders/light.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=SureFire%20M640DFT-PRO%20Dual%20Fuel%20Scout%20Light%20Pro"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=SureFire%20M640DFT-PRO%20Dual%20Fuel%20Scout%20Light%20Pro",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "lgt-streamlight-hlx": {
    "msrp": null,
    "image": "/parts/lgt-streamlight-hlx.webp",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Streamlight%20ProTac%20Rail%20Mount%20HL-X%201000%20Lumen",
    photoVerified: true,
    image: "/parts/lgt-streamlight-hlx.webp",
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Streamlight%20ProTac%20Rail%20Mount%20HL-X%201000%20Lumen",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "oem-gas-mid": {
    "msrp": null,
    "image": "/parts/renders/gas-tube.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Mil-Spec%20Mid-Length%20Gas%20Tube"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Mil-Spec%20Mid-Length%20Gas%20Tube",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "oem-tube-ms": {
    "msrp": null,
    "image": "/parts/renders/buffer-tube.svg",
    "retailerUrls": [
      {
        "retailer": "Brownells",
        "url": "https://www.brownells.com/search/?search=Mil-Spec%20Carbine%20Buffer%20Tube"
      }
    ],
    "price": null,
    "bestRetailer": "Brownells",
    "buyUrl": "https://www.brownells.com/search/?search=Mil-Spec%20Carbine%20Buffer%20Tube",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "oem-bcg": {
    "msrp": null,
    "image": "/parts/renders/bcg-black.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Mil-Spec%20MPI%20Full-Auto%20Bolt%20Carrier%20Group"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Mil-Spec%20MPI%20Full-Auto%20Bolt%20Carrier%20Group",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "oem-ch": {
    "msrp": null,
    "image": "/parts/renders/charging.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Mil-Spec%20Charging%20Handle"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Mil-Spec%20Charging%20Handle",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "oem-lpk": {
    "msrp": null,
    "image": "/parts/renders/lpk.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Mil-Spec%20Lower%20Parts%20Kit"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Mil-Spec%20Lower%20Parts%20Kit",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "oem-buf-carbine": {
    "msrp": null,
    "image": "/parts/renders/buffer.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Mil-Spec%20Carbine%20Buffer%20%26%20Spring"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Mil-Spec%20Carbine%20Buffer%20%26%20Spring",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "oem-buf-h2": {
    "msrp": null,
    "image": "/parts/renders/buffer.svg",
    "retailerUrls": [
      {
        "retailer": "Brownells",
        "url": "https://www.brownells.com/search/?search=Mil-Spec%20H2%20Buffer%20%26%20Spring"
      }
    ],
    "price": null,
    "bestRetailer": "Brownells",
    "buyUrl": "https://www.brownells.com/search/?search=Mil-Spec%20H2%20Buffer%20%26%20Spring",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "oem-mbus-rear": {
    "msrp": null,
    "image": "/parts/renders/irons.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Magpul%20MBUS%20Rear%20Sight"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Magpul%20MBUS%20Rear%20Sight",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "oem-buf-h": {
    "msrp": null,
    "image": "/parts/renders/buffer.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Mil-Spec%20H%20Buffer%20%26%20Spring"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Mil-Spec%20H%20Buffer%20%26%20Spring",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "bcm-recce-16-lower": {
    "msrp": null,
    "image": "/parts/renders/lower-forged.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20RECCE-16%20MCMR%20Lower%20Receiver"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20RECCE-16%20MCMR%20Lower%20Receiver",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "bcm-recce-16-rail": {
    "msrp": null,
    "image": "/parts/renders/handguard-mlok.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20MCMR-15"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20MCMR-15",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "bcm-recce-16-upper": {
    "msrp": null,
    "image": "/parts/renders/upper.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20RECCE-16%20MCMR%20Upper%20Receiver"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20RECCE-16%20MCMR%20Upper%20Receiver",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "oem-bravo-company-bcm-gunfighter-grip-mod-3": {
    "msrp": null,
    "image": "/parts/renders/grip-magpul.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20BCM%20Gunfighter%20Grip%20Mod%203"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20BCM%20Gunfighter%20Grip%20Mod%203",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "oem-bravo-company-bcm-gunfighter-stock": {
    "msrp": null,
    "image": "/parts/renders/stock-sopmod.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20BCM%20Gunfighter%20Stock"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20BCM%20Gunfighter%20Stock",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "bcm-recce-16-barrel": {
    "msrp": null,
    "image": "/parts/renders/barrel-black.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20RECCE-16%20MCMR%2016%20Barrel"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20RECCE-16%20MCMR%2016%20Barrel",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "oem-bravo-company-bcm-mod-0-compensator": {
    "msrp": null,
    "image": "/parts/renders/muzzle-brake.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20BCM%20Mod%200%20Compensator"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20BCM%20Mod%200%20Compensator",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "oem-bravo-company-bcm-bolt-carrier-group": {
    "msrp": null,
    "image": "/parts/renders/bcg-black.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20BCM%20Bolt%20Carrier%20Group"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20BCM%20Bolt%20Carrier%20Group",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "bcm-recce-14-lower": {
    "msrp": null,
    "image": "/parts/renders/lower-forged.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20RECCE-14%20MCMR%20Lower%20Receiver"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20RECCE-14%20MCMR%20Lower%20Receiver",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "oem-bravo-company-bcm-gunfighter-charging-handle": {
    "msrp": null,
    "image": "/parts/renders/charging.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20BCM%20Gunfighter%20Charging%20Handle"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20BCM%20Gunfighter%20Charging%20Handle",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "bcm-recce-14-upper": {
    "msrp": null,
    "image": "/parts/renders/upper.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20RECCE-14%20MCMR%20Upper%20Receiver"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20RECCE-14%20MCMR%20Upper%20Receiver",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "bcm-recce-14-barrel": {
    "msrp": null,
    "image": "/parts/renders/barrel-black.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20RECCE-14%20MCMR%2014.5%20Barrel"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20RECCE-14%20MCMR%2014.5%20Barrel",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "bcm-recce-14-rail": {
    "msrp": null,
    "image": "/parts/renders/handguard-mlok.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20MCMR-13"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20MCMR-13",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "oem-bravo-company-bcm-mod-1-compensator": {
    "msrp": null,
    "image": "/parts/renders/muzzle-brake.svg",
    "retailerUrls": [
      {
        "retailer": "Primary Arms",
        "url": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20BCM%20Mod%201%20Compensator"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=Bravo%20Company%20BCM%20Mod%201%20Compensator",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "oem-bravo-company-bcm-pnt-trigger": {
    "msrp": null,
    "image": "/parts/oem-bravo-company-bcm-pnt-trigger.jpg",
    "retailerUrls": [
      {
        "retailer": "bravocompanyusa",
        "url": "https://bravocompanyusa.com/bcm-pnt-trigger-assembly-ar15/",
    photoVerified: true,
    image: "/parts/oem-bravo-company-bcm-pnt-trigger.jpg",
      }
    ],
    "price": null,
    "bestRetailer": "bravocompanyusa",
    "buyUrl": "https://bravocompanyusa.com/bcm-pnt-trigger-assembly-ar15/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "ruger-ar556-upper": {
    "msrp": null,
    "image": "/parts/ruger-ar556-upper.png",
    "retailerUrls": [
      {
        "retailer": "ruger",
        "url": "https://ruger.com/errorPages/404.html",
    photoVerified: true,
    image: "/parts/ruger-ar556-upper.png",
      }
    ],
    "price": null,
    "bestRetailer": "ruger",
    "buyUrl": "https://ruger.com/errorPages/404.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "ruger-ar556-barrel": {
    "msrp": null,
    "image": "/parts/ruger-ar556-barrel.png",
    "retailerUrls": [
      {
        "retailer": "ruger",
        "url": "https://ruger.com/errorPages/404.html",
    photoVerified: true,
    image: "/parts/ruger-ar556-barrel.png",
      }
    ],
    "price": null,
    "bestRetailer": "ruger",
    "buyUrl": "https://ruger.com/errorPages/404.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "ruger-ar556-lower": {
    "msrp": null,
    "image": "/parts/ruger-ar556-lower.png",
    "retailerUrls": [
      {
        "retailer": "ruger",
        "url": "https://ruger.com/errorPages/404.html",
    photoVerified: true,
    image: "/parts/ruger-ar556-lower.png",
      }
    ],
    "price": null,
    "bestRetailer": "ruger",
    "buyUrl": "https://ruger.com/errorPages/404.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "ruger-ar556-rail": {
    "msrp": null,
    "image": "/parts/ruger-ar556-rail.png",
    "retailerUrls": [
      {
        "retailer": "ruger",
        "url": "https://ruger.com/errorPages/404.html",
    photoVerified: true,
    image: "/parts/ruger-ar556-rail.png",
      }
    ],
    "price": null,
    "bestRetailer": "ruger",
    "buyUrl": "https://ruger.com/errorPages/404.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "oem-ruger-ruger-single-stage-trigger": {
    "msrp": null,
    "image": "/parts/oem-ruger-ruger-single-stage-trigger.png",
    "retailerUrls": [
      {
        "retailer": "ruger",
        "url": "https://ruger.com/errorPages/404.html",
    photoVerified: true,
    image: "/parts/oem-ruger-ruger-single-stage-trigger.png",
      }
    ],
    "price": null,
    "bestRetailer": "ruger",
    "buyUrl": "https://ruger.com/errorPages/404.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "oem-ruger-ruger-a2-grip": {
    "msrp": null,
    "image": "/parts/oem-ruger-ruger-a2-grip.png",
    "retailerUrls": [
      {
        "retailer": "ruger",
        "url": "https://ruger.com/errorPages/404.html",
    photoVerified: true,
    image: "/parts/oem-ruger-ruger-a2-grip.png",
      }
    ],
    "price": null,
    "bestRetailer": "ruger",
    "buyUrl": "https://ruger.com/errorPages/404.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "oem-ruger-ruger-6-position-stock": {
    "msrp": null,
    "image": "/parts/oem-ruger-ruger-6-position-stock.png",
    "retailerUrls": [
      {
        "retailer": "ruger",
        "url": "https://ruger.com/errorPages/404.html",
    photoVerified: true,
    image: "/parts/oem-ruger-ruger-6-position-stock.png",
      }
    ],
    "price": null,
    "bestRetailer": "ruger",
    "buyUrl": "https://ruger.com/errorPages/404.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "ruger-ar556-mpr-upper": {
    "msrp": null,
    "image": "/parts/ruger-ar556-mpr-upper.png",
    "retailerUrls": [
      {
        "retailer": "ruger",
        "url": "https://ruger.com/errorPages/404.html",
    photoVerified: true,
    image: "/parts/ruger-ar556-mpr-upper.png",
      }
    ],
    "price": null,
    "bestRetailer": "ruger",
    "buyUrl": "https://ruger.com/errorPages/404.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "ruger-ar556-sights": {
    "msrp": null,
    "image": "/parts/ruger-ar556-sights.png",
    "retailerUrls": [
      {
        "retailer": "ruger",
        "url": "https://ruger.com/errorPages/404.html",
    photoVerified: true,
    image: "/parts/ruger-ar556-sights.png",
      }
    ],
    "price": null,
    "bestRetailer": "ruger",
    "buyUrl": "https://ruger.com/errorPages/404.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "ruger-ar556-mpr-barrel": {
    "msrp": null,
    "image": "/parts/ruger-ar556-mpr-barrel.png",
    "retailerUrls": [
      {
        "retailer": "ruger",
        "url": "https://ruger.com/errorPages/404.html",
    photoVerified: true,
    image: "/parts/ruger-ar556-mpr-barrel.png",
      }
    ],
    "price": null,
    "bestRetailer": "ruger",
    "buyUrl": "https://ruger.com/errorPages/404.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "ruger-ar556-mpr-rail": {
    "msrp": null,
    "image": "/parts/ruger-ar556-mpr-rail.png",
    "retailerUrls": [
      {
        "retailer": "ruger",
        "url": "https://ruger.com/errorPages/404.html",
    photoVerified: true,
    image: "/parts/ruger-ar556-mpr-rail.png",
      }
    ],
    "price": null,
    "bestRetailer": "ruger",
    "buyUrl": "https://ruger.com/errorPages/404.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "ruger-ar556-mpr-lower": {
    "msrp": null,
    "image": "/parts/ruger-ar556-mpr-lower.png",
    "retailerUrls": [
      {
        "retailer": "ruger",
        "url": "https://ruger.com/errorPages/404.html",
    photoVerified: true,
    image: "/parts/ruger-ar556-mpr-lower.png",
      }
    ],
    "price": null,
    "bestRetailer": "ruger",
    "buyUrl": "https://ruger.com/errorPages/404.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "oem-ruger-magpul-moe-sl-grip": {
    "msrp": null,
    "image": "/parts/oem-ruger-magpul-moe-sl-grip.png",
    "retailerUrls": [
      {
        "retailer": "ruger",
        "url": "https://ruger.com/errorPages/404.html",
    photoVerified: true,
    image: "/parts/oem-ruger-magpul-moe-sl-grip.png",
      }
    ],
    "price": null,
    "bestRetailer": "ruger",
    "buyUrl": "https://ruger.com/errorPages/404.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "oem-ruger-ruger-elite-452-2-stage-trigger": {
    "msrp": null,
    "image": "/parts/oem-ruger-ruger-elite-452-2-stage-trigger.png",
    "retailerUrls": [
      {
        "retailer": "ruger",
        "url": "https://ruger.com/errorPages/404.html",
    photoVerified: true,
    image: "/parts/oem-ruger-ruger-elite-452-2-stage-trigger.png",
      }
    ],
    "price": null,
    "bestRetailer": "ruger",
    "buyUrl": "https://ruger.com/errorPages/404.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "oem-ruger-magpul-moe-sl-stock": {
    "msrp": null,
    "image": "/parts/oem-ruger-magpul-moe-sl-stock.png",
    "retailerUrls": [
      {
        "retailer": "ruger",
        "url": "https://ruger.com/errorPages/404.html",
    photoVerified: true,
    image: "/parts/oem-ruger-magpul-moe-sl-stock.png",
      }
    ],
    "price": null,
    "bestRetailer": "ruger",
    "buyUrl": "https://ruger.com/errorPages/404.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "oem-ruger-ruger-radial-port-muzzle-brake": {
    "msrp": null,
    "image": "/parts/oem-ruger-ruger-radial-port-muzzle-brake.png",
    "retailerUrls": [
      {
        "retailer": "ruger",
        "url": "https://ruger.com/errorPages/404.html",
    photoVerified: true,
    image: "/parts/oem-ruger-ruger-radial-port-muzzle-brake.png",
      }
    ],
    "price": null,
    "bestRetailer": "ruger",
    "buyUrl": "https://ruger.com/errorPages/404.html",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "psa-pa15-classic-lower": {
    "msrp": null,
    "image": "/parts/renders/lower-forged.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/catalogsearch/result/?q=Palmetto%20State%20Armory%20PA-15%20Classic%20M4%20Lower"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/catalogsearch/result/?q=Palmetto%20State%20Armory%20PA-15%20Classic%20M4%20Lower",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "psa-pa15-classic-upper": {
    "msrp": null,
    "image": "/parts/renders/upper.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/catalogsearch/result/?q=Palmetto%20State%20Armory%20PA-15%20Classic%20M4%20Upper"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/catalogsearch/result/?q=Palmetto%20State%20Armory%20PA-15%20Classic%20M4%20Upper",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "psa-pa15-classic-barrel": {
    "msrp": null,
    "image": "/parts/renders/barrel-black.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/catalogsearch/result/?q=Palmetto%20State%20Armory%20PA-15%20Classic%20M4%2016"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/catalogsearch/result/?q=Palmetto%20State%20Armory%20PA-15%20Classic%20M4%2016",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "oem-palmetto-state-armory-psa-classic-trigger": {
    "msrp": null,
    "image": "/parts/renders/trigger-curved.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/catalogsearch/result/?q=Palmetto%20State%20Armory%20PSA%20Classic%20Trigger"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/catalogsearch/result/?q=Palmetto%20State%20Armory%20PSA%20Classic%20Trigger",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "psa-pa15-classic-rail": {
    "msrp": null,
    "image": "/parts/renders/handguard-mlok.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/catalogsearch/result/?q=Palmetto%20State%20Armory%20PA-15%20Classic%20M4%20Drop-In"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/catalogsearch/result/?q=Palmetto%20State%20Armory%20PA-15%20Classic%20M4%20Drop-In",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "oem-palmetto-state-armory-psa-a2-grip": {
    "msrp": null,
    "image": "/parts/renders/grip-magpul.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/catalogsearch/result/?q=Palmetto%20State%20Armory%20PSA%20A2%20Grip"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/catalogsearch/result/?q=Palmetto%20State%20Armory%20PSA%20A2%20Grip",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "oem-palmetto-state-armory-psa-6-position-stock": {
    "msrp": null,
    "image": "/parts/renders/stock-carbine.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/catalogsearch/result/?q=Palmetto%20State%20Armory%20PSA%206-Position%20Stock"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/catalogsearch/result/?q=Palmetto%20State%20Armory%20PSA%206-Position%20Stock",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "psa-pa15-mlok-lower": {
    "msrp": null,
    "image": "/parts/renders/lower-forged.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/catalogsearch/result/?q=Palmetto%20State%20Armory%20PA-15%20Mid-Length%20M-LOK%20Lower"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/catalogsearch/result/?q=Palmetto%20State%20Armory%20PA-15%20Mid-Length%20M-LOK%20Lower",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "psa-pa15-mlok-upper": {
    "msrp": null,
    "image": "/parts/renders/upper.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/catalogsearch/result/?q=Palmetto%20State%20Armory%20PA-15%20Mid-Length%20M-LOK%20Upper"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/catalogsearch/result/?q=Palmetto%20State%20Armory%20PA-15%20Mid-Length%20M-LOK%20Upper",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "psa-pa15-mlok-barrel": {
    "msrp": null,
    "image": "/parts/renders/barrel-black.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/catalogsearch/result/?q=Palmetto%20State%20Armory%20PA-15%20Mid-Length%20M-LOK%2016"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/catalogsearch/result/?q=Palmetto%20State%20Armory%20PA-15%20Mid-Length%20M-LOK%2016",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "psa-pa15-mlok-rail": {
    "msrp": null,
    "image": "/parts/renders/handguard-mlok.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/catalogsearch/result/?q=Palmetto%20State%20Armory%20PA-15%20Mid-Length%20M-LOK%2015"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/catalogsearch/result/?q=Palmetto%20State%20Armory%20PA-15%20Mid-Length%20M-LOK%2015",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "oem-palmetto-state-armory-psa-ept-trigger": {
    "msrp": null,
    "image": "/parts/renders/trigger-curved.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/catalogsearch/result/?q=Palmetto%20State%20Armory%20PSA%20EPT%20Trigger"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/catalogsearch/result/?q=Palmetto%20State%20Armory%20PSA%20EPT%20Trigger",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "oem-palmetto-state-armory-magpul-moe-grip": {
    "msrp": null,
    "image": "/parts/renders/grip-magpul.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/catalogsearch/result/?q=Palmetto%20State%20Armory%20Magpul%20MOE%20Grip"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/catalogsearch/result/?q=Palmetto%20State%20Armory%20Magpul%20MOE%20Grip",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "oem-palmetto-state-armory-magpul-moe-stock": {
    "msrp": null,
    "image": "/parts/renders/stock-sopmod.svg",
    "retailerUrls": [
      {
        "retailer": "PSA",
        "url": "https://palmettostatearmory.com/catalogsearch/result/?q=Palmetto%20State%20Armory%20Magpul%20MOE%20Stock"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/catalogsearch/result/?q=Palmetto%20State%20Armory%20Magpul%20MOE%20Stock",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "colt-cr6920-rail": {
    "msrp": null,
    "image": "/parts/colt-cr6920-rail.webp",
    "retailerUrls": [
      {
        "retailer": "colt",
        "url": "https://www.colt.com/detail-page/msr/?attribute_pa_variant=carbine-cr6920",
    photoVerified: true,
    image: "/parts/colt-cr6920-rail.webp",
      }
    ],
    "price": null,
    "bestRetailer": "colt",
    "buyUrl": "https://www.colt.com/detail-page/msr/?attribute_pa_variant=carbine-cr6920",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "colt-cr6920-barrel": {
    "msrp": null,
    "image": "/parts/colt-cr6920-barrel.webp",
    "retailerUrls": [
      {
        "retailer": "colt",
        "url": "https://www.colt.com/detail-page/msr/?attribute_pa_variant=carbine-cr6920",
    photoVerified: true,
    image: "/parts/colt-cr6920-barrel.webp",
      }
    ],
    "price": null,
    "bestRetailer": "colt",
    "buyUrl": "https://www.colt.com/detail-page/msr/?attribute_pa_variant=carbine-cr6920",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "colt-cr6920-lower": {
    "msrp": null,
    "image": "/parts/colt-cr6920-lower.webp",
    "retailerUrls": [
      {
        "retailer": "colt",
        "url": "https://www.colt.com/detail-page/msr/?attribute_pa_variant=carbine-cr6920",
    photoVerified: true,
    image: "/parts/colt-cr6920-lower.webp",
      }
    ],
    "price": null,
    "bestRetailer": "colt",
    "buyUrl": "https://www.colt.com/detail-page/msr/?attribute_pa_variant=carbine-cr6920",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "colt-cr6920-upper": {
    "msrp": null,
    "image": "/parts/colt-cr6920-upper.webp",
    "retailerUrls": [
      {
        "retailer": "colt",
        "url": "https://www.colt.com/detail-page/msr/?attribute_pa_variant=carbine-cr6920",
    photoVerified: true,
    image: "/parts/colt-cr6920-upper.webp",
      }
    ],
    "price": null,
    "bestRetailer": "colt",
    "buyUrl": "https://www.colt.com/detail-page/msr/?attribute_pa_variant=carbine-cr6920",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "oem-colt-colt-single-stage-trigger": {
    "msrp": null,
    "image": "/parts/oem-colt-colt-single-stage-trigger.webp",
    "retailerUrls": [
      {
        "retailer": "colt",
        "url": "https://www.colt.com/detail-page/msr/?attribute_pa_variant=carbine-cr6920",
    photoVerified: true,
    image: "/parts/oem-colt-colt-single-stage-trigger.webp",
      }
    ],
    "price": null,
    "bestRetailer": "colt",
    "buyUrl": "https://www.colt.com/detail-page/msr/?attribute_pa_variant=carbine-cr6920",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "oem-colt-colt-a2-grip": {
    "msrp": null,
    "image": "/parts/oem-colt-colt-a2-grip.webp",
    "retailerUrls": [
      {
        "retailer": "colt",
        "url": "https://www.colt.com/detail-page/msr/?attribute_pa_variant=carbine-cr6920",
    photoVerified: true,
    image: "/parts/oem-colt-colt-a2-grip.webp",
      }
    ],
    "price": null,
    "bestRetailer": "colt",
    "buyUrl": "https://www.colt.com/detail-page/msr/?attribute_pa_variant=carbine-cr6920",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "oem-colt-colt-6-position-stock": {
    "msrp": null,
    "image": "/parts/oem-colt-colt-6-position-stock.webp",
    "retailerUrls": [
      {
        "retailer": "colt",
        "url": "https://www.colt.com/detail-page/msr/?attribute_pa_variant=carbine-cr6920",
    photoVerified: true,
    image: "/parts/oem-colt-colt-6-position-stock.webp",
      }
    ],
    "price": null,
    "bestRetailer": "colt",
    "buyUrl": "https://www.colt.com/detail-page/msr/?attribute_pa_variant=carbine-cr6920",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "iwi-zion-15-lower": {
    "msrp": null,
    "image": "/parts/iwi-zion-15-lower.jpg",
    "retailerUrls": [
      {
        "retailer": "iwi",
        "url": "https://iwi.us/firearms/zion-15/rifle-5-56-nato/",
    photoVerified: true,
    image: "/parts/iwi-zion-15-lower.jpg",
      }
    ],
    "price": null,
    "bestRetailer": "iwi",
    "buyUrl": "https://iwi.us/firearms/zion-15/rifle-5-56-nato/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "iwi-zion-15-upper": {
    "msrp": null,
    "image": "/parts/iwi-zion-15-upper.jpg",
    "retailerUrls": [
      {
        "retailer": "iwi",
        "url": "https://iwi.us/firearms/zion-15/rifle-5-56-nato/",
    photoVerified: true,
    image: "/parts/iwi-zion-15-upper.jpg",
      }
    ],
    "price": null,
    "bestRetailer": "iwi",
    "buyUrl": "https://iwi.us/firearms/zion-15/rifle-5-56-nato/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "iwi-zion-15-barrel": {
    "msrp": null,
    "image": "/parts/iwi-zion-15-barrel.jpg",
    "retailerUrls": [
      {
        "retailer": "iwi",
        "url": "https://iwi.us/firearms/zion-15/rifle-5-56-nato/",
    photoVerified: true,
    image: "/parts/iwi-zion-15-barrel.jpg",
      }
    ],
    "price": null,
    "bestRetailer": "iwi",
    "buyUrl": "https://iwi.us/firearms/zion-15/rifle-5-56-nato/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "iwi-zion-15-rail": {
    "msrp": null,
    "image": "/parts/iwi-zion-15-rail.jpg",
    "retailerUrls": [
      {
        "retailer": "iwi",
        "url": "https://iwi.us/firearms/zion-15/rifle-5-56-nato/",
    photoVerified: true,
    image: "/parts/iwi-zion-15-rail.jpg",
      }
    ],
    "price": null,
    "bestRetailer": "iwi",
    "buyUrl": "https://iwi.us/firearms/zion-15/rifle-5-56-nato/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "oem-iwi-b5-p-grip": {
    "msrp": null,
    "image": "/parts/oem-iwi-b5-p-grip.jpg",
    "retailerUrls": [
      {
        "retailer": "iwi",
        "url": "https://iwi.us/firearms/zion-15/rifle-5-56-nato/",
    photoVerified: true,
    image: "/parts/oem-iwi-b5-p-grip.jpg",
      }
    ],
    "price": null,
    "bestRetailer": "iwi",
    "buyUrl": "https://iwi.us/firearms/zion-15/rifle-5-56-nato/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "oem-iwi-iwi-single-stage-trigger": {
    "msrp": null,
    "image": "/parts/oem-iwi-iwi-single-stage-trigger.jpg",
    "retailerUrls": [
      {
        "retailer": "iwi",
        "url": "https://iwi.us/firearms/zion-15/rifle-5-56-nato/",
    photoVerified: true,
    image: "/parts/oem-iwi-iwi-single-stage-trigger.jpg",
      }
    ],
    "price": null,
    "bestRetailer": "iwi",
    "buyUrl": "https://iwi.us/firearms/zion-15/rifle-5-56-nato/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "oem-iwi-b5-bravo-stock": {
    "msrp": null,
    "image": "/parts/oem-iwi-b5-bravo-stock.jpg",
    "retailerUrls": [
      {
        "retailer": "iwi",
        "url": "https://iwi.us/firearms/zion-15/rifle-5-56-nato/",
    photoVerified: true,
    image: "/parts/oem-iwi-b5-bravo-stock.jpg",
      }
    ],
    "price": null,
    "bestRetailer": "iwi",
    "buyUrl": "https://iwi.us/firearms/zion-15/rifle-5-56-nato/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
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
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": false
  },
  "fn-15-srp-g2-upper": {
    "msrp": null,
    "image": "/parts/fn-15-srp-g2-upper.png",
    "retailerUrls": [
      {
        "retailer": "fnamerica",
        "url": "https://fnamerica.com/products/fn-15-series/fn-15-srp-g2/",
    photoVerified: true,
    image: "/parts/fn-15-srp-g2-upper.png",
      }
    ],
    "price": null,
    "bestRetailer": "fnamerica",
    "buyUrl": "https://fnamerica.com/products/fn-15-series/fn-15-srp-g2/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "fn-15-srp-g2-lower": {
    "msrp": null,
    "image": "/parts/fn-15-srp-g2-lower.png",
    "retailerUrls": [
      {
        "retailer": "fnamerica",
        "url": "https://fnamerica.com/products/fn-15-series/fn-15-srp-g2/",
    photoVerified: true,
    image: "/parts/fn-15-srp-g2-lower.png",
      }
    ],
    "price": null,
    "bestRetailer": "fnamerica",
    "buyUrl": "https://fnamerica.com/products/fn-15-series/fn-15-srp-g2/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "fn-15-srp-g2-barrel": {
    "msrp": null,
    "image": "/parts/fn-15-srp-g2-barrel.png",
    "retailerUrls": [
      {
        "retailer": "fnamerica",
        "url": "https://fnamerica.com/products/fn-15-series/fn-15-srp-g2/",
    photoVerified: true,
    image: "/parts/fn-15-srp-g2-barrel.png",
      }
    ],
    "price": null,
    "bestRetailer": "fnamerica",
    "buyUrl": "https://fnamerica.com/products/fn-15-series/fn-15-srp-g2/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "fn-15-srp-g2-rail": {
    "msrp": null,
    "image": "/parts/fn-15-srp-g2-rail.png",
    "retailerUrls": [
      {
        "retailer": "fnamerica",
        "url": "https://fnamerica.com/products/fn-15-series/fn-15-srp-g2/",
    photoVerified: true,
    image: "/parts/fn-15-srp-g2-rail.png",
      }
    ],
    "price": null,
    "bestRetailer": "fnamerica",
    "buyUrl": "https://fnamerica.com/products/fn-15-series/fn-15-srp-g2/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "oem-fn-america-fn-single-stage-trigger": {
    "msrp": null,
    "image": "/parts/oem-fn-america-fn-single-stage-trigger.png",
    "retailerUrls": [
      {
        "retailer": "fnamerica",
        "url": "https://fnamerica.com/products/fn-15-series/fn-15-srp-g2/",
    photoVerified: true,
    image: "/parts/oem-fn-america-fn-single-stage-trigger.png",
      }
    ],
    "price": null,
    "bestRetailer": "fnamerica",
    "buyUrl": "https://fnamerica.com/products/fn-15-series/fn-15-srp-g2/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "oem-fn-america-fn-collapsible-stock": {
    "msrp": null,
    "image": "/parts/oem-fn-america-fn-collapsible-stock.png",
    "retailerUrls": [
      {
        "retailer": "fnamerica",
        "url": "https://fnamerica.com/products/fn-15-series/fn-15-srp-g2/",
    photoVerified: true,
    image: "/parts/oem-fn-america-fn-collapsible-stock.png",
      }
    ],
    "price": null,
    "bestRetailer": "fnamerica",
    "buyUrl": "https://fnamerica.com/products/fn-15-series/fn-15-srp-g2/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
    "photoVerified": true
  },
  "oem-fn-america-fn-pistol-grip": {
    "msrp": null,
    "image": "/parts/oem-fn-america-fn-pistol-grip.png",
    "retailerUrls": [
      {
        "retailer": "fnamerica",
        "url": "https://fnamerica.com/products/fn-15-series/fn-15-srp-g2/",
    photoVerified: true,
    image: "/parts/oem-fn-america-fn-pistol-grip.png",
      }
    ],
    "price": null,
    "bestRetailer": "fnamerica",
    "buyUrl": "https://fnamerica.com/products/fn-15-series/fn-15-srp-g2/",
    "inStock": false,
    "priceUpdatedAt": "2026-12-16",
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
