import { Stack, T } from "./parts"
import { GREY, INK, LINE, PAPER, TINT } from "./look"

/** An update note, rewritten until the person upgrading knows what to do. */
export type Note = { version: string; lines: string[]; head?: string; act?: string; same?: string }

export const noteBad: Note = { version: "v2.3.7", lines: ["优化若干组件体验", "修复已知问题", "重构 Button 内部实现", "其他改进"] }

export const noteMoves = {
  say(s: Note) {
    s.lines = ["按钮的高度从 34 改成 32，和输入框一样高", "弹框里按 Esc 不再把整个菜单也关掉", "日期选择器可以用键盘左右键换天"]
  },
  number(s: Note) {
    s.version = "v3.0.0"
  },
  act(s: Note) {
    s.act = "升级时要改：把 <Button height={34}> 里的 height 删掉。留着会报错。"
  },
  same(s: Note) {
    s.same = "没用过 height 的项目，除了按钮矮 2 像素，别的都不变。"
  },
  head(s: Note) {
    s.head = "按钮和输入框终于一样高了"
  },
}

export function NoteCard({ s }: { s: Note }) {
  return (
    <div data-fill="" style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, padding: 24 }}>
      <Stack gaps={[6, 10, 14, 10]}>
        <T k="ver" s={{ size: 18, weight: 600, color: INK }}>{s.version}</T>
        {s.head && <T k="head" s={{ size: 15, color: INK }}>{s.head}</T>}
        <Stack gaps={6}>
          {s.lines.map((l, i) => (
            <div key={i} data-k={`l${i}`} style={{ display: "flex", gap: 10 }}>
              <span style={{ width: 5, height: 5, borderRadius: 3, background: GREY, marginTop: 9, flexShrink: 0 }} />
              <T s={{ size: 14, color: INK, lh: 1.6 }}>{l}</T>
            </div>
          ))}
        </Stack>
        {s.act && <T k="act" s={{ size: 14, color: "#7A4A00", bg: "#FDF3DC", pad: [10, 12], radius: 8, lh: 1.6 }}>{s.act}</T>}
        {s.same && <T k="same" s={{ size: 13, color: GREY, bg: TINT, pad: [8, 12], radius: 8 }}>{s.same}</T>}
      </Stack>
    </div>
  )
}

const HOW = ["用默认的", "只改过颜色", "自己传了值", "复制了一份"] as const
/** Twelve projects downstream, and how each of them uses the button that is about to change. */
export const PROJECTS = ["后台", "官网", "预约", "图书", "菜摊", "诊所", "游泳", "相册", "账单", "社区", "课程", "看板"].map((name, i) => ({ name, how: [0, 0, 1, 0, 2, 0, 3, 0, 0, 1, 0, 2][i] }))
export type Plan = "default" | "option" | "soon"
export const HOW_NAMES = HOW

/** What each project sees on upgrading: nothing, a changed look, or a broken build. */
export function impact(plan: Plan, how: number): "same" | "look" | "break" | "warn" {
  if (how === 3) return "same"
  if (plan === "option") return "same"
  if (plan === "soon") return how === 2 ? "warn" : "same"
  return how === 2 ? "break" : "look"
}

const TONE = { same: ["#EEF6F0", "#1A6B32", "没变"], look: ["#FDF3DC", "#7A4A00", "样子变了"], warn: ["#EAF1FC", "#1D4F9E", "收到预告"], break: ["#FCEBE9", "#A32A17", "编译不过"] } as const

export function Downstream({ plan }: { plan: Plan }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
      {PROJECTS.map((p) => {
        const [bg, ink, word] = TONE[impact(plan, p.how)]
        return (
          <div key={p.name} style={{ background: bg, borderRadius: 10, padding: "10px 12px", transition: "background-color .3s" }}>
            <div style={{ fontSize: 14, fontWeight: 500, color: INK }}>{p.name}</div>
            <div style={{ fontSize: 12, color: "#5A5A5A" }}>{HOW[p.how]}</div>
            <div style={{ fontSize: 13, color: ink, fontWeight: 500, marginTop: 4 }}>{word}</div>
          </div>
        )
      })}
    </div>
  )
}
