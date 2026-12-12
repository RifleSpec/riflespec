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

  return (
    <div className="fixed inset-x-0 bottom-0 z-40">
      {open && (
        <div className="max-h-72 overflow-y-auto border-t border-line bg-[#111B2E] px-4 py-3 shadow-[0_-12px_40px_rgba(0,0,0,0.35)]">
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
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className={cx(
          "flex w-full items-center gap-3 border-t px-4 py-3 text-left",
          tone === "error" && "border-bad/50 bg-bad/10 text-bad",
          tone === "warning" && "border-warn/50 bg-warn/10 text-warn",
          tone === "ok" && "border-ok/50 bg-ok/10 text-ok",
        )}
      >
        <span className="mx-auto flex w-full max-w-6xl items-center gap-3">
          <span className="h-2 w-2 shrink-0 rounded-full bg-current" />
          <span className="text-sm font-semibold">{headline}</span>
          <span className="min-w-0 flex-1 truncate text-xs text-steel">{summary}</span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-mute">
            {open ? "Hide" : "Details"}
          </span>
        </span>
      </button>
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
