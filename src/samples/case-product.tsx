import { GLIDE, T } from "./parts"
import { GREY, INK, LINE, PAPER, TINT, body, meta, outline, solid, title } from "./look"

/** A tea kettle for sale: everything shouting, then one thing at a time. */
export type Product = {
  badges: boolean; prices: "many" | "one"; pic: number; buttons: "three" | "one"; specs: "wall" | "three"
  options: "drop" | "tiles"; state: "bare" | "says"; promise: boolean; color: boolean; titleLong: boolean
}

export const productBad: Product = { badges: true, prices: "many", pic: 200, buttons: "three", specs: "wall", options: "drop", state: "bare", promise: false, color: true, titleLong: true }

export const productMoves = {
  title: (s: Product) => Object.assign(s, { titleLong: false }),
  badges: (s: Product) => Object.assign(s, { badges: false, color: false }),
  price: (s: Product) => Object.assign(s, { prices: "one" }),
  pic: (s: Product) => Object.assign(s, { pic: 264 }),
  options: (s: Product) => Object.assign(s, { options: "tiles", state: "says" }),
  buttons: (s: Product) => Object.assign(s, { buttons: "one" }),
  specs: (s: Product) => Object.assign(s, { specs: "three", promise: true }),
}

/** A drawn kettle on a plain ground. */
export function Kettle({ h, bg = "#EDE7DC", tint = "#4B5552" }: { h: number; bg?: string; tint?: string }) {
  return (
    <svg viewBox="0 0 300 240" aria-hidden preserveAspectRatio="xMidYMid slice" style={{ display: "block", width: "100%", height: h, background: bg, borderRadius: 10 }}>
      <ellipse cx="150" cy="204" rx="92" ry="9" fill="rgba(0,0,0,.12)" />
      <path d="M92 118 Q150 8 208 118" fill="none" stroke="#8A6A48" strokeWidth="11" strokeLinecap="round" />
      <path d="M206 142 q34 -4 46 -40 l12 6 q-10 54 -56 62z" fill={tint} />
      <path d="M84 132 q0 -22 26 -22 h80 q26 0 26 22 l-8 56 q-3 16 -22 16 h-72 q-19 0 -22 -16z" fill={tint} />
      <path d="M116 110 q34 -20 68 0z" fill={tint} /><circle cx="150" cy="94" r="7" fill="#8A6A48" />
      <path d="M96 134 l6 48" stroke="rgba(255,255,255,.25)" strokeWidth="6" strokeLinecap="round" />
    </svg>
  )
}

const SPECS = [["材质", "生铁，内壁搪瓷"], ["容量", "900 ml"], ["净重", "1.6 kg"], ["产地", "山西"], ["口径", "8.5 cm"], ["编号", "TH-0900-B"], ["条码", "6901234567892"], ["包装", "纸盒"], ["执行标准", "GB 4806.3"]]

/** Labels, prices and solid buttons on the page: five, four and three at first. */
export const loud = (s: Product) => (s.badges ? 5 : 0) + (s.prices === "many" ? 4 : 1) + (s.buttons === "three" ? 3 : 1)

export function ProductPage({ s }: { s: Product }) {
  const red = "#E02020"
  return (
    <div data-fill="" style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, padding: 22, display: "grid", gridTemplateColumns: `${s.pic}px 1fr`, gap: 24, alignItems: "start" }}>
      <div data-k="pic" style={{ position: "relative" }}>
        <Kettle h={s.pic} />
        {s.badges && <><div data-k="b1" style={{ position: "absolute", top: 0, left: 0, background: red, color: "#FFF", fontSize: 13, fontWeight: 700, padding: "4px 10px", borderRadius: "10px 0 10px 0" }}>爆款直降</div><div data-k="b2" style={{ position: "absolute", right: 6, bottom: 6, background: "#FFD400", color: "#7A1500", fontSize: 12, fontWeight: 700, padding: "8px", borderRadius: 30 }}>包邮</div></>}
      </div>
      <div style={{ minWidth: 0 }}>
        <T k="title" s={s.titleLong ? { size: 15, weight: 700, color: INK, lh: 1.4 } : { ...title(24), lh: 1.3 }}>{s.titleLong ? "【新品首发】铁壶 铸铁壶 烧水壶 煮茶壶 老铁壶 泡茶专用 家用 办公 送礼 900ml 大容量" : "山西铸铁壶，900 ml"}</T>
        {s.badges && <div style={{ display: "flex", gap: 5, marginTop: 6 }}>{["限时", "满减", "热卖"].map((b) => <T key={b} s={{ size: 12, color: "#FFFFFF", bg: b === "限时" ? red : b === "满减" ? "#F08C00" : "#C2255C", pad: [1, 6], radius: 3 }}>{b}</T>)}</div>}
        {s.prices === "many" ? (
          <div data-k="price" style={{ background: "#FFF0EE", padding: "8px 10px", margin: "10px 0", borderRadius: 6 }}>
            <T s={{ size: 13, color: "#999999" }}><s>原价 699</s>　日常价 459</T>
            <T k="p" s={{ size: 22, weight: 700, color: red }}>活动价 ¥329</T>
            <T s={{ size: 13, color: red }}>用券后低至 ¥309，再返 5 元</T>
          </div>
        ) : (
          <div data-k="price" style={{ margin: "10px 0 18px", display: "flex", alignItems: "baseline", gap: 10 }}>
            <T k="p" s={{ size: 26, weight: 600, color: INK }}>¥309</T>
            <T s={{ size: 14, color: "#707070" }}><s>459</s>　券已经算进去了</T>
          </div>
        )}
        {s.options === "drop" ? (
          <div data-k="opt" style={{ border: "1px solid #BDBDBD", borderRadius: 4, padding: "5px 10px", margin: "8px 0" }}><T s={{ size: 14, color: INK }}>请选择规格 ⌄</T></div>
        ) : (
          <div data-k="opt" style={{ marginBottom: 16 }}>
            <T s={{ size: 14, weight: 500, color: INK }} style={{ marginBottom: 6 }}>颜色</T>
            <div style={{ display: "flex", gap: 8 }}>
              {[["黑", true], ["铁锈红", false], ["灰绿", false]].map(([n, on], i) => (
                <T key={n as string} s={{ size: 14, color: i === 2 ? "#767676" : INK, border: on ? INK : "#C9C9C9", pad: [6, 13], radius: 8 }} style={{ whiteSpace: "nowrap", boxShadow: on ? `inset 0 0 0 1px ${INK}` : undefined, transition: GLIDE }}>{n as string}{i === 2 && s.state === "says" ? "，4 月到货" : ""}</T>
              ))}
            </div>
          </div>
        )}
        {s.buttons === "three" ? (
          <div data-k="btns" style={{ display: "flex", gap: 6 }}>
            <T s={{ ...solid("#F08C00"), size: 14, pad: [8, 12], radius: 4 }} style={{ whiteSpace: "nowrap" }}>加入购物车</T>
            <T k="buy" s={{ ...solid(red), size: 14, pad: [8, 12], radius: 4 }} style={{ whiteSpace: "nowrap" }}>立即购买</T>
            <T s={{ ...solid("#2B8A3E"), size: 14, pad: [8, 12], radius: 4 }} style={{ whiteSpace: "nowrap" }}>联系客服</T>
          </div>
        ) : (
          <div data-k="btns" style={{ display: "flex", gap: 8 }}>
            <T k="buy" s={{ ...solid(), size: 16, pad: [10, 26] }}>买一只</T>
            <T s={{ ...outline(), pad: [10, 16] }}>先放购物车</T>
          </div>
        )}
        {s.promise && <T k="promise" s={meta(14)} style={{ marginTop: 14 }}>明天寄出，周五前到。七天内没用过可以退。</T>}
      </div>
      <div data-k="specs" style={{ gridColumn: "1 / -1", borderTop: `1px solid ${LINE}`, paddingTop: 14 }}>
        {s.specs === "wall" ? (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "4px 12px" }}>{SPECS.map(([k, v]) => <T key={k} s={{ size: 12, color: GREY }}>{k}：{v}</T>)}</div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
            {[["900 ml", "够三个人喝一轮"], ["1.6 kg", "单手提得动，装满水有点沉"], ["明火、电陶炉", "电磁炉也行"]].map(([a, b]) => <div key={a}><T s={{ size: 16, weight: 600, color: INK }}>{a}</T><T s={meta(13)}>{b}</T></div>)}
            <T s={{ size: 13, weight: 500, color: INK }} style={{ gridColumn: "1 / -1" }}>全部参数 ⌄</T>
          </div>
        )}
      </div>
    </div>
  )
}

export type Stage = { pic: number; name: number; price: number; btn: boolean }

/** Four pieces of the page with their weights in the reader's hands. */
export function LeadPage({ v }: { v: Stage }) {
  return (
    <div style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, padding: 22 }}>
      <Kettle h={v.pic} />
      <T s={{ ...title(v.name), lh: 1.3 }} style={{ marginTop: 14 }}>山西铸铁壶，900 ml</T>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginTop: 6 }}>
        <T s={{ size: v.price, weight: 600, color: INK, lh: 1.3 }}>¥309</T>
        <T s={v.btn ? solid() : outline()}>买一只</T>
      </div>
      <T s={body(14)} style={{ marginTop: 10, color: GREY, background: TINT, padding: "8px 12px", borderRadius: 8 }}>明天寄出，周五前到。</T>
    </div>
  )
}

