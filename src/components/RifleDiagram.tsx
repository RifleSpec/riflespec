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
    d: "M35 224 L44 224 L48 239 L53 249 L57 239 L209 239 L214 236 L218 234 L222 219 L294 219 L298 220 L303 225 L307 239 L312 225 L312 343 L298 343 L294 253 L289 251 L258 251 L254 254 L249 257 L245 259 L227 259 L222 267 L218 272 L205 272 L200 273 L196 273 L191 274 L187 277 L182 280 L178 283 L173 287 L169 290 L164 293 L160 296 L156 298 L151 300 L147 303 L142 306 L138 309 L133 311 L129 314 L124 317 L120 320 L115 323 L111 326 L106 329 L102 332 L97 335 L93 337 L89 338 L84 339 L66 339 L62 343 L48 343 L44 302 L39 302 L35 293 Z",
  },
  {
    id: "lower",
    label: "Lower",
    color: [CAT.lower],
    section: "core",
    scroll: "build-group-receivers",
    cards: ["receivers"],
    d: "M295 340 L299 340 L304 270 L326 270 L330 271 L339 271 L344 270 L353 270 L357 271 L375 271 L379 272 L384 276 L388 288 L411 288 L415 286 L420 270 L424 271 L429 270 L438 270 L442 271 L446 291 L451 310 L460 310 L464 309 L469 308 L473 307 L478 306 L482 306 L487 305 L491 304 L496 303 L504 303 L509 306 L513 378 L518 395 L522 395 L522 427 L518 429 L513 429 L509 430 L504 431 L500 433 L496 434 L491 436 L487 436 L482 438 L478 439 L473 441 L469 442 L460 442 L455 440 L451 425 L446 404 L442 386 L438 358 L433 325 L424 325 L420 326 L415 326 L411 327 L406 328 L393 328 L388 327 L384 326 L379 324 L366 324 L362 329 L357 340 L353 351 L348 361 L344 372 L339 396 L326 396 L321 394 L317 393 L313 390 L308 388 L304 387 L299 387 L295 384 Z",
  },
  {
    id: "upper",
    label: "Upper & BCG",
    color: [CAT.upper, CAT.bcg, CAT.charging],
    section: "core",
    scroll: "build-group-receivers",
    cards: ["receivers", "bcg"],
    d: "M312 213 L325 213 L330 212 L334 212 L339 213 L343 219 L392 219 L397 212 L414 212 L419 214 L423 219 L499 219 L504 220 L522 220 L522 262 L517 265 L446 265 L441 268 L410 268 L406 252 L365 252 L361 266 L356 266 L352 268 L343 268 L339 265 L330 265 L325 268 L312 268 Z",
  },
  {
    id: "optic",
    label: "Optic",
    color: [CAT.optic],
    section: "optics",
    scroll: "build-group-optics-sights",
    cards: ["optics-sights"],
    d: "M410 125 L423 125 L428 129 L472 129 L477 138 L504 138 L508 136 L517 136 L522 135 L535 135 L535 206 L499 206 L495 208 L428 208 L423 206 L410 206 Z",
  },
  {
    id: "handguard",
    label: "Handguard",
    color: [CAT.handguard],
    section: "core",
    scroll: "build-group-handguard-muzzle",
    cards: ["handguard-muzzle"],
    d: "M522 210 L785 210 L789 211 L794 211 L794 257 L571 257 L566 258 L562 262 L557 266 L526 266 L522 265 Z",
  },
  {
    id: "barrel",
    label: "Barrel & Gas",
    color: [CAT.barrel, CAT.gasBlock, CAT.gasTube],
    section: "core",
    scroll: "build-group-barrel-gas",
    cards: ["barrel-gas"],
    d: "M795 213 L844 213 L848 226 L857 226 L862 225 L866 224 L893 224 L897 225 L915 225 L920 224 L920 245 L915 245 L911 244 L897 244 L893 245 L862 245 L857 243 L844 243 L839 256 L826 256 L821 253 L817 245 L804 245 L799 248 L795 248 Z",
  },
  {
    id: "muzzle",
    label: "Muzzle",
    color: [CAT.muzzle],
    section: "core",
    scroll: "build-group-handguard-muzzle",
    cards: ["handguard-muzzle"],
    d: "M922 222 L967 222 L967 247 L922 247 Z",
  },
] as const

export type ZoneId = (typeof ZONES)[number]["id"]

const STATUS_PAINT: Record<Exclude<ZoneTone, "partial">, { fill: string; stroke: string }> = {
  idle: { fill: "transparent", stroke: "transparent" },
  done: { fill: "rgba(16, 185, 129, 0.26)", stroke: "#10b981" },
  warning: { fill: "rgba(245, 158, 11, 0.28)", stroke: "#d97706" },
  error: { fill: "rgba(239, 68, 68, 0.32)", stroke: "#dc2626" },
}

const HOVER_PAINT = { fill: "rgba(56, 189, 248, 0.28)", stroke: "#0284c7" }
const UPPER_AWAITING_BCG = { fill: "rgba(59, 130, 246, 0.28)", stroke: "#3b82f6" }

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
  const upperAwaitingBcg = Boolean(loadout[CAT.upper]) && !loadout[CAT.bcg]
  const hoveredZone = ZONES.find((zone) => zone.id === hovered)

  function paintFor(id: ZoneId) {
    if (hovered === id) return HOVER_PAINT
    const tone = toneOf(id)
    if (tone === "done" && id === "upper" && upperAwaitingBcg) return UPPER_AWAITING_BCG
    return STATUS_PAINT[tone]
  }

  return (
    <div className="relative rounded-2xl border border-slate-800/80 bg-slate-900/40 px-4 pt-10 pb-4">
      <p className="absolute top-3.5 left-4 text-[11px] font-medium text-sky-300 drop-shadow-[0_0_8px_rgba(56,189,248,0.7)]">
        {hoveredZone ? hoveredZone.label : "Click any zone to jump to section"}
      </p>
      <div className="relative mx-auto w-full max-w-4xl">
        <img
          src="/rifle-assembled.png"
          alt="Interactive AR-15 schematic"
          draggable={false}
          className="block h-auto w-full select-none"
        />
        <svg viewBox="0 0 1000 562" className="pointer-events-none absolute inset-0 h-full w-full">
          {ZONES.map((zone) => {
            const tone = toneOf(zone.id)
            const paint = paintFor(zone.id)
            const active = hovered === zone.id || tone !== "idle"
            return (
              <path
                key={zone.id}
                d={zone.d}
                fill={paint.fill}
                stroke={paint.stroke}
                strokeWidth={active ? 1.5 : 0}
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
              PILL_TONE[toneOf(zone.id) === "done" && zone.id === "upper" && upperAwaitingBcg ? "partial" : toneOf(zone.id)],
            )}
          >
            {zone.label}
          </button>
        ))}
      </div>
    </div>
  )
}
