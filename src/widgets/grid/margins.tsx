import { Compare, Readout, Redesign, Tuner, defineRedesign } from "@/lab"
import { ExhibitPage, PAGE, PadCard, exhibitBad, inUse, type Exhibit } from "@/samples/exhibit"

const def = defineRedesign<Exhibit>({
  title: "一页展览介绍，只改空白",
  width: PAGE.w,
  base: exhibitBad,
  baseNote: "四边留得很少，还各不相同：上 9、右 6、左 11。字快掉出去了，像没印正。",
  steps: [
    { title: "四边一样", note: "四边都留 28。内容有了自己的范围，不再和纸边较劲。", focus: ["pic", "title", "text"], change: (s) => Object.assign(s, { top: 28, right: 28, bottom: 28, left: 28 }) },
    { title: "拉开图和字", note: "图和标题之间从 6 放到 28，和四边一样大。图是图，字是字。", focus: ["title"], change: (s) => void (s.air = 28) },
    { title: "字收窄一点", note: "正文不用撑满，右边留出一块。每行短了，读起来不累。", focus: ["text"], change: (s) => Object.assign(s, { textWidth: 270, gap: 16 }) },
    { title: "四边再大些", note: "左右 40、上 40。东西一样多，页面却安静了。", change: (s) => Object.assign(s, { top: 40, left: 40, right: 40, bottom: 40 }) },
  ],
  render: (s) => <ExhibitPage s={s} />,
})

export const MarginRedesign = () => <Redesign def={def} show={[]} extra={{ label: "版心占整页", read: (s) => `${Math.round(inUse(s) * 100)}%` }} />

export function MarginLab() {
  return (
    <Tuner
      title="四边留多少"
      hint="内容完全一样，只动四边和图下面的空白。"
      width={PAGE.w}
      start={{ margin: 8, air: 12, width: 330 }}
      controls={[
        { kind: "slider", key: "margin", label: "四边", min: 0, max: 80, step: 2 },
        { kind: "slider", key: "air", label: "图和字之间", min: 0, max: 64, step: 2 },
        { kind: "slider", key: "width", label: "正文最宽", min: 160, max: 380, step: 10 },
      ]}
      columns={3}
      extra={(v) => <Readout label="版心占整页" value={`${Math.round(inUse({ ...exhibitBad, top: v.margin, left: v.margin, right: v.margin, bottom: v.margin }) * 100)}%`} />}
      render={(v) => <ExhibitPage s={{ top: v.margin, right: v.margin, bottom: v.margin, left: v.margin, gap: 16, air: v.air, textWidth: v.width }} />}
      remark={(v) => {
        const line = Math.min(v.width, PAGE.w - v.margin * 2)
        if (v.margin < 12) return { tone: "bad", text: "字贴着纸边，视线老是滑出去。纸上还怕装订和裁切，屏幕上怕手指挡住。" }
        if (line < 200) return { tone: "warn", text: "字被挤成一条，一行没几个字，眼睛忙着换行。" }
        if (v.air < 14) return { tone: "warn", text: "四边留出来了，图和标题还粘着，里面比外面挤。" }
        if (v.air > v.margin + 20) return { tone: "warn", text: "图和字之间比四边还空，一页看着像两页。" }
        if (v.margin > 60) return { tone: "neutral", text: "像画册的扉页。内容少时很有气势，内容多就得翻很多页。" }
        return { tone: "good", text: v.margin < 26 ? "够用，紧凑实在，适合信息多的页面。" : "从容。东西一样多，看着却更值得慢慢看。" }
      }}
    />
  )
}

export const PadCompare = () => (
  <Compare
    title="卡片里外，谁该更宽"
    width={280}
    bad={{ title: "内边距 12，里面隔 20", why: "里面的三样东西互相推开，反而和卡片的边更近，散了。", children: <PadCard pad={12} gap={20} /> }}
    good={{ title: "内边距 20，里面隔 10", why: "里面靠拢，外面留白，一看就是一个整体。", children: <PadCard pad={20} gap={10} /> }}
  />
)
