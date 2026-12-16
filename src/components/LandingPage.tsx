import { useEffect, useId, useMemo, useRef, useState } from "react"
import { PRESET_RIFLES, rifleSearchText, type FactoryRifle } from "../data/presetRifles"
import { GuideModal } from "./GuideModal"
import { SiteFooter } from "./SiteFooter"

export function LandingPage({
  onCustom,
  onSelectRifle,
}: {
  onCustom: () => void
  onSelectRifle: (rifle: FactoryRifle) => void
}) {
  const [query, setQuery] = useState("")
  const [open, setOpen] = useState(false)
  const [guideOpen, setGuideOpen] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)
  const listId = useId()

  const matches = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return PRESET_RIFLES
    return PRESET_RIFLES.filter((rifle) => rifleSearchText(rifle).includes(needle))
  }, [query])

  useEffect(() => {
    if (!open) return
    const onPointer = (event: PointerEvent) => {
      if (!searchRef.current?.contains(event.target as Node)) setOpen(false)
    }
    window.addEventListener("pointerdown", onPointer)
    return () => window.removeEventListener("pointerdown", onPointer)
  }, [open])

  return (
    <div className="flex min-h-dvh flex-col bg-[#070d1a]">
      <header className="z-30 w-full border-b border-slate-800/90 bg-slate-950/95 px-4 py-3.5 backdrop-blur-md sm:px-6">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <div className="flex items-center gap-3">
            <div className="h-9 w-[14.6rem] shrink-0 overflow-hidden">
              <img
                src="/logo.png"
                alt="RifleSpec"
                className="max-w-none"
                style={{ width: "302px", height: "302px", marginLeft: "-38px", marginTop: "-133px" }}
              />
            </div>
            <span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-2 py-0.5 text-[10px] font-semibold tracking-[0.16em] text-sky-200">
              AR-15 BUILDER
            </span>
          </div>
          <p className="min-w-0 text-sm font-medium text-slate-100">
            AR-15 Build Configurator, Real-Time Compatibility & Live Part Pricing
          </p>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 text-xs font-medium text-cyan-300">
            Work in Progress
          </span>
        </div>
      </header>
      <section aria-label="What RifleSpec checks" className="border-b border-slate-800 bg-[#0b1424] px-4 py-4 sm:px-6">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-sky-300">
          A build planner, not a parts catalog
        </p>
        <div className="mt-3 grid gap-3 md:grid-cols-3">
          <article className="rounded-lg border border-slate-700/80 bg-slate-950/70 px-3 py-3">
            <h2 className="text-sm font-semibold text-white">Running weight</h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              Each part has a stored weight. The builder adds them into one rifle total, in pounds and ounces, including
              factory parts you already own.
            </p>
          </article>
          <article className="rounded-lg border border-slate-700/80 bg-slate-950/70 px-3 py-3">
            <h2 className="text-sm font-semibold text-white">Gas and buffer fit</h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              Gas tube length has to match the barrel. Carbine, A5, and rifle buffers are checked against the tube and
              the stock, and conflicts are flagged before you buy.
            </p>
          </article>
          <article className="rounded-lg border border-slate-700/80 bg-slate-950/70 px-3 py-3">
            <h2 className="text-sm font-semibold text-white">Plan, then compare price</h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              Start empty or load a factory rifle. Owned parts stay at $0. Retailer links are price comparisons, and the
              purchase happens at the store.
            </p>
          </article>
        </div>
        <p className="mt-3 text-xs text-slate-400">
          <a href="/guides" className="font-semibold text-sky-300 underline-offset-2 hover:underline">
            Read the build method
          </a>
        </p>
      </section>
      <div className="flex min-h-0 flex-1 flex-col md:flex-row">
        <button
          type="button"
          onClick={onCustom}
          className="group flex w-full flex-1 flex-col items-center justify-center border border-sky-400/30 bg-gradient-to-br from-sky-950 via-blue-950/90 to-slate-900 px-5 py-10 text-center transition-all duration-300 ease-out md:min-h-0 md:px-10 md:hover:flex-[1.08]"
        >
          <img
            src="/rifle-exploded.png"
            alt="Exploded AR-15 technical schematic"
            className="mx-auto mb-6 block h-auto w-full max-w-[360px] transition-transform duration-300 group-hover:scale-[1.03] md:max-w-[440px]"
          />
          <h1 className="mt-6 font-display text-4xl tracking-[0.08em] text-white sm:text-5xl">Build a Custom Rifle</h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-sky-100/80">
            Start from a blank build. Pick every part yourself and watch weight, price, and fitment update as you go.
          </p>
          <span className="mt-6 inline-flex min-h-[48px] items-center rounded-lg bg-sky-400/90 px-5 text-sm font-semibold text-slate-950 transition group-hover:bg-sky-300">
            Start empty
          </span>
        </button>

        <section className="group flex w-full flex-1 flex-col items-center justify-center border border-blue-500/20 bg-gradient-to-br from-slate-950 via-[#070d1a] to-blue-950/70 px-5 py-10 text-center transition-all duration-300 ease-out md:min-h-0 md:px-10 md:hover:flex-[1.08]">
          <img
            src="/rifle-assembled.png"
            alt="Assembled AR-15 technical schematic"
            className="mx-auto mb-6 block h-auto w-full max-w-[360px] transition-transform duration-300 group-hover:scale-[1.03] md:max-w-[440px]"
          />
          <h1 className="mt-6 font-display text-4xl tracking-[0.06em] text-white sm:text-5xl">
            Already Have a Rifle? Search It Here
          </h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300">
            Load the factory parts you already own. They stay at $0, and anything you add is checked against that rifle.
          </p>
          <div
            ref={searchRef}
            className="relative mt-6 w-full max-w-md text-left"
            onClick={(event) => event.stopPropagation()}
            onKeyDown={(event) => event.stopPropagation()}
          >
            <input
              value={query}
              role="combobox"
              aria-expanded={open}
              aria-controls={listId}
              aria-autocomplete="list"
              placeholder="Search S&W M&P15, BCM RECCE-16, DDM4 V7, Aero M4E1..."
              onChange={(event) => {
                setQuery(event.target.value)
                setOpen(true)
              }}
              onFocus={() => setOpen(true)}
              className="min-h-[48px] w-full rounded-lg border border-blue-500/30 bg-slate-950/80 px-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-sky-400/70"
            />
            {open && (
              <ul
                id={listId}
                role="listbox"
                className="absolute z-30 mt-2 max-h-60 w-full overflow-y-auto rounded-lg border border-slate-700/80 bg-[#0c1526] py-1 text-left shadow-2xl"
              >
                {matches.length === 0 && (
                  <li className="px-3 py-3 text-sm text-slate-400">No factory rifles match that search.</li>
                )}
                {matches.map((rifle) => (
                  <li key={rifle.id} role="option">
                    <button
                      type="button"
                      onClick={() => onSelectRifle(rifle)}
                      className="flex min-h-[48px] w-full flex-col items-start justify-center px-3 py-2 text-left hover:bg-blue-950/80"
                    >
                      <span className="text-sm font-medium text-white">
                        {rifle.brand} {rifle.model}
                      </span>
                      <span className="text-xs text-slate-400">{rifle.tag}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>

      <button
        type="button"
        onClick={() => setGuideOpen(true)}
        className="shrink-0 border-t border-emerald-500/40 bg-emerald-950/95 px-4 py-3 text-sm text-emerald-200"
      >
        Need a guide? Learn how RifleSpec works →
      </button>

      {guideOpen && <GuideModal onClose={() => setGuideOpen(false)} />}
      <SiteFooter />
    </div>
  )
}
