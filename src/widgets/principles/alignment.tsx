import { Compare, Redesign, Tuner, defineRedesign } from "@/lab"
import { Notice, OrderCard, orderBad, type Order } from "@/samples/order"

const def = defineRedesign<Order>({
  title: "一张订单，把线收拢",
  width: 380,
  base: orderBad,
  baseNote: "粉色虚线是文字靠着的线。标题居中，商品缩进，价格跟在名字后面：几乎每样东西都另起一条。",
  steps: [
    { title: "标题靠左", note: "标题和说明都回到左边线。居中的两行字，每行起点都不一样。", focus: ["title", "desc"], change: (s) => void (s.head = "left") },
    { title: "去掉缩进", note: "商品名不用再往里缩。上面空出的距离已经说明它是另一组了。", focus: ["i1", "i2", "i3", "i4"], change: (s) => void (s.indent = 0) },
    { title: "价格靠右", note: "价格右对齐，小数点排成一列，上下一比就知道谁贵。", focus: ["i1p", "i2p", "i3p", "i4p"], change: (s) => void (s.price = "right") },
    { title: "合计归队", note: "合计用同样的两列：名字在左，数字在右，正好落在价格底下。", focus: ["sum", "sump"], change: (s) => void (s.total = "row") },
    { title: "按钮归队", note: "按钮也靠到左边线。整张单子只剩左右两条线。", focus: ["btn"], change: (s) => void (s.button = "left") },
  ],
  render: (s) => <OrderCard s={s} />,
})

export const AlignmentRedesign = () => <Redesign def={def} guides="edges" show={["edges", "gaps", "sizes"]} />

const CENTER_LEFT = [
  { value: "center", label: "居中" },
  { value: "left", label: "靠左" },
]

export function AlignmentLab() {
  return (
    <Tuner
      title="数一数有几条线"
      hint="目标：只剩两条。缩进拖到 1 或 2 看看，差一点点比差很多更难受。"
      width={380}
      minHeight={360}
      start={{ ...orderBad, indent: 3, price: "follow" as string, head: "center" as string, button: "center" as string }}
      controls={[
        { kind: "choice", key: "head", label: "标题", options: CENTER_LEFT },
        { kind: "choice", key: "price", label: "价格", options: [{ value: "follow", label: "跟着名字" }, { value: "right", label: "靠右" }] },
        { kind: "choice", key: "button", label: "按钮", options: CENTER_LEFT },
        { kind: "slider", key: "indent", label: "商品名缩进", min: 0, max: 32 },
      ]}
      columns={2}
      guides="edges"
      show={["edges"]}
      render={(v) => <OrderCard s={{ ...v, total: v.price === "right" ? "row" : "center" } as Order} />}
      remark={(v, reading) => {
        const n = reading?.edges.length ?? 0
        if (v.indent > 0 && v.indent < 6) return { tone: "bad", text: `商品名缩进了 ${v.indent} px：太少，看着像没对准，不像有意为之。要么 0，要么 16 以上。` }
        if (v.price !== "right") return { tone: "warn", text: `${n} 条线。价格跟在名字后面，名字有长有短，每个价格就各站各的。` }
        if (v.head === "center" || v.button === "center") return { tone: "warn", text: `${n} 条线。居中的那几样东西，左边没有靠着任何东西。` }
        if (v.indent > 0) return { tone: "neutral", text: `${n} 条线。缩进 ${v.indent} px 看得出是有意的，只是这张单子用不着。` }
        return { tone: "good", text: "只剩左右两条线。眼睛从上到下走一趟就够，不用来回找。" }
      }}
    />
  )
}

export const CenterCompare = () => (
  <Compare
    title="长文字居中"
    width={300}
    bad={{ title: "每行起点都不同", why: "读完一行，眼睛要重新找下一行从哪开始，每换一行找一次。", children: <Notice center /> }}
    good={{ title: "左边一条直线", why: "读完一行，回到老地方就行。右边参差不齐没关系。", children: <Notice center={false} /> }}
  />
)
