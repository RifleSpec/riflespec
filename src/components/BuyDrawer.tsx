import { Check, ExternalLink } from "lucide-react"
import { useEffect, type ReactNode } from "react"
import { formatMoney, formatPartPrice, priceVariesLabel } from "../format"
import type { Part } from "../types"
import { AffiliateNotice } from "./AffiliateNotice"
import { RetailerLink } from "./RetailerLink"
import { buildAffiliateUrl, partBuyUrl, partRetailerLabel, partStreetPrice, percentOffMsrp, retailerFromUrl, visibleMsrp } from "../utils/links"

export interface CartItem {
  category: string
  part: Part
  bought: boolean
}

function lineTotal(items: CartItem[]) {
  return items.reduce((sum, item) => sum + (partStreetPrice(item.part) ?? 0), 0)
}

export function BuyDrawer({
  toBuy,
  onToggleBought,
  onRemove,
  onClose,
}: {
  toBuy: CartItem[]
  onToggleBought: (item: CartItem) => void
  onRemove: (item: CartItem) => void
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

  const rows = [...toBuy.filter((item) => !item.bought), ...toBuy.filter((item) => item.bought)]
  const remaining = rows.filter((item) => !item.bought)
  const bought = rows.filter((item) => item.bought)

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
          <AffiliateNotice />
          <section className="space-y-3">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-mute">To Buy ({rows.length})</h3>
            <p className="text-xs leading-relaxed text-slate-400">
              Retailer age verification (18+ / 21+ as applicable) and local compliance rules apply at checkout.
            </p>
            <p className="text-xs leading-relaxed text-slate-400">
              RifleSpec is an independent build-planning tool and is not affiliated with, endorsed by, or sponsored by
              any firearm, optic, or parts manufacturer listed on this site. All trademarks and brand names belong to
              their respective owners. For informational and compatibility-planning purposes only — not legal advice,
              compliance verification, or FFL advice.
            </p>
            {rows.length === 0 && (
              <p className="rounded-md border border-dashed border-line px-4 py-6 text-center text-sm text-mute">
                No new parts to purchase — all current components are marked Owned.
              </p>
            )}
            {rows.map((item) => (
              <CartCard key={item.part.part_id} item={item} bought={item.bought} onRemove={() => onRemove(item)}>
                {item.bought ? (
                  <button
                    type="button"
                    aria-pressed="true"
                    onClick={() => onToggleBought(item)}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-400/50 bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-300"
                  >
                    <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    Bought
                  </button>
                ) : partBuyUrl(item.part) ? (
                  <RetailerLink
                    href={buildAffiliateUrl(partBuyUrl(item.part))}
                    onClick={() => onToggleBought(item)}
                    className="inline-flex shrink-0 items-center gap-1 rounded-md border border-cyan-500/40 bg-cyan-500/10 px-2.5 py-1 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-500/20 hover:text-white"
                  >
                    Buy
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </RetailerLink>
                ) : (
                  <button
                    type="button"
                    onClick={() => onToggleBought(item)}
                    className="inline-flex shrink-0 items-center gap-1 rounded-md border border-line px-2.5 py-1 text-xs text-mute hover:text-white"
                  >
                    Mark bought
                  </button>
                )}
              </CartCard>
            ))}
          </section>
        </div>

        <div className="border-t border-line px-4 py-4">
          <div className="space-y-1.5">
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-mute">Remaining to Buy</p>
              <p className="nums font-mono text-lg text-flare">{formatMoney(lineTotal(remaining))}</p>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-300">Bought Total</p>
              <p className="nums font-mono text-sm text-emerald-200">{formatMoney(lineTotal(bought))}</p>
            </div>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-mute">
            Buy opens the retailer in a new tab and marks the line Bought. It stays in this list. RifleSpec does not take payment.
          </p>
        </div>
      </div>
    </div>
  )
}

function CartCard({
  item,
  bought,
  onRemove,
  children,
}: {
  item: CartItem
  bought: boolean
  onRemove: () => void
  children: ReactNode
}) {
  return (
    <article className={bought ? "rounded-lg border border-line bg-bg p-3 opacity-75" : "rounded-lg border border-line bg-bg p-3"}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-mute">{item.category}</p>
          <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-cyan">{item.part.brand}</p>
          <h3 className="text-sm font-medium text-white">{item.part.model}</h3>
          {item.part.description && (
            <p className="mt-1 text-xs leading-relaxed text-slate-400">{item.part.description}</p>
          )}
          {item.part.priceUpdatedAt && retailerFromUrl(partBuyUrl(item.part)) && (
            <p className="mt-1 text-[11px] text-mute">Updated daily • Best price at {partRetailerLabel(item.part)}</p>
          )}
        </div>
        <div className="flex shrink-0 items-start gap-2">
          <div className="text-right">
            <p className="nums whitespace-nowrap font-mono text-sm text-white">{formatPartPrice(item.part)}</p>
            {priceVariesLabel(item.part) && (
              <p className="whitespace-nowrap text-[11px] text-mute">{priceVariesLabel(item.part)}</p>
            )}
            {percentOffMsrp(item.part) != null && (
              <p className="text-[11px] font-semibold text-emerald-300">{percentOffMsrp(item.part)}% off MSRP</p>
            )}
            {visibleMsrp(item.part) != null && (
              <p className="nums font-mono text-[11px] text-mute">MSRP {formatMoney(visibleMsrp(item.part) ?? 0)}</p>
            )}
          </div>
          <button
            type="button"
            aria-label={`Remove ${item.part.model}`}
            onClick={onRemove}
            className="grid h-7 w-7 place-items-center rounded-md border border-line text-mute hover:border-bad hover:text-bad"
          >
            ×
          </button>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <p className="truncate text-xs text-mute">
          {partBuyUrl(item.part) ? (
            <RetailerLink href={buildAffiliateUrl(partBuyUrl(item.part))} className="text-cyan hover:text-flare">
              {retailerFromUrl(partBuyUrl(item.part)) ? `at ${partRetailerLabel(item.part)}` : partRetailerLabel(item.part)}
            </RetailerLink>
          ) : (
            partRetailerLabel(item.part)
          )}
        </p>
        <div className="flex items-center gap-2">{children}</div>
      </div>
    </article>
  )
}
