import { House as HomeIcon, ShoppingCart } from "lucide-react"
import { formatMoney, formatOz, formatWeightPair } from "../format"
import type { Evaluation } from "../types"

export function SummaryBar({
  evaluation,
  buyCount,
  disabled,
  onBuy,
  onShare,
  onClear,
  onHome,
  onHelp,
}: {
  evaluation: Evaluation
  buyCount: number
  disabled?: boolean
  onBuy: () => void
  onShare: () => void
  onClear: () => void
  onHome: () => void
  onHelp: () => void
}) {
  return (
    <header className="sticky top-0 z-30 max-w-full overflow-x-hidden border-b border-line bg-card/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-2 gap-y-2 px-3 py-2 pr-4 md:gap-x-3 md:px-4">
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onHome}
            aria-label="Return to RifleSpec home"
            className="h-9 w-[14.6rem] shrink-0 cursor-pointer overflow-hidden rounded-md transition hover:scale-[1.02] hover:opacity-80"
          >
            <img
              src="/logo.png"
              alt=""
              className="max-w-none"
              style={{ width: "302px", height: "302px", marginLeft: "-38px", marginTop: "-133px" }}
            />
          </button>
          <button
            type="button"
            onClick={onHome}
            className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-600/80 bg-slate-800/90 px-3.5 py-2 text-sm font-semibold text-slate-100 transition hover:bg-slate-700"
          >
            <HomeIcon className="h-4 w-4" aria-hidden="true" />
            Home
          </button>
        </div>

        <div className="h-8 w-px shrink-0 bg-slate-700/80" aria-hidden="true" />

        <dl className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 md:gap-x-4">
          <div>
            <dt className="text-[10px] font-medium uppercase tracking-[0.18em] text-mute">Total weight</dt>
            <dd className="nums font-mono text-lg whitespace-nowrap text-white">{formatWeightPair(evaluation.weightOz)}</dd>
            <dd className="nums font-mono text-xs whitespace-nowrap text-steel">{formatOz(evaluation.weightOz)} oz</dd>
          </div>
          <div className="h-8 w-px shrink-0 bg-slate-700/80" aria-hidden="true" />
          <div>
            <dt className="text-[10px] font-medium uppercase tracking-[0.18em] text-mute">Total price</dt>
            <dd className="nums font-mono text-lg whitespace-nowrap text-flare">{formatMoney(evaluation.price)}</dd>
            <dd className="max-w-[16rem] text-xs whitespace-normal text-mute">
              {evaluation.ownedCount ? "Owned parts excluded" : "Lowest listed prices"}
              {evaluation.msrp > 0 ? ` · MSRP ${formatMoney(evaluation.msrp)}` : ""}
            </dd>
          </div>
        </dl>

        <div className="h-8 w-px shrink-0 bg-slate-700/80" aria-hidden="true" />

        <div className="ml-auto flex max-w-full shrink-0 flex-wrap items-center justify-end gap-1.5 md:gap-2">
          <button
            type="button"
            disabled={disabled}
            onClick={onBuy}
            className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-700/80 bg-slate-900/90 px-2.5 py-2 text-sm font-medium text-slate-200 transition hover:border-sky-400/60 hover:bg-slate-800/90 disabled:cursor-not-allowed disabled:opacity-40 md:px-3"
          >
            <ShoppingCart className="h-4 w-4" aria-hidden="true" />
            Buy Build ({buyCount})
          </button>
          <button
            type="button"
            onClick={onHelp}
            className="inline-flex h-9 shrink-0 items-center whitespace-nowrap rounded-lg border border-emerald-400/50 bg-emerald-600/20 px-2.5 py-2 text-sm font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/30 md:px-3"
          >
            Need Help?
          </button>
          <button
            type="button"
            disabled={disabled}
            onClick={onShare}
            className="inline-flex h-9 shrink-0 items-center whitespace-nowrap rounded-lg bg-cyan-400/90 px-2.5 py-2 text-sm font-semibold text-slate-950 shadow-[0_0_16px_rgba(34,211,238,0.22)] transition hover:bg-cyan-300 disabled:opacity-40 md:px-3"
          >
            Share Build
          </button>
          <button
            type="button"
            disabled={disabled}
            onClick={onClear}
            className="inline-flex h-9 shrink-0 items-center whitespace-nowrap rounded-lg border border-slate-800 px-2.5 py-2 text-sm text-slate-400 transition hover:border-rose-500/40 hover:bg-rose-950/30 hover:text-rose-300 disabled:opacity-40 md:px-3"
          >
            Clear Build
          </button>
        </div>
      </div>
    </header>
  )
}
