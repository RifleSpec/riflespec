import { ShoppingCart } from "lucide-react"
import { formatMoney, formatOz, formatWeightPair } from "../format"
import type { Evaluation } from "../types"

export function SummaryBar({
  evaluation,
  buyCount,
  disabled,
  onBuy,
  onShare,
  onCopy,
  onClear,
}: {
  evaluation: Evaluation
  buyCount: number
  disabled?: boolean
  onBuy: () => void
  onShare: () => void
  onCopy: () => void
  onClear: () => void
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-card/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="h-9 w-[14.6rem] shrink-0 overflow-hidden">
          <img
            src="/logo.png"
            alt="RifleSpec"
            className="max-w-none"
            style={{ width: "302px", height: "302px", marginLeft: "-38px", marginTop: "-133px" }}
          />
        </div>

        <dl className="grid grid-cols-2 gap-x-6">
          <div>
            <dt className="text-[10px] font-medium uppercase tracking-[0.18em] text-mute">Total weight</dt>
            <dd className="nums font-mono text-lg text-white">{formatWeightPair(evaluation.weightOz)}</dd>
            <dd className="nums font-mono text-xs text-steel">{formatOz(evaluation.weightOz)} oz</dd>
          </div>
          <div>
            <dt className="text-[10px] font-medium uppercase tracking-[0.18em] text-mute">Total price</dt>
            <dd className="nums font-mono text-lg text-flare">{formatMoney(evaluation.price)}</dd>
            <dd className="text-xs text-mute">
              {evaluation.ownedCount ? "Owned parts excluded" : "Lowest listed prices"}
            </dd>
          </div>
        </dl>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={disabled || buyCount === 0}
            onClick={onBuy}
            className="inline-flex items-center gap-1.5 rounded-md border border-cyan-500/40 bg-cyan-500/10 px-3 py-2 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-500/20 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ShoppingCart className="h-4 w-4" aria-hidden="true" />
            Buy Build ({buyCount})
          </button>
          <button
            type="button"
            disabled={disabled}
            onClick={onShare}
            className="rounded-md bg-cyan px-3 py-2 text-sm font-semibold text-bg hover:bg-flare disabled:opacity-40"
          >
            Share Build
          </button>
          <button
            type="button"
            disabled={disabled}
            onClick={onCopy}
            className="rounded-md border border-line px-3 py-2 text-sm text-steel hover:border-cyan hover:text-white disabled:opacity-40"
          >
            Copy Build List
          </button>
          <button
            type="button"
            disabled={disabled}
            onClick={onClear}
            className="rounded-md px-3 py-2 text-sm text-mute hover:text-bad disabled:opacity-40"
          >
            Clear Build
          </button>
        </div>
      </div>
    </header>
  )
}
