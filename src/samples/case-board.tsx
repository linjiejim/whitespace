import { GLIDE, Stack, T } from "./parts"
import { GREY, INK, LINE, PAPER, TINT, meta, title } from "./look"

/** A noodle shop's dashboard: twelve little charts, then the three things the owner decides by. */
export type Board = { count: 12 | 4; ask: boolean; compare: boolean; pie: boolean; colors: boolean; big: boolean; note: boolean; act: boolean }
export const boardBad: Board = { count: 12, ask: false, compare: false, pie: true, colors: true, big: false, note: false, act: false }

const LOUD = ["#F03E3E", "#F59F00", "#37B24D", "#1C7ED6", "#7048E8", "#E64980"]
const SALES = [62, 58, 71, 66, 84, 118, 126, 60, 63, 69, 41, 88, 121, 130]
const SHARE = [["牛肉面", 38], ["素面", 21], ["小菜", 17], ["饮料", 14], ["外卖盒", 10]] as const

const Pie = ({ r = 34, colors }: { r?: number; colors: string[] }) => {
  let a = -Math.PI / 2
  return (
    <svg viewBox="-50 -50 100 100" width={r * 2} height={r * 2} aria-hidden style={{ display: "block", margin: "0 auto" }}>
      {SHARE.map(([n, v], i) => {
        const b = a + (v / 100) * Math.PI * 2
        const d = `M0 0 L${Math.cos(a) * 48} ${Math.sin(a) * 48} A48 48 0 ${v > 50 ? 1 : 0} 1 ${Math.cos(b) * 48} ${Math.sin(b) * 48}Z`
        a = b
        return <path key={n} d={d} fill={colors[i % colors.length]} />
      })}
    </svg>
  )
}

const Bars = ({ h, color, mark }: { h: number; color: (i: number) => string; mark?: boolean }) => (
  <div style={{ position: "relative", display: "flex", alignItems: "flex-end", gap: 5, height: h }}>
    {SALES.map((v, i) => <div key={i} style={{ flex: 1, height: (v / 135) * h, background: color(i), borderRadius: 2, transition: GLIDE }} />)}
    {mark && <T k="mark" s={{ size: 13, color: "#9A3412" }} style={{ position: "absolute", left: "64%", top: 6, whiteSpace: "nowrap" }}>周三停水，下午没开</T>}
  </div>
)

const Mini = ({ i }: { i: number }) => {
  const kind = i % 4
  const c = LOUD[i % 6]
  if (kind === 0) return <Pie r={20} colors={LOUD} />
  if (kind === 1) return <svg viewBox="0 0 80 40" width="100%" height="40" aria-hidden preserveAspectRatio="none"><polyline points={SALES.slice(0, 9).map((v, x) => `${x * 10},${40 - v / 3.6}`).join(" ")} fill="none" stroke={c} strokeWidth="2.5" /></svg>
  if (kind === 2) return <div style={{ display: "flex", alignItems: "flex-end", gap: 2, height: 40 }}>{SALES.slice(i % 5, (i % 5) + 7).map((v, x) => <div key={x} style={{ flex: 1, height: v / 3.4, background: LOUD[x % 6] }} />)}</div>
  return <T s={{ size: 20, weight: 700, color: c }} style={{ height: 40, display: "grid", placeItems: "center" }}>{[73, 41, 128][i % 3]}%</T>
}

const NAMES = ["销售额", "客单价", "品类占比", "翻台率", "新客", "老客", "差评率", "外卖占比", "库存周转", "人效", "坪效", "会员数"]

export function BoardPage({ s }: { s: Board }) {
  if (s.count === 12)
    return (
      <div data-fill="" style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, padding: 20 }}>
        <T k="head" s={title(18)} style={{ marginBottom: 12 }}>{s.ask ? "这周生意怎么样，下周备多少货" : "经营数据大屏"}</T>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
          {NAMES.map((n, i) => <div key={n} data-k={`m${i}`} data-fill="" style={{ background: TINT, borderRadius: 8, padding: 10 }}><T s={{ size: 12, color: GREY }} style={{ marginBottom: 6 }}>{n}</T><Mini i={i} /></div>)}
        </div>
      </div>
    )
  const grey = "#C4C2BC"
  return (
    <div data-fill="" style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, padding: 24 }}>
      <Stack gaps={[18, 20, 20]}>
        <T k="head" s={title(20)}>这周生意怎么样，下周备多少货</T>
        <div style={{ display: "grid", gridTemplateColumns: s.big ? "1.5fr 1fr 1fr" : "1fr 1fr 1fr", gap: 16 }}>
          {[["这周卖了", "18,240 元", "比上周多 6%"], ["来了几桌", "412", "比上周多 3%"], ["差评", "2 条", "都说面坨了"]].map(([n, v, d], i) => (
            <div key={n} data-k={`n${i}`}>
              <T s={meta(13)}>{n}</T>
              <T s={{ size: s.big && i === 0 ? 38 : 22, weight: 600, color: s.colors ? LOUD[i] : INK, lh: 1.25 }}>{v}</T>
              {s.compare && <T s={{ size: 13, color: s.colors ? GREY : i === 2 ? "#9A3412" : "#1A6B32" }}>{d}</T>}
            </div>
          ))}
        </div>
        <div data-k="bars">
          <T s={meta(13)} style={{ marginBottom: 8 }}>每天卖了多少，最近两周</T>
          <Bars h={110} mark={s.note} color={(i) => (s.colors ? LOUD[i % 6] : i >= 7 ? (s.note && i === 10 ? "#C2703D" : "#2F4858") : grey)} />
          {!s.colors && <T s={{ size: 12, color: GREY }} style={{ marginTop: 6 }}>浅灰是上周，深色是这周</T>}
        </div>
        <div data-k="share" style={{ display: "grid", gridTemplateColumns: s.act ? "1.2fr 1fr" : "1fr", gap: 20, alignItems: "start" }}>
          <div>
            <T s={meta(13)} style={{ marginBottom: 8 }}>卖的都是什么</T>
            {s.pie ? (
              <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                <div><Pie r={52} colors={LOUD} /></div>
                <div style={{ display: "grid", gap: 3 }}>{SHARE.map(([n], i) => <div key={n} style={{ display: "flex", alignItems: "center", gap: 6 }}><span style={{ width: 9, height: 9, background: LOUD[i], borderRadius: 2 }} /><T s={{ size: 13, color: INK }}>{n}</T></div>)}</div>
              </div>
            ) : (
              <div style={{ display: "grid", gap: 6 }}>
                {SHARE.map(([n, v], i) => (
                  <div key={n} style={{ display: "grid", gridTemplateColumns: "52px 1fr 36px", alignItems: "center", gap: 8 }}>
                    <T s={{ size: 13, color: INK }}>{n}</T>
                    <div style={{ height: 12, width: `${(v / 38) * 100}%`, background: s.colors ? LOUD[i] : i === 0 ? "#2F4858" : grey, borderRadius: 2 }} />
                    <T s={{ size: 13, color: GREY }} style={{ textAlign: "right" }}>{v}%</T>
                  </div>
                ))}
              </div>
            )}
          </div>
          {s.act && (
            <div data-k="act" data-fill="" style={{ background: "#FDF3DC", borderRadius: 10, padding: 14 }}>
              <T s={{ size: 14, weight: 600, color: "#6B4200" }}>下周备货</T>
              <T s={{ size: 14, color: "#6B4200", lh: 1.6 }} style={{ marginTop: 4 }}>牛肉多订 5 斤，周五前到。周六比平日多一倍。</T>
            </div>
          )}
        </div>
      </Stack>
    </div>
  )
}

/** Five shares, as slices or as bars, for guessing which is the second largest. */
export function Shares({ list, pie, onPick }: { list: { name: string; v: number }[]; pie: boolean; onPick: (i: number) => void }) {
  const total = list.reduce((a, l) => a + l.v, 0)
  const tones = ["#2F4858", "#5C7A89", "#8FA7A0", "#C9B06B", "#B9795D"]
  const max = Math.max(...list.map((l) => l.v))
  let a = -Math.PI / 2
  return (
    <div style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, padding: 20, height: 300, display: "grid", placeItems: "center" }}>
      {pie ? (
        <svg viewBox="-60 -60 120 120" width="250" height="250" role="group" aria-label="饼图">
          {list.map((l, i) => {
            const b = a + (l.v / total) * Math.PI * 2
            const d = `M0 0 L${Math.cos(a) * 58} ${Math.sin(a) * 58} A58 58 0 0 1 ${Math.cos(b) * 58} ${Math.sin(b) * 58}Z`
            const m = (a + b) / 2
            a = b
            return (
              <g key={l.name} role="button" tabIndex={0} aria-label={l.name} onClick={() => onPick(i)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onPick(i)} style={{ cursor: "pointer" }}>
                <path d={d} fill={tones[i]} stroke="#FFFFFF" strokeWidth="1" />
                <text x={Math.cos(m) * 36} y={Math.sin(m) * 36} fontSize="8" textAnchor="middle" dominantBaseline="middle" fill={i === 2 || i === 3 ? INK : "#FFFFFF"}>{l.name}</text>
              </g>
            )
          })}
        </svg>
      ) : (
        <div style={{ width: 300, display: "grid", gap: 8 }}>
          {list.map((l, i) => (
            <button key={l.name} type="button" aria-label={l.name} onClick={() => onPick(i)} style={{ display: "grid", gridTemplateColumns: "36px 1fr", gap: 10, alignItems: "center", cursor: "pointer", padding: "5px 0", textAlign: "left" }}>
              <span style={{ fontSize: 14, color: INK }}>{l.name}</span>
              <span style={{ height: 20, width: `${(l.v / max) * 100}%`, background: "#2F4858", borderRadius: 3 }} />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
