import { Readout, Redesign, Tuner, defineRedesign } from "@/lab"
import { GRID, Shares, ShelfPage, colWidth, edgesOf, shelfBad, shelfMoves, type Shelf } from "@/samples/shelf"

const def = defineRedesign<Shelf>({
  title: "六个方块，对到十二栏上",
  width: GRID.w,
  base: shelfBad,
  baseNote: "六块东西各有各的宽度，上下两排的边谁也对不上谁。看着像差了一点，其实处处都差一点。",
  steps: [
    { title: "先画格子", note: "铺上十二栏，栏与栏隔 16，两边留 24。现在能看见每块差多少了。", change: shelfMoves.show },
    { title: "大图", note: "大图占 9 栏，左边贴着第 1 栏，右边停在第 9 栏。", focus: ["hero"], change: shelfMoves.hero },
    { title: "介绍", note: "介绍占剩下的 3 栏。9 加 3 正好 12，两块之间隔一个栏距。", focus: ["side"], change: shelfMoves.side },
    { title: "四件商品", note: "每件 3 栏，四件 12 栏。第三件的右边对着大图的右边，第四件正好和介绍一样宽。", focus: ["g0", "g1", "g2", "g3"], change: shelfMoves.goods },
    { title: "收起格子", note: "格子是脚手架，搭完就拆。看不见它了，但看得出它在。", change: shelfMoves.hide },
  ],
  render: (s) => <ShelfPage s={s} />,
})

export const ColumnsRedesign = () => <Redesign def={def} show={[]} extra={{ label: "左右边一共", read: (s) => `${edgesOf(s).length} 条` }} />

const divides = (n: number) => [2, 3, 4, 6].filter((k) => n % k === 0)

export function ColumnsLab() {
  return (
    <Tuner
      title="为什么多半是十二栏"
      hint="三排分别想放 2 张、3 张、4 张一样宽的卡片。拖栏数，看谁会剩下。"
      width={GRID.w}
      start={{ cols: 10, gutter: 16, margin: 24 }}
      controls={[
        { kind: "slider", key: "cols", label: "栏数", min: 4, max: 16, format: (v) => `${v} 栏` },
        { kind: "slider", key: "gutter", label: "栏与栏的间隔", min: 0, max: 32, step: 4 },
        { kind: "slider", key: "margin", label: "左右边距", min: 0, max: 64, step: 8 },
      ]}
      columns={3}
      extra={(v) => (
        <>
          <Readout label="每栏宽" value={`${colWidth(v.cols, v.gutter, v.margin).toFixed(1)} px`} />
          <Readout label="能平分成" value={divides(v.cols).length ? `${divides(v.cols).join("、")} 份` : "都不行"} />
        </>
      )}
      render={(v) => <Shares {...v} />}
      remark={(v) => {
        const stuck = [2, 3, 4].filter((k) => v.cols % k)
        if (stuck.length) return { tone: "warn", text: `${v.cols} 栏放不匀 ${stuck.join(" 张、")} 张，右边会空出一截。` }
        if (v.gutter < 8) return { tone: "warn", text: "分得匀了，可是卡片贴着卡片，看不出是几张。" }
        return { tone: "good", text: "2、3、4 张都分得匀。12 是能被 2、3、4、6 整除的最小的数，所以用它的人最多。" }
      }}
    />
  )
}
