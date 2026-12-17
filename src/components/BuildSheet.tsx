import { Check, ExternalLink } from "lucide-react"
import { useEffect, useRef, useState, type CSSProperties } from "react"
import { ALL_CATEGORIES, CAT, CORE_GROUPS, SECTIONS, extraCategories } from "../categories"
import { hiddenCategories, isCompleteLower, isDirectThreadSuppressor, muzzleFitsSuppressor } from "../compatibility"
import { isQdMountSystem } from "../data/parts"
import { cx } from "../cx"
import { formatMoney, formatPartPrice, formatPartWeight, inlineSpecs, priceVariesLabel } from "../format"
import type { Issue, Loadout, Part, Severity } from "../types"
import { AffiliateNotice } from "./AffiliateNotice"
import { RetailerLink } from "./RetailerLink"
import { buildAffiliateUrl, partBuyUrl, partRetailerLabel, partStreetPrice, retailerFromUrl } from "../utils/links"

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

const OPEN_SECTIONS = { core: true, optics: true, gear: true, "gear-cleaning": true, other: true }

/** A factory rifle opens Core Rifle with its rows closed, and opens every later section. */
function factoryCollapse(loadout: Loadout): { open: Record<string, boolean>; groups: Record<string, boolean> } | null {
  const oem = Object.values(loadout).filter((slot) => slot?.owned && slot.part.isOemStock).length
  if (oem < 4) return null
  const groups: Record<string, boolean> = {}
  for (const group of CORE_GROUPS) groups[group.id] = false
  for (const group of Object.values(SUBGROUPS).flat()) groups[group.id] = true
  return {
    open: { core: true, optics: true, gear: true, "gear-cleaning": true, other: true },
    groups,
  }
}

function SuppressorShortcut({ onClick }: { onClick: () => void }) {
  return (
    <p className="text-center text-xs">
      <button type="button" onClick={onClick} className="font-semibold text-sky-300 transition hover:text-sky-200">
        Suppressors →
      </button>
    </p>
  )
}

function SlotRow({
  category,
  loadout,
  issues,
  includedUpgrade,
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
  includedUpgrade: boolean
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

  const upgradeNote = includedUpgrade ? (
    <p className="border-t border-emerald-500/20 bg-emerald-500/10 px-4 py-1.5 text-[11px] font-medium text-emerald-200">
      Included with Complete Lower — Optional Upgrade
    </p>
  ) : null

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
      <div data-slot={category}>
        {upgradeNote}
        <div className="grid grid-cols-1 sm:grid-cols-[220px_minmax(0,1fr)]">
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
    <div data-slot={category}>
      {upgradeNote}
      <div className="grid grid-cols-1 bg-slate-800/40 sm:grid-cols-[220px_minmax(0,1fr)]">
      {sidebar}
      <div className="min-w-0 px-4 py-3">
        <div className="flex min-w-0 flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="min-w-0">
            <button type="button" className="text-left" onClick={() => onChoose(category)}>
              <span className="min-w-0">
                <p className="text-[11px] uppercase tracking-[0.14em] text-cyan">{selection.part.brand}</p>
                <p className="text-sm font-medium text-white">
                  {selection.part.model}
                  {includedUpgrade && (
                    <span className="ml-2 align-middle rounded-full border border-emerald-400/40 bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-semibold tracking-normal text-emerald-300 normal-case">
                      Included with Complete Lower — Optional Upgrade
                    </span>
                  )}
                  {selection.owned && selection.part.isOemStock && (
                    <span className="ml-2 align-middle rounded-full border border-emerald-400/40 bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-emerald-300">
                      Factory
                    </span>
                  )}
                </p>
                {selection.part.description && (
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">{selection.part.description}</p>
                )}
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
              {partBuyUrl(selection.part) ? (
                <RetailerLink href={buildAffiliateUrl(partBuyUrl(selection.part))} className="text-cyan hover:text-flare">
                  {retailerFromUrl(partBuyUrl(selection.part)) ? `at ${partRetailerLabel(selection.part)}` : partRetailerLabel(selection.part)}
                </RetailerLink>
              ) : (
                partRetailerLabel(selection.part)
              )}
            </p>
            {selection.part.priceUpdatedAt && retailerFromUrl(partBuyUrl(selection.part)) && (
              <p className="mt-1 text-[11px] text-mute">Updated daily • Best price at {partRetailerLabel(selection.part)}</p>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 md:justify-end">
            {formatPartWeight(selection.part) && (
              <div className="nums text-right font-mono text-sm text-steel">{formatPartWeight(selection.part)}</div>
            )}
            <div className="text-right">
              <div className="nums whitespace-nowrap font-mono text-sm text-white">
                {selection.owned ? "Owned" : formatPartPrice(selection.part)}
              </div>
              {!selection.owned && priceVariesLabel(selection.part) && (
                <p className="whitespace-nowrap text-[11px] text-mute">{priceVariesLabel(selection.part)}</p>
              )}
              {selection.owned && partStreetPrice(selection.part) != null && (
                <div className="nums font-mono text-[11px] text-mute line-through">{formatMoney(partStreetPrice(selection.part) ?? 0)}</div>
              )}
            </div>
            {!selection.owned && partBuyUrl(selection.part) && (
              <RetailerLink
                href={buildAffiliateUrl(partBuyUrl(selection.part))}
                onClick={() => onBuy(category)}
                className="inline-flex items-center gap-1 rounded-md border border-cyan-500/40 bg-cyan-500/10 px-2.5 py-1 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-500/20 hover:text-white"
              >
                Buy
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </RetailerLink>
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
  onHelp,
}: {
  parts: Part[]
  loadout: Loadout
  issues: Issue[]
  onChoose: (category: string) => void
  onBuy: (category: string) => void
  onToggleOwned: (category: string) => void
  onRemove: (category: string) => void
  onHelp: () => void
}) {
  const extras = extraCategories(parts.map((part) => part.category))
  const sections = extras.length
    ? [...SECTIONS, { id: "other", index: "05", title: "Other", categories: extras }]
    : SECTIONS
  const [open, setOpen] = useState<Record<string, boolean>>(() => factoryCollapse(loadout)?.open ?? OPEN_SECTIONS)
  const [groupsOpen, setGroupsOpen] = useState<Record<string, boolean>>(() => factoryCollapse(loadout)?.groups ?? {})
  const [pulse, setPulse] = useState<{ token: number; scroll: string; cards: readonly string[] } | null>(null)
  const hidden = hiddenCategories(loadout)
  const previousFactory = useRef("")
  const factoryKey = Object.values(loadout)
    .flatMap((slot) => (slot?.owned && slot.part.isOemStock ? [slot.part.part_id] : []))
    .sort()
    .join(",")

  useEffect(() => {
    const previous = previousFactory.current ? previousFactory.current.split(",") : []
    previousFactory.current = factoryKey
    const currentIds = factoryKey ? factoryKey.split(",") : []
    const removedOnly = currentIds.length > 0 && currentIds.every((id) => previous.includes(id)) && currentIds.length <= previous.length
    if (removedOnly) return
    if (currentIds.length < 4) {
      if (previous.length >= 4) {
        setOpen(OPEN_SECTIONS)
        setGroupsOpen({})
      }
      return
    }
    const collapsed = factoryCollapse(loadout)
    if (!collapsed) return
    setOpen((current) => ({ ...current, ...collapsed.open }))
    setGroupsOpen((current) => ({ ...current, ...collapsed.groups }))
  }, [factoryKey, loadout])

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

  function highlightGroup(sectionId: string, groupId: string) {
    setOpen((current) => ({ ...current, [sectionId]: true }))
    setGroupsOpen((current) => ({ ...current, [groupId]: true }))
    setPulse({ token: Date.now(), scroll: `build-group-${groupId}`, cards: [groupId] })
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <AffiliateNotice compact />
        <button
          type="button"
          onClick={onHelp}
          className="rounded-md border border-emerald-500/60 bg-emerald-500/15 px-4 py-1.5 text-sm font-medium text-emerald-300 transition hover:bg-emerald-500/25 hover:text-emerald-200"
        >
          Need Help?
        </button>
      </div>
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
                          <button
                            type="button"
                            className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left"
                            aria-expanded={groupsOpen[group.id] !== false}
                            onClick={() =>
                              setGroupsOpen((current) => ({
                                ...current,
                                [group.id]: current[group.id] === false,
                              }))
                            }
                          >
                            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-300">
                              {group.title}
                            </span>
                            <span className="flex items-center gap-3">
                              <span className="nums font-mono text-[11px] text-slate-400">
                                {picked.length} / {group.categories.length}
                              </span>
                              <Chevron open={groupsOpen[group.id] !== false} />
                            </span>
                          </button>
                        )}
                        {(groupsOpen[group.id] !== false || !group.title) && group.categories.map((category) => {
                          const lower = loadout[CAT.lower]?.part
                          const completeLower = !!lower && isCompleteLower(lower)
                          return (
                          <SlotRow
                            key={category}
                            category={category}
                            loadout={loadout}
                            issues={issues}
                            includedUpgrade={completeLower && (category === CAT.trigger || category === CAT.lpk || category === CAT.lower)}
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
                          )
                        })}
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
