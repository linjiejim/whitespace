/**
 * One picture per lesson: every widget as it opens, and every redesign at its last step, side by side. For looking a
 * lesson over at a glance. Needs `npm run dev`.
 *
 *   node scripts/shots.mjs principles/proximity principles/alignment [--dark] [--phone] [--steps] [--out dir]
 *
 * --steps shows a redesign at every step instead of only the last.
 *
 * Prints what a person can't see in a picture: page errors, and widgets wider than the page.
 */
import fs from "node:fs"
import path from "node:path"
import { chromium } from "playwright-core"

const args = process.argv.slice(2)
const flag = (name) => args.includes(`--${name}`)
const outAt = args.indexOf("--out")
const out = outAt >= 0 ? args[outAt + 1] : ".cache/shots"
const keys = args.filter((a, i) => !a.startsWith("--") && (outAt < 0 || i !== outAt + 1))
fs.mkdirSync(out, { recursive: true })

const browser = await chromium.launch({ channel: "chrome" })
const context = await browser.newContext({
  viewport: flag("phone") ? { width: 390, height: 844 } : { width: 1100, height: 900 },
  colorScheme: flag("dark") ? "dark" : "light",
  deviceScaleFactor: 1,
})

async function shoot(key) {
  const page = await context.newPage()
  const problems = []
  page.on("pageerror", (e) => problems.push(`error: ${e.message}`))
  page.on("console", (m) => m.type() === "error" && problems.push(`console: ${m.text().slice(0, 200)}`))
  await page.goto(`http://localhost:5297/learn/${key}`)
  await page.locator("h2", { hasText: "小结" }).waitFor({ timeout: 45_000 })
  await page.waitForTimeout(400)
  const wide = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
  if (wide > 1) problems.push(`page scrolls sideways by ${wide}px`)
  const shots = []
  const labs = page.locator("[data-lab]")
  for (let i = 0; i < (await labs.count()); i++) {
    const lab = labs.nth(i)
    shots.push((await lab.screenshot()).toString("base64"))
    const steps = lab.getByRole("slider", { name: "第几步" })
    if (await steps.count()) {
      const last = Number(await steps.getAttribute("max"))
      for (let n = flag("steps") ? 1 : last; n <= last; n++) {
        await steps.fill(String(n))
        await page.waitForTimeout(n === last ? 2300 : 900)
        shots.push((await lab.screenshot()).toString("base64"))
      }
    }
  }
  await page.close()
  const sheet = await context.newPage()
  await sheet.setViewportSize({ width: flag("phone") ? 1200 : 1500, height: 800 })
  const width = flag("phone") ? 280 : flag("steps") ? 480 : 730
  await sheet.setContent(`<body style="margin:8px;background:#888;display:flex;flex-wrap:wrap;gap:8px;align-items:flex-start">${shots.map((s) => `<img style="width:${width}px" src="data:image/png;base64,${s}">`).join("")}</body>`)
  const file = path.join(out, `${key.replace("/", "-")}${flag("dark") ? "-dark" : ""}${flag("phone") ? "-phone" : ""}.png`)
  await sheet.screenshot({ path: file, fullPage: true })
  await sheet.close()
  console.log(file, problems.length ? `\n  ${[...new Set(problems)].join("\n  ")}` : "ok")
}

// two pages at a time: enough to be quick, few enough for a busy machine
const queue = [...keys]
await Promise.all([0, 1].map(async () => {
  while (queue.length) {
    const key = queue.shift()
    await shoot(key).catch((e) => console.log(key, "failed:", e.message.split("\n")[0]))
  }
}))
await browser.close()
