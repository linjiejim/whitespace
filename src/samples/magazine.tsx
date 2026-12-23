import { Hills } from "./exhibit"
import { T } from "./parts"
import { GREY, INK, title } from "./look"

/** One story on a grid of 4 columns by 6 rows: picture, headline, text, note. Only which cells each takes changes. */
type Area = [col: number, row: number, cols: number, rows: number]
export type Spread = { lines: boolean; pic: Area; head: Area; text: Area; note: Area; headSize: number; textCols: number; onPic: boolean; free: boolean }

export const PAGE_W = 480
const ROW = 62
const GAP = 12

export const spreads = {
  loose: { lines: false, pic: [1, 1, 3, 3], head: [1, 4, 4, 1], text: [1, 5, 3, 2], note: [4, 6, 1, 1], headSize: 24, textCols: 1, onPic: false, free: true } as Spread,
  classic: { lines: true, pic: [1, 1, 4, 3], head: [1, 4, 4, 1], text: [1, 5, 3, 2], note: [4, 5, 1, 2], headSize: 28, textCols: 2, onPic: false, free: false } as Spread,
  side: { lines: true, pic: [3, 1, 2, 6], head: [1, 1, 2, 2], text: [1, 3, 2, 3], note: [1, 6, 2, 1], headSize: 32, textCols: 1, onPic: false, free: false } as Spread,
  words: { lines: true, pic: [4, 5, 1, 2], head: [1, 1, 4, 2], text: [1, 3, 3, 3], note: [1, 6, 3, 1], headSize: 52, textCols: 2, onPic: false, free: false } as Spread,
  cover: { lines: true, pic: [1, 1, 4, 6], head: [1, 5, 3, 1], text: [1, 6, 3, 1], note: [4, 6, 1, 1], headSize: 36, textCols: 1, onPic: true, free: false } as Spread,
}

const TEXT = "四点半，码头的灯先亮。渔船回来得比太阳早，舱里的冰还没化，秤已经摆好了。买鱼的人不讲价，只问一句今天的风。六点一过，摊子收得干干净净，好像什么都没发生过。"
const SHORT = "四点半，码头的灯先亮，渔船回来得比太阳早。"

const place = ([c, r, cs, rs]: Area): React.CSSProperties => ({ gridColumn: `${c} / span ${cs}`, gridRow: `${r} / span ${rs}`, minWidth: 0, overflow: "hidden" })

export function MagazinePage({ s }: { s: Spread }) {
  // the draft before the grid: the same pieces, nudged off it by hand
  const off = (x: number, y: number): React.CSSProperties => (s.free ? { transform: `translate(${x}px, ${y}px)` } : {})
  const ink = s.onPic ? "#FFFFFF" : INK
  const h = ROW * 6 + GAP * 5
  return (
    <div style={{ position: "relative", background: "#FCFBF8", border: "1px solid #DCD9D1", padding: 28 }}>
      <div style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gridTemplateRows: `repeat(6, ${ROW}px)`, gap: GAP, height: h }}>
        <div data-k="pic" style={{ ...place(s.pic), ...off(13, 0) }}><Hills h="100%" /></div>
        {s.onPic && <div style={{ gridColumn: "1 / -1", gridRow: "4 / span 3", background: "linear-gradient(transparent, rgba(15,25,20,.82))", minHeight: 0 }} />}
        <T k="head" s={{ ...title(s.headSize), color: ink, lh: 1.2 }} style={{ ...place(s.head), ...off(5, 6), alignSelf: s.onPic ? "end" : "start", zIndex: 1, paddingLeft: s.onPic ? 16 : 0 }}>清晨的鱼市</T>
        <T k="text" s={{ size: 14, color: ink, lh: 1.65 }} style={{ ...place(s.text), ...off(-4, 2), columnCount: s.textCols, columnGap: GAP, zIndex: 1, paddingLeft: s.onPic ? 16 : 0 }}>{s.onPic ? SHORT : TEXT}</T>
        <T k="note" s={{ size: 12, color: s.onPic ? "#E8E8E8" : GREY, lh: 1.6 }} style={{ ...place(s.note), ...off(21, -14), zIndex: 1 }}>摄于腊月，气温零下二度</T>
        {s.lines && (
          <div aria-hidden style={{ position: "absolute", inset: 0, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gridTemplateRows: `repeat(6, ${ROW}px)`, gap: GAP, pointerEvents: "none", zIndex: 2 }}>
            {Array.from({ length: 24 }, (_, i) => <div key={i} style={{ boxShadow: "inset 0 0 0 1px rgba(214, 64, 120, .28)" }} />)}
          </div>
        )}
      </div>
    </div>
  )
}

/** A spread from three choices: how wide the picture is, which side it stands on, how many columns the text runs in. */
export function spreadFrom(v: { cols: number; right: boolean; big: boolean; lines: boolean }): Spread {
  const headSize = v.big ? 44 : 26
  if (v.cols === 4) return { lines: v.lines, pic: [1, 1, 4, 3], head: [1, 4, 4, 1], text: [1, 5, 3, 2], note: [4, 5, 1, 2], headSize, textCols: 2, onPic: false, free: false }
  const rest = 4 - v.cols
  const col = v.right ? 1 : v.cols + 1
  // a narrow column can't hold a big headline: it goes across the top, and the picture starts under it
  const top = v.big || rest === 1
  return {
    lines: v.lines,
    pic: [v.right ? rest + 1 : 1, top ? 2 : 1, v.cols, top ? 5 : 6],
    head: top ? [1, 1, 4, 1] : [col, 1, rest, 1],
    text: [col, 2, rest, 4],
    note: [col, 6, rest, 1],
    headSize,
    textCols: rest === 3 ? 2 : 1,
    onPic: false,
    free: false,
  }
}
