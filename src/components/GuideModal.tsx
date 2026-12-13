import { useEffect } from "react"

export function GuideModal({ onClose }: { onClose: () => void }) {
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
              Need Help? opens this guide without clearing the build. Budget Build fills each slot with the cheapest
              part that does not create a fitment error, and it skips factory-only components. Percent-off badges
              compare a street price with MSRP. Part photos open in a click-to-zoom lightbox. Share Build copies a
              link to the current selection. Buy Build opens each retailer in a new tab and moves that part to Owned
              once you have sent it. RifleSpec does not sell the firearm or the parts. Age checks and local laws are
              handled by the retailer at checkout.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
