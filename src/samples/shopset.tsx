import { Stack, T } from "./parts"
import { GREY, INK, LINE, PAPER, meta, title } from "./look"

/** Three small screens that share a blue: a button, links, a selected tab, and a chart that only happens to be blue. */
export type ShopColors = { button: string; link: string; tab: string; chart: string }

export function ShopSet({ c }: { c: ShopColors }) {
  const box = { background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, padding: 18 }
  const glide = "background-color .4s, color .4s, border-color .4s"
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
      <div style={box}>
        <Stack gaps={[4, 16, 10]} align="flex-start">
          <T s={title(16)}>手冲壶 600 ml</T>
          <T s={meta(13)}>两天内发货</T>
          <div data-part="button" style={{ fontSize: 14, fontWeight: 500, color: "#FFFFFF", background: c.button, padding: "7px 16px", borderRadius: 8, transition: glide }}>加入购物车</div>
          <div data-part="link" style={{ fontSize: 13, color: c.link, textDecoration: "underline", transition: glide }}>看看尺寸</div>
        </Stack>
      </div>
      <div style={box}>
        <div style={{ display: "flex", gap: 16, borderBottom: `1px solid ${LINE}`, marginBottom: 12 }}>
          {["待发货", "已完成"].map((t, i) => (
            <div key={t} data-part={i ? undefined : "tab"} style={{ fontSize: 14, fontWeight: i ? 400 : 600, color: i ? GREY : INK, paddingBottom: 8, borderBottom: `2px solid ${i ? "transparent" : c.tab}`, transition: glide }}>{t}</div>
          ))}
        </div>
        <Stack gaps={[2, 14, 2]}>
          <T s={{ size: 14, color: INK }}>手冲壶 1 件</T>
          <T s={meta(13)}>等待揽收</T>
          <T s={{ size: 14, color: INK }}>滤纸 100 张</T>
          <div data-part="link" style={{ fontSize: 13, color: c.link, textDecoration: "underline", transition: glide }}>查物流</div>
        </Stack>
      </div>
      <div style={box}>
        <T s={title(14)}>这周卖出</T>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 92, marginTop: 12 }}>
          {[42, 60, 34, 78, 56].map((h, i) => (
            <div key={i} data-part="chart" style={{ flex: 1, height: h, background: i === 3 ? "#E2A03F" : c.chart, borderRadius: 3, transition: glide }} />
          ))}
        </div>
      </div>
    </div>
  )
}

export const PICKS = [
  { value: "#1D4ED8", label: "蓝" },
  { value: "#7C3AED", label: "紫" },
  { value: "#0F766E", label: "青" },
  { value: "#B45309", label: "棕" },
]
