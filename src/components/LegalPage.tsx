import { FIREARM_DISCLAIMER, FULL_AFFILIATE_DISCLOSURE, LEGAL_UPDATED, NON_AFFILIATION, RETAILER_LINK_TERMS } from "../legal"

type LegalPath = "/disclosure" | "/privacy" | "/terms" | "/guides"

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
    kicker: "Privacy",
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
          "Questions about this policy can be sent to help@riflespec.com.",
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
          FIREARM_DISCLAIMER,
          NON_AFFILIATION,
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
  "/guides": {
    kicker: "Build method",
    title: "How RifleSpec plans a build",
    sections: [
      {
        heading: "Weight is a running total, not a catalog sort",
        body: [
          "Every part in the catalog carries a stored weight in ounces. As you add, swap, or mark a part owned, RifleSpec adds those weights into one rifle total and shows both pounds and ounces. Owned factory parts still count toward weight. They drop out of the price only. That is how a loaded factory rifle and a stripped custom build stay comparable on the same scale.",
        ],
      },
      {
        heading: "Gas system and buffer checks",
        body: [
          "The gas tube has to match the barrel’s gas length. A mid-length barrel with a carbine gas tube is flagged because the tube will not reach the gas block. Buffer tubes, buffers, and stocks are checked as a system: carbine, A5, and rifle lengths are not interchangeable, and a Mil-Spec stock does not clamp a commercial tube. A5 tubes are the exception that still accept a Mil-Spec carbine stock. A complete carbine lower already includes the grip, tube, buffer, and stock, so those slots stay visible as what the rifle shipped with rather than as extra parts you must buy again.",
        ],
      },
      {
        heading: "Rails, muzzles, and suppressors",
        body: [
          "Picatinny parts do not mount on an M-LOK or KeyMod handguard unless the part includes the matching interface or you add a rail section that does. A direct-thread suppressor takes the place of the muzzle device. A HUB suppressor needs a mount that matches the muzzle device you kept. Short barrels on a rifle-length stock, and any suppressor, stay marked as NFA items so the legal status is visible in the plan. Those flags are reminders. They are not an ATF determination.",
        ],
      },
      {
        heading: "How to use it",
        body: [
          "Start empty, or load a factory rifle you already own. Factory parts are marked Factory and Owned, so their price is $0 and only parts you add increase the total. Green means the stored specs agree. Amber is a warning to read before you buy. Red is a hard conflict between those specs. Share Build copies the selection. Buy Build opens each retailer’s page in a new tab. The purchase happens at that retailer, under that retailer’s rules.",
        ],
      },
    ],
  },
}

export function isLegalPath(path: string): path is LegalPath {
  return path in PAGES
}

export function LegalPage({ path }: { path: LegalPath }) {
  const page = PAGES[path]
  return (
    <div className="min-h-screen bg-[#070d1a] text-slate-200">
      <header className="border-b border-slate-800 px-4 py-4">
        <a href="/" className="font-display text-lg tracking-[0.08em] text-white">
          RifleSpec
        </a>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-8">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-sky-300">{page.kicker}</p>
        <h1 className="mt-2 font-display text-4xl tracking-[0.06em] text-white">{page.title}</h1>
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
      </main>
    </div>
  )
}
