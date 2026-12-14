/**
 * Remove a pre-push hook that would run the catalog sync before every push.
 *
 *   node scripts/install-hooks.mjs
 */
import { unlink } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const hookPath = path.join(root, ".git", "hooks", "pre-push")
await unlink(hookPath).catch(() => {})
console.log("Removed .git/hooks/pre-push")
