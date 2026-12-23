import { GLIDE } from "./parts"
import { GREY, INK, LINE, PAPER, TINT } from "./look"

/** What a value is called in the design file and in the code, row by row. */
type Row = { what: string; design: string; code: string; dv: string; cv: string }
export type Handoff = { rows: Row[]; source: "two" | "one"; auto: boolean }

export const handoffBad: Handoff = {
  source: "two",
  auto: false,
  rows: [
    { what: "主按钮的底", design: "Brand/Blue 2", code: "$btn-bg", dv: "#1D4ED8", cv: "#1F51DB" },
    { what: "次要的字", design: "文字-浅", code: "--gray-text", dv: "#666666", cv: "#6B7280" },
    { what: "卡片圆角", design: "Radius L", code: "rounded-xl", dv: "12", cv: "14" },
    { what: "组和组之间", design: "间距 5", code: "gap: 28px", dv: "24", cv: "28" },
  ],
}

export const same = (r: Row) => r.dv === r.cv
export const matched = (s: Handoff) => s.rows.filter(same).length

const NAMES = ["primary", "muted-foreground", "radius-lg", "space-section"]

export const handoffMoves = {
  names(s: Handoff) {
    s.rows.forEach((r, i) => { r.design = NAMES[i]; r.code = `--${NAMES[i]}` })
  },
  values(s: Handoff) {
    s.rows.forEach((r) => { r.cv = r.dv })
  },
  source(s: Handoff) {
    s.source = "one"
  },
  auto(s: Handoff) {
    s.auto = true
  },
}

const isColor = (v: string) => v.startsWith("#")
const Value = ({ v }: { v: string }) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, color: GREY }}>
    {isColor(v) && <span style={{ width: 12, height: 12, borderRadius: 3, background: v, transition: GLIDE }} />}
    {v}
  </span>
)

export function HandoffTable({ s }: { s: Handoff }) {
  const cell: React.CSSProperties = { padding: "9px 12px", minWidth: 0 }
  return (
    <div data-fill="" style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, overflow: "hidden", fontSize: 14, color: INK }}>
      <div style={{ display: "grid", gridTemplateColumns: "110px 1fr 1fr 70px", background: TINT, fontSize: 13, color: GREY }}>
        <div style={cell}>同一样东西</div>
        <div style={cell}>设计稿里叫</div>
        <div style={cell}>代码里叫</div>
        <div style={cell}>对得上</div>
      </div>
      {s.rows.map((r, i) => (
        <div key={i} data-k={`r${i}`} style={{ display: "grid", gridTemplateColumns: "110px 1fr 1fr 70px", borderTop: `1px solid ${LINE}`, alignItems: "center" }}>
          <div style={cell}>{r.what}</div>
          <div style={cell}>{r.design}<br /><Value v={r.dv} /></div>
          <div style={cell}><span style={{ fontFamily: "ui-monospace, Menlo, monospace", fontSize: 13 }}>{r.code}</span><br /><Value v={r.cv} /></div>
          <div style={{ ...cell, color: same(r) ? "#1A7F37" : "#B42318", fontWeight: 500 }}>{same(r) ? "一样" : "差了"}</div>
        </div>
      ))}
      <div data-k="src" style={{ borderTop: `1px solid ${LINE}`, padding: "10px 12px", fontSize: 13, color: GREY, background: s.source === "one" ? "#EEF6F0" : PAPER, transition: GLIDE }}>
        {s.source === "two" ? "两边各存一份，谁改了要去告诉另一边。" : s.auto ? "只有一份：tokens.json。改完自动生成 CSS 变量和设计软件里的变量，对不上就不让合并。" : "只有一份：tokens.json。两边都从它那里取。"}
      </div>
    </div>
  )
}
