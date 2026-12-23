import { Redesign, Tuner, defineRedesign } from "@/lab"
import { MagazinePage, PAGE_W, spreadFrom, spreads, type Spread } from "@/samples/magazine"

const def = defineRedesign<Spread>({
  title: "四样东西，四种排法",
  width: PAGE_W,
  base: spreads.loose,
  baseNote: "没有格子的时候，图往右挪了一点，字往左挪了一点，图注飘在一边。每一处都像凑合。",
  steps: [
    { title: "落到格子里", note: "铺上 4 栏 6 行的格子，每样东西占几格。图占满上半，字分两栏，图注站在最右一栏。规规矩矩。", change: (s) => Object.assign(s, spreads.classic) },
    { title: "图站到一边", note: "同一个格子，图改占右边两栏、从头到底。读字的人在左，看图的人在右。", focus: ["pic"], change: (s) => Object.assign(s, spreads.side) },
    { title: "让字当主角", note: "标题放到 52，占满顶上两行；图缩成右下角一小块。故事比照片要紧时这么排。", focus: ["head"], change: (s) => Object.assign(s, spreads.words) },
    { title: "一张图铺满", note: "图占全部 24 格，字压在最底下两行。东西少的时候，这样最有气势。", focus: ["pic"], change: (s) => Object.assign(s, spreads.cover) },
  ],
  render: (s) => <MagazinePage s={s} />,
})

export const OneGridRedesign = () => <Redesign def={def} show={[]} />

export function SpreadLab() {
  return (
    <Tuner
      title="自己排一页"
      hint="格子一直是 4 栏 6 行。只决定三件事，看看能排出多少种。"
      width={PAGE_W}
      start={{ cols: 2, right: false, big: false, lines: true }}
      controls={[
        { kind: "slider", key: "cols", label: "图占几栏", min: 1, max: 4, format: (v) => `${v} 栏` },
        { kind: "switch", key: "right", label: "图放右边" },
        { kind: "switch", key: "big", label: "大标题" },
        { kind: "switch", key: "lines", label: "看见格子" },
      ]}
      columns={2}
      render={(v) => <MagazinePage s={spreadFrom(v)} />}
      remark={(v) => {
        if (v.cols === 3) return { tone: "neutral", text: "图占三栏，字只剩一栏，一行没几个字。适合两三句话的图注，不适合长文章。" }
        if (v.cols === 1) return { tone: "neutral", text: "图退成一个小配角，字占了主场，分两栏读。" }
        if (v.cols === 4) return { tone: "neutral", text: "图横跨整页，最稳当的排法。报纸头版多半长这样。" }
        return { tone: "neutral", text: v.big ? "大标题横在顶上，把左右两半拢到一起。" : "图和字各占一半，谁也不压谁。想分出主次，就动其中一个。" }
      }}
    />
  )
}
