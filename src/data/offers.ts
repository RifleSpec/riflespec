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
        "url": "https://www.primaryarms.com/search?keywords=ballistic%20advantage%2016in%20556%20hanson%20midlength%20barrel%20w%20lo%20pro%20gas%20block"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=ballistic%20advantage%2016in%20556%20hanson%20midlength%20barrel%20w%20lo%20pro%20gas%20block",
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
        "url": "https://www.primaryarms.com/search?keywords=ballistic%20advantage%2010%205in%20300%20blackout%20pistol%20length%20ar15%20barrel%20modern%20series"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=ballistic%20advantage%2010%205in%20300%20blackout%20pistol%20length%20ar15%20barrel%20modern%20series",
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
        "url": "https://ar15discounts.com/?s=ballistic%20advantage%2016%205%2056%20government%20profile%20midlength%20ar%2015%20barrel%20modern%20series%20w%20fsb%20circular%20handguard%20cap%20and%20delta%20ring%20assembly&post_type=product"
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/?s=ballistic%20advantage%2016%205%2056%20government%20profile%20midlength%20ar%2015%20barrel%20modern%20series%20w%20fsb%20circular%20handguard%20cap%20and%20delta%20ring%20assembly&post_type=product",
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
        "url": "https://bravocompanyusa.com/bcm-standard-14-5-mid-length-enhanced-light-weight-barrel-stripped-625/"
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
        "url": "https://ar15discounts.com/?s=criterion%20barrels%2013%209%20223%20wylde%20core%20phosphate%20chrome%20lined%20midlength%20barrel&post_type=product"
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/?s=criterion%20barrels%2013%209%20223%20wylde%20core%20phosphate%20chrome%20lined%20midlength%20barrel&post_type=product",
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
        "url": "https://ar15discounts.com/?s=criterion%20barrels%2016%20223%20wylde%20core%20phosphate%20chrome%20lined%20midlength%20barrel&post_type=product"
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/?s=criterion%20barrels%2016%20223%20wylde%20core%20phosphate%20chrome%20lined%20midlength%20barrel&post_type=product",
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
        "url": "https://www.primaryarms.com/search?keywords=daniel%20defense%2011%205%205%2056%20nato%20cold%20hammer%20forged%20carbine%20barrel"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=daniel%20defense%2011%205%205%2056%20nato%20cold%20hammer%20forged%20carbine%20barrel",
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
        "url": "https://www.primaryarms.com/search?keywords=rosco%20manufacturing%20bloodline%2011%205%20556%20government%20profile%20carbine%20barrel"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=rosco%20manufacturing%20bloodline%2011%205%20556%20government%20profile%20carbine%20barrel",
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
        "url": "https://www.primaryarms.com/search?keywords=atlas%20bipods%20bt46%20lw17%20psr%20bipod%20with%20adm%20170%20s%20lever"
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
        "url": "https://www.primaryarms.com/search?keywords=harris%20s%20brm%20hinged%20base%206%209in%20bipod%20notched%20legs"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=harris%20s%20brm%20hinged%20base%206%209in%20bipod%20notched%20legs",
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
        "url": "https://doubledhunting.com/shooting/firearm-accessories/rifle-bipods/precision-bipods/"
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
        "url": "https://www.primaryarms.com/search?keywords=magpul%20bipod%20for%20m%20lok%20black%20mag933%20blk"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=magpul%20bipod%20for%20m%20lok%20black%20mag933%20blk",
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
        "url": "https://www.primaryarms.com/search?keywords=aero%20precision%205%2056%20bolt%20carrier%20group%20no%20logo%20black%20nitride"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=aero%20precision%205%2056%20bolt%20carrier%20group%20no%20logo%20black%20nitride",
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
        "url": "https://www.primaryarms.com/search?keywords=bravo%20company%20mfg%20bolt%20carrier%20group%20mpi%20auto"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=bravo%20company%20mfg%20bolt%20carrier%20group%20mpi%20auto",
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
        "url": "https://ar15discounts.com/?s=microbest%20c158%20hpt%20mpi%205%2056%20bolt%20carrier%20group%20chrome&post_type=product"
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/?s=microbest%20c158%20hpt%20mpi%205%2056%20bolt%20carrier%20group%20chrome&post_type=product",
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
        "url": "https://www.primaryarms.com/search?keywords=daniel%20defense%20complete%20bolt%20carrier%20group%20556"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=daniel%20defense%20complete%20bolt%20carrier%20group%20556",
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
        "url": "https://www.primaryarms.com/search?keywords=sionics%20weapon%20systems%20np3%20coated%20bolt%20carrier%20group"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=sionics%20weapon%20systems%20np3%20coated%20bolt%20carrier%20group",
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
        "url": "https://www.primaryarms.com/search?keywords=sons%20of%20liberty%20gun%20works%20bolt%20carrier%20group%205%2056"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=sons%20of%20liberty%20gun%20works%20bolt%20carrier%20group%205%2056",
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
        "url": "https://palmettostatearmory.com/toolcraft-logo-d-carpenter-158-nitride-full-auto-bolt-carrier-group.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/toolcraft-logo-d-carpenter-158-nitride-full-auto-bolt-carrier-group.html",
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
        "url": "https://ar15discounts.com/?s=aero%20precision%20ar%2015%20enhanced%20carbine%20buffer%20kit%20w%20carbine%20buffer&post_type=product"
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/?s=aero%20precision%20ar%2015%20enhanced%20carbine%20buffer%20kit%20w%20carbine%20buffer&post_type=product",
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
        "url": "https://www.primaryarms.com/search?keywords=armaspec%20stealth%20ar%2015%20recoil%20spring%20carbine%203%203%20oz%20gen%204"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=armaspec%20stealth%20ar%2015%20recoil%20spring%20carbine%203%203%20oz%20gen%204",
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
        "url": "https://www.primaryarms.com/search?keywords=armaspec%20stealth%20ar%2015%20recoil%20spring%20h%203%208%20oz%20gen%204"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=armaspec%20stealth%20ar%2015%20recoil%20spring%20h%203%208%20oz%20gen%204",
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
        "url": "https://www.primaryarms.com/search?keywords=armaspec%20stealth%20ar%2015%20recoil%20spring%20h2%204%207%20oz%20gen%204"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=armaspec%20stealth%20ar%2015%20recoil%20spring%20h2%204%207%20oz%20gen%204",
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
        "url": "https://www.midwayusa.com/product/102597809"
      }
    ],
    "price": null,
    "bestRetailer": "MidwayUSA",
    "buyUrl": "https://www.midwayusa.com/product/102597809",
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
        "url": "https://www.primaryarms.com/search?keywords=geissele%20automatics%20super%2042%20braided%20wire%20buffer%20spring%20and%20buffer%20combo%20h1"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=geissele%20automatics%20super%2042%20braided%20wire%20buffer%20spring%20and%20buffer%20combo%20h1",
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
        "url": "https://www.primaryarms.com/search?keywords=geissele%20automatics%20super%2042%20braided%20wire%20buffer%20spring%20and%20buffer%20combo%20h2"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=geissele%20automatics%20super%2042%20braided%20wire%20buffer%20spring%20and%20buffer%20combo%20h2",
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
        "url": "https://www.primaryarms.com/search?keywords=jp%20silent%20captured%20spring%20for%20ar15%20gen%202%20heavy%20h2"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=jp%20silent%20captured%20spring%20for%20ar15%20gen%202%20heavy%20h2",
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
        "url": "https://www.primaryarms.com/search?keywords=jp%20silent%20captured%20spring%20for%20ar15%20gen%202"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=jp%20silent%20captured%20spring%20for%20ar15%20gen%202",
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
        "url": "https://www.primaryarms.com/search?keywords=sprinco%20m4%20ar15%20blue%20enhanced%20power%20carbine%20buffer%20spring"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=sprinco%20m4%20ar15%20blue%20enhanced%20power%20carbine%20buffer%20spring",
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
        "url": "https://www.primaryarms.com/search?keywords=expo%20arms%20h2%20carbine%20buffer%204%206%20oz"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=expo%20arms%20h2%20carbine%20buffer%204%206%20oz",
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
        "url": "https://www.primaryarms.com/search?keywords=vltor%20a5%20buffer%20a5h2%205%2033oz"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=vltor%20a5%20buffer%20a5h2%205%2033oz",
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
        "url": "https://www.primaryarms.com/search?keywords=aero%20precision%20a2%20rifle%20buffer%20tube"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=aero%20precision%20a2%20rifle%20buffer%20tube",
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
        "url": "https://ar15discounts.com/?s=aero%20precision%20ar%2015%20ar%2010%20enhanced%20carbine%20buffer%20tube&post_type=product"
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/?s=aero%20precision%20ar%2015%20ar%2010%20enhanced%20carbine%20buffer%20tube&post_type=product",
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
        "url": "https://www.primaryarms.com/search?keywords=bravo%20company%20mfg%20mk2%20receiver%20extension%20a5%20length"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=bravo%20company%20mfg%20mk2%20receiver%20extension%20a5%20length",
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
        "url": "https://www.primaryarms.com/search?keywords=bravo%20company%20mfg%20mil%20spec%20carbine%20stock%20hardware%20mounting%20kit%206%20position"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=bravo%20company%20mfg%20mil%20spec%20carbine%20stock%20hardware%20mounting%20kit%206%20position",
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
        "url": "https://www.primaryarms.com/search?keywords=geissele%20automatics%20premium%20mil%20spec%20buffer%20tube%20black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=geissele%20automatics%20premium%20mil%20spec%20buffer%20tube%20black",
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
        "url": "https://www.primaryarms.com/search?keywords=vltor%20re%20a5%20receiver%20extension%207%20position"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=vltor%20re%20a5%20receiver%20extension%207%20position",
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
        "url": "https://ar15discounts.com/?s=aero%20precision%20ar%2015%20breach%20ambidextrous%20charging%20handle&post_type=product"
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/?s=aero%20precision%20ar%2015%20breach%20ambidextrous%20charging%20handle&post_type=product",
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
        "url": "https://ar15discounts.com/?s=aero%20precision%20ar%2010%20breach%20ambi%20charging%20handle%20w%20large%20lever%20black%20kodiak%20brown&post_type=product"
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/?s=aero%20precision%20ar%2010%20breach%20ambi%20charging%20handle%20w%20large%20lever%20black%20kodiak%20brown&post_type=product",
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
        "url": "https://www.primaryarms.com/search?keywords=bravo%20company%20mfg%20mk2%20ambidextrous%20charging%20handle%20medium%20latch"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=bravo%20company%20mfg%20mk2%20ambidextrous%20charging%20handle%20medium%20latch",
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
        "url": "https://www.primaryarms.com/search?keywords=geissele%20automatics%20airborne%20charging%20handle%20black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=geissele%20automatics%20airborne%20charging%20handle%20black",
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
        "url": "https://www.primaryarms.com/search?keywords=pri%20m84%20gas%20buster%20charging%20handle%20combat%20latch"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=pri%20m84%20gas%20buster%20charging%20handle%20combat%20latch",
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
        "url": "https://www.primaryarms.com/search?keywords=radian%20raptor%20ambidextrous%20charging%20handle%20black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=radian%20raptor%20ambidextrous%20charging%20handle%20black",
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
        "url": "https://www.primaryarms.com/search?keywords=radian%20raptor%20sd%20ambidextrous%20charging%20handle%20black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=radian%20raptor%20sd%20ambidextrous%20charging%20handle%20black",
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
        "url": "https://www.primaryarms.com/search?keywords=otis%20technology%20msr%20ar%20cleaning%20kit%20223%205%2056mm"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=otis%20technology%20msr%20ar%20cleaning%20kit%20223%205%2056mm",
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
        "url": "https://www.primaryarms.com/search?keywords=aero%20precision%20625%20low%20profile%20gas%20block%20nitride"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=aero%20precision%20625%20low%20profile%20gas%20block%20nitride",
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
        "url": "https://ar15discounts.com/?s=aero%20precision%20750%20low%20profile%20gas%20block%20black%20nitride&post_type=product"
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/?s=aero%20precision%20750%20low%20profile%20gas%20block%20black%20nitride&post_type=product",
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
        "url": "https://www.primaryarms.com/search?keywords=bravo%20company%20mfg%20low%20profile%20gas%20block%20750"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=bravo%20company%20mfg%20low%20profile%20gas%20block%20750",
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
        "url": "https://www.primaryarms.com/search?keywords=geissele%20automatics%20super%20gas%20block%20750%20nitride"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=geissele%20automatics%20super%20gas%20block%20750%20nitride",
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
        "url": "https://www.riflespeed.com/RIFLESPEED-Gas-Controls-750_p_12.html"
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
        "url": "https://www.primaryarms.com/search?keywords=slr%20rifleworks%20sentry%207%20set%20screw%20adjustable%20gas%20block%20750%20melonite"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=slr%20rifleworks%20sentry%207%20set%20screw%20adjustable%20gas%20block%20750%20melonite",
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
        "url": "https://www.primaryarms.com/search?keywords=superlative%20arms%20625%20adjustable%20gas%20block%20solid%20melonite"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=superlative%20arms%20625%20adjustable%20gas%20block%20solid%20melonite",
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
        "url": "https://www.primaryarms.com/search?keywords=superlative%20arms%20bleed%20off%20adjustable%20gas%20block%20set%20screw%20750%20melonite"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=superlative%20arms%20bleed%20off%20adjustable%20gas%20block%20set%20screw%20750%20melonite",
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
        "url": "https://www.primaryarms.com/search?keywords=aero%20precision%20melonite%20gas%20tubes%20carbine"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=aero%20precision%20melonite%20gas%20tubes%20carbine",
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
        "url": "https://www.primaryarms.com/search?keywords=aero%20precision%20melonite%20gas%20tubes%20mid%20length"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=aero%20precision%20melonite%20gas%20tubes%20mid%20length",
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
        "url": "https://www.primaryarms.com/search?keywords=aero%20precision%20melonite%20gas%20tubes%20pistol"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=aero%20precision%20melonite%20gas%20tubes%20pistol",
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
        "url": "https://www.primaryarms.com/search?keywords=aero%20precision%20melonite%20gas%20tubes%20rifle"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=aero%20precision%20melonite%20gas%20tubes%20rifle",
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
        "url": "https://ar15discounts.com/?s=aero%20precision%20m4e1%20builder%20set%20w%209%20atlas%20s%20one%20m%20lok%20handguard%20anodized%20black&post_type=product"
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/?s=aero%20precision%20m4e1%20builder%20set%20w%209%20atlas%20s%20one%20m%20lok%20handguard%20anodized%20black&post_type=product",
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
        "url": "https://www.primaryarms.com/search?keywords=bravo%20company%20mfg%20mcmr%2010%20m%20lok%20handguard%20black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=bravo%20company%20mfg%20mcmr%2010%20m%20lok%20handguard%20black",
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
        "url": "https://www.primaryarms.com/search?keywords=bravo%20company%20mfg%20mcmr%2013%20m%20lok%20handguard%20black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=bravo%20company%20mfg%20mcmr%2013%20m%20lok%20handguard%20black",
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
        "url": "https://www.primaryarms.com/search?keywords=bravo%20company%20mfg%20mcmr%2015%20m%20lok%20handguard%20black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=bravo%20company%20mfg%20mcmr%2015%20m%20lok%20handguard%20black",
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
        "url": "https://www.primaryarms.com/search?keywords=daniel%20defense%20ris%20iii%2012%205%20m%20lok%20rail%20black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=daniel%20defense%20ris%20iii%2012%205%20m%20lok%20rail%20black",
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
        "url": "https://www.primaryarms.com/search?keywords=geissele%20automatics%20super%20modular%20rail%20mk16%20m%20lok%2013%205%20black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=geissele%20automatics%20super%20modular%20rail%20mk16%20m%20lok%2013%205%20black",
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
        "url": "https://www.primaryarms.com/search?keywords=midwest%20industries%20combat%20rail%20m%20lok%20handguard%2014in"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=midwest%20industries%20combat%20rail%20m%20lok%20handguard%2014in",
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
        "url": "https://www.primaryarms.com/search?keywords=midwest%20industries%20combat%20rail%20m%20lok%20handguard%209%2025in"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=midwest%20industries%20combat%20rail%20m%20lok%20handguard%209%2025in",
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
        "url": "https://www.primaryarms.com/search?keywords=magpul%20mbus%203%20front%20rear%20sight%20set%20black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=magpul%20mbus%203%20front%20rear%20sight%20set%20black",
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
        "url": "https://www.primaryarms.com/search?keywords=magpul%20mbus%20pro%20front%20rear%20sight%20set%20black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=magpul%20mbus%20pro%20front%20rear%20sight%20set%20black",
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
        "url": "https://www.primaryarms.com/search?keywords=midwest%20industries%20combat%20rifle%20sight%20set"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=midwest%20industries%20combat%20rifle%20sight%20set",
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
        "url": "https://www.primaryarms.com/search?keywords=aero%20precision%20ar15%20lpk%20minus%20fcg%20trigger%20guard%20pistol%20grip"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=aero%20precision%20ar15%20lpk%20minus%20fcg%20trigger%20guard%20pistol%20grip",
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
        "url": "https://www.primaryarms.com/search?keywords=geissele%20automatics%20ultra%20duty%20lower%20parts%20kit%20black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=geissele%20automatics%20ultra%20duty%20lower%20parts%20kit%20black",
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
        "url": "https://www.primaryarms.com/search?keywords=radian%20weapons%20ar15%20lower%20parts%20kit%20without%20trigger%20or%20grip"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=radian%20weapons%20ar15%20lower%20parts%20kit%20without%20trigger%20or%20grip",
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
        "url": "https://ar15discounts.com/?s=aero%20precision%20ar%2015%20stripped%20lower%20receiver&post_type=product"
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/?s=aero%20precision%20ar%2015%20stripped%20lower%20receiver&post_type=product",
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
        "url": "https://www.primaryarms.com/search?keywords=sons%20of%20liberty%20gun%20works%20blaster%20guts%20lpk%20no%20fcg%20grip"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=sons%20of%20liberty%20gun%20works%20blaster%20guts%20lpk%20no%20fcg%20grip",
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
        "url": "https://www.primaryarms.com/search?keywords=cmmg%20ar15%20lower%20parts%20kit%20no%20grip%20fcg"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=cmmg%20ar15%20lower%20parts%20kit%20no%20grip%20fcg",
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
        "url": "https://ar15discounts.com/?s=aero%20precision%20ar%2015%20moe%20sl%20lower%20parts%20kit%20minus%20fcg&post_type=product"
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/?s=aero%20precision%20ar%2015%20moe%20sl%20lower%20parts%20kit%20minus%20fcg&post_type=product",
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
        "url": "https://ar15discounts.com/?s=aero%20precision%20m4e1%20stripped%20lower%20receiver&post_type=product"
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/?s=aero%20precision%20m4e1%20stripped%20lower%20receiver&post_type=product",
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
        "url": "https://palmettostatearmory.com/psa-ar15-complete-moe-ept-stealth-lower-black.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/psa-ar15-complete-moe-ept-stealth-lower-black.html",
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
        "url": "https://palmettostatearmory.com/psa-stealth-lower.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/psa-stealth-lower.html",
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
        "url": "https://www.primaryarms.com/search?keywords=bravo%20company%20mfg%20lower%20receiver%20group%20w%20mod%200%20stock%20black%20cosmetic%20blem"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=bravo%20company%20mfg%20lower%20receiver%20group%20w%20mod%200%20stock%20black%20cosmetic%20blem",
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
        "url": "https://www.primaryarms.com/search?keywords=geissele%20automatics%20super%20duty%20stripped%20ar15%20lower%20receiver%20black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=geissele%20automatics%20super%20duty%20stripped%20ar15%20lower%20receiver%20black",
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
        "url": "https://www.primaryarms.com/search?keywords=radian%20weapons%20ax556%20lower%20receiver%20black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=radian%20weapons%20ax556%20lower%20receiver%20black",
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
        "url": "https://www.primaryarms.com/search?keywords=magpul%20pmag%2030%20ar%20m4%20gen%20m2%20moe%205%2056%20magazine%20black%20mag571%20blk"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=magpul%20pmag%2030%20ar%20m4%20gen%20m2%20moe%205%2056%20magazine%20black%20mag571%20blk",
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
        "url": "https://www.primaryarms.com/search?keywords=lancer%20systems%20l5awm%2030%20round%205%2056%20magazine%20translucent%20smoke"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=lancer%20systems%20l5awm%2030%20round%205%2056%20magazine%20translucent%20smoke",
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
        "url": "https://magpul.com/pmag-30-ar-m4-gen-m3.html"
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
        "url": "https://www.primaryarms.com/search?keywords=aero%20precision%20a2%20birdcage%20flash%20hider%20308"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=aero%20precision%20a2%20birdcage%20flash%20hider%20308",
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
        "url": "https://www.primaryarms.com/search?keywords=dead%20air%20armament%20keymount%20nox%20muzzle%20device%201%202x28"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=dead%20air%20armament%20keymount%20nox%20muzzle%20device%201%202x28",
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
        "url": "https://www.primaryarms.com/search?keywords=aero%20precision%20a2%20birdcage%20flash%20hider%20556"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=aero%20precision%20a2%20birdcage%20flash%20hider%20556",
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
        "url": "https://ar15discounts.com/?s=c%20products%20defense%20duramag%205%2056%2030%20round%20aluminum%20magazine%20red&post_type=product"
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/?s=c%20products%20defense%20duramag%205%2056%2030%20round%20aluminum%20magazine%20red&post_type=product",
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
        "url": "https://www.primaryarms.com/search?keywords=q%20cherry%20bomb%20muzzle%20brake%205%208x24"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=q%20cherry%20bomb%20muzzle%20brake%205%208x24",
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
        "url": "https://www.brownells.com/gun-parts/rifle-parts/rifle-muzzle-devices/ar-15-socom-3-prong-flash-hider-2235.56/"
      }
    ],
    "price": null,
    "bestRetailer": "Brownells",
    "buyUrl": "https://www.brownells.com/gun-parts/rifle-parts/rifle-muzzle-devices/ar-15-socom-3-prong-flash-hider-2235.56/",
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
        "url": "https://www.primaryarms.com/search?keywords=rearden%20manufacturing%20r2s%20flash%20hider%201%202x28%20nitride"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=rearden%20manufacturing%20r2s%20flash%20hider%201%202x28%20nitride",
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
        "url": "https://www.primaryarms.com/search?keywords=surefire%20warcomp%20flash%20hider%20suppressor%20adapter%20556%201%202x28"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=surefire%20warcomp%20flash%20hider%20suppressor%20adapter%20556%201%202x28",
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
        "url": "https://www.primaryarms.com/search?keywords=eotech%20exps2%200%20holographic%20weapon%20sight%20black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=eotech%20exps2%200%20holographic%20weapon%20sight%20black",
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
        "url": "https://www.primaryarms.com/search?keywords=holosun%20hs510c%20open%20reflex%20circle%20dot%20sight%20red"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=holosun%20hs510c%20open%20reflex%20circle%20dot%20sight%20red",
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
        "url": "https://www.primaryarms.com/search?keywords=primary%20arms%20compact%20plxc%201%208x24%20ffp%20rifle%20scope%20illuminated%20acss%20raptor%20m8%20556%20308%20reticle"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=primary%20arms%20compact%20plxc%201%208x24%20ffp%20rifle%20scope%20illuminated%20acss%20raptor%20m8%20556%20308%20reticle",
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
        "url": "https://www.primaryarms.com/search?keywords=sig%20sauer%20romeo5%201x20mm%20compact%20red%20dot%20sight%202%20moa%20dot"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=sig%20sauer%20romeo5%201x20mm%20compact%20red%20dot%20sight%202%20moa%20dot",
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
        "url": "https://ar15discounts.com/?s=anderson%20manufacturing%20am%2015%20stripped%20lower%20receiver%20open%20223%20markings&post_type=product"
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/?s=anderson%20manufacturing%20am%2015%20stripped%20lower%20receiver%20open%20223%20markings&post_type=product",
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
        "url": "https://www.primaryarms.com/search?keywords=aero%20precision%20ultralight%2030mm%20scope%20mount%20extended%20anodized%20black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=aero%20precision%20ultralight%2030mm%20scope%20mount%20extended%20anodized%20black",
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
        "url": "https://www.primaryarms.com/search?keywords=vortex%20optics%20venom%201%206x24%20sfp%20rifle%20scope%20illuminated%20ar%20bdc3%20reticle"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=vortex%20optics%20venom%201%206x24%20sfp%20rifle%20scope%20illuminated%20ar%20bdc3%20reticle",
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
        "url": "https://www.primaryarms.com/search?keywords=american%20defense%20ad%20recon%2030mm%20scope%20mount%20standard%20lever"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=american%20defense%20ad%20recon%2030mm%20scope%20mount%20standard%20lever",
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
        "url": "https://www.primaryarms.com/search?keywords=badger%20ordnance%20condition%20one%20modular%20mount%2030mm%201%2070%20black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=badger%20ordnance%20condition%20one%20modular%20mount%2030mm%201%2070%20black",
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
        "url": "https://www.primaryarms.com/search?keywords=bravo%20company%20mfg%20gunfighter%20grip%20mod%203%20black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=bravo%20company%20mfg%20gunfighter%20grip%20mod%203%20black",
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
        "url": "https://www.primaryarms.com/search?keywords=primary%20arms%20slx%201%206x24mm%20sfp%20rifle%20scope%20gen%204%20illuminated%20acss%20nova%20fiber%20wire%20reticle"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=primary%20arms%20slx%201%206x24mm%20sfp%20rifle%20scope%20gen%204%20illuminated%20acss%20nova%20fiber%20wire%20reticle",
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
        "url": "https://ar15discounts.com/?s=nbs%2014%205%2016%20overall%20mid%20length%205%2056%20nato%2017%20complete%20upper%20w%20fsb%20and%20pinned%20vg6%20precision%20epsilon%20muzzle%20brake&post_type=product"
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/?s=nbs%2014%205%2016%20overall%20mid%20length%205%2056%20nato%2017%20complete%20upper%20w%20fsb%20and%20pinned%20vg6%20precision%20epsilon%20muzzle%20brake&post_type=product",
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
        "url": "https://www.primaryarms.com/search?keywords=b5%20systems%20type%2023%20p%20grip%20black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=b5%20systems%20type%2023%20p%20grip%20black",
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
        "url": "https://www.primaryarms.com/search?keywords=daniel%20defense%20pistol%20grip%20black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=daniel%20defense%20pistol%20grip%20black",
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
        "url": "https://www.primaryarms.com/search?keywords=magpul%20moe%20grip%20ar15%20m4%20black%20mag415%20blk"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=magpul%20moe%20grip%20ar15%20m4%20black%20mag415%20blk",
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
        "url": "https://www.primaryarms.com/search?keywords=magpul%20moe%20k2%20plus%20grip%20ar15%20m4%20black%20mag532%20blk"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=magpul%20moe%20k2%20plus%20grip%20ar15%20m4%20black%20mag532%20blk",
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
        "url": "https://www.primaryarms.com/search?keywords=bravo%20company%20mfg%20kinesthetic%20angled%20grip%20m%20lok%20black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=bravo%20company%20mfg%20kinesthetic%20angled%20grip%20m%20lok%20black",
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
        "url": "https://www.primaryarms.com/search?keywords=arisaka%20defense%20indexer%20m%20lok%20black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=arisaka%20defense%20indexer%20m%20lok%20black",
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
        "url": "https://www.primaryarms.com/search?keywords=magpul%20m%20lok%20rail%20covers%20type%202%20black%20mag603%20blk"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=magpul%20m%20lok%20rail%20covers%20type%202%20black%20mag603%20blk",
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
        "url": "https://www.primaryarms.com/search?keywords=ferro%20concepts%20the%20slingster%20ranger%20green"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=ferro%20concepts%20the%20slingster%20ranger%20green",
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
        "url": "https://www.primaryarms.com/search?keywords=magpul%20ms4%20dual%20qd%20sling%20gen%202%20black%20mag518%20blk"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=magpul%20ms4%20dual%20qd%20sling%20gen%202%20black%20mag518%20blk",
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
        "url": "https://blueforcegear.com/vickers-sling"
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
        "url": "https://www.sportridge.com/product-page/1-2-point-rifle-sling-qd"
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
        "url": "https://www.primaryarms.com/search?keywords=bravo%20company%20mfg%20heavy%20duty%20quick%20detach%20sling%20swivel"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=bravo%20company%20mfg%20heavy%20duty%20quick%20detach%20sling%20swivel",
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
        "url": "https://www.primaryarms.com/search?keywords=bravo%20company%20mfg%20qd%20end%20plate"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=bravo%20company%20mfg%20qd%20end%20plate",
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
        "url": "https://www.sportridge.com/shop"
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
        "url": "https://www.brownells.com/gun-parts/rifle-parts/rifle-stocks-parts/ar-15-bravo-stock-collapsible-mil-spec/"
      }
    ],
    "price": null,
    "bestRetailer": "Brownells",
    "buyUrl": "https://www.brownells.com/gun-parts/rifle-parts/rifle-stocks-parts/ar-15-bravo-stock-collapsible-mil-spec/",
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
        "url": "https://www.lockedloaded.com/tacshield-sport-ridge-2-point-rifle-sling-1-wide-hk-snap-hooks-coyote-brown"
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
        "url": "https://drivenarmsco.com/product/vertical-crossover-grip-vcg/"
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
        "url": "https://www.primaryarms.com/search?keywords=b5%20systems%20enhanced%20sopmod%20stock%20mil%20spec%20black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=b5%20systems%20enhanced%20sopmod%20stock%20mil%20spec%20black",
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
        "url": "https://www.primaryarms.com/search?keywords=magpul%20m%20lok%20qd%20sling%20mount%20mag606"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=magpul%20m%20lok%20qd%20sling%20mount%20mag606",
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
        "url": "https://www.primaryarms.com/search?keywords=bravo%20company%20mfg%20gunfighter%20stock%20mod%200%20black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=bravo%20company%20mfg%20gunfighter%20stock%20mod%200%20black",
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
        "url": "https://www.primaryarms.com/search?keywords=magpul%20moe%20sl%20k%20carbine%20stock%20mil%20spec%20black%20mag626%20blk"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=magpul%20moe%20sl%20k%20carbine%20stock%20mil%20spec%20black%20mag626%20blk",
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
        "url": "https://www.primaryarms.com/search?keywords=magpul%20ctr%20carbine%20stock%20mil%20spec%20black%20mag310%20blk"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=magpul%20ctr%20carbine%20stock%20mil%20spec%20black%20mag310%20blk",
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
        "url": "https://www.primaryarms.com/search?keywords=magpul%20moe%20rifle%20stock%20black%20mag404%20blk"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=magpul%20moe%20rifle%20stock%20black%20mag404%20blk",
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
        "url": "https://www.primaryarms.com/search?keywords=sb%20tactical%20sba3%20pistol%20stabilizing%20brace%20black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=sb%20tactical%20sba3%20pistol%20stabilizing%20brace%20black",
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
        "url": "https://www.silencershop.com/q-trash-panda-2.html"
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
        "url": "https://www.silencershop.com/dead-air-sandman-s.html"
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
        "url": "https://www.silencershop.com/otter-creek-labs-polonium.html"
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
        "url": "https://www.silencershop.com/huxwrx-flow-556k.html"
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
        "url": "https://www.primaryarms.com/search?keywords=dead%20air%20armament%20keymo%20adapter%20for%20omega%20hub"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=dead%20air%20armament%20keymo%20adapter%20for%20omega%20hub",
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
        "url": "https://www.primaryarms.com/search?keywords=rearden%20manufacturing%20atlas%20suppressor%20mount%20nitride"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=rearden%20manufacturing%20atlas%20suppressor%20mount%20nitride",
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
        "url": "https://www.primaryarms.com/search?keywords=rearden%20manufacturing%20direct%20thread%20mount%201%202x28%20nitride"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=rearden%20manufacturing%20direct%20thread%20mount%201%202x28%20nitride",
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
        "url": "https://www.primaryarms.com/search?keywords=yhm%20phantom%20qd%20adapter%20for%20turbo%20k%20resonator%20k"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=yhm%20phantom%20qd%20adapter%20for%20turbo%20k%20resonator%20k",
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
        "url": "https://www.primaryarms.com/search?keywords=alg%20defense%20advanced%20combat%20trigger%20act"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=alg%20defense%20advanced%20combat%20trigger%20act",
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
        "url": "https://www.primaryarms.com/search?keywords=bravo%20company%20mfg%20pnt%20trigger%20assembly%20ar15"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=bravo%20company%20mfg%20pnt%20trigger%20assembly%20ar15",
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
        "url": "https://www.primaryarms.com/search?keywords=cmc%20triggers%20ar%2015%20ar%2010%20drop%20in%20single%20stage%203%205lb%20flat%20trigger"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=cmc%20triggers%20ar%2015%20ar%2010%20drop%20in%20single%20stage%203%205lb%20flat%20trigger",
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
        "url": "https://www.primaryarms.com/search?keywords=franklin%20armory%20bfsiii%20ar%20c1%20binary%20firing%20system%20trigger%20curved"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=franklin%20armory%20bfsiii%20ar%20c1%20binary%20firing%20system%20trigger%20curved",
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
        "url": "https://www.silencershop.com/surefire-socom556-rc2-1.html"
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
        "url": "https://www.primaryarms.com/search?keywords=geissele%20automatics%20super%20dynamic%203%20gun%20sd3g%20trigger"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=geissele%20automatics%20super%20dynamic%203%20gun%20sd3g%20trigger",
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
        "url": "https://www.silencershop.com/yhm-turbo-t3.html"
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
        "url": "https://www.primaryarms.com/search?keywords=aero%20precision%20ar15%20stripped%20upper%20receiver%20anodized%20black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=aero%20precision%20ar15%20stripped%20upper%20receiver%20anodized%20black",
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
        "url": "https://www.brownells.com/gun-parts/rifle-parts/rifle-receivers-parts/ar-15-m4e1-threaded-assembled-upper-receiver/"
      }
    ],
    "price": null,
    "bestRetailer": "Brownells",
    "buyUrl": "https://www.brownells.com/gun-parts/rifle-parts/rifle-receivers-parts/ar-15-m4e1-threaded-assembled-upper-receiver/",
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
        "url": "https://palmettostatearmory.com/bcm-mk-2-laser-engraved-ar-15-upper-receiver-black-bcm-4-ur-mk2-upper-assby-flatt.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/bcm-mk-2-laser-engraved-ar-15-upper-receiver-black-bcm-4-ur-mk2-upper-assby-flatt.html",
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
        "url": "https://www.primaryarms.com/search?keywords=geissele%20automatics%20super%20semi%20automatic%20enhanced%20ssa%20e%20two%20stage%20ar%2015%20trigger.154in"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=geissele%20automatics%20super%20semi%20automatic%20enhanced%20ssa%20e%20two%20stage%20ar%2015%20trigger.154in",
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
        "url": "https://www.primaryarms.com/search?keywords=larue%20tactical%20mbt%202s%20ar%2015%20trigger%20straight%20bow"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=larue%20tactical%20mbt%202s%20ar%2015%20trigger%20straight%20bow",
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
        "url": "https://palmettostatearmory.com/psa-ar15-stripped-upper-receiver.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/psa-ar15-stripped-upper-receiver.html",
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
        "url": "https://www.primaryarms.com/search?keywords=geissele%20automatics%20super%20duty%20stripped%20ar15%20upper%20receiver%20black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=geissele%20automatics%20super%20duty%20stripped%20ar15%20upper%20receiver%20black",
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
        "url": "https://ar15discounts.com/?s=aero%20precision%20ar%2015%20assembled%20upper%20receiver%20burnt%20bronze&post_type=product"
      }
    ],
    "price": null,
    "bestRetailer": "ar15discounts",
    "buyUrl": "https://ar15discounts.com/?s=aero%20precision%20ar%2015%20assembled%20upper%20receiver%20burnt%20bronze&post_type=product",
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
        "url": "https://bravocompanyusa.com/bcm-m4-upper-receiver-assembly-w-laser-t-markings/"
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
        "url": "https://www.primaryarms.com/search?keywords=sons%20of%20liberty%20gun%20works%20stripped%20ar15%20upper%20receiver"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=sons%20of%20liberty%20gun%20works%20stripped%20ar15%20upper%20receiver",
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
        "url": "https://www.primaryarms.com/search?keywords=cloud%20defensive%20rein%203%200%20weapon%20light%20kit%20black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=cloud%20defensive%20rein%203%200%20weapon%20light%20kit%20black",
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
        "url": "https://palmettostatearmory.com/psa-a2-front-sight-post-gas-block.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/psa-a2-front-sight-post-gas-block.html",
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
        "url": "https://arisakadefense.com/600-series-light/"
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
        "url": "https://www.brownells.com/gun-parts/rifle-parts/rifle-gas-tubes-parts/ar-15-m16-gas-tube/"
      }
    ],
    "price": null,
    "bestRetailer": "Brownells",
    "buyUrl": "https://www.brownells.com/gun-parts/rifle-parts/rifle-gas-tubes-parts/ar-15-m16-gas-tube/",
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
        "url": "https://www.primaryarms.com/search?keywords=aero%20precision%20ar15%20low%20profile%20gas%20block"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=aero%20precision%20ar15%20low%20profile%20gas%20block",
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
        "url": "https://www.brownells.com/gun-parts/rifle-parts/rifle-gas-tubes-parts/ar-15-m16-gas-tube/"
      }
    ],
    "price": null,
    "bestRetailer": "Brownells",
    "buyUrl": "https://www.brownells.com/gun-parts/rifle-parts/rifle-gas-tubes-parts/ar-15-m16-gas-tube/",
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
        "url": "https://palmettostatearmory.com/psa-a2-birdcage-flash-hider-1-2-28.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/psa-a2-birdcage-flash-hider-1-2-28.html",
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
        "url": "https://www.primaryarms.com/search?keywords=surefire%20m640dft%20pro%20dual%20fuel%20turbo%20scout%20light%20pro%20black"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=surefire%20m640dft%20pro%20dual%20fuel%20turbo%20scout%20light%20pro%20black",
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
        "url": "https://www.primaryarms.com/search?keywords=streamlight%20protac%20rail%20mount%20hl%20x%201000%20lumen%20weapon%20light%20tapeswitch"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=streamlight%20protac%20rail%20mount%20hl%20x%201000%20lumen%20weapon%20light%20tapeswitch",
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
        "url": "https://www.primaryarms.com/search?keywords=aero%20precision%20ar15%20mid%20length%20gas%20tube"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=aero%20precision%20ar15%20mid%20length%20gas%20tube",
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
        "url": "https://www.brownells.com/gun-parts/rifle-parts/rifle-receiver-extensions/ar-15-m16-carbine-receiver-extension/"
      }
    ],
    "price": null,
    "bestRetailer": "Brownells",
    "buyUrl": "https://www.brownells.com/gun-parts/rifle-parts/rifle-receiver-extensions/ar-15-m16-carbine-receiver-extension/",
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
        "url": "https://www.primaryarms.com/search?keywords=toolcraft%20556%20mpi%20bolt%20carrier%20group"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=toolcraft%20556%20mpi%20bolt%20carrier%20group",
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
        "url": "https://www.primaryarms.com/search?keywords=aero%20precision%20ar15%20charging%20handle"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=aero%20precision%20ar15%20charging%20handle",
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
        "url": "https://www.primaryarms.com/search?keywords=aero%20precision%20ar15%20lower%20parts%20kit%20minus%20fcg%20grip"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=aero%20precision%20ar15%20lower%20parts%20kit%20minus%20fcg%20grip",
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
        "url": "https://www.primaryarms.com/search?keywords=aero%20precision%20ar15%20carbine%20buffer%20kit"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=aero%20precision%20ar15%20carbine%20buffer%20kit",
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
        "url": "https://www.brownells.com/gun-parts/rifle-parts/rifle-recoil-springs-buffers/ar-15-h2-buffer/"
      }
    ],
    "price": null,
    "bestRetailer": "Brownells",
    "buyUrl": "https://www.brownells.com/gun-parts/rifle-parts/rifle-recoil-springs-buffers/ar-15-h2-buffer/",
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
        "url": "https://www.primaryarms.com/search?keywords=magpul%20mbus%20gen%202%20rear%20sight"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=magpul%20mbus%20gen%202%20rear%20sight",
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
        "url": "https://www.primaryarms.com/search?keywords=aero%20precision%20h%20buffer%20kit"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=aero%20precision%20h%20buffer%20kit",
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
        "url": "https://www.primaryarms.com/search?keywords=bcm%20recce%2016%20mcmr%20556%20nato%2016%20ar%2015%20rifle%201x%2030rd%20mag"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=bcm%20recce%2016%20mcmr%20556%20nato%2016%20ar%2015%20rifle%201x%2030rd%20mag",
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
        "url": "https://www.primaryarms.com/search?keywords=bcm%20recce%2016%20mcmr%20556%20nato%2016%20ar%2015%20rifle%201x%2030rd%20mag"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=bcm%20recce%2016%20mcmr%20556%20nato%2016%20ar%2015%20rifle%201x%2030rd%20mag",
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
        "url": "https://www.primaryarms.com/search?keywords=bcm%20recce%2016%20mcmr%20556%20nato%2016%20ar%2015%20rifle%201x%2030rd%20mag"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=bcm%20recce%2016%20mcmr%20556%20nato%2016%20ar%2015%20rifle%201x%2030rd%20mag",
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
        "url": "https://www.primaryarms.com/search?keywords=bcm%20recce%2016%20mcmr%20556%20nato%2016%20ar%2015%20rifle%201x%2030rd%20mag"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=bcm%20recce%2016%20mcmr%20556%20nato%2016%20ar%2015%20rifle%201x%2030rd%20mag",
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
        "url": "https://www.primaryarms.com/search?keywords=bcm%20recce%2016%20mcmr%20556%20nato%2016%20ar%2015%20rifle%201x%2030rd%20mag"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=bcm%20recce%2016%20mcmr%20556%20nato%2016%20ar%2015%20rifle%201x%2030rd%20mag",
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
        "url": "https://www.primaryarms.com/search?keywords=bcm%20recce%2016%20mcmr%20556%20nato%2016%20ar%2015%20rifle%201x%2030rd%20mag"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=bcm%20recce%2016%20mcmr%20556%20nato%2016%20ar%2015%20rifle%201x%2030rd%20mag",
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
        "url": "https://www.primaryarms.com/search?keywords=bcm%20recce%2016%20mcmr%20556%20nato%2016%20ar%2015%20rifle%201x%2030rd%20mag"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=bcm%20recce%2016%20mcmr%20556%20nato%2016%20ar%2015%20rifle%201x%2030rd%20mag",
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
        "url": "https://www.primaryarms.com/search?keywords=bcm%20recce%2016%20mcmr%20556%20nato%2016%20ar%2015%20rifle%201x%2030rd%20mag"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=bcm%20recce%2016%20mcmr%20556%20nato%2016%20ar%2015%20rifle%201x%2030rd%20mag",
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
        "url": "https://www.primaryarms.com/search?keywords=bcm%20recce%2014%20mcmr%20556%20nato%20145%20ar15%20rifle%201x%2030rd%20mag"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=bcm%20recce%2014%20mcmr%20556%20nato%20145%20ar15%20rifle%201x%2030rd%20mag",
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
        "url": "https://www.primaryarms.com/search?keywords=bcm%20recce%2016%20mcmr%20556%20nato%2016%20ar%2015%20rifle%201x%2030rd%20mag"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=bcm%20recce%2016%20mcmr%20556%20nato%2016%20ar%2015%20rifle%201x%2030rd%20mag",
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
        "url": "https://www.primaryarms.com/search?keywords=bcm%20recce%2014%20mcmr%20556%20nato%20145%20ar15%20rifle%201x%2030rd%20mag"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=bcm%20recce%2014%20mcmr%20556%20nato%20145%20ar15%20rifle%201x%2030rd%20mag",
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
        "url": "https://www.primaryarms.com/search?keywords=bcm%20recce%2014%20mcmr%20556%20nato%20145%20ar15%20rifle%201x%2030rd%20mag"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=bcm%20recce%2014%20mcmr%20556%20nato%20145%20ar15%20rifle%201x%2030rd%20mag",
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
        "url": "https://www.primaryarms.com/search?keywords=bcm%20recce%2014%20mcmr%20556%20nato%20145%20ar15%20rifle%201x%2030rd%20mag"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=bcm%20recce%2014%20mcmr%20556%20nato%20145%20ar15%20rifle%201x%2030rd%20mag",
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
        "url": "https://www.primaryarms.com/search?keywords=bcm%20recce%2014%20mcmr%20556%20nato%20145%20ar15%20rifle%201x%2030rd%20mag"
      }
    ],
    "price": null,
    "bestRetailer": "Primary Arms",
    "buyUrl": "https://www.primaryarms.com/search?keywords=bcm%20recce%2014%20mcmr%20556%20nato%20145%20ar15%20rifle%201x%2030rd%20mag",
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
        "url": "https://bravocompanyusa.com/bcm-pnt-trigger-assembly-ar15/"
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
        "url": "https://ruger.com/errorPages/404.html"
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
        "url": "https://ruger.com/errorPages/404.html"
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
        "url": "https://ruger.com/errorPages/404.html"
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
        "url": "https://ruger.com/errorPages/404.html"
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
        "url": "https://ruger.com/errorPages/404.html"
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
        "url": "https://ruger.com/errorPages/404.html"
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
        "url": "https://ruger.com/errorPages/404.html"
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
        "url": "https://ruger.com/errorPages/404.html"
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
        "url": "https://ruger.com/errorPages/404.html"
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
        "url": "https://ruger.com/errorPages/404.html"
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
        "url": "https://ruger.com/errorPages/404.html"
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
        "url": "https://ruger.com/errorPages/404.html"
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
        "url": "https://ruger.com/errorPages/404.html"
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
        "url": "https://ruger.com/errorPages/404.html"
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
        "url": "https://ruger.com/errorPages/404.html"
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
        "url": "https://ruger.com/errorPages/404.html"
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
        "url": "https://palmettostatearmory.com/psa-pa-15-16-nitride-m4-carbine-5-56-nato-classic-rifle.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/psa-pa-15-16-nitride-m4-carbine-5-56-nato-classic-rifle.html",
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
        "url": "https://palmettostatearmory.com/psa-pa-15-16-nitride-m4-carbine-5-56-nato-classic-rifle.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/psa-pa-15-16-nitride-m4-carbine-5-56-nato-classic-rifle.html",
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
        "url": "https://palmettostatearmory.com/psa-pa-15-16-nitride-m4-carbine-5-56-nato-classic-rifle.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/psa-pa-15-16-nitride-m4-carbine-5-56-nato-classic-rifle.html",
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
        "url": "https://palmettostatearmory.com/psa-pa-15-16-nitride-m4-carbine-5-56-nato-classic-rifle.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/psa-pa-15-16-nitride-m4-carbine-5-56-nato-classic-rifle.html",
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
        "url": "https://palmettostatearmory.com/psa-pa-15-16-nitride-m4-carbine-5-56-nato-classic-rifle.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/psa-pa-15-16-nitride-m4-carbine-5-56-nato-classic-rifle.html",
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
        "url": "https://palmettostatearmory.com/psa-pa-15-16-nitride-m4-carbine-5-56-nato-classic-rifle.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/psa-pa-15-16-nitride-m4-carbine-5-56-nato-classic-rifle.html",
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
        "url": "https://palmettostatearmory.com/psa-pa-15-16-nitride-m4-carbine-5-56-nato-classic-rifle.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/psa-pa-15-16-nitride-m4-carbine-5-56-nato-classic-rifle.html",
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
        "url": "https://palmettostatearmory.com/psa-pa-15-16-mid-length-5-56-nato-1-7-nitride-moe-ept-rifle.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/psa-pa-15-16-mid-length-5-56-nato-1-7-nitride-moe-ept-rifle.html",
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
        "url": "https://palmettostatearmory.com/psa-pa-15-16-mid-length-5-56-nato-1-7-nitride-moe-ept-rifle.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/psa-pa-15-16-mid-length-5-56-nato-1-7-nitride-moe-ept-rifle.html",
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
        "url": "https://palmettostatearmory.com/psa-pa-15-16-mid-length-5-56-nato-1-7-nitride-moe-ept-rifle.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/psa-pa-15-16-mid-length-5-56-nato-1-7-nitride-moe-ept-rifle.html",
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
        "url": "https://palmettostatearmory.com/psa-pa-15-16-mid-length-5-56-nato-1-7-nitride-moe-ept-rifle.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/psa-pa-15-16-mid-length-5-56-nato-1-7-nitride-moe-ept-rifle.html",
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
        "url": "https://palmettostatearmory.com/psa-pa-15-16-mid-length-5-56-nato-1-7-nitride-moe-ept-rifle.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/psa-pa-15-16-mid-length-5-56-nato-1-7-nitride-moe-ept-rifle.html",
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
        "url": "https://palmettostatearmory.com/psa-pa-15-16-mid-length-5-56-nato-1-7-nitride-moe-ept-rifle.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/psa-pa-15-16-mid-length-5-56-nato-1-7-nitride-moe-ept-rifle.html",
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
        "url": "https://palmettostatearmory.com/psa-pa-15-16-mid-length-5-56-nato-1-7-nitride-moe-ept-rifle.html"
      }
    ],
    "price": null,
    "bestRetailer": "PSA",
    "buyUrl": "https://palmettostatearmory.com/psa-pa-15-16-mid-length-5-56-nato-1-7-nitride-moe-ept-rifle.html",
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
        "url": "https://www.colt.com/detail-page/msr/?attribute_pa_variant=carbine-cr6920"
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
        "url": "https://www.colt.com/detail-page/msr/?attribute_pa_variant=carbine-cr6920"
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
        "url": "https://www.colt.com/detail-page/msr/?attribute_pa_variant=carbine-cr6920"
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
        "url": "https://www.colt.com/detail-page/msr/?attribute_pa_variant=carbine-cr6920"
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
        "url": "https://www.colt.com/detail-page/msr/?attribute_pa_variant=carbine-cr6920"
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
        "url": "https://www.colt.com/detail-page/msr/?attribute_pa_variant=carbine-cr6920"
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
        "url": "https://www.colt.com/detail-page/msr/?attribute_pa_variant=carbine-cr6920"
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
        "url": "https://iwi.us/firearms/zion-15/rifle-5-56-nato/"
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
        "url": "https://iwi.us/firearms/zion-15/rifle-5-56-nato/"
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
        "url": "https://iwi.us/firearms/zion-15/rifle-5-56-nato/"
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
        "url": "https://iwi.us/firearms/zion-15/rifle-5-56-nato/"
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
        "url": "https://iwi.us/firearms/zion-15/rifle-5-56-nato/"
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
        "url": "https://iwi.us/firearms/zion-15/rifle-5-56-nato/"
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
        "url": "https://iwi.us/firearms/zion-15/rifle-5-56-nato/"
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
        "url": "https://fnamerica.com/products/fn-15-series/fn-15-srp-g2/"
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
        "url": "https://fnamerica.com/products/fn-15-series/fn-15-srp-g2/"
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
        "url": "https://fnamerica.com/products/fn-15-series/fn-15-srp-g2/"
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
        "url": "https://fnamerica.com/products/fn-15-series/fn-15-srp-g2/"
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
        "url": "https://fnamerica.com/products/fn-15-series/fn-15-srp-g2/"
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
        "url": "https://fnamerica.com/products/fn-15-series/fn-15-srp-g2/"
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
        "url": "https://fnamerica.com/products/fn-15-series/fn-15-srp-g2/"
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
