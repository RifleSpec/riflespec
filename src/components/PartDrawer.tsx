import { useEffect, useMemo, useRef, useState } from "react"
import { checkCompatibility } from "../compatibility"
import { cx } from "../cx"
import { formatMoney, formatOz, inlineSpecs, partWeightOz } from "../format"
import type { Loadout, Part } from "../types"

type SortKey = "price-asc" | "price-desc" | "weight-asc" | "weight-desc" | "rating-desc"

function compareParts(sort: SortKey, a: Part, b: Part): number {
  const price = (left: Part, right: Part, direction: number) => compareNumber(left.lowest_price, right.lowest_price, direction)
  const weight = (left: Part, right: Part, direction: number) => compareNumber(left.weight_oz, right.weight_oz, direction)
  if (sort === "price-asc") return price(a, b, 1) || a.brand.localeCompare(b.brand)
  if (sort === "price-desc") return price(a, b, -1) || a.brand.localeCompare(b.brand)
  if (sort === "weight-asc") return weight(a, b, 1) || a.brand.localeCompare(b.brand)
  if (sort === "weight-desc") return weight(a, b, -1) || a.brand.localeCompare(b.brand)
  return compareNumber(a.rating, b.rating, -1) || a.brand.localeCompare(b.brand)
}

function compareNumber(a: number | null, b: number | null, direction: number): number {
  if (a == null && b == null) return 0
  if (a == null) return 1
  if (b == null) return -1
  return (a - b) * direction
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
  const searchRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKey)
    const frame = requestAnimationFrame(() => searchRef.current?.focus())
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener("keydown", onKey)
      cancelAnimationFrame(frame)
    }
  }, [onClose])

  const inCategory = useMemo(() => parts.filter((part) => part.category === category), [parts, category])
  const brands = useMemo(
    () => [...new Set(inCategory.map((part) => part.brand))].sort((a, b) => a.localeCompare(b)),
    [inCategory],
  )

  const annotated = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return inCategory
      .filter((part) => brand === "all" || part.brand === brand)
      .filter((part) => {
        if (!needle) return true
        const haystack = [part.brand, part.model, part.notes, part.part_id, part.thread_pitch, part.gas_length, part.buffer_system]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
        return haystack.includes(needle)
      })
      .map((part) => ({ part, fit: checkCompatibility(part, loadout) }))
      .sort((a, b) => compareParts(sort, a.part, b.part))
  }, [inCategory, brand, query, loadout, sort])

  const hidden = annotated.filter((item) => item.fit.errors.length > 0 && item.part.part_id !== selectedId).length
  const visible = annotated.filter(
    (item) => !hideIncompatible || item.fit.errors.length === 0 || item.part.part_id === selectedId,
  )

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
              className="h-10 rounded-md border border-line bg-bg px-3 text-sm text-steel outline-none focus:border-cyan"
            >
              <option value="all">All brands</option>
              {brands.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
            <select
              aria-label="Sort"
              value={sort}
              onChange={(event) => setSort(event.target.value as SortKey)}
              className="h-10 rounded-md border border-line bg-bg px-3 text-sm text-steel outline-none focus:border-cyan"
            >
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="weight-asc">Weight: low to high</option>
              <option value="weight-desc">Weight: high to low</option>
              <option value="rating-desc">Rating</option>
            </select>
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
              {visible.length} shown
              {hideIncompatible && hidden > 0 ? ` · ${hidden} hidden` : ""}
            </p>
          </div>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
          {visible.length === 0 && (
            <p className="rounded-md border border-dashed border-line px-4 py-8 text-center text-sm text-mute">
              Nothing in this category matches. Clear the search or turn off Hide incompatible.
            </p>
          )}
          {visible.map(({ part, fit }) => {
            const selected = part.part_id === selectedId
            const incompatible = fit.errors.length > 0
            return (
              <article
                key={part.part_id}
                className={cx("rounded-lg border bg-bg p-4", incompatible ? "border-red-400/50" : "border-line")}
              >
                <div className="flex items-start gap-3">
                  {part.image_url && (
                    <img
                      src={part.image_url}
                      alt=""
                      className="h-14 w-14 shrink-0 rounded-md object-cover"
                      onError={(event) => {
                        event.currentTarget.style.display = "none"
                      }}
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.14em] text-mute">{part.brand}</p>
                        <h3 className="text-sm font-medium text-white">{part.model}</h3>
                      </div>
                      <div className="text-right">
                        <p className="nums font-mono text-base text-white">
                          {part.lowest_price == null ? "—" : formatMoney(part.lowest_price)}
                        </p>
                        <p className="nums font-mono text-xs text-steel">{formatOz(partWeightOz(part))} oz</p>
                      </div>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {inlineSpecs(part).map((spec) => (
                        <span key={spec} className="rounded border border-line bg-card px-1.5 py-0.5 font-mono text-[11px] text-steel">
                          {spec}
                        </span>
                      ))}
                    </div>
                    {part.notes && <p className="mt-2 text-sm leading-relaxed text-steel">{part.notes}</p>}
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <div className="text-xs text-mute">
                        {part.rating != null && (
                          <span className="nums mr-3 text-steel">
                            {part.rating.toFixed(1)} · {part.review_count ?? 0} reviews
                          </span>
                        )}
                        {part.retailer_url ? (
                          <a href={part.retailer_url} target="_blank" rel="noreferrer" className="text-cyan hover:text-flare">
                            {part.retailer_name ?? "Retailer"}
                          </a>
                        ) : (
                          part.retailer_name
                        )}
                        {part.price_updated_at && <span className="ml-2">Updated {part.price_updated_at}</span>}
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
    </div>
  )
}
