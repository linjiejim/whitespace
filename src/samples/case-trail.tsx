import { GLIDE, Stack, T } from "./parts"
import { Hills } from "./exhibit"
import { GREY, INK, LINE, PAPER, meta, outline, solid, title } from "./look"

/** A walking route on a phone, used outdoors with one hand. */
export type Trail = { hero: number; facts: "text" | "row"; order: "story" | "need"; main: "top" | "bar"; back: "icon" | "big"; alert: boolean; tabs: boolean; clip: boolean; size: number }
export const trailBad: Trail = { hero: 260, facts: "text", order: "story", main: "top", back: "icon", alert: false, tabs: true, clip: false, size: 13 }

export const trailMoves = {
  hero: (s: Trail) => Object.assign(s, { hero: 150 }),
  facts: (s: Trail) => Object.assign(s, { facts: "row" }),
  size: (s: Trail) => Object.assign(s, { size: 16 }),
  alert: (s: Trail) => Object.assign(s, { alert: true }),
  order: (s: Trail) => Object.assign(s, { order: "need", clip: true }),
  bar: (s: Trail) => Object.assign(s, { main: "bar", tabs: false }),
  back: (s: Trail) => Object.assign(s, { back: "big" }),
}

export const SCREEN = { w: 360, h: 680 }

const STORY = "从前这条路是运盐的。石阶中间磨得发亮，是挑夫的脚和扁担磨出来的。竹林那一段最凉，夏天也要带件外套。走到第三个亭子，天气好的话，看得见海。"

export function TrailPage({ s }: { s: Trail }) {
  const story = (
    <div key="story">
      <T s={title(17)} style={{ marginBottom: 6 }}>路上</T>
      <T k="story" s={{ size: s.size, color: INK, lh: 1.65 }}>{s.clip ? `${STORY.slice(0, 46)}……` : STORY}</T>
      {s.clip && <T s={{ size: 15, weight: 500, color: INK }} style={{ marginTop: 6 }}>展开</T>}
    </div>
  )
  const how = (
    <div key="how">
      <T s={title(17)} style={{ marginBottom: 6 }}>怎么去</T>
      <div data-k="how" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
        <T s={{ size: s.size, color: INK, lh: 1.6 }}>祠堂后门，27 路到底站</T>
        <T s={{ ...outline(), size: 14, pad: s.order === "need" ? [10, 14] : [3, 8] }} style={{ whiteSpace: "nowrap" }}>导航</T>
      </div>
    </div>
  )
  return (
    <div data-fill="" style={{ position: "relative", height: SCREEN.h, background: PAPER, border: "8px solid #22252B", borderRadius: 36, overflow: "hidden" }}>
      <div data-k="hero" style={{ position: "relative" }}>
        <Hills h={s.hero} />
        <div data-k="back" style={{ position: "absolute", left: 14, top: s.back === "big" ? 14 : 18, width: s.back === "big" ? 44 : 22, height: s.back === "big" ? 44 : 22, borderRadius: 22, background: s.back === "big" ? PAPER : "rgba(255,255,255,.65)", display: "grid", placeItems: "center", fontSize: s.back === "big" ? 20 : 13, color: INK, transition: GLIDE }}>‹</div>
        {s.main === "top" && <T k="go" s={{ ...solid(), size: 13, pad: [4, 10] }} style={{ position: "absolute", right: 14, top: 16 }}>开始走</T>}
      </div>
      <Stack gaps={[s.facts === "row" ? 14 : 6, s.alert ? 14 : 20, 20, 20]} style={{ padding: "16px 18px" }}>
        <T k="name" s={{ ...title(24), lh: 1.3 }}>西岭半日</T>
        {s.facts === "text" ? (
          <T k="facts" s={{ size: 13, color: GREY, lh: 1.6 }}>全程约 6.2 公里，累计爬升 340 米，一般用时 2 小时 40 分左右，难度中等，途中有两处水源。</T>
        ) : (
          <div data-k="facts" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr" }}>
            {[["6.2", "公里"], ["340", "米爬升"], ["2:40", "小时"]].map(([a, b]) => <div key={a}><T s={{ size: 22, weight: 600, color: INK, lh: 1.2 }}>{a}</T><T s={meta(13)}>{b}</T></div>)}
          </div>
        )}
        {s.alert && <T k="alert" s={{ size: 15, color: "#7A4A00", bg: "#FDF3DC", pad: [10, 12], radius: 8, lh: 1.5 }}>17:50 日落。现在出发，天黑前走不完。</T>}
        {s.order === "need" ? how : story}
        {s.order === "need" ? story : how}
      </Stack>
      {s.tabs && (
        <div data-k="tabs" data-fill="" style={{ position: "absolute", left: 0, right: 0, bottom: 0, display: "grid", gridTemplateColumns: "repeat(5, 1fr)", background: PAPER, borderTop: `1px solid ${LINE}`, padding: "10px 0 18px", textAlign: "center" }}>
          {["首页", "发现", "记录", "消息", "我的"].map((x) => <T key={x} s={{ size: 12, color: GREY }}>{x}</T>)}
        </div>
      )}
      {s.main === "bar" && (
        <div data-k="bar" data-fill="" style={{ position: "absolute", left: 0, right: 0, bottom: 0, background: PAPER, borderTop: `1px solid ${LINE}`, padding: "12px 16px 22px", display: "flex", gap: 10 }}>
          <T s={{ ...outline(), size: 16, pad: [12, 16] }}>收藏</T>
          <T k="go" s={{ ...solid(), size: 16, pad: [12, 0] }} style={{ flex: 1, textAlign: "center" }}>开始走</T>
        </div>
      )}
    </div>
  )
}

/** Where a main button could sit, and how far that is from the thumb of a hand holding the phone low on one side. */
export type Hold = { y: number; hand: "right" | "left"; wide: boolean }
export const thumbAt = (hand: Hold["hand"]) => ({ x: hand === "right" ? SCREEN.w - 24 : 24, y: SCREEN.h - 150 })
export const buttonBox = (v: Hold) => ({ x: v.wide ? 20 : SCREEN.w - 128, y: 40 + (v.y / 100) * (SCREEN.h - 120), w: v.wide ? SCREEN.w - 40 : 108, h: 48 })

export function reachOf(v: Hold) {
  const b = buttonBox(v)
  const t = thumbAt(v.hand)
  // to the nearest point of the button, not its middle: a wide button is close to either hand
  const dx = Math.max(b.x - t.x, 0, t.x - (b.x + b.w))
  const dy = Math.max(b.y - t.y, 0, t.y - (b.y + b.h))
  return Math.hypot(dx, dy)
}

export function ThumbPhone({ v }: { v: Hold }) {
  const b = buttonBox(v)
  const t = thumbAt(v.hand)
  return (
    <div style={{ position: "relative", height: SCREEN.h, background: PAPER, border: "8px solid #22252B", borderRadius: 36, overflow: "hidden" }}>
      <svg aria-hidden viewBox={`0 0 ${SCREEN.w - 16} ${SCREEN.h - 16}`} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <circle cx={t.x - 8} cy={t.y - 8} r="430" fill="#FBEDEA" /><circle cx={t.x - 8} cy={t.y - 8} r="320" fill="#FDF6E3" /><circle cx={t.x - 8} cy={t.y - 8} r="205" fill="#E8F4EB" />
        <circle cx={t.x - 8} cy={t.y - 8} r="9" fill="#1A7F37" />
      </svg>
      <T s={{ size: 13, color: "#1A5E2C" }} style={{ position: "absolute", left: v.hand === "right" ? undefined : 44, right: v.hand === "right" ? 44 : undefined, top: t.y - 17 }}>拇指根</T>
      <div style={{ position: "absolute", left: b.x - 8, top: b.y - 8, width: b.w, height: b.h, borderRadius: 10, background: INK, color: PAPER, display: "grid", placeItems: "center", fontSize: 16, fontWeight: 500 }}>开始走</div>
    </div>
  )
}

