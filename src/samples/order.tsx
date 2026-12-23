import { Stack, T } from "./parts"
import { GREY, INK, LINE, PAPER, solid } from "./look"

/** An order confirmation: what lines its text sits on. */
export type Order = {
  head: "center" | "left"
  /** How far item names are pushed in. */
  indent: number
  price: "follow" | "right"
  total: "center" | "row"
  button: "center" | "left"
}

export const orderBad: Order = { head: "center", indent: 22, price: "follow", total: "center", button: "center" }

const ITEMS = [
  ["i1", "手冲壶 600 ml", "168.00"],
  ["i2", "滤纸 100 张，2 包", "36.00"],
  ["i3", "埃塞俄比亚咖啡豆 250 g", "89.00"],
  ["i4", "运费", "0.00"],
]

export function OrderCard({ s }: { s: Order }) {
  const right = s.price === "right"
  const price = (k: string, value: string, weight = 400) => (
    <div key={k} data-k={k} data-t="" data-right={right ? "" : undefined} style={{ margin: 0, fontSize: 15, fontWeight: weight, lineHeight: 1.4, color: INK, fontVariantNumeric: right ? "tabular-nums" : undefined }}>
      {value}
    </div>
  )
  const self = (v: "center" | "left") => ({ display: "flex", justifyContent: v === "center" ? "center" : "flex-start" })
  return (
    <div data-fill="" style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, padding: 28 }}>
      <Stack gaps={[6, 24, 10, 10, 10, 18, 24]}>
        <div style={self(s.head)}>
          <T k="title" s={{ size: 22, weight: 600, color: INK }}>订单已提交</T>
        </div>
        <div style={self(s.head)}>
          <T k="desc" s={{ size: 14, color: GREY }}>预计 3 月 20 日送达，送到前会打电话</T>
        </div>
        {ITEMS.map(([k, name, value]) => (
          <div key={k} style={{ display: "flex", gap: 10, justifyContent: right ? "space-between" : "flex-start", paddingLeft: s.indent }}>
            <T k={k} s={{ size: 15, color: INK }}>{name}</T>
            {price(k + "p", value)}
          </div>
        ))}
        <div style={{ display: "flex", gap: 10, justifyContent: s.total === "center" ? "center" : right ? "space-between" : "flex-start" }}>
          <T k="sum" s={{ size: 15, weight: 600, color: INK }}>合计（元）</T>
          {price("sump", "293.00", 600)}
        </div>
        <div style={self(s.button)}>
          <T k="btn" s={solid()}>查看订单</T>
        </div>
      </Stack>
    </div>
  )
}

/** A paragraph set centred or left, for telling where each line starts. */
export function Notice({ center, short }: { center: boolean; short?: boolean }) {
  return (
    <div data-fill="" style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, padding: 24, textAlign: center ? "center" : "left" }}>
      <T s={{ size: 17, weight: 600, color: INK }}>{short ? "还没有收藏" : "闭馆通知"}</T>
      <T s={{ size: 14, color: short ? GREY : INK, lh: 1.75 }} style={{ marginTop: 8 }}>
        {short ? "看到喜欢的，点一下心形就会出现在这里" : "三楼阅览室从 4 月 6 日起换地板，工期大约两周。这期间自习可以去二楼东侧，座位要提前一天在小程序里预约。已经借出的书照常归还，还书箱在一楼门口，二十四小时都能用。"}
      </T>
    </div>
  )
}
