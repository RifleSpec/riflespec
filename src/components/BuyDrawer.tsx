import { Check, ExternalLink } from "lucide-react"
import { useEffect, type ReactNode } from "react"
import { formatMoney } from "../format"
import type { Part } from "../types"

export interface CartItem {
  category: string
  part: Part
}

export function BuyDrawer({
  toBuy,
  owned,
  total,
  onBuy,
  onUndo,
  onClose,
}: {
  toBuy: CartItem[]
  owned: CartItem[]
  total: number
  onBuy: (item: CartItem) => void
  onUndo: (item: CartItem) => void
  onClose: () => void
}) {
  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener("keydown", onKey)
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#02060f]/70" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="buy-title"
        className="flex h-full w-full max-w-md flex-col border-l border-line bg-[#111B2E] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-line px-4 py-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan">Checkout</p>
            <h2 id="buy-title" className="font-display text-2xl tracking-[0.08em] text-white">
              BUY BUILD
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="grid h-8 w-8 place-items-center rounded-md border border-line text-mute hover:text-white"
          >
            ×
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto px-4 py-4">
          <section className="space-y-3">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-mute">To Buy ({toBuy.length})</h3>
            <p className="text-xs leading-relaxed text-slate-400">
              Retailer age verification (18+ / 21+ as applicable) and local compliance rules apply at checkout.
            </p>
            <p className="text-xs leading-relaxed text-slate-400">
              RifleSpec is an independent build-planning tool and is not affiliated with, endorsed by, or sponsored by
              any firearm, optic, or parts manufacturer listed on this site. All trademarks and brand names belong to
              their respective owners. For informational and compatibility-planning purposes only — not legal advice,
              compliance verification, or FFL advice.
            </p>
            {toBuy.length === 0 && (
              <p className="rounded-md border border-dashed border-line px-4 py-6 text-center text-sm text-mute">
                Nothing left to buy.
              </p>
            )}
            {toBuy.map((item) => (
              <CartCard key={item.part.part_id} item={item}>
                {item.part.retailer_url ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (item.part.retailer_url) {
                        window.open(item.part.retailer_url, "_blank", "noopener,noreferrer")
                      }
                      onBuy(item)
                    }}
                    className="inline-flex shrink-0 items-center gap-1 rounded-md border border-cyan-500/40 bg-cyan-500/10 px-2.5 py-1 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-500/20 hover:text-white"
                  >
                    Buy
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                ) : (
                  <span className="rounded-md border border-line px-2.5 py-1 text-xs text-mute">No link</span>
                )}
              </CartCard>
            ))}
          </section>

          <section className="space-y-3">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-300">
              Purchased / Owned ({owned.length})
            </h3>
            {owned.length === 0 && (
              <p className="rounded-md border border-dashed border-line px-4 py-6 text-center text-sm text-mute">
                Parts you buy, or mark owned, land here.
              </p>
            )}
            {owned.map((item) => (
              <CartCard key={item.part.part_id} item={item}>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/50 bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-300">
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  Bought
                </span>
                <button
                  type="button"
                  onClick={() => onUndo(item)}
                  className="text-xs font-medium text-steel underline-offset-2 hover:text-white hover:underline"
                >
                  Undo
                </button>
              </CartCard>
            ))}
          </section>
        </div>

        <div className="border-t border-line px-4 py-4">
          <div className="flex items-baseline justify-between gap-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-mute">To buy</p>
            <p className="nums font-mono text-lg text-flare">{formatMoney(total)}</p>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-mute">
            Buy opens the retailer in a new tab and marks the part owned. Undo puts it back if you did not check out.
            RifleSpec does not take payment.
          </p>
        </div>
      </div>
    </div>
  )
}

function CartCard({ item, children }: { item: CartItem; children: ReactNode }) {
  return (
    <article className="rounded-lg border border-line bg-bg p-3">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-mute">{item.category}</p>
          <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-cyan">{item.part.brand}</p>
          <h3 className="text-sm font-medium text-white">{item.part.model}</h3>
        </div>
        <p className="nums shrink-0 font-mono text-sm text-white">
          {item.part.lowest_price == null ? "—" : formatMoney(item.part.lowest_price)}
        </p>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <p className="truncate text-xs text-mute">{item.part.retailer_name ?? "Retailer"}</p>
        <div className="flex items-center gap-2">{children}</div>
      </div>
    </article>
  )
}
