import { readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import { root } from "./catalog-pages.mjs"

const offersPath = path.join(root, "src/data/offers.ts")
const source = await readFile(offersPath, "utf8")
const labels = [
  ["primaryarms.com", "Primary Arms"],
  ["brownells.com", "Brownells"],
  ["midwayusa.com", "MidwayUSA"],
  ["ar15discounts.com", "AR15Discounts"],
  ["eurooptic.com", "EuroOptic"],
  ["palmettostatearmory.com", "Palmetto State Armory"],
  ["bravocompanyusa.com", "Bravo Company"],
  ["danieldefense.com", "Daniel Defense"],
  ["geissele.com", "Geissele"],
  ["magpul.com", "Magpul"],
  ["sigsauer.com", "SIG Sauer"],
  ["smith-wesson.com", "Smith & Wesson"],
  ["aeroprecisionusa.com", "Aero Precision"],
  ["springfield-armory.com", "Springfield Armory"],
  ["fnamerica.com", "FN America"],
  ["ruger.com", "Ruger"],
  ["colt.com", "Colt"],
  ["iwi.us", "IWI"],
  ["silencershop.com", "Silencer Shop"],
]

function labelFor(raw) {
  try {
    const host = new URL(raw).hostname.replace(/^www\./, "")
    return labels.find(([name]) => host.endsWith(name))?.[1] ?? null
  } catch {
    return null
  }
}

const start = source.indexOf("// offers:start")
const end = source.indexOf("// offers:end")
const body = source.slice(start, end)
const re = /\n {2}"([^"]+)": \{/g
const marks = []
let match
while ((match = re.exec(body))) marks.push({ at: match.index })
let next = source
let edits = 0
for (let i = marks.length - 1; i >= 0; i--) {
  const from = start + marks[i].at
  const to = i + 1 < marks.length ? start + marks[i + 1].at : end
  const block = next.slice(from, to)
  const buy = block.match(/"buyUrl": "(https?:\/\/[^"]+)"/)?.[1]
  const label = buy ? labelFor(buy) : null
  if (!label) continue
  const replaced = block
    .replace(/"bestRetailer": "[^"]*"/, `"bestRetailer": "${label}"`)
    .replace(/"retailer": "[^"]*"/, `"retailer": "${label}"`)
  if (replaced !== block) {
    next = next.slice(0, from) + replaced + next.slice(to)
    edits += 1
  }
}
if (next !== source) await writeFile(offersPath, next)
console.log("relabeled", edits)
