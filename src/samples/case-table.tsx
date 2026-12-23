import { GLIDE, T } from "./parts"
import { GREY, INK, LINE, PAPER, TINT, title } from "./look"

/** A wholesaler's order list that someone reads all day. */
export type Orders = { lines: "grid" | "rows"; right: boolean; money: "raw" | "even"; status: "code" | "dot"; merge: boolean; actions: "all" | "hover"; row: number; pick: boolean; filter: boolean }
export const ordersBad: Orders = { lines: "grid", right: false, money: "raw", status: "code", merge: false, actions: "all", row: 58, pick: false, filter: false }

const ROWS = [
  ["20260311-0418", "老街面馆", "138 0571 2204", 1286.5, 2, "3 月 11 日"],
  ["20260311-0417", "阿婆粥铺", "139 5803 1187", 98, 0, "3 月 11 日"],
  ["20260310-0416", "城东第三小学食堂", "0571 8802 6143", 12460, 1, "3 月 10 日"],
  ["20260310-0415", "拾味小馆", "136 6715 0932", 705.25, 0, "3 月 10 日"],
  ["20260310-0414", "云上民宿", "137 3580 4416", 3020, 3, "3 月 10 日"],
  ["20260309-0413", "老街面馆", "138 0571 2204", 864, 2, "3 月 9 日"],
] as const
const STATUS = [["待付款", "#9A5B00"], ["待发货", "#1D4FA0"], ["已送达", "#1A6B32"], ["退款中", "#A32A17"]]
const money = (v: number, even: boolean) => (even ? v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : String(v))

export const columnsOf = (s: Orders) => (s.merge ? 5 : 7)

export function OrdersTable({ s }: { s: Orders }) {
  const grid = s.lines === "grid"
  const cell: React.CSSProperties = { padding: "0 10px", border: grid ? "1px solid #BDBDBD" : undefined, borderBottom: grid ? undefined : `1px solid ${LINE}`, textAlign: grid ? "center" : "left", transition: GLIDE, verticalAlign: "middle" }
  const num: React.CSSProperties = s.right ? { textAlign: "right", fontVariantNumeric: "tabular-nums" } : {}
  const cols = s.merge ? ["客户", "金额", "状态", "下单", ""] : ["订单号", "客户", "电话", "金额", "状态", "下单时间", "操作"]
  return (
    <div data-fill="" style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <T s={title(20)}>订单</T>
        {s.filter && (
          <div data-k="filter" style={{ display: "flex", gap: 6 }}>
            {["全部", "待付款 2", "待发货 1", "退款中 1"].map((f, i) => <T key={f} s={{ size: 13, color: i === 0 ? PAPER : INK, bg: i === 0 ? INK : TINT, pad: [4, 10], radius: 7 }}>{f}</T>)}
          </div>
        )}
      </div>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14, color: INK }}>
        <thead>
          <tr style={{ height: 36, background: grid ? "#DDE6F5" : "transparent" }}>
            {cols.map((c, i) => <th key={i} style={{ ...cell, fontSize: 13, fontWeight: grid ? 700 : 500, color: grid ? INK : GREY, ...(c === "金额" ? num : {}) }}>{c}</th>)}
          </tr>
        </thead>
        <tbody>
          {ROWS.map(([id, who, phone, amount, st, day], i) => {
            const [word, color] = STATUS[st]
            const on = s.pick && i === 2
            const status = s.status === "code" ? <span>{`STATUS_0${st + 1}`}</span> : <span style={{ display: "inline-flex", alignItems: "center", gap: 6, whiteSpace: "nowrap" }}><span style={{ width: 7, height: 7, borderRadius: 4, background: color }} />{word}</span>
            const acts = s.actions === "all" ? <span style={{ color: "#1D4ED8", whiteSpace: "nowrap", fontSize: 13 }}>查看 编辑 删除</span> : <span style={{ color: on ? INK : "#B5B5B5" }}>{on ? <span style={{ fontWeight: 500 }}>发货　⋯</span> : ""}</span>
            const first = s.merge ? (
              <td key="who" style={{ ...cell, whiteSpace: "nowrap" }}><div>{who}</div><div style={{ fontSize: 12, color: GREY }}>{id}</div></td>
            ) : null
            const amountCell = <td key="amt" data-k={`m${i}`} style={{ ...cell, ...num, whiteSpace: "nowrap" }}>{money(amount, s.money === "even")}</td>
            return (
              <tr key={i} style={{ height: s.row, background: on ? TINT : "transparent" }}>
                {s.merge ? [first, amountCell, <td key="s" style={cell}>{status}</td>, <td key="d" style={{ ...cell, color: GREY, whiteSpace: "nowrap" }}>{day}</td>, <td key="a" style={{ ...cell, textAlign: "right", minWidth: 78 }}>{acts}</td>] : [<td key="id" style={{ ...cell, fontSize: 12 }}>{id}</td>, <td key="w" style={cell}>{who}</td>, <td key="p" style={{ ...cell, fontSize: 12 }}>{phone}</td>, amountCell, <td key="s" style={{ ...cell, fontSize: 12 }}>{status}</td>, <td key="d" style={{ ...cell, fontSize: 12 }}>{day}</td>, <td key="a" style={cell}>{acts}</td>]}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

/** Twelve amounts to compare, set two ways. */
export function Amounts({ list, right, onPick }: { list: number[]; right: boolean; onPick: (i: number) => void }) {
  return (
    <div style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, padding: "8px 0", width: 220, margin: "0 auto" }}>
      {list.map((v, i) => (
        <button key={i} type="button" onClick={() => onPick(i)} style={{ display: "block", width: "100%", padding: "5px 24px", fontSize: 15, color: INK, cursor: "pointer", textAlign: right ? "right" : "left", fontVariantNumeric: right ? "tabular-nums" : "normal" }}>
          {money(v, right)}
        </button>
      ))}
    </div>
  )
}
