import { useEffect, useId, useMemo, useRef, useState } from "react"
import { PRESET_RIFLES, rifleSearchText, type FactoryRifle } from "../data/presetRifles"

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
      <div className="flex min-h-0 flex-1 flex-col md:flex-row">
        <button
          type="button"
          onClick={onCustom}
          className="group flex w-full flex-1 flex-col items-center justify-center border border-sky-400/30 bg-gradient-to-br from-sky-950 via-blue-950/90 to-slate-900 px-5 py-10 text-center transition-all duration-300 ease-out md:min-h-0 md:px-10 md:hover:flex-[1.08]"
        >
          <ExplodedRifle />
          <h1 className="mt-6 font-display text-4xl tracking-[0.08em] text-white sm:text-5xl">Build a Custom Rifle</h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-sky-100/80">
            Start from a blank build. Pick every part yourself and watch weight, price, and fitment update as you go.
          </p>
          <span className="mt-6 inline-flex min-h-[48px] items-center rounded-lg bg-sky-400/90 px-5 text-sm font-semibold text-slate-950 transition group-hover:bg-sky-300">
            Start empty
          </span>
        </button>

        <section className="flex w-full flex-1 flex-col items-center justify-center border border-blue-500/20 bg-gradient-to-br from-slate-950 via-[#070d1a] to-blue-950/70 px-5 py-10 text-center transition-all duration-300 ease-out md:min-h-0 md:px-10 md:hover:flex-[1.08]">
          <AssembledRifle />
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
    </div>
  )
}

function ExplodedRifle() {
  return (
    <svg
      viewBox="0 0 640 180"
      className="h-auto w-full max-w-[300px] sm:max-w-[380px]"
      aria-hidden="true"
    >
      <g fill="none" stroke="#7dd3fc" strokeWidth="1.6" strokeLinejoin="round">
        <path d="M18 78h46l10 8v28l-10 8H18V78z" fill="rgba(125,211,252,0.08)" />
        <path d="M86 86h28v28H86z" fill="rgba(125,211,252,0.08)" />
        <path d="M128 70h70v52h-70z" fill="rgba(125,211,252,0.12)" />
        <path d="M148 122h18l8 28h-14z" fill="rgba(125,211,252,0.08)" />
        <path d="M214 74h54v36h-54z" fill="rgba(125,211,252,0.1)" />
        <path d="M220 84h28v8H220z" />
        <path d="M284 78h78v28h-78z" fill="rgba(125,211,252,0.08)" />
        <path d="M292 84h62v6H292zM292 96h62v4H292z" strokeWidth="1" />
        <path d="M378 84h150v16H378z" fill="rgba(125,211,252,0.12)" />
        <path d="M528 80h18v24h-18z" />
      </g>
    </svg>
  )
}

function AssembledRifle() {
  return (
    <svg
      viewBox="0 0 640 180"
      className="h-auto w-full max-w-[300px] sm:max-w-[380px]"
      aria-hidden="true"
    >
      <g fill="none" stroke="#93c5fd" strokeWidth="1.6" strokeLinejoin="round">
        <path d="M36 86h52l14 6v22l-14 6H36V86z" fill="rgba(147,197,253,0.08)" />
        <path d="M102 80h118v40H102z" fill="rgba(147,197,253,0.12)" />
        <path d="M128 120h16l10 32h-16z" fill="rgba(147,197,253,0.1)" />
        <path d="M168 120h22v34h-14l-8-34z" fill="rgba(147,197,253,0.14)" />
        <path d="M220 74h150v28H220z" fill="rgba(147,197,253,0.08)" />
        <path d="M228 80h132v6H228zM228 92h132v4H228z" strokeWidth="1" />
        <path d="M370 86h196v12H370z" fill="rgba(147,197,253,0.14)" />
        <path d="M566 80h22v24h-22z" />
        <path d="M196 70h8v10h-8z" fill="rgba(147,197,253,0.2)" />
      </g>
    </svg>
  )
}

function GuideModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/80 p-3 sm:items-center" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="guide-title"
        className="max-h-[85dvh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-emerald-500/30 bg-[#07140f] p-5 text-left shadow-2xl sm:p-7"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <h2 id="guide-title" className="font-display text-3xl tracking-[0.08em] text-emerald-100">
            How RifleSpec works
          </h2>
          <button
            type="button"
            aria-label="Close guide"
            onClick={onClose}
            className="grid h-10 min-h-[48px] w-10 place-items-center rounded-md border border-emerald-500/30 text-emerald-100"
          >
            ×
          </button>
        </div>

        <div className="mt-5 space-y-6 text-sm leading-relaxed text-emerald-50/90">
          <section>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">1. Blank build or a rifle you own</h3>
            <p className="mt-2">
              Build a Custom Rifle clears every slot and any factory preset, then opens an empty part picker. Search
              loads a complete factory rifle instead. Those factory parts are marked Factory and Owned, so their price
              is $0. Weight still counts. Anything you add or swap after that is a new part, and only those new parts
              are added to the total.
            </p>
          </section>
          <section>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">2. The four sections and the schematic</h3>
            <p className="mt-2">
              01 Core Rifle is the receivers, barrel, gas system, handguard, muzzle device, bolt carrier, charging
              handle, trigger, grip, buffer, and stock. 02 Optics & Suppressors covers sights, mounts, and cans. 03
              Accessories is lights, magazines, rails, foregrips, and bipods. 04 Gear & Cleaning is slings and
              maintenance. The rifle diagram above the list highlights the zone you are working on. Click a zone to
              jump to that section. Each row’s Choose button opens the parts for that slot.
            </p>
          </section>
          <section>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">3. Fitment colors and the rules they enforce</h3>
            <p className="mt-2">
              A green border means the selected parts agree. Amber is a warning you should read before you buy. Red is
              a hard conflict. Gas tubes have to match the barrel’s gas length. Carbine, A5, and rifle buffers are not
              interchangeable, and a Mil-Spec stock will not fit a Commercial tube. Picatinny accessories do not clamp
              to an M-LOK or KeyMod handguard unless that part includes the matching adapter or you add a rail section
              that does. A direct-thread suppressor replaces the muzzle device. A HUB suppressor needs a mount that
              matches the muzzle device you kept. Short barrels on a rifle stock, and any suppressor, stay flagged as
              NFA items.
            </p>
          </section>
          <section>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">4. Tools along the top</h3>
            <p className="mt-2">
              Budget Build fills each slot with the cheapest part that does not create a fitment error, and it skips
              factory-only components. Percent-off badges compare a street price with MSRP. Part photos open in a
              click-to-zoom lightbox. Share Build copies a link to the current selection. Buy Build opens each retailer
              in a new tab and moves that part to Owned once you have sent it. RifleSpec does not sell the firearm or
              the parts. Age checks and local laws are handled by the retailer at checkout.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
