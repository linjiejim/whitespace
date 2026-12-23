import { GLIDE, Stack, T } from "./parts"
import { INK, LINE, PAPER, body } from "./look"

/** Radix Colors 3.0.0, light scale: blue and gray (MIT, radix-ui.com/colors). */
export const RADIX_BLUE = ["#FBFDFF", "#F4FAFF", "#E6F4FE", "#D5EFFF", "#C2E5FF", "#ACD8FC", "#8EC8F6", "#5EB1EF", "#0090FF", "#0588F0", "#0D74CE", "#113264"]
export const RADIX_GRAY = ["#FCFCFC", "#F9F9F9", "#F0F0F0", "#E8E8E8", "#E0E0E0", "#D9D9D9", "#CECECE", "#BBBBBB", "#8D8D8D", "#838383", "#646464", "#202020"]

export type Callout = { bg: string; border: string; text: string; link: string; button: string; chip: string; chipText: string }

export const calloutBad: Callout = { bg: "#B9DCFF", border: "#0A6CFF", text: "#3E8BE8", link: "#0047FF", button: "#5AA9FF", chip: "#2F80ED", chipText: "#BFE0FF" }

export function CalloutCard({ c }: { c: Callout }) {
  return (
    <div style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, padding: 24 }}>
      <Stack gaps={[4, 18, 18]} align="stretch">
        <T s={{ size: 18, weight: 600, color: INK }}>押金</T>
        <T s={body(15)}>归还相机三天内退回原来的付款方式。</T>
        <div data-fill="" data-k="box" style={{ background: c.bg, border: `1px solid ${c.border}`, borderRadius: 10, padding: "14px 16px", transition: GLIDE }}>
          <Stack gaps={6} align="flex-start">
            <T k="chip" s={{ size: 12, weight: 500, color: c.chipText, bg: c.chip, pad: [1, 8], radius: 10 }}>提醒</T>
            <T k="text" s={{ size: 15, color: c.text, lh: 1.6 }}>周末取件的人多，提前一天约时间可以不用排队。</T>
            <T k="link" s={{ size: 14, weight: 500, color: c.link }}>选一个时间</T>
          </Stack>
        </div>
        <div style={{ display: "flex" }}>
          <T k="btn" s={{ size: 15, weight: 500, color: "#FFFFFF", bg: c.button, pad: [8, 18], radius: 8 }}>去付押金</T>
        </div>
      </Stack>
    </div>
  )
}

/** The twelve steps in a row, with what is standing on each. */
export function Scale({ colors, on }: { colors: string[]; on: Record<number, string[]> }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(12, 1fr)", gap: 3, marginBottom: 16, background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, padding: 14 }}>
      {colors.map((c, i) => (
        <div key={c}>
          <div style={{ height: 34, borderRadius: 5, background: c, boxShadow: "inset 0 0 0 1px rgba(0,0,0,.08)" }} />
          <div style={{ fontSize: 12, lineHeight: 1.35, textAlign: "center", color: on[i + 1] ? INK : "#767676", fontWeight: on[i + 1] ? 600 : 400, marginTop: 4 }}>
            {i + 1}
            {on[i + 1]?.map((name) => <div key={name}>{name}</div>)}
          </div>
        </div>
      ))}
    </div>
  )
}
