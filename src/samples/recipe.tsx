import { Stack, T, type TextLook } from "./parts"
import { GREY, INK, LINE, PAPER, body, meta } from "./look"

/** A recipe page. Every kind of text on it starts with a size of its own. */
export type RecipeKey = "crumb" | "title" | "intro" | "h2" | "item" | "amount" | "h3" | "step" | "tip" | "foot"
export type Recipe = Record<RecipeKey, TextLook>

const t = (size: number, weight = 400, color = INK, lh = 1.6): TextLook => ({ size, weight, color, lh })

export const recipeBad: Recipe = {
  crumb: t(13, 400, "#777777"),
  title: t(22, 600),
  intro: t(17, 400, "#555555"),
  h2: t(19, 600),
  item: t(15),
  amount: t(16, 500),
  h3: t(18, 500),
  step: t(16),
  tip: t(14, 500, "#777777"),
  foot: t(12, 400, "#777777"),
}

export function RecipePage({ s }: { s: Recipe }) {
  return (
    <div data-fill="" style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, padding: 28 }}>
      <Stack gaps={[4, 8, 24, 8, 24, 8, 16, 10]}>
        <T k="crumb" s={s.crumb}>江南家常菜</T>
        <T k="title" s={{ ...s.title, lh: 1.3 }}>腌笃鲜</T>
        <T k="intro" s={s.intro}>咸肉、鲜肉、春笋，小火慢炖到汤变成奶白色。</T>
        <T k="h2" s={{ ...s.h2, lh: 1.4 }}>材料</T>
        <div>
          {[["咸五花肉", "200 g"], ["鲜五花肉", "300 g"], ["春笋", "2 根"]].map(([a, b], i) => (
            <div key={a} style={{ display: "flex", justifyContent: "space-between", borderTop: `1px solid ${LINE}`, padding: "6px 0" }}>
              <T k={`i${i}`} s={s.item}>{a}</T>
              <T k={`a${i}`} s={s.amount}>{b}</T>
            </div>
          ))}
        </div>
        <T k="h3" s={{ ...s.h3, lh: 1.4 }}>做法</T>
        <T k="step" s={s.step}>两种肉分别焯水，冷水下锅，加姜片，大火烧开后撇去浮沫，转小火炖一个半小时，再下笋。</T>
        <T k="tip" s={s.tip}>咸肉已经够咸，出锅前先尝，再决定加不加盐。</T>
        <T k="foot" s={s.foot}>三人份，约两小时</T>
      </Stack>
    </div>
  )
}

export const recipeMoves = {
  body(s: Recipe) {
    s.step = { ...body(16), lh: 1.7 }
    s.item = body(16)
    s.amount = body(16)
    s.intro = { ...body(16), color: INK }
  },
  heads(s: Recipe) {
    s.h2 = { size: 20, weight: 600, color: INK }
    s.h3 = { size: 20, weight: 600, color: INK }
  },
  small(s: Recipe) {
    for (const k of ["crumb", "tip", "foot"] as const) s[k] = meta(13)
  },
  title(s: Recipe) {
    s.title = { size: 32, weight: 600, color: INK }
  },
}

/** Four sizes from one body size and one step. */
export const ladder = (base: number, ratio: number) => [base / ratio ** 1, base, base * ratio, base * ratio ** 2].map((v) => Math.round(v * 2) / 2)

export function recipeOn(sizes: number[]): Recipe {
  const [small, text, head, top] = sizes
  const m = { ...meta(small), color: GREY }
  const b = { ...body(text), lh: 1.7 }
  const h = { size: head, weight: 600, color: INK }
  return { crumb: m, title: { size: top, weight: 600, color: INK }, intro: b, h2: h, item: b, amount: b, h3: h, step: b, tip: m, foot: m }
}

export function Ladder({ sizes }: { sizes: number[] }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 18, marginBottom: 14, color: INK, height: 92, background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, padding: "0 24px 14px" }}>
      {sizes.map((s, i) => (
        <div key={i} style={{ textAlign: "center" }}>
          <div style={{ fontSize: s, lineHeight: 1, fontWeight: 600 }}>字</div>
          <div style={{ fontSize: 12, color: GREY, marginTop: 6 }}>{s}</div>
        </div>
      ))}
    </div>
  )
}
