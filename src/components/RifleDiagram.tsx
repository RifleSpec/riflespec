import { useState } from "react"
import { CAT } from "../categories"
import { cx } from "../cx"
import type { Issue, Loadout } from "../types"

const PILL_TONE = {
  idle: "border-slate-700 bg-slate-950/60 text-slate-400",
  partial: "border-sky-400/80 bg-sky-500/15 text-sky-300",
  done: "border-emerald-400/80 bg-emerald-500/15 text-emerald-300",
  warning: "border-amber-400/80 bg-amber-500/15 text-amber-200",
  error: "border-red-400/80 bg-red-500/15 text-red-200",
} as const

type ZoneTone = keyof typeof PILL_TONE

export const ZONES = [
  {
    id: "stock",
    label: "Stock & Buffer",
    color: [CAT.stock, CAT.bufferTube, CAT.buffer],
    section: "core",
    scroll: "build-group-buffer",
    cards: ["buffer"],
    points: "33,190 223,189 301,193 301,222 238,225 208,241 164,263 119,284 80,303 55,320 43,312 34,243 30,208",
  },
  {
    id: "lower",
    label: "Lower",
    color: [CAT.lower],
    section: "core",
    scroll: "build-group-receivers",
    cards: ["receivers"],
    points: "298,222 530,221 533,243 527,278 519,324 515,367 501,393 467,397 446,381 438,337 433,295 423,259 333,255 330,298 347,325 336,356 310,353 289,337 283,298 295,245",
  },
  {
    id: "upper",
    label: "Upper & BCG",
    color: [CAT.upper, CAT.bcg, CAT.charging],
    section: "core",
    scroll: "build-group-receivers",
    cards: ["receivers", "bcg"],
    points: "295,222 295,196 313,177 372,172 561,172 567,179 567,222",
  },
  {
    id: "optic",
    label: "Optic",
    color: [CAT.optic],
    section: "optics",
    scroll: "build-group-optics-sights",
    cards: ["optics-sights"],
    points: "406,142 409,122 424,108 439,102 467,107 504,118 537,118 539,153 504,160 458,161 423,151",
  },
  {
    id: "handguard",
    label: "Handguard",
    color: [CAT.handguard],
    section: "core",
    scroll: "build-group-handguard-muzzle",
    cards: ["handguard-muzzle"],
    points: "568,175 801,175 801,220 783,233 568,230",
  },
  {
    id: "barrel",
    label: "Barrel & Gas",
    color: [CAT.barrel, CAT.gasBlock, CAT.gasTube],
    section: "core",
    scroll: "build-group-barrel-gas",
    cards: ["barrel-gas"],
    points: "798,169 826,163 839,183 848,204 905,196 905,221 851,222 832,235 814,230 798,218",
  },
  {
    id: "muzzle",
    label: "Muzzle",
    color: [CAT.muzzle],
    section: "core",
    scroll: "build-group-handguard-muzzle",
    cards: ["handguard-muzzle"],
    points: "902,193 970,193 972,209 969,224 902,224",
  },
] as const

export type ZoneId = (typeof ZONES)[number]["id"]

const STATUS_PAINT: Record<Exclude<ZoneTone, "partial">, string> = {
  idle: "transparent",
  done: "#10b981",
  warning: "#d97706",
  error: "#dc2626",
}

const HOVER_PAINT = "#38bdf8"
const UPPER_AWAITING_BCG = "#3b82f6"

export function RifleDiagram({
  loadout,
  issues,
  hidden,
  onFocus,
}: {
  loadout: Loadout
  issues: Issue[]
  hidden: Set<string>
  onFocus: (zoneId: ZoneId) => void
}) {
  const [hovered, setHovered] = useState<ZoneId | null>(null)

  function toneFor(categories: readonly string[]): Exclude<ZoneTone, "partial"> {
    const visible = categories.filter((category) => !hidden.has(category))
    if (visible.length === 0) return "idle"
    const picked = visible.filter((category) => loadout[category])
    const selected = new Set(picked)
    const zoneIssues = issues.filter(
      (issue) => issue.severity !== "info" && issue.slots.some((slot) => selected.has(slot)),
    )
    if (picked.length === 0) return "idle"
    if (zoneIssues.some((issue) => issue.severity === "error")) return "error"
    if (zoneIssues.some((issue) => issue.severity === "warning")) return "warning"
    return "done"
  }

  const toneOf = (id: ZoneId) => toneFor(ZONES.find((zone) => zone.id === id)?.color ?? [])
  const upperReady = Boolean(loadout[CAT.upper]) && Boolean(loadout[CAT.bcg])
  const hoveredZone = ZONES.find((zone) => zone.id === hovered)

  function paintFor(id: ZoneId) {
    if (hovered === id) return HOVER_PAINT
    const tone = toneOf(id)
    if (tone === "done" && id === "upper" && !upperReady) return UPPER_AWAITING_BCG
    return STATUS_PAINT[tone]
  }

  return (
    <div className="relative rounded-2xl border border-slate-800/80 bg-slate-900/40 px-4 pt-10 pb-4">
      <p className="absolute top-3.5 left-4 text-[11px] font-medium text-sky-300 drop-shadow-[0_0_8px_rgba(56,189,248,0.7)]">
        {hoveredZone ? hoveredZone.label : "Click any zone to jump to section"}
      </p>
      <div
        className="relative mx-auto inline-block w-full max-w-4xl bg-transparent"
        style={{ aspectRatio: "1344 / 756" }}
      >
        <img
          src="/rifle-assembled.png"
          alt="Interactive AR-15 schematic"
          draggable={false}
          className="pointer-events-none relative z-10 block h-auto w-full select-none"
        />
        <svg
          viewBox="0 0 1000 500"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 z-20 h-full w-full"
        >
          {ZONES.map((zone) => {
            const paint = paintFor(zone.id)
            const active = paint !== "transparent"
            return (
              <polygon
                key={zone.id}
                points={zone.points}
                fill={paint}
                fillOpacity={active ? 0.22 : 0}
                stroke={paint}
                strokeWidth={active ? 2 : 0}
                strokeLinejoin="round"
                className="pointer-events-auto cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={zone.label}
                onMouseEnter={() => setHovered(zone.id)}
                onMouseLeave={() => setHovered((current) => (current === zone.id ? null : current))}
                onFocus={() => setHovered(zone.id)}
                onBlur={() => setHovered((current) => (current === zone.id ? null : current))}
                onClick={() => onFocus(zone.id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault()
                    onFocus(zone.id)
                  }
                }}
              />
            )
          })}
        </svg>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
        {ZONES.map((zone) => (
          <button
            key={zone.id}
            type="button"
            onClick={() => onFocus(zone.id)}
            onMouseEnter={() => setHovered(zone.id)}
            onMouseLeave={() => setHovered((current) => (current === zone.id ? null : current))}
            className={cx(
              "cursor-pointer rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-wide whitespace-nowrap transition hover:border-sky-400/70 hover:text-slate-100 sm:px-3 sm:text-[11px]",
              PILL_TONE[toneOf(zone.id) === "done" && zone.id === "upper" && !upperReady ? "partial" : toneOf(zone.id)],
            )}
          >
            {zone.label}
          </button>
        ))}
      </div>
    </div>
  )
}
