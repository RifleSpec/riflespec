import { INLINE_AFFILIATE_DISCLOSURE } from "../legal"

/** Inline FTC notice. Place it where retailer links are actually clicked, not only in the footer. */
export function AffiliateNotice({ compact = false, className = "" }: { compact?: boolean; className?: string }) {
  if (compact) {
    return (
      <p role="note" aria-label="Affiliate disclosure" className={`text-sm text-slate-400 ${className}`}>
        Affiliate disclosure: RifleSpec may earn a commission on qualifying retailer purchases at no extra cost to you.{" "}
        <a href="/disclosure" className="text-cyan-300 underline underline-offset-2 transition hover:text-cyan-200">
          Full disclosure
        </a>
      </p>
    )
  }
  return (
    <aside
      role="note"
      aria-label="Affiliate disclosure"
      className={`rounded-lg border border-amber-400/60 bg-amber-400/15 px-3 py-2.5 text-sm leading-relaxed text-amber-50 ${className}`}
    >
      <p>
        <strong className="font-semibold text-amber-100">Affiliate Disclosure:</strong>{" "}
        {INLINE_AFFILIATE_DISCLOSURE.replace(/^Affiliate Disclosure:\s*/, "")}{" "}
        <a href="/disclosure" className="font-semibold text-amber-100 underline underline-offset-2 hover:text-white">
          Full disclosure
        </a>
      </p>
    </aside>
  )
}
