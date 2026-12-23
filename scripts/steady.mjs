/**
 * Every widget keeps still: sets each control of each lesson to its ends and watches the widget's height for a few
 * frames. A size that keeps changing means the layout is chasing its own measurement. Needs `npm run dev`.
 *
 *   node scripts/steady.mjs [chapter/lesson …] [--phone]        all lessons with no arguments
 */
import fs from "node:fs"
import { chromium } from "playwright-core"

const args = process.argv.slice(2)
const phone = args.includes("--phone")
let keys = args.filter((a) => !a.startsWith("--"))
if (!keys.length) keys = fs.readdirSync("src/content").flatMap((c) => fs.readdirSync(`src/content/${c}`).filter((f) => f.endsWith(".mdx")).map((f) => `${c}/${f.slice(0, -4)}`))

const browser = await chromium.launch({ channel: "chrome" })
const bad = []
let checked = 0

async function visit(key) {
  // a window of its own: pages in the background get no animation frames
  const context = await browser.newContext({ viewport: phone ? { width: 390, height: 844 } : { width: 1000, height: 900 }, reducedMotion: "reduce" })
  const page = await context.newPage()
  page.on("pageerror", (e) => bad.push(`${key}: ${e.message}`))
  await page.goto(`http://localhost:5297/learn/${key}`)
  await page.locator("h2", { hasText: "小结" }).waitFor({ timeout: 45_000 })
  const found = await page.evaluate(async () => {
    const frame = () => new Promise((r) => requestAnimationFrame(r))
    const out = []
    let n = 0
    const still = async (lab, what) => {
      n++
      await frame()
      await frame()
      const seen = []
      for (let i = 0; i < 6; i++) {
        seen.push(Math.round(lab.getBoundingClientRect().height))
        await frame()
      }
      if (new Set(seen.slice(2)).size > 1) out.push(`${what}: ${[...new Set(seen)].join("/")}`)
    }
    const setRange = (el, v) => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(el, v)
      el.dispatchEvent(new Event("input", { bubbles: true }))
    }
    for (const lab of document.querySelectorAll("[data-lab]")) {
      const name = lab.querySelector("p,h3,span")?.textContent ?? ""
      await still(lab, name)
      for (const el of lab.querySelectorAll('input[type="range"]')) {
        for (const v of [el.min, el.max]) {
          setRange(el, v)
          await still(lab, `${name} · ${el.getAttribute("aria-label") ?? ""} ${v}`)
        }
      }
      for (const el of lab.querySelectorAll('[role="switch"],[role="radio"]')) {
        el.click()
        await still(lab, `${name} · ${el.textContent || el.getAttribute("aria-label") || "switch"}`)
      }
      if (document.documentElement.scrollWidth - innerWidth > 1) out.push(`${name}: page scrolls sideways`)
    }
    return { out, n }
  })
  checked += found.n
  bad.push(...found.out.map((o) => `${key}: ${o}`))
  await context.close()
}

const queue = [...keys]
await Promise.all([0, 1, 2].map(async () => {
  while (queue.length) {
    const key = queue.shift()
    await visit(key).catch((e) => bad.push(`${key}: ${e.message.split("\n")[0]}`))
  }
}))
await browser.close()
console.log(`${keys.length} lessons, ${checked} states checked${phone ? " on a phone" : ""}, ${bad.length} problems`)
for (const b of bad) console.log(" ", b)
process.exit(bad.length ? 1 : 0)
