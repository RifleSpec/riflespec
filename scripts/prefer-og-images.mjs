import { readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const log = JSON.parse(await readFile(path.join(root, "scripts", "image-pull-log.json"), "utf8"))

function imageSize(bytes) {
  if (bytes[0] === 0xff && bytes[1] === 0xd8) {
    let offset = 2
    while (offset + 9 < bytes.length) {
      if (bytes[offset] !== 0xff) break
      const marker = bytes[offset + 1]
      const size = bytes.readUInt16BE(offset + 2)
      if (marker >= 0xc0 && marker <= 0xc2) return { height: bytes.readUInt16BE(offset + 5), width: bytes.readUInt16BE(offset + 7) }
      if (size < 2) break
      offset += 2 + size
    }
  }
  if (bytes[0] === 0x89 && bytes[1] === 0x50) return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) }
  return null
}

function extFor(bytes) {
  if (bytes[0] === 0xff && bytes[1] === 0xd8) return "jpg"
  if (bytes[0] === 0x89 && bytes[1] === 0x50) return "png"
  if (bytes.slice(0, 4).toString() === "RIFF" && bytes.slice(8, 12).toString() === "WEBP") return "webp"
  return ""
}

let replaced = 0
let kept = 0
for (const row of log.saved) {
  if (!row.og) {
    kept += 1
    continue
  }
  const response = await fetch(row.og, { redirect: "follow", signal: AbortSignal.timeout(20000) }).catch(() => null)
  if (!response?.ok) {
    console.log(`keep ${row.part_id}  og download failed`)
    kept += 1
    continue
  }
  const bytes = Buffer.from(await response.arrayBuffer())
  const ext = extFor(bytes)
  const size = imageSize(bytes)
  if (!ext || bytes.length < 3000 || (size && (size.width < 180 || size.height < 180 || size.width / size.height < 0.45 || size.width / size.height > 2.8))) {
    console.log(`keep ${row.part_id}  og rejected`)
    kept += 1
    continue
  }
  const relative = `/parts/${row.part_id}.${ext}`
  await writeFile(path.join(root, "public", "parts", `${row.part_id}.${ext}`), bytes)
  row.file = relative
  row.image = row.og
  replaced += 1
}
await writeFile(path.join(root, "scripts", "image-pull-log.json"), JSON.stringify(log, null, 2))
console.log(`replaced ${replaced}, kept ${kept}`)
