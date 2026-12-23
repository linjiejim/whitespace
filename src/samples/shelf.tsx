import { distinct } from "@/lab/measure"
import { GLIDE, T } from "./parts"
import { Hills } from "./exhibit"
import { INK, LINE, PAPER, TINT, meta, title } from "./look"

/** A shop front laid out in px that slowly finds its columns. */
export const GRID = { w: 640, margin: 24, gutter: 16, cols: 12 }
export const colWidth = (n = GRID.cols, gutter = GRID.gutter, margin = GRID.margin, w = GRID.w) => (w - margin * 2 - gutter * (n - 1)) / n
const at = (col: number, span: number) => {
  const c = colWidth()
  return { x: GRID.margin + (col - 1) * (c + GRID.gutter), w: span * c + (span - 1) * GRID.gutter }
}

type Box = { x: number; w: number }
export type Shelf = { grid: boolean; hero: Box; side: Box; goods: Box[] }

export const shelfBad: Shelf = {
  grid: false,
  hero: { x: 18, w: 425 },
  side: { x: 463, w: 149 },
  goods: [{ x: 27, w: 128 }, { x: 171, w: 143 }, { x: 325, w: 133 }, { x: 479, w: 121 }],
}

export const shelfMoves = {
  show: (s: Shelf) => void (s.grid = true),
  hero: (s: Shelf) => void (s.hero = at(1, 9)),
  side: (s: Shelf) => void (s.side = at(10, 3)),
  goods: (s: Shelf) => void (s.goods = [1, 4, 7, 10].map((c) => at(c, 3))),
  hide: (s: Shelf) => void (s.grid = false),
}

export function GridLines({ cols = GRID.cols, gutter = GRID.gutter, margin = GRID.margin, w = GRID.w }: { cols?: number; gutter?: number; margin?: number; w?: number }) {
  const c = colWidth(cols, gutter, margin, w)
  return (
    <div aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {Array.from({ length: cols }, (_, i) => (
        <div key={i} style={{ position: "absolute", top: 0, bottom: 0, left: margin + i * (c + gutter), width: c, background: "rgba(214, 64, 120, .09)" }} />
      ))}
    </div>
  )
}

const GOODS = ["粗陶碗", "竹编筐", "铁茶壶", "棉麻布"]
const PRICE = ["48 元", "96 元", "320 元", "75 元"]
const SWATCH = ["#D9C7B0", "#C9B06B", "#6F7A80", "#B9C4B2"]

export function ShelfPage({ s }: { s: Shelf }) {
  const box = (b: Box, top: number, h: number): React.CSSProperties => ({ position: "absolute", left: b.x, width: b.w, top, height: h })
  return (
    <div style={{ position: "relative", height: 408, background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, overflow: "hidden", transition: GLIDE }}>
      <div data-k="hero" style={{ ...box(s.hero, 24, 196), borderRadius: 8, overflow: "hidden" }}><Hills h={196} /></div>
      <div data-k="side" data-fill="" style={{ ...box(s.side, 24, 196), background: TINT, borderRadius: 8, padding: 14 }}>
        <T s={title(17)}>春天的器皿</T>
        <T s={{ ...meta(13) }} style={{ marginTop: 6 }}>四位匠人，二十件新作，做完就没有了。</T>
        <T s={{ size: 13, weight: 500, color: "#FFFFFF", bg: INK, pad: [6, 12], radius: 6 }} style={{ display: "inline-block", marginTop: 14 }}>去看看</T>
      </div>
      {s.goods.map((b, i) => (
        <div key={i} data-k={`g${i}`} style={box(b, 240, 144)}>
          <div style={{ height: 96, borderRadius: 8, background: SWATCH[i] }} />
          <T k={`n${i}`} s={{ size: 14, color: INK }} style={{ marginTop: 6 }}>{GOODS[i]}</T>
          <T k={`p${i}`} s={meta(13)}>{PRICE[i]}</T>
        </div>
      ))}
      {s.grid && <GridLines />}
    </div>
  )
}

/** Two, three and four equal cards on n columns. What can't be shared out evenly is left over, in red. */
export function Shares({ cols, gutter, margin }: { cols: number; gutter: number; margin: number }) {
  const w = GRID.w
  const c = colWidth(cols, gutter, margin, w)
  const width = (span: number) => span * c + (span - 1) * gutter
  return (
    <div style={{ position: "relative", height: 268, background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, overflow: "hidden" }}>
      <GridLines cols={cols} gutter={gutter} margin={margin} w={w} />
      {[2, 3, 4].map((k, row) => {
        const span = Math.floor(cols / k)
        const left = cols - span * k
        return (
          <div key={k}>
            {Array.from({ length: k }, (_, i) => (
              <div key={i} style={{ position: "absolute", top: 20 + row * 78, height: 62, left: margin + i * (width(span) + gutter), width: width(span), borderRadius: 8, background: "#2F4858", color: "#FFFFFF", display: "grid", placeItems: "center", fontSize: 13 }}>
                {span} 栏
              </div>
            ))}
            {left > 0 && (
              <div style={{ position: "absolute", top: 20 + row * 78, height: 62, left: margin + k * (width(span) + gutter), width: width(left), borderRadius: 8, border: "1.5px dashed #B42318", color: "#B42318", display: "grid", placeItems: "center", fontSize: 12, whiteSpace: "nowrap" }}>
                {width(left) > 50 ? `剩 ${left} 栏` : left}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

/** Every left and right edge on the page, counting ones within a pixel and a half as the same. */
export const edgesOf = (s: Shelf) => distinct([s.hero, s.side, ...s.goods].flatMap((b) => [b.x, b.x + b.w]))
