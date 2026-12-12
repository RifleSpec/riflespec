import { ChevronDown, ChevronUp } from "lucide-react"
import { useState } from "react"
import { cx } from "../cx"
import type { Evaluation, Issue } from "../types"

export function CompatibilityBar({
  evaluation,
  selectedCount,
}: {
  evaluation: Evaluation
  selectedCount: number
}) {
  const [open, setOpen] = useState(false)
  if (selectedCount < 2) return null

  const errors = evaluation.issues.filter((issue) => issue.severity === "error")
  const warnings = evaluation.issues.filter((issue) => issue.severity === "warning")
  const notices = evaluation.issues.filter((issue) => issue.severity === "info")
  const tone = errors.length > 0 ? "error" : warnings.length > 0 ? "warning" : "ok"
  const headline =
    tone === "error" ? "Compatibility Issue" : tone === "warning" ? "Possible Compatibility Issue" : "Compatible"
  const summary =
    tone === "error"
      ? `${errors.length} ${errors.length === 1 ? "conflict" : "conflicts"} · ${errors[0]?.title}`
      : tone === "warning"
        ? `${warnings.length} ${warnings.length === 1 ? "warning" : "warnings"} · ${warnings[0]?.title}`
        : `${selectedCount} parts selected`

  const groups = [
    { id: "error", label: "Conflicts", items: errors },
    { id: "warning", label: "Warnings", items: warnings },
    { id: "info", label: "Notices", items: notices },
  ].filter((group) => group.items.length > 0)

  const surface =
    tone === "error"
      ? "border-red-400 bg-red-950"
      : tone === "warning"
        ? "border-amber-400 bg-amber-950"
        : "border-emerald-400 bg-emerald-950"
  const dot =
    tone === "error" ? "bg-red-400" : tone === "warning" ? "bg-amber-400" : "bg-emerald-400"
  const detailButton =
    tone === "error"
      ? "border-red-400 bg-red-400/15 text-red-100 hover:bg-red-400/25"
      : tone === "warning"
        ? "border-amber-400 bg-amber-400/15 text-amber-100 hover:bg-amber-400/25"
        : "border-emerald-400 bg-emerald-400/15 text-emerald-100 hover:bg-emerald-400/25"

  return (
    <div className="fixed inset-x-0 bottom-0 z-40">
      {open && (
        <div className="max-h-72 overflow-y-auto border-t border-line bg-[#111B2E] px-4 py-3 shadow-[0_-12px_40px_rgba(0,0,0,0.45)] sm:px-6">
          <div className="mx-auto max-w-6xl space-y-4">
            {groups.length === 0 && <p className="text-sm text-steel">No fitment issues on the parts selected.</p>}
            {groups.map((group) => (
              <section key={group.id}>
                <h2
                  className={cx(
                    "text-[10px] font-semibold uppercase tracking-[0.18em]",
                    group.id === "error" ? "text-bad" : group.id === "warning" ? "text-warn" : "text-mute",
                  )}
                >
                  {group.label}
                </h2>
                <ul className="mt-2 space-y-2">
                  {group.items.map((issue) => (
                    <IssueLine key={issue.id} issue={issue} />
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      )}
      <div
        className={cx(
          "grid min-h-[52px] grid-cols-[1fr_auto_1fr] items-center border-t-2 px-4 shadow-[0_-8px_24px_rgba(0,0,0,0.65)] sm:px-6",
          surface,
        )}
      >
        <span />
        <div className="flex max-w-[70vw] items-center justify-center gap-2 px-2 text-center text-white">
          <span className={cx("h-2 w-2 shrink-0 rounded-full", dot)} />
          <span className="text-sm font-semibold text-white">{headline}</span>
          <span className="hidden min-w-0 truncate text-xs text-white/80 sm:inline">{summary}</span>
        </div>
        <div className="flex justify-end">
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className={cx(
              "inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold tracking-wide",
              detailButton,
            )}
          >
            {open ? "Hide" : "Details"}
            {open ? <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" /> : <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />}
          </button>
        </div>
      </div>
    </div>
  )
}

function IssueLine({ issue }: { issue: Issue }) {
  return (
    <li className="text-sm">
      <p className="font-medium text-white">
        {issue.badge ? `${issue.badge} · ` : ""}
        {issue.title}
      </p>
      <p className="text-steel">{issue.detail}</p>
    </li>
  )
}
