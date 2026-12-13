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
  onBudget,
  onClear,
  onHome,
  onHelp,
}: {
  evaluation: Evaluation
  buyCount: number
  disabled?: boolean
  onBuy: () => void
  onShare: () => void
  onCopy: () => void
  onBudget: () => void
  onClear: () => void
  onHome: () => void
  onHelp: () => void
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
              {evaluation.msrp > 0 ? ` · MSRP ${formatMoney(evaluation.msrp)}` : ""}
            </dd>
          </div>
        </dl>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onHome}
            className="inline-flex h-9 items-center rounded-lg px-2 text-xs font-medium text-slate-400 transition hover:text-slate-200"
          >
            Home
          </button>
          <button
            type="button"
            disabled={disabled || buyCount === 0}
            onClick={onBuy}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/90 px-3 text-sm font-medium text-slate-200 transition hover:border-sky-400/60 hover:bg-slate-800/90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ShoppingCart className="h-4 w-4" aria-hidden="true" />
            Buy Build ({buyCount})
          </button>
          <button
            type="button"
            onClick={onHelp}
            className="inline-flex h-9 items-center rounded-lg border border-emerald-400/50 bg-emerald-600/20 px-3 py-1.5 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/30 sm:text-sm"
          >
            Need Help?
          </button>
          <button
            type="button"
            disabled={disabled}
            onClick={onShare}
            className="inline-flex h-9 items-center rounded-lg bg-cyan-400/90 px-3 text-sm font-semibold text-slate-950 shadow-[0_0_16px_rgba(34,211,238,0.22)] transition hover:bg-cyan-300 disabled:opacity-40"
          >
            Share Build
          </button>
          <button
            type="button"
            disabled={disabled}
            onClick={onCopy}
            className="inline-flex h-9 items-center rounded-lg border border-slate-700/80 bg-slate-900/90 px-3 text-sm font-medium text-slate-200 transition hover:border-sky-400/60 hover:bg-slate-800/90 disabled:opacity-40"
          >
            Copy Build List
          </button>
          <button
            type="button"
            disabled={disabled}
            onClick={onBudget}
            className="inline-flex h-9 items-center rounded-lg border border-slate-700/80 bg-slate-900/90 px-3 text-sm font-medium text-slate-200 transition hover:border-sky-400/60 hover:bg-slate-800/90 disabled:opacity-40"
          >
            Budget Build
          </button>
          <button
            type="button"
            disabled={disabled}
            onClick={onClear}
            className="inline-flex h-9 items-center rounded-lg border border-slate-800 px-3 text-sm text-slate-400 transition hover:border-rose-500/40 hover:bg-rose-950/30 hover:text-rose-300 disabled:opacity-40"
          >
            Clear Build
          </button>
        </div>
      </div>
    </header>
  )
}
