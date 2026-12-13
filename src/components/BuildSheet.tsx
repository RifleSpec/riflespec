import { Check, ExternalLink } from "lucide-react"
import { useEffect, useState, type CSSProperties, type ReactNode } from "react"
import { ALL_CATEGORIES, CAT, CORE_GROUPS, SECTIONS, extraCategories } from "../categories"
import { hiddenCategories, isDirectThreadSuppressor, muzzleFitsSuppressor } from "../compatibility"
import { isQdMountSystem } from "../data/parts"
import { PartThumb } from "./PartThumb"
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

function slotTone(issues: Issue[]): "error" | "warning" | "ok" {
  const active = issues.filter((issue) => issue.severity !== "info")
  if (active.some((issue) => issue.severity === "error")) return "error"
  if (active.some((issue) => issue.severity === "warning")) return "warning"
  return "ok"
}

const ZONE_FILL = {
  idle: "fill-slate-800/70 stroke-slate-500",
  partial: "fill-sky-500/20 stroke-sky-400",
  done: "fill-emerald-500/35 stroke-emerald-400 drop-shadow-[0_0_6px_rgba(16,185,129,0.7)]",
  warning: "fill-amber-400/35 stroke-amber-400 drop-shadow-[0_0_6px_rgba(245,158,11,0.75)]",
  error: "fill-red-500/35 stroke-red-400 drop-shadow-[0_0_6px_rgba(239,68,68,0.75)]",
} as const

const PILL_TONE = {
  idle: "border-slate-700 bg-slate-950/60 text-slate-400",
  partial: "border-sky-400/80 bg-sky-500/15 text-sky-300",
  done: "border-emerald-400/80 bg-emerald-500/15 text-emerald-300",
  warning: "border-amber-400/80 bg-amber-500/15 text-amber-200",
  error: "border-red-400/80 bg-red-500/15 text-red-200",
} as const

const ZONES = [
  {
    id: "stock",
    label: "Stock & Buffer",
    color: [CAT.stock, CAT.bufferTube, CAT.buffer],
    section: "core",
    scroll: "build-group-buffer",
    cards: ["buffer"],
  },
  {
    id: "lower",
    label: "Lower",
    color: [CAT.lower],
    section: "core",
    scroll: "build-group-receivers",
    cards: ["receivers"],
  },
  {
    id: "upper",
    label: "Upper & BCG",
    color: [CAT.upper, CAT.bcg, CAT.charging],
    section: "core",
    scroll: "build-group-receivers",
    cards: ["receivers", "bcg"],
  },
  {
    id: "optic",
    label: "Optic",
    color: [CAT.optic],
    section: "optics",
    scroll: "build-group-optics-sights",
    cards: ["optics-sights"],
  },
  {
    id: "handguard",
    label: "Handguard",
    color: [CAT.handguard],
    section: "core",
    scroll: "build-group-handguard-muzzle",
    cards: ["handguard-muzzle"],
  },
  {
    id: "barrel",
    label: "Barrel & Gas",
    color: [CAT.barrel, CAT.gasBlock, CAT.gasTube],
    section: "core",
    scroll: "build-group-barrel-gas",
    cards: ["barrel-gas"],
  },
  {
    id: "muzzle",
    label: "Muzzle",
    color: [CAT.muzzle],
    section: "core",
    scroll: "build-group-handguard-muzzle",
    cards: ["handguard-muzzle"],
  },
] as const

const SUBGROUPS: Record<string, { id: string; title: string; categories: string[] }[]> = {
  optics: [
    { id: "optics-sights", title: "Optics & Sights", categories: [CAT.optic, CAT.opticMount, CAT.irons] },
    { id: "suppressor-mount", title: "Suppressor & Mount", categories: [CAT.suppressor, CAT.suppressorMount] },
  ],
  gear: [
    { id: "grips-bipods", title: "Grips & Bipods", categories: [CAT.foregrip, CAT.bipod] },
    { id: "lights-magazines", title: "Lights, Magazines & Rail Accessories", categories: [CAT.light, CAT.magazine, CAT.rail] },
  ],
}

function attachmentOpacity(visible: boolean): string {
  return cx("pointer-events-none transition-opacity duration-300", visible ? "opacity-100" : "opacity-0")
}

function RifleSilhouette({
  toneOf,
  onFocus,
  magazine,
  foregrip,
  bipod,
  light,
}: {
  toneOf: (id: (typeof ZONES)[number]["id"]) => keyof typeof ZONE_FILL
  onFocus: (zoneId: (typeof ZONES)[number]["id"]) => void
  magazine: boolean
  foregrip: "none" | "angled" | "vertical"
  bipod: boolean
  light: boolean
}) {
  return (
    <>
      <Zone label="Stock & Buffer" tone={toneOf("stock")} onOpen={() => onFocus("stock")}>
        <path
          fillRule="evenodd"
          d="M 35 72 L 155 68 L 165 78 L 235 78 L 235 102 L 165 102 L 145 148 L 118 148 L 132 108 L 52 142 L 35 135 Z M 58 118 L 86 112 L 72 132 Z"
        />
        <path d="M228 70 h10 v36 h-10 Z" />
      </Zone>
      <Zone label="Lower" tone={toneOf("lower")} onOpen={() => onFocus("lower")}>
        <path d="M 238 102 L 385 102 L 385 132 L 372 152 L 332 152 L 325 134 L 292 134 L 285 154 L 258 154 L 245 215 L 214 212 L 232 146 L 238 122 Z" />
        <path d="M292 136 H322" fill="none" strokeWidth="2" pointerEvents="none" />
      </Zone>
      <Zone label="Upper & BCG" tone={toneOf("upper")} onOpen={() => onFocus("upper")}>
        <path d="M 238 68 L 392 68 L 392 102 L 238 102 Z" />
        <path d="M226 68 h12 v8 h-12 Z" />
        {Array.from({ length: 13 }, (_, index) => (
          <rect key={index} x={250 + index * 10} y={63} width={6} height={5} pointerEvents="none" />
        ))}
        <path d="M248 74 l7 7 h-7 Z" pointerEvents="none" />
        <circle cx="262" cy="86" r="4.5" pointerEvents="none" />
        <path d="M300 76 h52 v14 h-52 Z" fill="none" strokeWidth="2" pointerEvents="none" />
      </Zone>
      <Zone label="Handguard" tone={toneOf("handguard")} onOpen={() => onFocus("handguard")}>
        <path
          fillRule="evenodd"
          d="M 392 68 L 625 71 L 625 101 L 392 102 Z M430 82 h40 v6 h-40 Z M490 82 h40 v6 h-40 Z M550 82 h40 v6 h-40 Z M600 82.4 h18 v6 h-18 Z"
        />
      </Zone>
      <Zone label="Barrel & Gas" tone={toneOf("barrel")} onOpen={() => onFocus("barrel")}>
        <path d="M 625 81 L 785 81 L 785 91 L 625 91 Z" />
        <path d="M638 74 H662 V81 H638 Z" />
        <path d="M392 75.4 H638 V77.2 H392 Z" />
      </Zone>
      <Zone label="Muzzle" tone={toneOf("muzzle")} onOpen={() => onFocus("muzzle")}>
        <path
          fillRule="evenodd"
          d="M 785 79 L 832 79 L 836 82 L 836 90 L 832 93 L 785 93 Z M798 79 v14 h3.2 V79 Z M810 79 v14 h3.2 V79 Z M822 79 v14 h3.2 V79 Z"
        />
      </Zone>
      <Zone label="Optic" tone={toneOf("optic")} onOpen={() => onFocus("optic")}>
        <path d="M 272 34 L 358 34 L 364 40 L 364 54 L 358 58 L 336 58 L 336 63 L 294 63 L 294 58 L 272 58 L 266 54 L 266 40 Z" />
      </Zone>
      <g className={attachmentOpacity(magazine)} fill="#10b981" fillOpacity={0.18} stroke="#10b981" strokeWidth={1.5}>
        <path d="M332 152 H372 V200 L381 244 L388 250 L334 246 L341 244 L332 200 Z" />
        <path d="M335 168 H369 M335 184 H369 M339 221 L373 218" fill="none" strokeWidth={0.7} />
      </g>
      <g className={attachmentOpacity(foregrip === "angled")} fill="#10b981" fillOpacity={0.18} stroke="#10b981" strokeWidth={1.5}>
        <path d="M470 104 L530 104 L524 114 L488 142 L476 132 Z" />
      </g>
      <g className={attachmentOpacity(foregrip === "vertical")} fill="#10b981" fillOpacity={0.18} stroke="#10b981" strokeWidth={1.5}>
        <path d="M496 104 H524 L522 112 L518 150 H502 L498 112 Z" />
      </g>
      <g className={attachmentOpacity(bipod)} fill="#10b981" fillOpacity={0.18} stroke="#10b981" strokeWidth={1.5}>
        <path d="M588 103 H624 V113 H588 Z" />
        <path d="M594 113 L576 168 H582 L600 113 Z" />
        <path d="M618 113 L636 168 H630 L612 113 Z" />
      </g>
      <g className={attachmentOpacity(light)} fill="#10b981" fillOpacity={0.18} stroke="#10b981" strokeWidth={1.5}>
        <rect x={548} y={50} width={54} height={16} rx={2} />
        <circle cx={606} cy={58} r={7} />
      </g>
    </>
  )
}

function RifleDiagram({
  loadout,
  issues,
  hidden,
  onFocus,
}: {
  loadout: Loadout
  issues: Issue[]
  hidden: Set<string>
  onFocus: (zoneId: (typeof ZONES)[number]["id"]) => void
}) {
  function toneFor(categories: readonly string[]): keyof typeof ZONE_FILL {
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

  const toneOf = (id: (typeof ZONES)[number]["id"]) => toneFor(ZONES.find((zone) => zone.id === id)?.color ?? [])
  const foregripPart = loadout[CAT.foregrip]?.part
  const foregripName = `${foregripPart?.model ?? ""} ${foregripPart?.notes ?? ""}`
  const foregrip = !foregripPart ? "none" : /angled|handstop|hand stop/i.test(foregripName) ? "angled" : "vertical"
  const attachments = {
    magazine: !!loadout[CAT.magazine],
    foregrip,
    bipod: !!loadout[CAT.bipod],
    light: !!loadout[CAT.light],
  } as const

  return (
    <div className="relative rounded-2xl border border-slate-800/80 bg-slate-900/40 px-4 pt-10 pb-4">
      <p className="absolute top-3.5 left-4 text-[11px] font-medium text-sky-300 drop-shadow-[0_0_8px_rgba(56,189,248,0.7)]">
        Click any zone to jump to section
      </p>
      <svg viewBox="15 22 840 232" className="mx-auto h-28 w-full max-w-3xl sm:h-36">
        <title>AR-15 carbine. Select a zone to jump to that section.</title>
        <RifleSilhouette toneOf={toneOf} onFocus={onFocus} {...attachments} />
      </svg>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
        {ZONES.map((zone) => (
          <button
            key={zone.id}
            type="button"
            onClick={() => onFocus(zone.id)}
            className={cx(
              "cursor-pointer rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-wide whitespace-nowrap transition hover:border-sky-400/70 hover:text-slate-100 sm:px-3 sm:text-[11px]",
              PILL_TONE[toneOf(zone.id)],
            )}
          >
            {zone.label}
          </button>
        ))}
      </div>
    </div>
  )
}

function Zone({
  label,
  tone,
  onOpen,
  children,
}: {
  label: string
  tone: keyof typeof ZONE_FILL
  onOpen: () => void
  children: ReactNode
}) {
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      className={cx(
        "cursor-pointer outline-none transition hover:border-sky-400/70 hover:stroke-sky-400/70 hover:text-slate-100 hover:brightness-125",
        ZONE_FILL[tone],
      )}
      strokeWidth={3}
      onClick={onOpen}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault()
          onOpen()
        }
      }}
    >
      {children}
    </g>
  )
}

function SuppressorShortcut({ onClick }: { onClick: () => void }) {
  return (
    <p className="text-center text-xs text-slate-400">
      Looking for a suppressor?{" "}
      <button type="button" onClick={onClick} className="font-semibold text-sky-300 transition hover:text-sky-200">
        Optics & Suppressors →
      </button>
    </p>
  )
}

function SlotRow({
  category,
  loadout,
  issues,
  onChoose,
  onBuy,
  onToggleOwned,
  onRemove,
  onBrowseOptics,
  onMatchMuzzle,
}: {
  category: string
  loadout: Loadout
  issues: Issue[]
  onChoose: (category: string) => void
  onBuy: (category: string) => void
  onToggleOwned: (category: string) => void
  onRemove: (category: string) => void
  onBrowseOptics: () => void
  onMatchMuzzle: () => void
}) {
  const selection = loadout[category]
  const slotIssues = issues.filter((issue) => issue.slots.includes(category) && issue.id !== "nfa-can")
  const tone = selection ? slotTone(slotIssues) : "idle"
  const dot =
    tone === "error" ? "bg-red-400" : tone === "warning" ? "bg-amber-400" : selection ? "bg-sky-400" : "bg-slate-600"
  const sidebarAccent =
    tone === "error" ? "border-l-red-400" : tone === "warning" ? "border-l-amber-400" : selection ? "border-l-sky-400" : "border-l-transparent"

  const sidebar = (
    <div
      className={cx(
        "flex items-center gap-2.5 border-b border-slate-800/80 bg-slate-950/45 px-4 py-4 sm:border-r sm:border-b-0 border-l-4",
        sidebarAccent,
      )}
    >
      <span className={cx("h-1.5 w-1.5 shrink-0 rounded-full", dot)} />
      <span className="text-xs font-bold tracking-wider text-slate-200 uppercase">{category}</span>
    </div>
  )

  if (!selection) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-[220px_minmax(0,1fr)]" data-slot={category}>
        {sidebar}
        <div className="flex flex-col items-center justify-center gap-3 px-4 py-4">
          <button
            type="button"
            onClick={() => onChoose(category)}
            className="rounded-full border border-sky-400/70 bg-sky-500/15 px-5 py-2 text-sm font-medium text-sky-300 shadow-sm shadow-sky-500/10 transition hover:border-sky-400 hover:bg-sky-500 hover:text-slate-950"
          >
            <span aria-hidden="true">+ </span>
            Choose {category}
          </button>
          {category === CAT.muzzle && <SuppressorShortcut onClick={onBrowseOptics} />}
        </div>
      </div>
    )
  }

  const specs = inlineSpecs(selection.part)
  const mount = loadout[CAT.suppressorMount]?.part ?? null
  const muzzle = loadout[CAT.muzzle]?.part
  const needsMatchingMuzzle =
    category === CAT.suppressor &&
    isQdMountSystem(selection.part.mountSystem) &&
    !isDirectThreadSuppressor(selection.part) &&
    (!muzzle || !muzzleFitsSuppressor(muzzle, selection.part, mount))

  return (
    <div className="grid grid-cols-1 bg-slate-800/40 sm:grid-cols-[220px_minmax(0,1fr)]" data-slot={category}>
      {sidebar}
      <div className="min-w-0 px-4 py-3">
        <div className="flex min-w-0 flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="min-w-0">
            <button type="button" className="flex items-center gap-3 text-left" onClick={() => onChoose(category)}>
              <PartThumb key={selection.part.part_id} part={selection.part} />
              <span className="min-w-0">
                <p className="text-[11px] uppercase tracking-[0.14em] text-cyan">{selection.part.brand}</p>
                <p className="text-sm font-medium text-white">
                  {selection.part.model}
                  {selection.owned && selection.part.isOemStock && (
                    <span className="ml-2 align-middle rounded-full border border-emerald-400/40 bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-emerald-300">
                      Factory
                    </span>
                  )}
                </p>
              </span>
            </button>
            {specs.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {specs.map((spec) => (
                  <span
                    key={spec}
                    className="rounded-full border border-slate-700/80 bg-slate-900/90 px-2.5 py-0.5 text-xs text-slate-300"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            )}
            <p className="mt-1.5 text-xs text-mute">
              {selection.part.rating != null && (
                <span className="nums mr-3 text-steel">
                  {selection.part.rating.toFixed(1)} · {selection.part.review_count ?? 0}
                </span>
              )}
              {selection.part.retailer_url ? (
                <a href={selection.part.retailer_url} target="_blank" rel="noreferrer" className="text-cyan hover:text-flare">
                  {selection.part.retailer_name ?? "Retailer"}
                </a>
              ) : (
                selection.part.retailer_name
              )}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 md:justify-end">
            <div className="nums text-right font-mono text-sm text-steel">{formatOz(partWeightOz(selection.part))} oz</div>
            <div className="text-right">
              <div className="nums font-mono text-sm text-white">
                {selection.owned ? "Owned" : selection.part.lowest_price == null ? "—" : formatMoney(selection.part.lowest_price)}
              </div>
              {selection.owned && selection.part.lowest_price != null && (
                <div className="nums font-mono text-[11px] text-mute line-through">{formatMoney(selection.part.lowest_price)}</div>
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
        </div>
        {needsMatchingMuzzle && (
          <button
            type="button"
            onClick={onMatchMuzzle}
            className="mt-2 inline-flex rounded-full border border-emerald-400/50 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
          >
            Choose matching {selection.part.mountSystem} muzzle device →
          </button>
        )}
        {slotIssues.length > 0 && (
          <ul className="mt-2 space-y-1">
            {slotIssues.map((issue) => (
              <li key={issue.id} className={cx("text-xs", issueTone(issue.severity))}>
                {issue.title}
              </li>
            ))}
          </ul>
        )}
        {category === CAT.muzzle && (
          <div className="mt-3">
            <SuppressorShortcut onClick={onBrowseOptics} />
          </div>
        )}
      </div>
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
    ? [...SECTIONS, { id: "other", index: "05", title: "Other", categories: extras }]
    : SECTIONS
  const [open, setOpen] = useState<Record<string, boolean>>({
    core: true,
    optics: true,
    gear: true,
    "gear-cleaning": true,
    other: true,
  })
  const [pulse, setPulse] = useState<{ token: number; scroll: string; cards: readonly string[] } | null>(null)
  const hidden = hiddenCategories(loadout)

  useEffect(() => {
    if (!pulse) return
    const frame = requestAnimationFrame(() => {
      document.getElementById(pulse.scroll)?.scrollIntoView({ behavior: "smooth", block: "center" })
    })
    const timer = window.setTimeout(() => setPulse(null), 2000)
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(timer)
    }
  }, [pulse])

  function focusZone(zoneId: (typeof ZONES)[number]["id"]) {
    const zone = ZONES.find((item) => item.id === zoneId)
    if (!zone) return
    setOpen((current) => ({ ...current, [zone.section]: true }))
    setPulse({ token: Date.now(), scroll: zone.scroll, cards: zone.cards })
  }

  function highlightGroup(sectionId: string, groupId: string) {
    setOpen((current) => ({ ...current, [sectionId]: true }))
    setPulse({ token: Date.now(), scroll: `build-group-${groupId}`, cards: [groupId] })
  }

  return (
    <div className="space-y-4">
      <RifleDiagram loadout={loadout} issues={issues} hidden={hidden} onFocus={focusZone} />
      {sections.map((section) => {
        const visible = section.categories.filter((category) => !hidden.has(category))
        const picked = visible.filter((category) => loadout[category]).length
        const isOpen = open[section.id] !== false
        const defined = section.id === "core" ? CORE_GROUPS : SUBGROUPS[section.id] ?? [{ id: section.id, title: "", categories: section.categories }]
        const groups = defined
          .map((group) => ({
            ...group,
            categories: group.categories.filter((category) => !hidden.has(category)),
          }))
          .filter((group) => group.categories.length > 0)
        return (
          <section key={section.id}>
            <button
              type="button"
              className="flex w-full items-center justify-between gap-3 rounded-xl px-1 py-2 text-left"
              aria-expanded={isOpen}
              onClick={() => setOpen((current) => ({ ...current, [section.id]: !isOpen }))}
            >
              <span className="flex min-w-0 items-baseline gap-3">
                <span className="nums font-mono text-xs text-cyan">{section.index}</span>
                <span className="font-display text-xl tracking-[0.14em] text-white">{section.title.toUpperCase()}</span>
              </span>
              <span className="flex items-center gap-3">
                <span className="nums font-mono text-xs text-slate-400">
                  {picked} / {visible.length}
                </span>
                <Chevron open={isOpen} />
              </span>
            </button>
            {isOpen && (
              <div className="space-y-3">
                {groups.map((group) => {
                  const picked = group.categories.filter((category) => loadout[category])
                  const percent = group.categories.length === 0 ? 0 : Math.round((picked.length / group.categories.length) * 100)
                  const selected = new Set(picked)
                  const sectionIssues = issues.filter(
                    (issue) => issue.severity !== "info" && issue.slots.some((slot) => selected.has(slot)),
                  )
                  const progressColor = sectionIssues.some((issue) => issue.severity === "error")
                    ? "#ef4444"
                    : sectionIssues.some((issue) => issue.severity === "warning")
                      ? "#f59e0b"
                      : "#10b981"
                  const sectionHot = pulse?.cards.includes(group.id) ?? false
                  const shellStyle = {
                    "--border-progress": `${percent * 3.6}deg`,
                    "--progress-color": progressColor,
                    transition: "--border-progress 650ms cubic-bezier(0.22, 1, 0.36, 1), background-color 400ms ease",
                  } as CSSProperties
                  return (
                    <div
                      key={sectionHot && pulse ? `${group.id}-${pulse.token}` : group.id}
                      id={`build-group-${group.id}`}
                      className={cx("progress-border scroll-mt-24 rounded-2xl p-[1.5px]", sectionHot && "zone-flash")}
                      style={shellStyle}
                    >
                      <div className="divide-y divide-slate-800/90 overflow-hidden rounded-[14.5px] bg-slate-900">
                        {group.title && (
                          <h3 className="px-4 pt-3 pb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                            {group.title}
                          </h3>
                        )}
                        {group.categories.map((category) => (
                          <SlotRow
                            key={category}
                            category={category}
                            loadout={loadout}
                            issues={issues}
                            onChoose={onChoose}
                            onBuy={onBuy}
                            onToggleOwned={onToggleOwned}
                            onRemove={onRemove}
                            onBrowseOptics={() => highlightGroup("optics", "suppressor-mount")}
                            onMatchMuzzle={() => {
                              highlightGroup("core", "handguard-muzzle")
                              onChoose(CAT.muzzle)
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </section>
        )
      })}
      <p className="sr-only">{ALL_CATEGORIES.length} build slots</p>
    </div>
  )
}
