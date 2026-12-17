import { ALL_CATEGORIES, SECTIONS } from "./categories"
import { formatMoney, formatOz, formatWeightPair, inlineSpecs, partWeightOz } from "./format"
import type { Build, Evaluation, Loadout, SlotSelection } from "./types"
import { buildAffiliateUrl, partBuyUrl, partRetailerLabel } from "./utils/links"

const STATUS_LABEL = {
  compatible: "Compatible",
  warning: "Warnings",
  incompatible: "Incompatible",
} as const

export function encodeBuild(build: Build): string {
  const tokens: string[] = []
  const seen = new Set<string>()
  for (const category of [...ALL_CATEGORIES, ...Object.keys(build)]) {
    if (seen.has(category)) continue
    seen.add(category)
    const slot = build[category]
    if (!slot) continue
    tokens.push(slot.owned ? `${slot.partId}*` : slot.partId)
  }
  return tokens.join(",")
}

export function decodeBuild(raw: string | null | undefined): SlotSelection[] {
  if (!raw) return []
  const selections: SlotSelection[] = []
  for (const token of raw.split(",")) {
    const trimmed = token.trim()
    if (!trimmed) continue
    const owned = trimmed.endsWith("*")
    const partId = owned ? trimmed.slice(0, -1) : trimmed
    if (!partId) continue
    selections.push({ partId, owned })
  }
  return selections
}

export function applySelections(
  byId: Map<string, { part_id: string; category: string }>,
  selections: SlotSelection[],
): { build: Build; missing: string[] } {
  const build: Build = {}
  const missing: string[] = []
  for (const selection of selections) {
    const part = byId.get(selection.partId)
    if (!part) {
      missing.push(selection.partId)
      continue
    }
    build[part.category] = { partId: selection.partId, owned: selection.owned }
  }
  return { build, missing }
}

export function formatBuildList(loadout: Loadout, evaluation: Evaluation): string {
  const lines = [
    "# RifleSpec build",
    "",
    `Weight: ${formatWeightPair(evaluation.weightOz)} (${formatOz(evaluation.weightOz)} oz)`,
    `Price: ${formatMoney(evaluation.price)}${evaluation.ownedCount ? " (owned parts excluded)" : ""}`,
    `MSRP: ${formatMoney(evaluation.msrp)}`,
    `Status: ${STATUS_LABEL[evaluation.status]}`,
    "",
  ]

  const sections = [
    ...SECTIONS,
    {
      id: "other",
      index: "05",
      title: "Other",
      categories: Object.keys(loadout).filter((category) => !ALL_CATEGORIES.includes(category)),
    },
  ]

  for (const section of sections) {
    const rows = section.categories.flatMap((category) => {
      const selection = loadout[category]
      if (!selection) return []
      const specs = inlineSpecs(selection.part)
      const street = selection.part.price ?? selection.part.lowest_price
      const price = selection.owned ? "Owned" : selection.part.priceLabel ?? (street == null ? "Check Price" : formatMoney(street))
      const buyUrl = buildAffiliateUrl(partBuyUrl(selection.part))
      const retailer = buyUrl
        ? `[at ${partRetailerLabel(selection.part)}](${buyUrl})`
        : partRetailerLabel(selection.part)
      const bits = [
        `**${category}:** ${selection.part.brand} ${selection.part.model}`,
        specs.length ? specs.join(" · ") : "",
        selection.part.weight_oz == null ? "NEEDS_VERIFY" : `${formatOz(partWeightOz(selection.part))} oz`,
        price,
        retailer ?? "",
      ].filter(Boolean)
      return [`- ${bits.join(" — ")}`]
    })
    if (!rows.length) continue
    lines.push(`## ${section.title}`, "", ...rows, "")
  }

  if (lines[lines.length - 1] === "" && lines.length === 6) {
    lines.push("No parts selected.", "")
  }

  lines.push("## Fitment", "")
  if (!evaluation.issues.length) {
    lines.push("- No fitment issues on the selected parts.")
  } else {
    for (const issue of evaluation.issues) {
      const label = issue.severity === "error" ? "Conflict" : issue.severity === "warning" ? "Warning" : "Notice"
      lines.push(`- **${label}:** ${issue.title} — ${issue.detail}`)
    }
  }
  lines.push("")
  return lines.join("\n")
}
