import { FIREARM_DISCLAIMER, FULL_AFFILIATE_DISCLOSURE, NON_AFFILIATION } from "../legal"

const LINKS = [
  { href: "/disclosure", label: "Affiliate Disclosure" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
  { href: "/method", label: "Build Method" },
]

export function SiteFooter() {
  return (
    <footer className="w-full border-t border-slate-800/80 px-6 pt-5 pb-16 text-xs leading-relaxed text-slate-400">
      <div className="w-full max-w-none space-y-2">
        <nav aria-label="Legal" className="flex flex-wrap items-center gap-x-4 gap-y-1">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="font-semibold text-sky-300 underline-offset-2 hover:text-sky-200 hover:underline">
              {link.label}
            </a>
          ))}
        </nav>
        <p>
          Prototype · Feedback:{" "}
          <a href="mailto:info@riflespec.com" className="text-slate-300 underline-offset-2 hover:text-white hover:underline">
            info@riflespec.com
          </a>
        </p>
        <p>
          <strong className="font-semibold text-slate-200">FTC Affiliate Disclosure. </strong>
          {FULL_AFFILIATE_DISCLOSURE}
        </p>
        <p>{FIREARM_DISCLAIMER}</p>
        <p>{NON_AFFILIATION}</p>
      </div>
    </footer>
  )
}
