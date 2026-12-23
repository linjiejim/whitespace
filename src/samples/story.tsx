import { GLIDE, Stack, T, type TextLook } from "./parts"
import { GREY, INK, LINE, PAPER } from "./look"

/** A story card where everything is roughly 15 px and roughly grey. */
export type StoryKey = "kind" | "title" | "meta" | "lead" | "more" | "count"
export type Story = Record<StoryKey, TextLook>

const same = (size: number, weight: number, color: string): TextLook => ({ size, weight, color, lh: 1.55 })

export const storyBad: Story = {
  kind: same(14, 600, "#4A4A4A"),
  title: same(16, 600, "#3D3D3D"),
  meta: same(14, 500, "#4A4A4A"),
  lead: same(15, 500, "#444444"),
  more: same(15, 600, "#3D3D3D"),
  count: same(14, 600, "#4A4A4A"),
}

export function StoryCard({ s }: { s: Story }) {
  return (
    <div data-fill="" style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, padding: 28, transition: GLIDE }}>
      <Stack gaps={[6, 6, 16, 20]} align="flex-start">
        <T k="kind" s={s.kind}>城市散步</T>
        <T k="title" s={s.title}>老火车站改成了书店，站台还留着</T>
        <T k="meta" s={s.meta}>方遥，3 月 11 日，读完要 6 分钟</T>
        <T k="lead" s={s.lead}>候车室的长椅搬进了童书区，检票口成了收银台。设计师说，他们花了最多时间的，是决定哪些东西不动。</T>
        <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
          <T k="more" s={s.more}>接着读</T>
          <T k="count" s={s.count}>128 人收藏</T>
        </div>
      </Stack>
    </div>
  )
}

export const storyMoves = {
  size(s: Story) {
    s.title.size = 26
    s.title.lh = 1.3
    for (const k of ["kind", "meta", "count"] as const) s[k].size = 13
  },
  weight(s: Story) {
    for (const k of ["kind", "meta", "lead", "count"] as const) s[k].weight = 400
  },
  tone(s: Story) {
    for (const k of ["title", "lead", "more"] as const) s[k].color = INK
    for (const k of ["kind", "meta", "count"] as const) s[k].color = GREY
  },
  action(s: Story) {
    Object.assign(s.more, { color: "#FFFFFF", bg: INK, border: INK, pad: [7, 16], radius: 8, weight: 500 })
  },
}

/** Grey of a given lightness, 0 (black) to 100 (white). */
export const greyAt = (l: number) => {
  const h = Math.round((l / 100) * 255).toString(16).padStart(2, "0")
  return `#${h}${h}${h}`
}
