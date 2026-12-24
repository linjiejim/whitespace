/**
 * The site's own share card, public/og.png: the home page's question at 1200 × 630. The kit's `jim-learn-og site`
 * draws its own home page's layout, which this course doesn't use. Needs `npm run dev`.
 *
 *   node scripts/og-home.mjs
 */
import { chromium } from "playwright-core"

const browser = await chromium.launch({ channel: "chrome" })
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, colorScheme: "light", reducedMotion: "reduce" })
await page.goto("http://localhost:5297/")
await page.getByRole("button", { name: "看看中间发生了什么" }).waitFor()
await page.evaluate(() => document.fonts.ready)
// the picture, not the page: no buttons that can't be pressed, and the question in the middle of the frame
await page.addStyleTag({ content: `header button, header a, ol[aria-label="六步"] { visibility: hidden } main > section:first-child { padding-top: 0 !important } main h1 + p + div { margin-top: 36px !important }` })
await page.waitForTimeout(300)
await page.screenshot({ path: "public/og.png" })
await browser.close()
console.log("public/og.png")
