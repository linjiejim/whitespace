/**
 * Everything the voice says, as JSON: each redesign's captions in order, read through the modules the pages use.
 *
 *   node scripts/voice/words.mjs      [{ "file": "principles/alignment", "at": 0, "said": "…", "clip": "1a2b3c4d.mp3" }, …]
 */
import { globSync } from "node:fs"
import { createServer } from "vite"

// a cache of its own: sharing the dev server's would rewrite the modules it is serving
const vite = await createServer({ cacheDir: ".cache/vite-voice", server: { middlewareMode: true, hmr: false, ws: false }, appType: "custom", logLevel: "error", optimizeDeps: { noDiscovery: true } })
const { redesigns, saidIn } = await vite.ssrLoadModule("/src/lab/Redesign.tsx")
const { clipName } = await vite.ssrLoadModule("/src/lab/voice.ts")
const out = []
for (const path of globSync("src/widgets/**/*.tsx").sort()) {
  const before = redesigns.length
  await vite.ssrLoadModule(`/${path}`)
  const file = path.slice("src/widgets/".length, -".tsx".length)
  for (const def of redesigns.slice(before)) saidIn(def).forEach((said, at) => out.push({ file, at, said, clip: clipName(said) }))
}
await vite.close()
process.stdout.write(JSON.stringify(out))
