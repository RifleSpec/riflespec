import { House as HomeIcon } from "lucide-react"
import { AboutPill, LogoLink, MethodLink, NAV_PILL } from "./LogoLink"

export function AboutPage() {
  return (
    <div className="min-h-screen bg-[#070d1a] text-slate-200">
      <header className="z-30 w-full border-b border-slate-800/90 bg-slate-950/95 px-4 py-3.5 backdrop-blur-md sm:px-6">
        <div className="flex flex-wrap items-center gap-2">
          <LogoLink />
          <a href="/" className={NAV_PILL}>
            <HomeIcon className="h-4 w-4" aria-hidden="true" />
            Home
          </a>
          <AboutPill current />
          <MethodLink className="ml-auto" />
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-8">
        <a href="/" className="mb-4 inline-flex items-center gap-1.5 text-sm text-slate-400 transition hover:text-cyan-300">
          Close / Go to Builder
        </a>
        <h1 className="font-display text-3xl tracking-[0.06em] text-white sm:text-4xl">About RifleSpec</h1>
        <div className="mt-8 space-y-4 text-sm leading-relaxed text-slate-300">
          <p>
            RifleSpec is a straightforward tool for planning an AR-15 build without juggling ten browser tabs. Pick from a few preset builds or put one together part by part, keeping track of total weight and rough cost as you go.
          </p>
          <p>
            Everything in the builder is an individual component linked straight to retailers like Palmetto State Armory and Brownells, so you can check live stock and actual pricing before buying. We don't sell guns, ammo, or parts, and we don't take payments—everything is bought directly through those retailers.
          </p>
          <p>
            The site is still in prototype, so we're actively adding parts, dialing in weights, and smoothing out rough edges. If you spot a wrong weight, a broken link, or have a part you want added, email{" "}
            <a
              href="mailto:info@riflespec.com"
              className="text-cyan-300 underline-offset-2 transition hover:text-cyan-200 hover:underline"
            >
              info@riflespec.com
            </a>
            .
          </p>
        </div>
      </main>
    </div>
  )
}
