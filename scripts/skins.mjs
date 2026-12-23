/**
 * Copies the values the「一套底座，五种长相」lesson draws with out of jim-uiux: the default theme and the five
 * example skins, light and dark, resolved to plain values. Run again when a skin changes.
 *
 *   node scripts/skins.mjs ../jim-uiux
 */
import fs from "node:fs"
import path from "node:path"

const repo = process.argv[2]
if (!repo) throw new Error("usage: node scripts/skins.mjs <path to a jim-uiux checkout>")
const dir = path.join(repo, "gallery/src/registry/jim/theme")

/** Every rule's own custom properties. The theme files don't nest rules inside the blocks read here. */
function blocks(css) {
  const out = []
  const flat = css.replace(/\/\*[\s\S]*?\*\//g, "").replace(/@(?:media|supports|layer|theme)[^{]*\{(?:[^{}]|\{[^{}]*\})*\}/g, "")
  for (const [, selector, body] of flat.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const vars = Object.fromEntries([...body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]))
    if (Object.keys(vars).length) out.push({ selectors: selector.split(";").pop().split(",").map((s) => s.trim()), vars })
  }
  return out
}

const theme = blocks(fs.readFileSync(path.join(dir, "jim-theme.css"), "utf8"))
const pick = (list, sel) => Object.assign({}, ...list.filter((b) => b.selectors.includes(sel)).map((b) => b.vars))
const base = pick(theme, ":root")
const dark = pick(theme, ".dark")
const large = pick(theme, '[data-density="large"]')
const compact = pick(theme, '[data-density="compact"]')

const WANT = {
  background: "--background", sunken: "--sunken", card: "--card", foreground: "--foreground", muted: "--muted-foreground", faint: "--faint-foreground",
  border: "--border", input: "--input", primary: "--primary", onPrimary: "--primary-foreground", danger: "--destructive", success: "--success",
  radius: "--radius", pill: "--radius-pill", line: "--line-width", shadowControl: "--shadow-control", shadowCard: "--shadow-card",
  label: "--weight-label", heading: "--weight-heading", tracking: "--tracking-heading", display: "--font-display",
  body: "--text-body", small: "--text-small", caption: "--text-caption", title: "--text-title", control: "--control-md", row: "--row-h",
}

function resolve(vars, name, depth = 0) {
  const v = vars[name]
  if (v === undefined || depth > 8) return v
  return v.replace(/var\((--[\w-]+)\)/g, (_, n) => resolve(vars, n, depth + 1) ?? "")
}
const read = (vars) => Object.fromEntries(Object.entries(WANT).map(([k, name]) => [k, resolve(vars, name)]))

const out = {}
const density = { legible: large, console: compact }
for (const id of ["default", "press", "console", "candy", "outline", "legible"]) {
  const skin = id === "default" ? [] : blocks(fs.readFileSync(path.join(dir, "skins", `${id}.css`), "utf8"))
  const light = { ...base, ...(density[id] ?? {}), ...pick(skin, `[data-theme="${id}"]`) }
  out[id] = { light: read(light), dark: read({ ...base, ...dark, ...(density[id] ?? {}), ...pick(skin, `[data-theme="${id}"]`), ...pick(skin, `.dark[data-theme="${id}"]`) }) }
}
const version = JSON.parse(fs.readFileSync(path.join(repo, "gallery/package.json"), "utf8")).version
fs.writeFileSync("src/samples/skins.json", JSON.stringify({ from: `jim-uiux ${version}`, themes: out }, null, 2) + "\n")
const empty = Object.entries(out).flatMap(([id, m]) => Object.entries(m).flatMap(([k, v]) => Object.entries(v).filter(([, x]) => !x).map(([n]) => `${id}.${k}.${n}`)))
console.log(`src/samples/skins.json: ${Object.keys(out).length} themes`, empty.length ? `missing: ${empty.join(" ")}` : "")
