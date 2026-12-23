import { GLIDE, T } from "./parts"
import { GREY, INK, LINE, PAPER, TINT, title } from "./look"

/** A bills page, and beside it what a screen reader says when someone tabs and reads through it. */
export type Heard = { icons: boolean; image: boolean; field: boolean; headings: boolean; ring: boolean; status: boolean }
export const heardBad: Heard = { icons: false, image: false, field: false, headings: false, ring: false, status: false }

export const linesOf = (s: Heard): [string, boolean][] => [
  [s.headings ? "标题一级，三月的账单" : "三月的账单", s.headings],
  [s.image ? "图，三月支出：房租占一半，吃饭三成" : "图片，chart 下划线 final 2 点 png", s.image],
  [s.field ? "搜索账单，编辑框" : "编辑框", s.field],
  [s.headings ? "标题二级，待付" : "待付", s.headings],
  [s.status ? "电费，186 元，已过期" : "电费，186 元", s.status],
  [s.icons ? "付电费，按钮" : "按钮", s.icons],
  [s.icons ? "删除电费账单，按钮" : "按钮", s.icons],
]

export function HeardPage({ s }: { s: Heard }) {
  const ring = s.ring ? { outline: `2px solid ${INK}`, outlineOffset: 2 } : {}
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 236px", gap: 14, alignItems: "stretch" }}>
      <div data-fill="" style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, padding: 20 }}>
        <T k="h" s={title(18)}>三月的账单</T>
        <div data-k="img" style={{ display: "flex", height: 26, borderRadius: 6, overflow: "hidden", margin: "12px 0" }}>
          <div style={{ width: "50%", background: "#2F4858" }} /><div style={{ width: "30%", background: "#8FA7A0" }} /><div style={{ width: "20%", background: "#D9CDB8" }} />
        </div>
        <div data-k="field" style={{ border: "1px solid #8A8A8A", borderRadius: 8, padding: "7px 12px" }}><T s={{ size: 14, color: "#6B6B6B" }}>搜索</T></div>
        <T k="h2" s={{ size: 14, weight: 600, color: INK }} style={{ margin: "14px 0 6px" }}>待付</T>
        <div data-k="row" style={{ display: "flex", alignItems: "center", gap: 10, borderTop: `1px solid ${LINE}`, paddingTop: 10 }}>
          <span style={{ width: 8, height: 8, borderRadius: 4, background: "#C2341D" }} />
          <T s={{ size: 14, color: INK }} style={{ flex: 1 }}>电费{s.status && <span style={{ color: "#A32A17" }}>　已过期</span>}</T>
          <T s={{ size: 14, color: INK }}>186 元</T>
          <div data-k="pay" style={{ width: 30, height: 30, borderRadius: 8, background: INK, color: PAPER, display: "grid", placeItems: "center", fontSize: 15, ...ring, transition: GLIDE }}>✓</div>
          <div data-k="del" style={{ width: 30, height: 30, borderRadius: 8, border: "1px solid #B9B9B9", display: "grid", placeItems: "center", fontSize: 15, color: INK }}>✕</div>
        </div>
      </div>
      <div style={{ background: TINT, borderRadius: 12, padding: "14px 16px" }}>
        <T s={{ size: 12, color: GREY }}>听到的是</T>
        {linesOf(s).map(([line, ok], i) => (
          <T key={i} k={`l${i}`} s={{ size: 13, color: ok ? INK : "#8A5300", lh: 1.5 }} style={{ marginTop: 7 }}>「{line}」</T>
        ))}
      </div>
    </div>
  )
}
