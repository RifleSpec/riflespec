import { useState } from "react"
import { getPartImageSrc, placeholderForCategory } from "../partImage"
import type { Part } from "../types"

const BOX = "h-12 w-12 shrink-0 rounded-lg border border-slate-800 bg-slate-950/80 object-contain p-1"

export function PartThumb({ part }: { part: Part }) {
  const [stage, setStage] = useState<"photo" | "placeholder" | "glyph">("photo")
  const placeholder = placeholderForCategory(part.category)
  const src = stage === "photo" ? getPartImageSrc(part) : stage === "placeholder" ? getPartImageSrc(part, true) : placeholder

  if (stage === "glyph") {
    return (
      <span className={`${BOX} grid place-items-center text-slate-400`} aria-hidden="true">
        <svg viewBox="0 0 48 48" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="14" y="14" width="20" height="20" rx="2" />
        </svg>
      </span>
    )
  }

  return (
    <img
      key={src}
      src={src}
      alt=""
      loading="lazy"
      className={BOX}
      onError={() => setStage(stage === "photo" && part.photoVerified ? "placeholder" : "glyph")}
    />
  )
}
