import { readFile, writeFile, unlink } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const catalogFile = path.join(root, "src", "data", "verifiedCatalog.ts")
const log = JSON.parse(await readFile(path.join(root, "scripts", "image-pull-log.json"), "utf8"))

const skip = new Set(["cat-061"])
await unlink(path.join(root, "public", "parts", "cat-061.webp")).catch(() => {})

const dropped = log.saved.filter((row) => skip.has(row.part_id))
log.saved = log.saved.filter((row) => !skip.has(row.part_id))
for (const row of dropped) {
  log.blockedOrMissing.push({ ...row, result: "listing-page", note: "Category listing, not a single product. Image was not kept." })
}
if (dropped.length) {
  log.summary.saved = log.saved.length
  log.summary["listing-page"] = (log.summary["listing-page"] ?? 0) + dropped.length
  await writeFile(path.join(root, "scripts", "image-pull-log.json"), JSON.stringify(log, null, 2))
}

const saved = new Map(log.saved.filter((row) => row.file).map((row) => [row.part_id, row.file]))
let source = await readFile(catalogFile, "utf8")
let updated = 0
for (const [id, file] of saved) {
  const needle = `"part_id":"${id}"`
  const at = source.indexOf(needle)
  if (at < 0) throw new Error(`missing ${id}`)
  const lineEnd = source.indexOf("\n", at)
  const line = source.slice(at, lineEnd)
  const next = line
    .replace(/"image_url":(?:"[^"]*"|null)/, `"image_url":"${file}"`)
    .replace(/"image":(?:"[^"]*"|null)/, `"image":"${file}"`)
  if (next === line) throw new Error(`image fields missing on ${id}`)
  source = source.slice(0, at) + next + source.slice(lineEnd)
  updated += 1
}
await writeFile(catalogFile, source)
console.log(`updated ${updated} image fields, skipped ${[...skip].join(", ")}`)
