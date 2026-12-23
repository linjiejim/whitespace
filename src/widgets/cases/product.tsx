import { Readout, Redesign, Sorter, Tuner, defineRedesign } from "@/lab"
import { LeadPage, ProductPage, loud, productBad, productMoves, type Product } from "@/samples/case-product"

const def = defineRedesign<Product>({
  title: "一把铁壶，先决定谁是主角",
  width: 620,
  base: productBad,
  baseNote: "五个标签、四个价格、三个实心按钮。商品图最小，标题是一串搜索词。每一样都在喊，壶反而看不见。",
  steps: [
    { title: "起个名字", note: "堆给搜索用的词删掉，写一个人念得出口的名字：哪里的、什么东西、多大。", focus: ["title"], change: productMoves.title },
    { title: "撕掉标签", note: "爆款、热卖、限时，这些词谁都在贴，已经没人信。便宜不便宜，看价格就知道。", focus: ["pic"], change: productMoves.badges },
    { title: "只报一个价", note: "四个价格要人自己算。直接写今天付多少，券先替他算进去。", focus: ["price"], change: productMoves.price },
    { title: "图当主角", note: "隔着屏幕买东西，图就是全部依据。从 200 放到 264，占将近一半。", focus: ["pic"], change: productMoves.pic },
    { title: "规格摊开", note: "三个颜色不用藏进下拉，直接点。没货的那个写明几月到，不让他点了才知道。", focus: ["opt"], change: productMoves.options },
    { title: "一个主按钮", note: "「买一只」实心，「先放购物车」描边。客服挪到页脚，要找的人找得到。", focus: ["btns"], change: productMoves.buttons },
    { title: "答他心里的问题", note: "条码和执行标准收起来，换成他真想知道的：够几个人喝、提不提得动、几号到、能不能退。", focus: ["specs", "promise"], change: productMoves.specs },
  ],
  render: (s) => <ProductPage s={s} />,
})

export const ProductRedesign = () => <Redesign def={def} show={["colors"]} extra={{ label: "标签、价格、实心按钮", read: (s) => `${loud(s)} 个` }} />

export function LeadLab() {
  return (
    <Tuner
      title="谁先被看到"
      hint="调完点「眯眼看」，第一眼落在哪。"
      width={380}
      minHeight={470}
      start={{ pic: 110, name: 20, price: 34, btn: false }}
      controls={[
        { kind: "slider", key: "pic", label: "图多高", min: 60, max: 280, step: 10 },
        { kind: "slider", key: "name", label: "名字", min: 14, max: 34 },
        { kind: "slider", key: "price", label: "价格", min: 14, max: 48 },
        { kind: "switch", key: "btn", label: "按钮实心" },
      ]}
      columns={2}
      extra={(v) => <Readout label="价格是名字的" value={`${(v.price / v.name).toFixed(1)} 倍`} />}
      render={(v) => <LeadPage v={v} />}
      remark={(v) => {
        if (v.price > v.name * 1.5) return { tone: "neutral", text: "价格第一。像超市的货架签，适合大家都认识、只比价钱的东西：纸巾、鸡蛋。" }
        if (v.pic < 140) return { tone: "warn", text: "图太小，看不清壶身的样子。样子要紧的东西，得先看清。" }
        if (!v.btn) return { tone: "warn", text: "图有了，名字有了，下一步该点哪不明显。" }
        if (v.name > 28 && v.price < 20) return { tone: "neutral", text: "名字很大，价格很小。像画廊，让人先喜欢上再看多少钱。太小的话会让人觉得在藏。" }
        return { tone: "good", text: "图、名字、价格、按钮，一路看下来。样子要紧、不常买的东西，这么排很稳。" }
      }}
    />
  )
}

export const TrickSorter = () => (
  <Sorter
    title="这么做行不行"
    groups={["可以", "别做"]}
    items={[
      { text: "写「还剩 3 只」，仓库里真的只剩 3 只", group: 0, why: "真话，而且对他有用：想要就别等了。" },
      { text: "页面上放一个倒计时，到零了又重新开始", group: 1, why: "刷新一次就露馅。以后你说什么他都不信。" },
      { text: "结账时默认勾上「加 9.9 元运费险」", group: 1, why: "没问就替他花钱。他发现的那一刻，记住的是被骗。" },
      { text: "写明「电磁炉用不了」", group: 0, why: "少卖给一个买错的人，就少一次退货和一条差评。" },
      { text: "取消订阅要打电话，订阅只要点一下", group: 1, why: "进来容易出去难，这种做法在一些地方已经违法。" },
    ]}
  />
)
