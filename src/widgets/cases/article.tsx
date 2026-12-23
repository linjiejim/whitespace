import { Readout, Redesign, Tuner, defineRedesign, px } from "@/lab"
import { ArticlePage, GAP_W, TEXT_W, TOC_W, TocPage, articleBad, articleMoves, charsPerLine, type Article } from "@/samples/case-article"

const def = defineRedesign<Article>({
  title: "一篇长文，让人读得下去",
  width: 640,
  base: articleBad,
  baseNote: "一套常见的博客模板。标题才 20，广告比标题显眼，右边三块蓝字都在喊你走。来读文章的人，要先学会忽略一半的页面。",
  steps: [
    { title: "清场", note: "侧栏和广告先拿掉。来这页的人只想做一件事：读。推荐别的文章，等他读完再说。", focus: ["p1"], change: articleMoves.clear },
    { title: "定一行多长", note: "没了侧栏，一行会变得太长。把正文收到 34 个字宽，靠中间放；两端对齐也去掉，字距不再忽宽忽窄。", focus: ["p1", "p2"], change: articleMoves.measure },
    { title: "字放大，行拉开", note: "正文 14 到 17，行高 1.45 到 1.8。这两个数一改，才像是用来读的。", focus: ["p1", "p2"], change: articleMoves.read },
    { title: "标题站出来", note: "标题放到 34。作者和时长留下，阅读量、分类不影响读，收走。", focus: ["title", "meta"], change: articleMoves.title },
    { title: "分出段落", note: "小标题上面 40、下面 8。扫一眼就知道这篇分几节。", focus: ["h1", "h2"], change: articleMoves.heads },
    { title: "引文换说法", note: "虚线框加紫字太吵。引文放大一点，左边一条竖线，像停顿了一下。", focus: ["quote"], change: articleMoves.quote },
    { title: "读完再开口", note: "分享挪到最后，再推荐一篇，只一篇。这时候他正想找点别的看。", focus: ["share", "next"], change: articleMoves.end },
  ],
  render: (s) => <ArticlePage s={s} />,
})

export const ArticleRedesign = () => <Redesign def={def} show={["colors", "sizes"]} extra={{ label: "一行多少字", read: (s) => `${charsPerLine(s)} 个` }} />

const need = TEXT_W + (TOC_W + GAP_W) * 2

export function TocLab() {
  return (
    <Tuner
      title="目录放哪"
      hint="正文宽度定死 34 个字。窗口从宽拖到窄，看目录该在哪。"
      width={680}
      start={{ w: 1080, where: "side" as string }}
      controls={[
        { kind: "slider", key: "w", label: "窗口宽", min: 360, max: 1120, step: 20 },
        { kind: "choice", key: "where", label: "目录", options: [{ value: "side", label: "左边一栏" }, { value: "top", label: "收在标题下" }, { value: "none", label: "不放" }] },
      ]}
      columns={2}
      extra={(v) => <Readout label="左边剩多少" value={px(Math.max(0, Math.round((v.w - Math.min(TEXT_W, v.w - 40)) / 2)))} />}
      render={(v) => <TocPage w={v.w} where={v.where as "side" | "top" | "none"} />}
      remark={(v) => {
        const fits = v.w >= TEXT_W + TOC_W + GAP_W + 40
        if (v.where === "side" && !fits) return { tone: "bad", text: "放不下了，正文被挤到外面。目录是帮忙的，不能让正文给它让路。" }
        if (v.where === "side" && v.w < need) return { tone: "good", text: "放得下。目录和正文作为一组居中，正文会稍微偏右，看着是稳的。" }
        if (v.where === "side") return { tone: "good", text: "左右都宽裕，目录待在余光里，想跳的时候才去看。" }
        if (v.where === "top") return { tone: fits ? "neutral" : "good", text: fits ? "也可以，只是左边明明有地方，展开看更方便。" : "窄的时候收成一行，点开才展开，不占地方。" }
        return { tone: "neutral", text: "两三屏就读完的短文，不放最清爽。超过三四节，就值得有一个。" }
      }}
    />
  )
}
