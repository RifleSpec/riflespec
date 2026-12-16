import type { MouseEvent, ReactNode } from "react"
import { RETAILER_REL } from "../utils/links"

/** Outbound retailer or affiliate link. rel stays on the anchor so sponsored is visible to reviewers and browsers. */
export function RetailerLink({
  href,
  className,
  children,
  onClick,
}: {
  href: string
  className?: string
  children: ReactNode
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void
}) {
  if (!href) return null
  return (
    <a href={href} target="_blank" rel={RETAILER_REL} className={className} onClick={onClick}>
      {children}
    </a>
  )
}
