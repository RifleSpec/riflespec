import sharp from "sharp"

const files = ["public/rifle-exploded.png", "public/rifle-assembled.png"]

function keyNearWhite(data, channels) {
  let keyed = 0
  for (let i = 0; i < data.length; i += channels) {
    const r = data[i]
    const g = data[i + 1]
    const b = data[i + 2]
    const a = channels === 4 ? data[i + 3] : 255
    // The paper fill in these drawings sits just under 238, so 210 clears it and leaves the slate lines.
    if (a > 0 && r > 210 && g > 210 && b > 210) {
      data[i + 3] = 0
      keyed += 1
    }
  }
  return keyed
}

const zones = [
  { id: "stock", x0: 35, y0: 218, x1: 315, y1: 342 },
  { id: "lower", x0: 295, y0: 270, x1: 545, y1: 448 },
  { id: "upper", x0: 312, y0: 212, x1: 522, y1: 268 },
  { id: "optic", x0: 410, y0: 125, x1: 535, y1: 208 },
  { id: "handguard", x0: 522, y0: 210, x1: 795, y1: 266 },
  { id: "barrel", x0: 795, y0: 214, x1: 922, y1: 256 },
  { id: "muzzle", x0: 922, y0: 216, x1: 972, y1: 250 },
]

function isInk(data, width, channels, x, y) {
  const i = (y * width + x) * channels
  if (data[i + 3] < 40) return false
  let near = 0
  for (let dy = -2; dy <= 2; dy++) {
    for (let dx = -2; dx <= 2; dx++) {
      const j = ((y + dy) * width + (x + dx)) * channels
      if (data[j + 3] > 40) near++
    }
  }
  return near >= 6
}

function median(values) {
  const sorted = [...values].sort((a, b) => a - b)
  return sorted[Math.floor(sorted.length / 2)]
}

function outline(data, info, zone) {
  const { width, height, channels } = info
  const sx = width / 1000
  const sy = height / 562
  const x0 = Math.max(2, Math.floor(zone.x0 * sx))
  const x1 = Math.min(width - 3, Math.ceil(zone.x1 * sx))
  const y0 = Math.max(2, Math.floor(zone.y0 * sy))
  const y1 = Math.min(height - 3, Math.ceil(zone.y1 * sy))
  const step = 6
  const columns = []
  for (let x = x0; x <= x1; x += step) {
    let minY = -1
    let maxY = -1
    for (let y = y0; y <= y1; y++) {
      if (!isInk(data, width, channels, x, y)) continue
      if (minY < 0) minY = y
      maxY = y
    }
    if (minY < 0) continue
    columns.push({
      x: Math.round((x * 1000) / width),
      top: Math.round((minY * 562) / height),
      bottom: Math.round((maxY * 562) / height),
    })
  }
  const smooth = (key) =>
    columns.map((column, index) => {
      const window = columns.slice(Math.max(0, index - 2), index + 3).map((item) => item[key])
      return median(window)
    })
  const tops = smooth("top")
  const bottoms = smooth("bottom")
  const top = columns.map((column, index) => [column.x, tops[index]])
  const bottom = columns.map((column, index) => [column.x, bottoms[index]])
  if (top.length < 2) return ""
  const points = [...top, ...bottom.reverse()]
  const kept = points.filter((point, index) => {
    if (index === 0 || index === points.length - 1) return true
    const prev = points[index - 1]
    const next = points[index + 1]
    return !(point[1] === prev[1] && point[1] === next[1])
  })
  return kept.map(([x, y], index) => `${index === 0 ? "M" : "L"}${x} ${y}`).join(" ") + " Z"
}

for (const file of files) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const keyed = keyNearWhite(data, info.channels)
  await sharp(data, { raw: info }).png().toFile(file)
  console.log(file, "keyed", keyed, info.width, info.height)
  if (file.endsWith("rifle-assembled.png")) {
    for (const zone of zones) {
      const d = outline(data, info, zone)
      console.log("PATH", zone.id, d.length, d.slice(0, 80))
      console.log(d)
    }
  }
}
