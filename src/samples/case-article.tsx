import { GLIDE, Stack, T } from "./parts"
import { GREY, INK, LINE, PAPER, TINT, meta, title } from "./look"

/** A long read with everything a blog template puts around it. */
export type Article = {
  side: boolean; share: "top" | "end"; ad: boolean; width: number; size: number; lh: number; justify: boolean
  titleSize: number; metaQuiet: boolean; hAbove: number; hBelow: number; hSize: number; quote: "box" | "bar"; next: boolean
}

export const articleBad: Article = { side: true, share: "top", ad: true, width: 1000, size: 14, lh: 1.45, justify: true, titleSize: 20, metaQuiet: false, hAbove: 14, hBelow: 14, hSize: 16, quote: "box", next: false }

export const articleMoves = {
  clear: (s: Article) => Object.assign(s, { side: false, ad: false }),
  measure: (s: Article) => Object.assign(s, { width: 476, justify: false }),
  read: (s: Article) => Object.assign(s, { size: 17, lh: 1.8, width: 34 * 17 }),
  title: (s: Article) => Object.assign(s, { titleSize: 34, metaQuiet: true }),
  heads: (s: Article) => Object.assign(s, { hAbove: 40, hBelow: 8, hSize: 21 }),
  quote: (s: Article) => Object.assign(s, { quote: "bar" }),
  end: (s: Article) => Object.assign(s, { share: "end", next: true }),
}

export const charsPerLine = (s: Article) => Math.floor(Math.min(s.width, s.side ? 396 : 588) / s.size)

const P1 = "盐田在海边的凹处，一格一格，从高到低。涨潮时闸门打开，海水进第一格；太阳晒三天，放到第二格；再晒，再放。走到最后一格，水已经稠得像糖浆。"
const P2 = "收盐要赶在露水下来之前。老陈的耙子没有齿，是一块弧形的木板，推起来几乎没有声音。他说有齿的快，可是会刮到底下的泥，盐就灰了。"

const Share = () => (
  <div style={{ display: "flex", gap: 6 }}>
    {["微信", "微博", "收藏", "打印"].map((n) => <T key={n} s={{ size: 13, color: GREY, border: LINE, pad: [3, 9], radius: 6 }}>{n}</T>)}
  </div>
)

export function ArticlePage({ s }: { s: Article }) {
  const p = { size: s.size, color: INK, lh: s.lh }
  const text: React.CSSProperties = { textAlign: s.justify ? "justify" : "left" }
  const head = (k: string, t: string) => <T k={k} s={{ ...title(s.hSize), lh: 1.4 }} style={{ marginTop: s.hAbove, marginBottom: s.hBelow }}>{t}</T>
  return (
    <div data-fill="" style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, padding: s.side ? 20 : "36px 26px", display: "grid", gridTemplateColumns: s.side ? "396px 1fr" : "1fr", gap: 24, alignItems: "start" }}>
      <div style={{ maxWidth: s.width, width: "100%", margin: s.side ? 0 : "0 auto" }}>
        <T k="title" s={{ ...title(s.titleSize), lh: 1.3 }}>盐是怎样晒出来的</T>
        <T k="meta" s={s.metaQuiet ? meta(13) : { size: 13, weight: 600, color: INK }} style={{ margin: "8px 0 12px" }}>{s.metaQuiet ? "文 / 方遥　6 分钟" : "作者：方遥 | 时间：2026-03-11 | 阅读：3,208 | 分类：风物"}</T>
        {s.share === "top" && <div data-k="share" style={{ marginBottom: 12 }}><Share /></div>}
        {s.ad && <div data-k="ad" data-fill="" style={{ background: "#FFE9B8", borderRadius: 6, padding: "14px 0", textAlign: "center", marginBottom: 12 }}><T s={{ size: 14, weight: 600, color: "#8A5300" }}>广告位招租</T></div>}
        <T k="p1" s={p} style={{ ...text, marginTop: s.metaQuiet ? 28 : 0 }}>{P1}</T>
        {head("h1", "没有齿的耙子")}
        <T k="p2" s={p} style={text}>{P2}</T>
        <div data-k="quote" style={s.quote === "box" ? { background: "#F3F0FA", border: "1px dashed #9B8AC4", borderRadius: 8, padding: 12, margin: "14px 0", transition: GLIDE } : { borderLeft: `3px solid ${INK}`, padding: "2px 0 2px 18px", margin: "24px 0", transition: GLIDE }}>
          <T k="qt" s={s.quote === "box" ? { size: s.size, color: "#5B4A8A", lh: 1.5 } : { size: 21, color: INK, lh: 1.6 }}>海给你多少，是海的事。晒不晒得好，是你的事。</T>
        </div>
        {head("h2", "最后一格")}
        <T k="p3" s={p} style={text}>水面结出第一层薄皮时不能碰，要等它自己沉下去。那天下午我们坐在田埂上，看着它一片一片往下落。</T>
        {s.share === "end" && (
          <div data-k="share" style={{ borderTop: `1px solid ${LINE}`, marginTop: 36, paddingTop: 18 }}>
            <Share />
          </div>
        )}
        {s.next && <div data-k="next" style={{ background: TINT, borderRadius: 10, padding: "14px 18px", marginTop: 16 }}><T s={meta(13)}>接着读</T><T s={{ size: 17, weight: 500, color: INK }}>巷口修钟表的人</T></div>}
      </div>
      {s.side && (
        <div data-k="side">
          <Stack gaps={12}>
            {[["热门文章", ["十个必去的海岛", "周末去哪儿", "春天的第一口鲜"]], ["标签云", ["风物 旅行 美食", "海边 手艺 非遗"]], ["关注我们", ["扫码领取大礼包"]]].map(([h, list]) => (
              <div key={h as string} data-fill="" style={{ background: "#F1F4FA", borderRadius: 8, padding: 12 }}>
                <T s={{ size: 14, weight: 700, color: "#2F5AA8" }}>{h as string}</T>
                {(list as string[]).map((l) => <T key={l} s={{ size: 13, color: "#2F5AA8" }} style={{ marginTop: 5 }}>{l}</T>)}
              </div>
            ))}
          </Stack>
        </div>
      )}
    </div>
  )
}

export const TEXT_W = 544
export const TOC_W = 176
export const GAP_W = 40

/** The article and its contents list in a window `w` wide, drawn at 60%. */
export function TocPage({ w, where }: { w: number; where: "side" | "top" | "none" }) {
  const line = (width: string, i: number) => <div key={i} style={{ height: 9, borderRadius: 4, background: "#DAD8D3", width }} />
  const textW = Math.min(TEXT_W, w - 40)
  return (
    <div style={{ zoom: 0.6, width: w, margin: "0 auto", height: 620, background: PAPER, border: `1.5px solid ${LINE}`, borderRadius: 14, overflow: "hidden", padding: "40px 20px" }}>
      <div style={{ display: "flex", justifyContent: "center", gap: GAP_W }}>
        {where === "side" && (
          <div style={{ width: TOC_W, flexShrink: 0 }}>
            <Stack gaps={10}>
              <T s={{ size: 18, color: GREY }}>这篇里有</T>
              {["盐田", "没有齿的耙子", "最后一格", "怎么存"].map((x, i) => <T key={x} s={{ size: 20, color: i === 1 ? INK : GREY, weight: i === 1 ? 600 : 400 }}>{x}</T>)}
            </Stack>
          </div>
        )}
        <div style={{ width: textW, flexShrink: 0 }}>
          <T s={title(40)}>盐是怎样晒出来的</T>
          {where === "top" && (
            <div style={{ border: `1.5px solid ${LINE}`, borderRadius: 10, padding: "14px 18px", margin: "22px 0 0" }}><T s={{ size: 21, color: INK }}>这篇里有 4 节　⌄</T></div>
          )}
          <div style={{ display: "grid", gap: 14, marginTop: 32 }}>{["100%", "97%", "100%", "62%"].map(line)}</div>
          <T s={title(27)} style={{ margin: "44px 0 16px" }}>没有齿的耙子</T>
          <div style={{ display: "grid", gap: 14 }}>{["98%", "100%", "95%", "100%", "100%", "38%"].map(line)}</div>
        </div>
      </div>
    </div>
  )
}
