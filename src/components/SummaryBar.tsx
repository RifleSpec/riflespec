import { House as HomeIcon, ShoppingCart } from "lucide-react"
import { formatMoney, formatOz, formatWeightPair } from "../format"
import type { Evaluation } from "../types"
import { AboutPill, LogoLink, NAV_PILL } from "./LogoLink"

export function SummaryBar({
  evaluation,
  buyCount,
  disabled,
  onBuy,
  onShare,
  onClear,
  onHome,
}: {
  evaluation: Evaluation
  buyCount: number
  disabled?: boolean
  onBuy: () => void
  onShare: () => void
  onClear: () => void
  onHome: () => void
}) {
  return (
    <header className="sticky top-0 z-30 max-w-full overflow-x-clip border-b border-line bg-card/95 backdrop-blur md:overflow-visible lg:overflow-x-auto">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2.5 px-3 py-2.5 md:flex-row md:flex-wrap md:items-center md:gap-x-2 md:gap-y-2 md:py-2 lg:flex-nowrap lg:gap-x-3 lg:px-4">
        <div className="flex min-w-0 items-center gap-2 md:w-auto md:flex-wrap">
          <LogoLink className="max-md:!w-36 max-md:!shrink transition hover:opacity-80" />
          <div className="ml-auto flex shrink-0 items-center gap-2 md:ml-0">
            <button type="button" onClick={onHome} className={NAV_PILL}>
              <HomeIcon className="h-4 w-4" aria-hidden="true" />
              Home
            </button>
            <AboutPill />
          </div>
        </div>

        <div className="hidden h-8 w-px shrink-0 bg-slate-700/80 md:block" aria-hidden="true" />

        <dl className="grid min-w-0 grid-cols-2 gap-3 md:flex md:flex-wrap md:items-center md:gap-x-4 md:gap-y-1">
          <div className="min-w-0">
            <dt className="text-[10px] font-medium uppercase tracking-[0.18em] text-mute">Total weight</dt>
            <dd className="nums truncate font-mono text-lg text-white md:whitespace-nowrap">{formatWeightPair(evaluation.weightOz)}</dd>
            <dd className="nums truncate font-mono text-xs text-steel md:whitespace-nowrap">{formatOz(evaluation.weightOz)} oz</dd>
          </div>
          <div className="hidden h-8 w-px shrink-0 bg-slate-700/80 md:block" aria-hidden="true" />
          <div className="min-w-0">
            <dt className="text-[10px] font-medium uppercase tracking-[0.18em] text-mute">Total price</dt>
            <dd className="nums truncate font-mono text-lg text-flare md:whitespace-nowrap">{formatMoney(evaluation.price)}</dd>
            <dd className="truncate text-xs text-mute md:whitespace-nowrap">
              {evaluation.ownedCount ? "Owned parts excluded" : "Lowest listed prices"}
              {evaluation.msrp > 0 ? ` · MSRP ${formatMoney(evaluation.msrp)}` : ""}
            </dd>
          </div>
        </dl>

        <div className="hidden h-8 w-px shrink-0 bg-slate-700/80 md:block" aria-hidden="true" />

        <div className="grid min-w-0 grid-cols-2 gap-2 md:ml-auto md:flex md:w-auto md:shrink-0 md:flex-wrap md:items-center md:gap-1.5">
          <button
            type="button"
            disabled={disabled}
            onClick={onBuy}
            className="col-span-2 inline-flex h-10 min-w-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-700/80 bg-slate-900/90 px-3 text-xs font-medium text-slate-200 transition hover:border-sky-400/60 hover:bg-slate-800/90 disabled:cursor-not-allowed disabled:opacity-40 md:col-auto md:h-auto md:shrink-0 md:justify-start md:py-1.5"
          >
            <ShoppingCart className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Buy Build ({buyCount})
          </button>
          <button
            type="button"
            disabled={disabled}
            onClick={onShare}
            className="inline-flex h-10 min-w-0 items-center justify-center whitespace-nowrap rounded-lg bg-cyan-400/90 px-3 text-xs font-semibold text-slate-950 shadow-[0_0_16px_rgba(34,211,238,0.22)] transition hover:bg-cyan-300 disabled:opacity-40 md:h-auto md:shrink-0 md:py-1.5"
          >
            Share Build
          </button>
          <button
            type="button"
            disabled={disabled}
            onClick={onClear}
            className="inline-flex h-10 min-w-0 items-center justify-center whitespace-nowrap rounded-lg border border-slate-800 px-3 text-xs text-slate-400 transition hover:border-rose-500/40 hover:bg-rose-950/30 hover:text-rose-300 disabled:opacity-40 md:h-auto md:shrink-0 md:py-1.5"
          >
            Clear Build
          </button>
        </div>
      </div>
    </header>
  )
}
