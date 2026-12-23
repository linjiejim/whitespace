import { Readout, Redesign, Sorter, Tuner, defineRedesign } from "@/lab"
import { ACCENT, HUES, SwimPage, hued, swimBad, swimMoves, swimWith, type Swim } from "@/samples/fitness"
import { RED } from "@/samples/look"

const def = defineRedesign<Swim>({
  title: "十几种颜色，留下一种给能点的",
  width: 400,
  base: swimBad,
  baseNote: "标题紫、日期橙、数字蓝、链接玫红，两个按钮两个色。每种颜色都没有意思，只是「不一样」。",
  steps: [
    { title: "先全褪掉", note: "没有特别意思的地方都回到黑白灰：标题、数字、图标、底色。要读的一样没少。", focus: ["title", "v0", "v1", "v2"], change: swimMoves.grey },
    { title: "能点的上色", note: "只给「约下一次」和「续卡」用湖蓝。从此这页上，看到湖蓝就能点。", focus: ["btn", "link"], change: swimMoves.accent },
    { title: "状态另算", note: "「还剩 1 次」要人留意，用黄底棕字。黄是提醒，红留给出错，和强调色分开管。", focus: ["warn"], change: swimMoves.status },
    { title: "图里点一处", note: "一周七根柱子，只把今天这根染成湖蓝，其余是灰。眼睛直接落到今天。", change: swimMoves.bar },
  ],
  render: (s) => <SwimPage s={s} />,
})

export const AccentRedesign = () => <Redesign def={def} show={[]} extra={{ label: "颜色，不算黑白灰", read: (s) => `${hued(s)} 种` }} />

export function AccentLab() {
  return (
    <Tuner
      title="强调色用在哪"
      hint="打开得越多，颜色越说不清自己是什么意思。"
      width={400}
      start={{ press: true, titles: true, icons: true, cards: true, hue: ACCENT as string }}
      controls={[
        { kind: "switch", key: "press", label: "按钮和链接" },
        { kind: "switch", key: "titles", label: "标题和数字" },
        { kind: "switch", key: "icons", label: "小图标和柱子" },
        { kind: "switch", key: "cards", label: "卡片底色" },
        { kind: "choice", key: "hue", label: "用哪个颜色", options: HUES },
      ]}
      columns={2}
      extra={(v) => {
        const press = v.press ? 2 : 0
        const all = press + (v.titles ? 4 : 0) + (v.icons ? 4 : 0) + (v.cards ? 3 : 0)
        return <Readout label="有颜色的地方里，能点的" value={all ? `${press} / ${all}` : "没有颜色"} />
      }}
      render={(v) => <SwimPage s={swimWith(v)} />}
      remark={(v) => {
        const extra = [v.titles, v.icons, v.cards].filter(Boolean).length
        if (v.press && v.hue === RED) return { tone: "bad", text: "拿红当强调色，「约下一次」看着像会删掉什么。以后真出错时，也没有更响的颜色可用了。" }
        if (!v.press && !extra) return { tone: "neutral", text: "全黑白，也成立：主按钮靠实心撑住。很多工具就这么做。" }
        if (!v.press) return { tone: "bad", text: "有颜色的都不能点，能点的反而没颜色，正好反了。" }
        if (extra === 0) return { tone: "good", text: "看到颜色就能点。人用过两次就学会了，以后不用想。" }
        return { tone: "warn", text: extra === 1 ? "多了一处不能点的颜色，规律开始不灵了。" : "到处都是同一个颜色，它就只是背景，不再提醒任何事。" }
      }}
    />
  )
}

export const ColorSorter = () => (
  <Sorter
    title="这里该用什么颜色"
    groups={["强调色", "状态色", "黑白灰"]}
    items={[
      { text: "「发布」按钮", group: 0, why: "这一页最想让人做的事，用强调色实心。" },
      { text: "「付款失败，请换一张卡」", group: 1, why: "出错用红，配图标和文字，不只靠颜色。" },
      { text: "文章标题", group: 2, why: "标题靠大小和粗细突出，用近黑就够。染了颜色会让人以为能点。" },
      { text: "列表里被选中的那一行", group: 0, why: "强调色加很浅的底，说明「你在这」。" },
      { text: "「已送达」", group: 1, why: "绿色表示顺利完成。淡淡的就好，好消息不用喊。" },
      { text: "每条记录的更新时间", group: 2, why: "陪衬信息，用灰。" },
    ]}
  />
)
