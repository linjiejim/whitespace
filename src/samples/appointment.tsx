import { Stack, T } from "./parts"
import { GREY, INK, LINE, PAPER } from "./look"

/** A hospital appointment slip: three things in eleven lines. Only its distances (and rules) change. */
export type Slip = {
  /** Above each group heading. */
  above: number
  /** From a heading to its first line. */
  under: number
  /** Between lines of one group. */
  row: number
  rules: boolean
}

export const slipBad: Slip = { above: 14, under: 14, row: 14, rules: true }

const GROUPS = [
  { id: "a", head: "就诊信息", rows: ["皮肤科，周敏医生", "3 月 18 日，上午 9:20", "普通号，挂号费 25 元"] },
  { id: "b", head: "在哪看", rows: ["门诊楼 3 层 12 诊室", "出电梯右转，走到头"] },
  { id: "c", head: "来之前", rows: ["带好身份证和医保卡", "提前 15 分钟在 3 层签到", "过号要重新排队"] },
]

export function AppointmentSlip({ s }: { s: Slip }) {
  const gaps: number[] = []
  GROUPS.forEach((g) => gaps.push(s.above, s.under, ...g.rows.slice(1).map(() => s.row)))
  const rule = s.rules ? { borderBottom: `1px solid ${LINE}`, paddingBottom: 6 } : undefined
  return (
    <div data-fill="" style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, padding: 28 }}>
      <Stack gaps={gaps}>
        <T k="title" s={{ size: 20, weight: 600, color: INK }} style={rule}>南城医院预约单</T>
        {GROUPS.flatMap((g) => [
          <T key={g.id} k={g.id} s={{ size: 13, weight: 600, color: GREY }} style={rule}>{g.head}</T>,
          ...g.rows.map((r, i) => (
            <T key={g.id + i} k={g.id + i} s={{ size: 15, color: INK }} style={rule}>{r}</T>
          )),
        ])}
      </Stack>
    </div>
  )
}

/** Four pictures with captions; `gap` is picture to caption, `row` is caption to the next picture. */
export function PhotoGrid({ gap, row }: { gap: number; row: number }) {
  const photos = [["晾晒中的陶坯", "#D9C8B4"], ["上釉", "#A9BCC9"], ["入窑前", "#C7B9A6"], ["出窑", "#B5C2AE"], ["检查裂纹", "#CBBFC9"], ["装箱", "#BFC9C6"]]
  return (
    <div style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, padding: 20, display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: 16, rowGap: row }}>
      {photos.map(([name, color]) => (
        <div key={name}>
          <div data-fill="" style={{ background: color, height: 74 }} />
          <T s={{ size: 13, color: INK }} style={{ marginTop: gap }}>{name}</T>
        </div>
      ))}
    </div>
  )
}
