import { T } from "./parts"
import { INK, LINE, PAPER, title } from "./look"

/** A page of a hiking guide: two headings, five paragraphs. Only the space around headings and paragraphs changes. */
export type Guide = { above: number; below: number; para: number; indent: boolean; headSize: number; rule: boolean; lh: number }

export const guideBad: Guide = { above: 16, below: 16, para: 16, indent: true, headSize: 16, rule: true, lh: 1.7 }

const DOC: [string, string[]][] = [
  ["带什么", ["鞋子要旧的，磨合过的才不打脚。新鞋再好，也别在这天第一次穿。", "水带一升半。山腰有泉眼，枯水的月份会干，别指望它。"]],
  ["怎么走", ["从祠堂后面的石阶上去，走到第三个亭子右拐。左边那条路更宽，但是绕。", "过了竹林有一段碎石坡，下坡时侧着身子，一步踩实了再迈下一步。"]],
]

export function GuidePage({ s }: { s: Guide }) {
  return (
    <div data-fill="" style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, padding: "24px 28px 28px" }}>
      <div data-stack="">
        <T k="title" s={title(24)}>西岭半日</T>
        {DOC.map(([h, ps], i) => [
          <div key={h} style={{ paddingTop: 0, marginTop: s.above }}>
            <T k={`h${i}`} s={{ ...title(s.headSize), lh: 1.4 }} style={s.rule ? { borderBottom: `1px solid ${LINE}`, paddingBottom: 4 } : undefined}>{h}</T>
          </div>,
          ...ps.map((p, j) => (
            <div key={h + j} style={{ marginTop: j === 0 ? s.below : s.para }}>
              <T k={`p${i}${j}`} s={{ size: 15, color: INK, lh: s.lh }} style={{ textIndent: s.indent ? "2em" : 0 }}>{p}</T>
            </div>
          )),
        ])}
      </div>
    </div>
  )
}
