import { GLIDE, Stack, T } from "./parts"
import { GREY, INK, LINE, PAPER, body, meta, outline, solid, title } from "./look"

/** A notification panel whose every distance is a number someone typed. */
export type Notify = {
  pad: number
  /** Title → description → three rows → buttons. */
  gaps: [number, number, number, number, number]
  /** Between a row's name and its description. */
  inner: [number, number, number]
  btnGap: number
}

export const notifyBad: Notify = { pad: 22, gaps: [7, 19, 15, 11, 27], inner: [3, 6, 5], btnGap: 9 }

const ROWS = [
  ["有人回复我", "评论、点名都算"],
  ["每周小结", "周一早上九点发到邮箱"],
  ["新功能介绍", "一个月最多两封"],
]

const Toggle = ({ on }: { on: boolean }) => (
  <div style={{ width: 36, height: 20, borderRadius: 10, background: on ? INK : "#CFCFCF", padding: 2, flexShrink: 0 }}>
    <div style={{ width: 16, height: 16, borderRadius: 8, background: PAPER, marginLeft: on ? 16 : 0 }} />
  </div>
)

export function NotifyPanel({ s, k = "" }: { s: Notify; k?: string }) {
  return (
    <div data-fill="" style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, padding: s.pad, transition: GLIDE }}>
      <Stack gaps={s.gaps}>
        <T k={`${k}t`} s={title(18)}>通知</T>
        <T k={`${k}d`} s={{ ...meta(13), color: GREY }}>挑你想收的，其余的不打扰你。</T>
        {ROWS.map(([name, note], i) => (
          <div key={name} data-k={`${k}r${i}`} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
            <Stack gaps={s.inner[i]}>
              <T s={{ ...body(15), lh: 1.4 }}>{name}</T>
              <T s={meta(13)}>{note}</T>
            </Stack>
            <Toggle on={i < 2} />
          </div>
        ))}
        <div data-k={`${k}b`} style={{ display: "flex", gap: s.btnGap }}>
          <T s={solid()}>保存</T>
          <T s={outline()}>取消</T>
        </div>
      </Stack>
    </div>
  )
}
