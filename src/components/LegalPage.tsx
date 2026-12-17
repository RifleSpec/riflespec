import { useEffect } from "react"
import { House as HomeIcon } from "lucide-react"
import { FULL_AFFILIATE_DISCLOSURE, LEGAL_UPDATED, RETAILER_LINK_TERMS } from "../legal"
import { AboutPill, LogoLink, MethodLink, NAV_PILL } from "./LogoLink"

const methodPage = {
  kicker: "Build method",
  title: "How the builder checks your list",
  sections: [
    {
      heading: "How the list is organized",
      body: [
        "The builder is four sections: 01 Core Rifle, 02 Optics & Suppressors, 03 Accessories, and 04 Gear & Cleaning. Each row is one slot.",
        "You pick a part, swap it, mark it Owned, or clear the slot. A factory rifle fills the slots that came on that gun and marks those parts Factory and Owned.",
        "The header totals the whole list. Weight is every part. Price is only the parts you still have to buy.",
      ],
    },
    {
      heading: "Weight total",
      body: [
        "Each part has a weight in ounces. The builder adds them up and shows pounds and ounces.",
        "Factory parts you already own stay at $0. They still count in the weight.",
      ],
    },
    {
      heading: "Price total",
      body: [
        "Each part stores a lowest listed price. The header adds those prices for parts that are not Factory or Owned.",
        "A part with no stored price is left out of the dollar total. It still shows in the list.",
      ],
    },
    {
      heading: "Gas and buffer",
      body: [
        "The gas tube has to match the barrel’s gas length. Mid-length barrel, carbine tube: that gets flagged. The tube will not reach the block.",
        "Carbine, A5, and rifle buffers do not swap. A Mil-Spec stock will not clamp a commercial tube. An A5 tube will take a Mil-Spec carbine stock.",
        "A complete carbine lower already has the grip, tube, buffer, and stock. Those rows stay up so you can see what came on the gun.",
      ],
    },
    {
      heading: "Rails, muzzles, and cans",
      body: [
        "A Picatinny light or grip will not clamp M-LOK or KeyMod unless the part has that mount, or you add a rail section.",
        "Direct-thread can replaces the muzzle device. A HUB can needs a mount that matches the muzzle device you kept.",
        "Short barrel on a rifle stock, and any suppressor, gets an NFA flag. That is a reminder. It is not an ATF call.",
      ],
    },
    {
      heading: "Retailer prices and links",
      body: [
        "Buy opens the stored retailer URL for that part. When the catalog has a product page, that page opens. When it does not, the link is that store’s search for the part name. You buy on their site.",
        "RifleSpec does not sell the part, does not take payment, and does not set the price. The number on the row is the listed price we stored. Stock and price can change before you check out.",
        "Those links go straight to the retailer today. If RifleSpec later joins an affiliate program, the same Buy button can add that program’s tracking on the way out. The price you see is still the retailer’s price. A commission, if any, is not added to what you pay.",
        "Green means the stored specs agree. Amber means read the note before you buy. Red means those specs fight. Share Build copies the list. Buy Build opens each store in a new tab.",
      ],
    },
  ],
}

const PAGES: Record<LegalPath, { title: string; kicker: string; sections: { heading: string; body: string[] }[] }> = {
  "/disclosure": {
    kicker: "FTC endorsement",
    title: "Affiliate Disclosure",
    sections: [
      {
        heading: "How RifleSpec is paid",
        body: [FULL_AFFILIATE_DISCLOSURE, RETAILER_LINK_TERMS],
      },
      {
        heading: "What we do not do",
        body: [
          "RifleSpec does not set the price, hide a higher price behind an affiliate link, or add a fee at checkout. Comparisons use the prices stored for each part. A lower listed price is not a recommendation to buy, and a higher listed price is not a warning against a brand.",
          "Manufacturer names on this site are used so you can identify a part. RifleSpec is not affiliated with those manufacturers.",
        ],
      },
      {
        heading: "Where this notice appears",
        body: [
          "A short version of this disclosure is shown on the builder, directly above the parts list, and again inside the part picker and the Buy Build panel, next to the retailer links. This page is the full statement.",
        ],
      },
    ],
  },
  "/privacy": {
    kicker: "Data & privacy",
    title: "Privacy Policy",
    sections: [
      {
        heading: "What RifleSpec stores on your device",
        body: [
          "The builder saves your current part selection in local storage in your browser under a RifleSpec key so a refresh does not clear the build. That data stays on your device. Clearing the build, or clearing site data in the browser, removes it. RifleSpec does not require an account, and it does not ask for your name, address, or payment card.",
        ],
      },
      {
        heading: "Catalog requests",
        body: [
          "Opening the builder loads the parts catalog from RifleSpec’s database host (Supabase). That request includes the technical data a browser normally sends, such as IP address and user agent, so the catalog can be returned. RifleSpec uses that data to operate the site, not to build an advertising profile.",
        ],
      },
      {
        heading: "Affiliate cookies and tracking",
        body: [
          "RifleSpec does not run its own analytics product and does not drop a first-party advertising cookie when you browse the builder. A retailer link leaves RifleSpec, and that retailer may set its own cookies. RifleSpec does not route those clicks through an affiliate network today. If RifleSpec later participates in an affiliate program, that network may use cookies to attribute a commission. Those cookies would be controlled by the retailer or the network, not by RifleSpec.",
          "Fonts are loaded from Google Fonts. Your browser requests those font files from Google when a page loads.",
        ],
      },
      {
        heading: "Sharing",
        body: [
          "Share Build copies a link that encodes the selected part ids. Anyone with that link can open the same selection. Do not share a build if you do not want the part list to be visible.",
          "Questions about this policy can be sent to info@riflespec.com.",
        ],
      },
    ],
  },
  "/terms": {
    kicker: "Terms",
    title: "Terms of Use",
    sections: [
      {
        heading: "The tool",
        body: [
          "RifleSpec lets you plan an AR-15 build, total the stored weights and listed prices, and read fitment notes that compare specs saved on each part. It is a planning aid. It is not a retailer, a gunsmith, an FFL, or a law firm.",
        ],
      },
      {
        heading: "Prices, stock, and fitment",
        body: [
          "Prices and stock come from retailer listings and can be wrong or out of date by the time you click. Fitment warnings compare the specs stored in the catalog, such as gas length, buffer system, thread pitch, and rail interface. A green result means those stored specs do not conflict. It does not mean a rifle will function, headspace, or be legal to assemble where you live. Confirm the product page and the law that applies to you before you buy or build.",
        ],
      },
      {
        heading: "Affiliate links",
        body: [
          FULL_AFFILIATE_DISCLOSURE,
          RETAILER_LINK_TERMS,
        ],
      },
      {
        heading: "Use of the site",
        body: [
          "Do not misuse the site, attempt to break the catalog, or present RifleSpec output as a legal determination. The build method, compatibility notes, and page text are provided for personal planning. RifleSpec may change or remove parts, prices, and these terms. Continued use after a change means you accept the updated terms.",
        ],
      },
    ],
  },
  "/method": methodPage,
  "/guides": methodPage,
}

export function isLegalPath(path: string): path is LegalPath {
  return path in PAGES
}

export type LegalPath = "/disclosure" | "/privacy" | "/terms" | "/method" | "/guides"

function LegalCopy({ path, titleId }: { path: LegalPath; titleId?: string }) {
  const page = PAGES[path]
  return (
    <>
      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-sky-300">{page.kicker}</p>
      <h1 id={titleId} className="mt-2 pr-10 font-display text-3xl tracking-[0.06em] text-white sm:text-4xl">{page.title}</h1>
      <p className="mt-2 text-xs text-slate-400">Updated {LEGAL_UPDATED}</p>
      <div className="mt-8 space-y-8 text-sm leading-relaxed text-slate-300">
        {page.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-display text-xl tracking-[0.06em] text-white">{section.heading}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph.slice(0, 48)} className="mt-3">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>
    </>
  )
}

function AboutCopy({ titleId }: { titleId: string }) {
  return (
    <>
      <h1 id={titleId} className="mt-2 pr-10 font-display text-3xl tracking-[0.06em] text-white sm:text-4xl">
        About RifleSpec
      </h1>
      <div className="mt-8 space-y-4 text-sm leading-relaxed text-slate-300">
        <p>
          RifleSpec is a straightforward tool for planning an AR-15 build without juggling ten browser tabs. Pick from a few preset builds or put one together part by part, keeping track of total weight and rough cost as you go.
        </p>
        <p>
          Everything in the builder is an individual component linked straight to retailers like Palmetto State Armory and Brownells, so you can check live stock and actual pricing before buying. We don't sell guns, ammo, or parts, and we don't take payments—everything is bought directly through those retailers.
        </p>
        <p>
          The site is still in prototype, so we're actively adding parts, dialing in weights, and smoothing out rough edges. If you spot a wrong weight, a broken link, or have a part you want added, email{" "}
          <a
            href="mailto:info@riflespec.com"
            className="text-cyan-300 underline-offset-2 transition hover:text-cyan-200 hover:underline"
          >
            info@riflespec.com
          </a>
          .
        </p>
        <p>Thanks for using RifleSpec!</p>
      </div>
    </>
  )
}

export function LegalModal({ path, onClose }: { path: LegalPath | "/about"; onClose: () => void }) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", onKey)
      document.body.style.overflow = previous
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-modal-title"
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-800 bg-[#0b131e] p-6 text-slate-200 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative">
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="absolute top-0 right-0 grid h-9 w-9 place-items-center rounded-md border border-slate-700 text-xl leading-none text-slate-200 transition hover:border-cyan-400/60 hover:text-white"
          >
            ×
          </button>
          <div>
            {path === "/about" ? <AboutCopy titleId="legal-modal-title" /> : <LegalCopy path={path} titleId="legal-modal-title" />}
          </div>
        </div>
      </div>
    </div>
  )
}

export function LegalPage({ path }: { path: LegalPath }) {
  return (
    <div className="min-h-screen bg-[#070d1a] text-slate-200">
      <header className="z-30 w-full border-b border-slate-800/90 bg-slate-950/95 px-4 py-3.5 backdrop-blur-md sm:px-6">
        <div className="flex flex-wrap items-center gap-2">
          <LogoLink />
          <a href="/" className={NAV_PILL}>
            <HomeIcon className="h-4 w-4" aria-hidden="true" />
            Home
          </a>
          <AboutPill />
          <MethodLink current={path === "/method" || path === "/guides"} className="ml-auto" />
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-8">
        <a
          href="/"
          className="mb-4 inline-flex items-center gap-1.5 text-sm text-slate-400 transition hover:text-cyan-300"
        >
          Close / Go to Builder
        </a>
        <LegalCopy path={path} />
      </main>
    </div>
  )
}
