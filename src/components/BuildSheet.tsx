import { Check, ExternalLink } from "lucide-react"
import { useState } from "react"
import { ALL_CATEGORIES, SECTIONS, extraCategories } from "../categories"
import { cx } from "../cx"
import { formatMoney, formatOz, inlineSpecs, partWeightOz } from "../format"
import type { Build, Issue, Loadout, Part, Severity } from "../types"

function Chevron({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 16 16" className={cx("h-4 w-4 text-mute transition", open && "rotate-180")} aria-hidden="true">
      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

function issueTone(severity: Severity): string {
  if (severity === "error") return "text-bad"
  if (severity === "warning") return "text-warn"
  return "text-steel"
}

function SlotRow({
  category,
  loadout,
  issues,
  onChoose,
  onBuy,
  onToggleOwned,
  onRemove,
}: {
  category: string
  loadout: Loadout
  issues: Issue[]
  onChoose: (category: string) => void
  onBuy: (category: string) => void
  onToggleOwned: (category: string) => void
  onRemove: (category: string) => void
}) {
  const selection = loadout[category]
  const slotIssues = issues.filter((issue) => issue.slots.includes(category))
  const worst = slotIssues.some((issue) => issue.severity === "error")
    ? "border-l-bad"
    : slotIssues.some((issue) => issue.severity === "warning")
      ? "border-l-warn"
      : "border-l-transparent"

  return (
    <div className={cx("border-b border-l-2 border-b-line px-4 py-3 last:border-b-0 hover:bg-row", worst)} data-slot={category}>
      <div className="grid gap-3 md:grid-cols-[11.5rem_minmax(0,1fr)_auto] md:items-center">
        <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">{category}</div>
        {selection ? (
          <>
            <div className="min-w-0">
              <button type="button" className="text-left" onClick={() => onChoose(category)}>
                <p className="text-[11px] uppercase tracking-[0.14em] text-cyan">{selection.part.brand}</p>
                <p className="text-sm font-medium text-white">{selection.part.model}</p>
              </button>
              <p className="mt-1 font-mono text-[11px] text-steel">{inlineSpecs(selection.part).join(" · ")}</p>
              <p className="mt-1 text-xs text-mute">
                {selection.part.rating != null && (
                  <span className="nums mr-3 text-steel">
                    {selection.part.rating.toFixed(1)} · {selection.part.review_count ?? 0}
                  </span>
                )}
                {selection.part.retailer_url ? (
                  <a
                    href={selection.part.retailer_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-cyan hover:text-flare"
                  >
                    {selection.part.retailer_name ?? "Retailer"}
                  </a>
                ) : (
                  selection.part.retailer_name
                )}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 md:justify-end">
              <div className="nums text-right font-mono text-sm text-steel">{formatOz(partWeightOz(selection.part))} oz</div>
              <div className="text-right">
                <div className="nums font-mono text-sm text-white">
                  {selection.owned ? "Owned" : selection.part.lowest_price == null ? "—" : formatMoney(selection.part.lowest_price)}
                </div>
                {selection.owned && selection.part.lowest_price != null && (
                  <div className="nums font-mono text-[11px] text-mute line-through">
                    {formatMoney(selection.part.lowest_price)}
                  </div>
                )}
              </div>
              {!selection.owned && selection.part.retailer_url && (
                <button
                  type="button"
                  onClick={() => {
                    const url = selection.part.retailer_url
                    if (!url) return
                    window.open(url, "_blank", "noopener,noreferrer")
                    onBuy(category)
                  }}
                  className="inline-flex items-center gap-1 rounded-md border border-cyan-500/40 bg-cyan-500/10 px-2.5 py-1 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-500/20 hover:text-white"
                >
                  Buy
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                aria-pressed={selection.owned}
                title="Already owned. Price is excluded and weight stays."
                onClick={() => onToggleOwned(category)}
                className={
                  selection.owned
                    ? "inline-flex items-center gap-1.5 rounded-full border border-emerald-400/50 bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.2)] transition-all"
                    : "inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/70 px-2.5 py-1 text-xs font-medium text-slate-400 transition-all hover:border-slate-500 hover:text-slate-200"
                }
              >
                {selection.owned ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                ) : (
                  <span className="h-3 w-3 rounded-full border border-slate-600" aria-hidden="true" />
                )}
                Owned
              </button>
              <button
                type="button"
                aria-label={`Remove ${category}`}
                onClick={() => onRemove(category)}
                className="grid h-8 w-8 place-items-center rounded-md border border-line text-mute hover:border-bad hover:text-bad"
              >
                ×
              </button>
            </div>
          </>
        ) : (
          <div className="md:col-span-2">
            <button
              type="button"
              onClick={() => onChoose(category)}
              className="inline-flex items-center gap-2 rounded-md bg-cyan px-3 py-2 text-sm font-semibold text-bg hover:bg-flare"
            >
              <span aria-hidden="true">+</span>
              Choose {category}
            </button>
          </div>
        )}
      </div>
      {slotIssues.length > 0 && (
        <ul className="mt-2 space-y-1 md:pl-[11.5rem]">
          {slotIssues.map((issue) => (
            <li key={issue.id} className={cx("text-xs", issueTone(issue.severity))}>
              {issue.title}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export function BuildSheet({
  parts,
  loadout,
  issues,
  onChoose,
  onBuy,
  onToggleOwned,
  onRemove,
}: {
  parts: Part[]
  build: Build
  loadout: Loadout
  issues: Issue[]
  onChoose: (category: string) => void
  onBuy: (category: string) => void
  onToggleOwned: (category: string) => void
  onRemove: (category: string) => void
}) {
  const extras = extraCategories(parts.map((part) => part.category))
  const sections = extras.length
    ? [...SECTIONS, { id: "other", index: "04", title: "Other", categories: extras }]
    : SECTIONS
  const [open, setOpen] = useState<Record<string, boolean>>({ core: true, optics: true, gear: true, other: true })

  return (
    <div className="space-y-4">
      {sections.map((section) => {
        const picked = section.categories.filter((category) => loadout[category]).length
        const isOpen = open[section.id] !== false
        return (
          <section key={section.id} className="overflow-hidden rounded-lg border border-line bg-card">
            <button
              type="button"
              className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left hover:bg-row"
              aria-expanded={isOpen}
              onClick={() => setOpen((current) => ({ ...current, [section.id]: !isOpen }))}
            >
              <span className="flex min-w-0 items-baseline gap-3">
                <span className="nums font-mono text-xs text-cyan">{section.index}</span>
                <span className="font-display text-xl tracking-[0.14em] text-white">{section.title.toUpperCase()}</span>
              </span>
              <span className="flex items-center gap-3">
                <span className="nums font-mono text-xs text-mute">
                  {picked} / {section.categories.length}
                </span>
                <Chevron open={isOpen} />
              </span>
            </button>
            {isOpen &&
              section.categories.map((category) => (
                <SlotRow
                  key={category}
                  category={category}
                  loadout={loadout}
                  issues={issues}
                  onChoose={onChoose}
                  onBuy={onBuy}
                  onToggleOwned={onToggleOwned}
                  onRemove={onRemove}
                />
              ))}
          </section>
        )
      })}
      <p className="sr-only">{ALL_CATEGORIES.length} build slots</p>
    </div>
  )
}
