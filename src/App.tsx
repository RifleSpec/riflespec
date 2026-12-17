import { useEffect, useMemo, useRef, useState } from "react"
import { BuildSheet } from "./components/BuildSheet"
import { CompatibilityBar } from "./components/CompatibilityBar"
import { BuyDrawer } from "./components/BuyDrawer"
import { PartDrawer } from "./components/PartDrawer"
import { LandingPage } from "./components/LandingPage"
import { GuideModal } from "./components/GuideModal"
import { isLegalPath, LegalModal, LegalPage, type LegalPath } from "./components/LegalPage"
import { SiteFooter } from "./components/SiteFooter"
import { SummaryBar } from "./components/SummaryBar"
import { PRESET_RIFLES, slotsFor, type FactoryRifle } from "./data/presetRifles"
import { ALL_CATEGORIES, CAT } from "./categories"
import { evaluate, toLoadout } from "./compatibility"
import { applySelections, decodeBuild, encodeBuild } from "./share"
import { fetchParts } from "./supabase"
import type { Build, Evaluation, Part } from "./types"

const STORAGE_KEY = "riflespec-build"

function entryToken(): "share" | "pending" {
  const params = new URLSearchParams(window.location.search)
  return params.has("b") || params.has("build") ? "share" : "pending"
}

const EMPTY: Evaluation = {
  issues: [],
  status: "compatible",
  weightOz: 0,
  price: 0,
  msrp: 0,
  ownedCount: 0,
}

function readStorage(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

function stripShareParam() {
  const url = new URL(window.location.href)
  if (!url.searchParams.has("b") && !url.searchParams.has("build")) return
  url.searchParams.delete("b")
  url.searchParams.delete("build")
  window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`)
}

async function copyText(value: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(value)
    return true
  } catch {
    window.prompt("Copy this RifleSpec build:", value)
    return false
  }
}

function useSitePath() {
  const [path, setPath] = useState(() => window.location.pathname.replace(/\/+$/, "") || "/")
  useEffect(() => {
    const sync = () => setPath(window.location.pathname.replace(/\/+$/, "") || "/")
    window.addEventListener("popstate", sync)
    return () => window.removeEventListener("popstate", sync)
  }, [])
  return path
}

export default function App() {
  const path = useSitePath()
  const [parts, setParts] = useState<Part[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [build, setBuild] = useState<Build>({})
  const [hydrated, setHydrated] = useState(false)
  const [active, setActive] = useState<string | null>(null)
  const [buyOpen, setBuyOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const [showLanding, setShowLanding] = useState(() => entryToken() === "pending")
  const [guideOpen, setGuideOpen] = useState(false)
  const [legalOpen, setLegalOpen] = useState<LegalPath | null>(null)
  const [aboutOpen, setAboutOpen] = useState(() => (window.location.pathname.replace(/\/+$/, "") || "/") === "/about")
  const entry = useRef<string>(entryToken())

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const anchor = (event.target as Element | null)?.closest("a")
      if (!anchor || anchor.target === "_blank") return
      const href = anchor.getAttribute("href")
      if (!href || href.startsWith("#") || href.startsWith("mailto:")) return
      let url: URL
      try {
        url = new URL(href, window.location.origin)
      } catch {
        return
      }
      if (url.origin !== window.location.origin) return
      const next = url.pathname.replace(/\/+$/, "") || "/"
      if (next === "/about") {
        event.preventDefault()
        setAboutOpen(true)
        return
      }
      if (!isLegalPath(next)) return
      event.preventDefault()
      setLegalOpen(next)
    }
    document.addEventListener("click", onClick)
    return () => document.removeEventListener("click", onClick)
  }, [])

  useEffect(() => {
    let cancel = false
    fetchParts()
      .then((rows) => {
        if (!cancel) setParts(rows)
      })
      .catch((reason: unknown) => {
        if (!cancel) setError(reason instanceof Error ? reason.message : "Could not load parts")
      })
    return () => {
      cancel = true
    }
  }, [])

  useEffect(() => {
    if (!parts) return
    const byId = new Map(parts.map((part) => [part.part_id, part]))
    const preset = PRESET_RIFLES.find((rifle) => rifle.id === entry.current)
    if (preset) {
      const applied = applySelections(
        byId,
        Object.values(slotsFor(preset)).map((partId) => ({ partId, owned: true })),
      )
      setBuild(applied.build)
      setShowLanding(false)
      setHydrated(true)
      if (applied.missing.length) setToast(`${applied.missing.length} factory parts are missing from the catalog`)
      return
    }
    if (entry.current === "blank" || entry.current === "pending") {
      if (entry.current === "blank") setBuild({})
      setHydrated(true)
      return
    }
    const params = new URLSearchParams(window.location.search)
    const presetFromUrl = PRESET_RIFLES.find((rifle) => rifle.id === params.get("build"))
    if (presetFromUrl && !params.has("b")) {
      const applied = applySelections(
        byId,
        Object.values(slotsFor(presetFromUrl)).map((partId) => ({ partId, owned: true })),
      )
      setBuild(applied.build)
      setShowLanding(false)
      setHydrated(true)
      if (applied.missing.length) setToast(`${applied.missing.length} factory parts are missing from the catalog`)
      return
    }
    const source = params.has("b") ? params.get("b") : params.get("build") ?? readStorage()
    const { build: next, missing } = applySelections(byId, decodeBuild(source))
    setBuild(next)
    setShowLanding(false)
    setHydrated(true)
    if (missing.length) {
      setToast(
        missing.length === 1
          ? "1 linked part is no longer in the catalog"
          : `${missing.length} linked parts are no longer in the catalog`,
      )
    }
  }, [parts])

  useEffect(() => {
    if (!hydrated || showLanding) return
    try {
      localStorage.setItem(STORAGE_KEY, encodeBuild(build))
    } catch {
      // Storage can be blocked in private windows. The in-memory build still works.
    }
  }, [build, hydrated, showLanding])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 2800)
    return () => window.clearTimeout(timer)
  }, [toast])

  const byId = useMemo(() => new Map((parts ?? []).map((part) => [part.part_id, part])), [parts])

  useEffect(() => {
    if (!hydrated) return
    const canId = build[CAT.suppressor]?.partId
    const can = canId ? byId.get(canId) : undefined
    if (!can || can.hubCompatible !== false || !build[CAT.suppressorMount]) return
    setBuild((current) => {
      const slot = current[CAT.suppressor]
      const currentCan = slot ? byId.get(slot.partId) : undefined
      if (!currentCan || currentCan.hubCompatible !== false || !current[CAT.suppressorMount]) return current
      const next = { ...current }
      delete next[CAT.suppressorMount]
      return next
    })
  }, [hydrated, build, byId])
  const loadout = useMemo(() => toLoadout(build, byId), [build, byId])
  const evaluation = useMemo(() => (hydrated ? evaluate(loadout) : EMPTY), [hydrated, loadout])
  const selectedCount = Object.values(build).filter(Boolean).length
  const selectedItems = useMemo(() => {
    const order = new Map(ALL_CATEGORIES.map((category, index) => [category, index]))
    return Object.entries(loadout)
      .flatMap(([category, slot]) => (slot ? [{ category, part: slot.part, owned: slot.owned }] : []))
      .sort(
        (a, b) =>
          (order.get(a.category) ?? 999) - (order.get(b.category) ?? 999) || a.category.localeCompare(b.category),
      )
  }, [loadout])
  const toBuy = selectedItems
    .filter((item) => !item.owned)
    .map((item) => ({ ...item, bought: build[item.category]?.bought === true }))

  const publishShare = useRef(false)

  function commit(recipe: (current: Build) => Build, publish = false) {
    if (publish) publishShare.current = true
    setBuild((current) => recipe(current))
  }

  useEffect(() => {
    if (!hydrated) return
    const url = new URL(window.location.href)
    const shouldWrite = publishShare.current || url.searchParams.has("b")
    publishShare.current = false
    if (!shouldWrite) return
    const token = encodeBuild(build)
    if (token) url.searchParams.set("b", token)
    else url.searchParams.delete("b")
    url.searchParams.delete("build")
    const next = `${url.pathname}${url.search}${url.hash}`
    const current = `${window.location.pathname}${window.location.search}${window.location.hash}`
    if (next !== current) window.history.replaceState(null, "", next)
  }, [build, hydrated])

  function setBought(category: string, bought: boolean) {
    commit((current) => {
      const slot = current[category]
      if (!slot || slot.owned || slot.bought === bought) return current
      return { ...current, [category]: { ...slot, bought } }
    })
  }

  async function share() {
    const token = encodeBuild(build)
    const url = new URL(window.location.href)
    if (token) url.searchParams.set("b", token)
    else url.searchParams.delete("b")
    url.searchParams.delete("build")
    const href = url.toString()
    window.history.replaceState(null, "", href)
    const copied = await copyText(href)
    setToast(copied ? "Build link copied" : "Build link is ready to copy")
  }

  function applyFactory(rifle: FactoryRifle, catalog: Part[]) {
    return applySelections(
      new Map(catalog.map((part) => [part.part_id, part])),
      Object.values(slotsFor(rifle)).map((partId) => ({ partId, owned: true })),
    )
  }

  function startCustom() {
    entry.current = "blank"
    setBuild({})
    stripShareParam()
    setShowLanding(false)
  }

  function loadRifle(rifle: FactoryRifle) {
    entry.current = rifle.id
    setShowLanding(false)
    if (!parts) return
    const applied = applyFactory(rifle, parts)
    setBuild(applied.build)
    stripShareParam()
    if (applied.missing.length) setToast(`${applied.missing.length} factory parts are missing from the catalog`)
  }

  function clear() {
    if (!selectedCount) return
    if (!window.confirm("Clear every part from this build?")) return
    entry.current = "blank"
    setBuild({})
    stripShareParam()
    setToast("Build cleared")
  }

  if (isLegalPath(path)) {
    return (
      <div className="min-h-screen">
        <LegalPage path={path} />
        <SiteFooter />
        {legalOpen && <LegalModal path={legalOpen} onClose={() => setLegalOpen(null)} />}
        {aboutOpen && <LegalModal path="/about" onClose={() => setAboutOpen(false)} />}
      </div>
    )
  }

  if (showLanding) {
    return (
      <>
        <LandingPage onCustom={startCustom} onSelectRifle={loadRifle} />
        {legalOpen && <LegalModal path={legalOpen} onClose={() => setLegalOpen(null)} />}
        {aboutOpen && <LegalModal path="/about" onClose={() => setAboutOpen(false)} />}
      </>
    )
  }

  return (
    <div className="min-h-screen">
      <SummaryBar
        evaluation={evaluation}
        buyCount={toBuy.filter((item) => !item.bought).length}
        disabled={!hydrated}
        onBuy={() => setBuyOpen(true)}
        onShare={() => void share()}
        onClear={clear}
        onHome={() => setShowLanding(true)}
      />
      {guideOpen && <GuideModal onClose={() => setGuideOpen(false)} />}
      <main className="mx-auto w-full min-w-0 max-w-6xl px-4 pt-3 pb-10">
        {error && (
          <div className="rounded-lg border border-bad/40 bg-bad/10 px-4 py-4 text-sm text-white">
            <p className="font-medium">The Parts catalog did not load.</p>
            <p className="mt-1 text-steel">{error}</p>
            <button
              type="button"
              className="mt-3 rounded-md bg-cyan px-3 py-2 text-sm font-semibold text-bg hover:bg-flare"
              onClick={() => {
                setError(null)
                setParts(null)
                void fetchParts()
                  .then(setParts)
                  .catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "Could not load parts"))
              }}
            >
              Try again
            </button>
          </div>
        )}

        {!error && !hydrated && (
          <div className="space-y-3">
            {Array.from({ length: 4 }, (_, index) => (
              <div key={index} className="h-16 animate-pulse rounded-lg border border-line bg-card" />
            ))}
          </div>
        )}

        {parts && hydrated && (
          <BuildSheet
            parts={parts}
            loadout={loadout}
            issues={evaluation.issues}
            onChoose={setActive}
            onBuy={(category) => setBought(category, true)}
            onToggleOwned={(category) =>
              commit((current) => {
                const slot = current[category]
                if (!slot) return current
                const owned = !slot.owned
                return { ...current, [category]: { ...slot, owned, bought: owned ? false : slot.bought } }
              })
            }
            onHelp={() => setGuideOpen(true)}
            onRemove={(category) =>
              commit((current) => {
                const next = { ...current }
                delete next[category]
                return next
              })
            }
          />
        )}

        <p className="mt-8 max-w-3xl text-xs leading-relaxed text-mute">
          Fitment checks compare the specs stored on each part. Confirm thread pitch, gas length, and NFA status
          before you buy or assemble.
        </p>
      </main>

      <SiteFooter />
      {legalOpen && <LegalModal path={legalOpen} onClose={() => setLegalOpen(null)} />}
      {aboutOpen && <LegalModal path="/about" onClose={() => setAboutOpen(false)} />}

      {active && parts && (
        <PartDrawer
          key={active}
          category={active}
          parts={parts}
          loadout={loadout}
          selectedId={build[active]?.partId}
          onClose={() => setActive(null)}
          onAdd={(part) => {
            commit((current) => {
              const previous = current[part.category]
              const next = {
                ...current,
                [part.category]: {
                  partId: part.part_id,
                  owned: previous?.partId === part.part_id ? previous.owned : false,
                  bought: previous?.partId === part.part_id ? previous.bought : false,
                },
              }
              if (part.category === CAT.suppressor && part.hubCompatible === false) delete next[CAT.suppressorMount]
              return next
            })
            setActive(null)
          }}
        />
      )}

      {buyOpen && (
        <BuyDrawer
          toBuy={toBuy}
          onToggleBought={(item) => setBought(item.category, !item.bought)}
          onRemove={(item) =>
            commit((current) => {
              const next = { ...current }
              delete next[item.category]
              return next
            })
          }
          onClose={() => setBuyOpen(false)}
        />
      )}

      <CompatibilityBar evaluation={evaluation} selectedCount={selectedCount} />

      {toast && (
        <div className="fixed bottom-4 left-1/2 z-[70] -translate-x-1/2 rounded-full border border-line bg-card px-4 py-2 text-sm text-white shadow-lg">
          {toast}
        </div>
      )}
    </div>
  )
}
