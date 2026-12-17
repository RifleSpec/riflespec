import { useEffect, useId, useMemo, useRef, useState } from "react"
import { PRESET_RIFLES, rifleSearchText, type FactoryRifle } from "../data/presetRifles"
import { GuideModal } from "./GuideModal"
import { House as HomeIcon } from "lucide-react"
import { AboutPill, LogoLink, MethodLink, NAV_PILL } from "./LogoLink"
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
          <div className="flex flex-wrap items-center gap-2">
            <LogoLink />
            <a href="/" className={NAV_PILL}>
              <HomeIcon className="h-4 w-4" aria-hidden="true" />
              Home
            </a>
            <AboutPill />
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
          <MethodLink className="ml-auto" />
        </div>
      </header>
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
