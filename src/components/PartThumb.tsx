import { useState } from "react"
import { getPartImageSrc } from "../partImage"
import type { Part } from "../types"

const FRAME = "flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-md border border-slate-800/80 bg-[#0d1824]"

export function PartThumb({ part }: { part: Part }) {
  const [broken, setBroken] = useState(false)
  const src = getPartImageSrc(part)

  return (
    <span className={FRAME}>
      {!broken && (
        <img
          src={src}
          alt=""
          loading="lazy"
          className="block h-full w-full object-cover object-center"
          onError={() => setBroken(true)}
        />
      )}
    </span>
  )
}
