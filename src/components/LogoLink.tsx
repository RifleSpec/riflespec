export function MethodLink({ current = false, className = "" }: { current?: boolean; className?: string }) {
  return (
    <a
      href="/method"
      aria-current={current ? "page" : undefined}
      className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-md border border-slate-700/80 px-3 py-1 text-sm text-slate-200 transition hover:border-cyan-400/60 hover:text-white ${current ? "border-cyan-400/60 text-white" : ""} ${className}`}
    >
      Build Method
    </a>
  )
}

/** Existing wordmark, cropped to the header band. The file is a square canvas with the mark in the center. */
export function LogoLink({ className = "" }: { className?: string }) {
  return (
    <a
      href="/"
      aria-label="RifleSpec home"
      className={`inline-flex h-8 w-52 shrink-0 items-center overflow-hidden ${className}`}
    >
      <img src="/logo.png" alt="RifleSpec" className="h-full w-full object-cover object-center" />
    </a>
  )
}
