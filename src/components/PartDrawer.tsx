import { useEffect, useMemo, useRef, useState } from "react"
import { CAT } from "../categories"
import { checkCompatibility, isDirectThreadSuppressor, mountRelation, type MountRelation } from "../compatibility"
import { getPartImageSrc } from "../partImage"
import { cx } from "../cx"
import { formatMoney, formatPartPrice, formatPartWeight, inlineSpecs, priceVariesLabel, publicNotes } from "../format"
import type { Loadout, Part } from "../types"
import { bestDealId } from "../smartBuilds"
import { AffiliateNotice } from "./AffiliateNotice"
import { RetailerLink } from "./RetailerLink"
import { buildAffiliateUrl, partBuyUrl, partRetailerLabel, percentOffMsrp, retailerFromUrl, visibleMsrp } from "../utils/links"

type SortKey = "price-asc" | "price-desc" | "weight-asc" | "weight-desc" | "rating-desc" | "brand-asc"

const QUICK_SORTS: { id: SortKey; label: string }[] = [
  { id: "price-asc", label: "Lowest Price" },
  { id: "weight-asc", label: "Lightest Weight" },
  { id: "brand-asc", label: "Brand A–Z" },
]

function compareParts(sort: SortKey, a: Part, b: Part): number {
  const price = (left: Part, right: Part, direction: number) => compareNumber(left.lowest_price, right.lowest_price, direction)
  const weight = (left: Part, right: Part, direction: number) => compareNumber(left.weight_oz, right.weight_oz, direction)
  if (sort === "price-asc") return price(a, b, 1) || a.brand.localeCompare(b.brand)
  if (sort === "price-desc") return price(a, b, -1) || a.brand.localeCompare(b.brand)
  if (sort === "weight-asc") return weight(a, b, 1) || a.brand.localeCompare(b.brand)
  if (sort === "weight-desc") return weight(a, b, -1) || a.brand.localeCompare(b.brand)
  if (sort === "brand-asc") return a.brand.localeCompare(b.brand) || a.model.localeCompare(b.model)
  return compareNumber(a.rating, b.rating, -1) || a.brand.localeCompare(b.brand)
}

function winnerIds(
  items: { part: Part; fit: { errors: unknown[] } }[],
  field: "lowest_price" | "weight_oz",
): Set<string> {
  const pool = items.filter((item) => item.fit.errors.length === 0 && item.part[field] != null)
  if (pool.length < 2) return new Set()
  const best = Math.min(...pool.map((item) => item.part[field] as number))
  return new Set(pool.filter((item) => item.part[field] === best).map((item) => item.part.part_id))
}

function pinDeal<T extends { part: Part }>(items: T[], dealId: string | null): T[] {
  if (!dealId) return items
  const index = items.findIndex((item) => item.part.part_id === dealId)
  if (index <= 0) return items
  const next = items.slice()
  const [deal] = next.splice(index, 1)
  next.unshift(deal)
  return next
}

function compareNumber(a: number | null, b: number | null, direction: number): number {
  if (a == null && b == null) return 0
  if (a == null) return 1
  if (b == null) return -1
  return (a - b) * direction
}

function DrawerPhoto({ part, onExpand }: { part: Part; onExpand: (part: Part) => void }) {
  const [broken, setBroken] = useState(false)
  const src = getPartImageSrc(part)
  return (
    <button
      type="button"
      aria-label={`Enlarge ${part.brand} ${part.model}`}
      className="group relative h-32 w-40 shrink-0 cursor-zoom-in self-start overflow-hidden rounded-md border border-slate-800/80 bg-[#0d1824]"
      onClick={(event) => {
        event.stopPropagation()
        onExpand(part)
      }}
    >
      {!broken && (
        <img
          src={src}
          alt={`${part.brand} ${part.model}`}
          loading="lazy"
          className="block h-full w-full object-cover object-center"
          onError={() => setBroken(true)}
        />
      )}
      <span className="pointer-events-none absolute right-1.5 bottom-1.5 rounded-md bg-slate-950/70 p-1 text-white opacity-0 transition group-hover:opacity-100">
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="7" cy="7" r="4.5" />
          <path d="M10.5 10.5 14 14M7 5v4M5 7h4" />
        </svg>
      </span>
    </button>
  )
}

function PhotoLightbox({ part, onClose }: { part: Part; onClose: () => void }) {
  const src = getPartImageSrc(part)
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
      onClick={(event) => {
        event.stopPropagation()
        onClose()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${part.brand} ${part.model}`}
        className="relative w-full max-w-lg rounded-2xl border border-slate-800 bg-[#0d1824] p-6 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close photo"
          className="absolute top-3 right-3 grid h-8 w-8 place-items-center rounded-full text-slate-300 hover:bg-slate-800 hover:text-white"
          onClick={(event) => {
            event.stopPropagation()
            onClose()
          }}
        >
          ×
        </button>
        <div className="aspect-[16/10] w-full overflow-hidden rounded-md border border-slate-800/80 bg-[#0d1824]">
          <img src={src} alt={`${part.brand} ${part.model}`} className="block h-full w-full object-cover object-center" />
        </div>
        <p className="mt-4 text-center text-sm text-slate-300">
          <span className="font-semibold text-white">{part.brand}</span> {part.model}
        </p>
      </div>
    </div>
  )
}

export function PartDrawer({
  category,
  parts,
  loadout,
  selectedId,
  onClose,
  onAdd,
}: {
  category: string
  parts: Part[]
  loadout: Loadout
  selectedId?: string
  onClose: () => void
  onAdd: (part: Part) => void
}) {
  const [query, setQuery] = useState("")
  const [brand, setBrand] = useState("all")
  const [sort, setSort] = useState<SortKey>("price-asc")
  const [hideIncompatible, setHideIncompatible] = useState(false)
  const [preview, setPreview] = useState<Part | null>(null)
  const previewRef = useRef(preview)
  previewRef.current = preview
  const searchRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      if (previewRef.current) {
        event.stopPropagation()
        setPreview(null)
        return
      }
      onClose()
    }
    window.addEventListener("keydown", onKey)
    const frame = requestAnimationFrame(() => searchRef.current?.focus())
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener("keydown", onKey)
      cancelAnimationFrame(frame)
    }
  }, [onClose])

  const inCategory = useMemo(
    () => parts.filter((part) => part.category === category && !part.isOemStock && !part.excludeFromBuilder),
    [parts, category],
  )
  const brands = useMemo(
    () => [...new Set(inCategory.map((part) => part.brand))].sort((a, b) => a.localeCompare(b)),
    [inCategory],
  )

  const suppressor = loadout[CAT.suppressor]?.part ?? null
  const directThreadCan = category === CAT.muzzle && !!suppressor && isDirectThreadSuppressor(suppressor)

  const annotated = useMemo(() => {
    const needle = query.trim().toLowerCase()
    const rank: Record<MountRelation, number> = { match: 0, neutral: 1, mismatch: 2 }
    return inCategory
      .filter((part) => brand === "all" || part.brand === brand)
      .filter((part) => {
        if (!needle) return true
        const haystack = [part.brand, part.model, part.description, part.notes, part.part_id, part.thread_pitch, part.mountSystem, part.gas_length, part.buffer_system]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
        return haystack.includes(needle)
      })
      .map((part) => ({ part, fit: checkCompatibility(part, loadout), mount: mountRelation(part, loadout) }))
      .sort((a, b) => rank[a.mount.relation] - rank[b.mount.relation] || compareParts(sort, a.part, b.part))
  }, [inCategory, brand, query, loadout, sort])

  const hidden = annotated.filter((item) => item.fit.errors.length > 0 && item.part.part_id !== selectedId).length
  const visible = annotated.filter(
    (item) => !hideIncompatible || item.fit.errors.length === 0 || item.part.part_id === selectedId,
  )
  const dealId = bestDealId(inCategory)
  const ordered = pinDeal(visible, dealId)
  const bestPrice = winnerIds(ordered, "lowest_price")
  const lightest = winnerIds(ordered, "weight_oz")

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#02060f]/70" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="picker-title"
        className="flex h-full w-full max-w-xl flex-col border-l border-line bg-card shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="border-b border-line px-4 py-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan">Add part</p>
              <h2 id="picker-title" className="font-display text-2xl tracking-[0.08em] text-white">
                {category.toUpperCase()}
              </h2>
            </div>
            <button
              type="button"
              aria-label="Close"
              onClick={onClose}
              className="grid h-8 w-8 place-items-center rounded-md border border-line text-mute hover:text-white"
            >
              ×
            </button>
          </div>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <input
              ref={searchRef}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={`Search ${category.toLowerCase()}`}
              aria-label={`Search ${category}`}
              className="h-10 rounded-md border border-line bg-bg px-3 text-sm text-white outline-none placeholder:text-mute focus:border-cyan sm:col-span-2"
            />
            <select
              aria-label="Brand"
              value={brand}
              onChange={(event) => setBrand(event.target.value)}
              className="h-10 rounded-md border border-line bg-bg px-3 text-sm text-steel outline-none focus:border-cyan sm:col-span-2"
            >
              <option value="all">All brands</option>
              {brands.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Sort">
            {QUICK_SORTS.map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={sort === option.id}
                onClick={() => setSort(option.id)}
                className={cx(
                  "rounded-full border px-3 py-1 text-xs font-semibold transition",
                  sort === option.id
                    ? "border-cyan-400 bg-cyan-950/40 text-cyan-200"
                    : "border-slate-700 bg-slate-950/40 text-slate-400 hover:border-slate-500 hover:text-slate-200",
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between gap-3">
            <button
              type="button"
              role="switch"
              aria-checked={hideIncompatible}
              onClick={() => setHideIncompatible((value) => !value)}
              className="inline-flex items-center gap-2 text-xs font-medium text-steel"
            >
              <span
                className={cx(
                  "relative h-5 w-9 rounded-full border transition",
                  hideIncompatible ? "border-cyan bg-cyan/30" : "border-slate-600 bg-slate-900",
                )}
              >
                <span
                  className={cx(
                    "absolute top-0.5 h-3.5 w-3.5 rounded-full transition",
                    hideIncompatible ? "left-4 bg-cyan" : "left-0.5 bg-slate-400",
                  )}
                />
              </span>
              Hide incompatible
            </button>
            <p className="text-xs text-mute">
              {ordered.length} shown
              {hideIncompatible && hidden > 0 ? ` · ${hidden} hidden` : ""}
            </p>
          </div>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
          <AffiliateNotice />
          {directThreadCan && suppressor && (
            <p className="rounded-lg border border-sky-400/40 bg-sky-500/10 px-3 py-2 text-sm text-sky-100">
              {suppressor.brand} {suppressor.model} threads directly onto the barrel. A separate muzzle device is not used with this suppressor.
            </p>
          )}
          {ordered.length === 0 && (
            <p className="rounded-md border border-dashed border-line px-4 py-8 text-center text-sm text-mute">
              Nothing in this category matches. Clear the search or turn off Hide incompatible.
            </p>
          )}
          {ordered.map(({ part, fit, mount: mountFit }) => {
            const selected = part.part_id === selectedId
            const incompatible = fit.errors.length > 0
            const matched = mountFit.relation === "match"
            const mismatched = mountFit.relation === "mismatch"
            const todaysDeal = part.part_id === dealId
            return (
              <article
                key={part.part_id}
                className={cx(
                  "rounded-xl border bg-bg p-4 transition duration-150 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(0,0,0,0.35)]",
                  incompatible
                    ? "border-red-400/50"
                    : matched
                      ? "border-emerald-400/80 bg-emerald-500/10"
                      : mismatched
                        ? "border-red-400/35"
                        : "border-line hover:border-slate-600",
                )}
              >
                <div className="flex items-start gap-3">
                  <DrawerPhoto key={part.part_id} part={part} onExpand={setPreview} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3 pr-3">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.14em] text-mute">{part.brand}</p>
                        <h3 className="text-sm font-medium text-white">{part.model}</h3>
                        {(todaysDeal || matched || mismatched || bestPrice.has(part.part_id) || lightest.has(part.part_id)) && (
                          <div className="mt-1.5 flex flex-wrap gap-1">
                            {todaysDeal && (
                              <span className="rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-slate-950">
                                Today's Best Deal
                              </span>
                            )}
                            {matched && mountFit.partner && (
                              <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-300">
                                Matches your {mountFit.partner}
                              </span>
                            )}
                            {mismatched && (
                              <span className="rounded-full bg-red-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-red-300">
                                Incompatible mount
                              </span>
                            )}
                            {bestPrice.has(part.part_id) && (
                              <span className="rounded-full bg-cyan-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-cyan-300">
                                Best Price
                              </span>
                            )}
                            {lightest.has(part.part_id) && (
                              <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-300">
                                Lightest
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                      <div className="shrink-0 pr-1 text-right">
                        <p className="nums whitespace-nowrap font-mono text-base text-white">{formatPartPrice(part)}</p>
                        {priceVariesLabel(part) && (
                          <p className="whitespace-nowrap text-[11px] text-mute">{priceVariesLabel(part)}</p>
                        )}
                        {percentOffMsrp(part) != null && (
                          <p className="text-[11px] font-semibold text-emerald-300">{percentOffMsrp(part)}% off MSRP</p>
                        )}
                        {visibleMsrp(part) != null && (
                          <p className="nums font-mono text-[11px] text-mute">MSRP {formatMoney(visibleMsrp(part) ?? 0)}</p>
                        )}
                        {formatPartWeight(part) && (
                          <p className="nums font-mono text-xs text-steel">{formatPartWeight(part)}</p>
                        )}
                      </div>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {inlineSpecs(part).map((spec) => (
                        <span
                          key={spec}
                          className="rounded-full border border-slate-700/80 bg-slate-900/90 px-2.5 py-0.5 text-xs text-slate-300"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                    {part.description && (
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">{part.description}</p>
                    )}
                    {publicNotes(part.notes) && (
                      <p className="mt-2 text-sm leading-relaxed text-steel">{publicNotes(part.notes)}</p>
                    )}
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <div className="text-xs text-mute">
                        {part.rating != null && (
                          <span className="nums mr-3 text-steel">
                            {part.rating.toFixed(1)} · {part.review_count ?? 0} reviews
                          </span>
                        )}
                        {partBuyUrl(part) ? (
                          <RetailerLink href={buildAffiliateUrl(partBuyUrl(part))} className="text-cyan hover:text-flare">
                            {retailerFromUrl(partBuyUrl(part)) ? `at ${partRetailerLabel(part)}` : partRetailerLabel(part)}
                          </RetailerLink>
                        ) : (
                          partRetailerLabel(part)
                        )}
                        {part.priceUpdatedAt && retailerFromUrl(partBuyUrl(part)) && (
                          <span className="ml-2">Updated daily • Best price at {partRetailerLabel(part)}</span>
                        )}
                      </div>
                      <button
                        type="button"
                        disabled={selected}
                        onClick={() => onAdd(part)}
                        className={cx(
                          "rounded-md px-3 py-2 text-sm font-semibold",
                          selected ? "border border-cyan text-flare" : "bg-cyan text-bg hover:bg-flare",
                        )}
                      >
                        {selected ? "In build" : "Add to Build"}
                      </button>
                    </div>
                    {fit.errors.map((issue) => (
                      <p
                        key={issue.id}
                        className="mt-2 rounded-md border border-red-400/50 bg-red-950 px-2.5 py-1.5 text-xs font-semibold text-red-100"
                      >
                        ✕ Incompatible: {issue.title}
                      </p>
                    ))}
                    {fit.warnings.map((issue) => (
                      <p
                        key={issue.id}
                        className="mt-2 rounded-md border border-amber-400/50 bg-amber-950 px-2.5 py-1.5 text-xs font-semibold text-amber-100"
                      >
                        ▲ Potential Issue: {issue.title}
                      </p>
                    ))}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
      {preview && <PhotoLightbox part={preview} onClose={() => setPreview(null)} />}
    </div>
  )
}
