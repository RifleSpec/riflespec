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
              <strong className="font-semibold text-white">Build a Custom Rifle</strong> clears every slot and any factory preset, then opens an empty part picker.{" "}
              <strong className="font-semibold text-white">Search</strong> loads a complete factory rifle instead. Those factory parts are marked{" "}
              <strong className="font-semibold text-white">Factory</strong> and <strong className="font-semibold text-white">Owned</strong>, so their price is $0, while their weight still counts toward your total. Anything you add or swap afterward is treated as a new part, and only those new parts are added to the total cost.
            </p>
          </section>
          <section>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">2. The four sections and the schematic</h3>
            <p className="mt-2">
              <strong className="font-semibold text-white">01 Core Rifle</strong> covers the receivers, barrel, gas system, handguard, muzzle device, bolt carrier, charging handle, trigger, grip, buffer, and stock.{" "}
              <strong className="font-semibold text-white">02 Optics & Suppressors</strong> covers sights, mounts, and cans.{" "}
              <strong className="font-semibold text-white">03 Accessories</strong> includes lights, magazines, rails, foregrips, and bipods.{" "}
              <strong className="font-semibold text-white">04 Gear & Cleaning</strong> includes slings and maintenance items. The rifle diagram above the list highlights the zone you are currently working on—click any zone to jump directly to that section, or use a row&apos;s{" "}
              <strong className="font-semibold text-white">Choose</strong> button to browse parts for that slot.
            </p>
          </section>
          <section>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">3. Fitment colors and the rules they enforce</h3>
            <p className="mt-2">
              A <strong className="font-semibold text-emerald-400">green</strong> border means the selected parts are compatible.{" "}
              <strong className="font-semibold text-amber-400">Amber</strong> indicates a warning you should read before buying, and{" "}
              <strong className="font-semibold text-rose-400">red</strong> indicates a hard conflict. Gas tubes must match the barrel&apos;s gas length. Carbine, A5, and rifle buffers are not interchangeable, and a Mil-Spec stock will not fit a Commercial buffer tube. Picatinny accessories do not clamp directly to an M-LOK or KeyMod handguard unless the part includes a matching adapter or you add a rail section. A direct-thread suppressor replaces the muzzle device, whereas a HUB suppressor requires a mount that matches your existing muzzle device. Short barrels paired with a rifle stock, as well as any suppressor, are flagged as NFA items.
            </p>
          </section>
          <section>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">4. Tools along the top</h3>
            <p className="mt-2">
              <strong className="font-semibold text-white">Need Help?</strong> opens this guide without clearing your build. This site is a prototype. Send feedback to{" "}
              <a href="mailto:info@riflespec.com" className="font-semibold text-emerald-200 underline underline-offset-2 hover:text-white">
                info@riflespec.com
              </a>
              . Percent-off badges compare street price against MSRP. Part photos open in a click-to-zoom lightbox.{" "}
              <strong className="font-semibold text-white">Share Build</strong> copies a link to your current configuration.{" "}
              <strong className="font-semibold text-white">Buy Build</strong> opens each selected retailer in a new tab and marks those parts as{" "}
              <strong className="font-semibold text-white">Bought</strong> in your list. RifleSpec does not sell firearms or parts; age verification and local legal compliance are handled by the retailer at checkout.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
