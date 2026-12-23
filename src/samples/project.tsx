import { GLIDE, Stack, T, type TextLook } from "./parts"
import { BLUE, GREEN, INK, LINE, PAPER, RED, body, meta, title } from "./look"

/** A photo-booking page header where eight actions shout at once. */
type Btn = { label: string; look: TextLook; hide?: boolean }
export type Booking = { btns: Btn[]; more: boolean; facts: number; titleSize: number; quiet: boolean }

const fill = (bg: string): TextLook => ({ size: 14, weight: 600, color: "#FFFFFF", bg, border: bg, pad: [7, 14], radius: 8 })
const line: TextLook = { size: 14, weight: 500, color: INK, bg: PAPER, border: "#C9C9C9", pad: [7, 14], radius: 8 }
const plain: TextLook = { size: 14, weight: 500, color: INK, pad: [7, 8], border: "transparent" }

export const bookingBad: Booking = {
  btns: [
    { label: "确认预约", look: fill(BLUE) },
    { label: "改时间", look: fill("#0F766E") },
    { label: "打印", look: fill("#B45309") },
    { label: "分享", look: fill("#7C3AED") },
    { label: "导出", look: fill(GREEN) },
    { label: "取消预约", look: fill(RED) },
  ],
  more: false,
  facts: 9,
  titleSize: 17,
  quiet: false,
}

const FACTS = [["时间", "4 月 6 日 10:00"], ["套餐", "双人外景，两小时"], ["摄影师", "余白"], ["定金", "已付 300 元"], ["场地编号", "B-07"], ["来源", "朋友推荐"], ["下单时间", "3 月 28 日 21:14"], ["单号", "20260328-0193"], ["备注", "无"]]

export function BookingPage({ s }: { s: Booking }) {
  const shown = s.btns.filter((b) => !b.hide)
  return (
    <div data-fill="" style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, padding: 24 }}>
      <Stack gaps={[4, 18, 20, 10]}>
        <T k="title" s={title(s.titleSize)}>婚纱照外景预约</T>
        <T k="sub" s={meta(13)}>等你确认</T>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {shown.map((b) => <T key={b.label} k={b.label} s={b.look} style={{ transition: GLIDE, whiteSpace: "nowrap" }}>{b.label}</T>)}
          {s.more && <T k="more" s={plain}>更多 ⋯</T>}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: s.quiet ? "72px 1fr" : "1fr 1fr 1fr", rowGap: s.quiet ? 6 : 14, columnGap: 12 }}>
          {FACTS.slice(0, s.facts).map(([k, v]) =>
            s.quiet ? (
              <Row key={k} k={k} v={v} />
            ) : (
              <div key={k} data-k={`f${k}`}>
                <T s={{ ...body(14), weight: 600 }}>{k}</T>
                <T s={body(14)}>{v}</T>
              </div>
            ),
          )}
        </div>
        {s.facts < FACTS.length && <T k="all" s={{ size: 13, weight: 500, color: INK }}>展开其余 {FACTS.length - s.facts} 项</T>}
      </Stack>
    </div>
  )
}

const Row = ({ k, v }: { k: string; v: string }) => (
  <>
    <T s={{ ...meta(14) }}>{k}</T>
    <T k={`f${k}`} s={body(14)}>{v}</T>
  </>
)

export const bookingMoves = {
  one(s: Booking) {
    s.btns.forEach((b, i) => { if (i) b.look = { ...line } })
  },
  fold(s: Booking) {
    s.btns.forEach((b, i) => { if (i > 1) b.hide = true })
    s.more = true
  },
  title(s: Booking) {
    s.titleSize = 24
  },
  facts(s: Booking) {
    s.facts = 4
    s.quiet = true
  },
}

/** The same header with `solid` filled buttons, for squinting at. */
export function ButtonRow({ solid, colors, fold }: { solid: number; colors: boolean; fold: boolean }) {
  const s: Booking = structuredClone(bookingBad)
  s.btns.forEach((b, i) => { b.look = i < solid ? (colors ? b.look : fill(BLUE)) : { ...line }; b.hide = fold && i > 1 })
  return <BookingPage s={{ ...s, more: fold, titleSize: 24, facts: 4, quiet: true }} />
}
