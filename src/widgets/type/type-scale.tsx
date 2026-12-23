import { Readout, Redesign, Tuner, defineRedesign } from "@/lab"
import { Ladder, RecipePage, ladder, recipeBad, recipeMoves, recipeOn, type Recipe } from "@/samples/recipe"

const def = defineRedesign<Recipe>({
  title: "一页菜谱，九种字号变四种",
  width: 400,
  base: recipeBad,
  baseNote: "从 12 到 22，几乎每隔一个像素就有一种字。每种都有点不同，哪种都不突出。",
  steps: [
    { title: "先定正文", note: "要读的字统一成 16：简介、材料、用量、做法。它是全页的基准，占的字也最多。", focus: ["step", "intro"], change: recipeMoves.body },
    { title: "小标题一档", note: "「材料」和「做法」是同一级，都用 20。原来一个 19 一个 18，像手滑。", focus: ["h2", "h3"], change: recipeMoves.heads },
    { title: "陪衬一档", note: "分类、提醒、份数都用 13，灰一点。读菜谱的人不看它们也做得出来。", focus: ["crumb", "tip", "foot"], change: recipeMoves.small },
    { title: "标题跳一大步", note: "菜名从 22 放到 32，比小标题大一截。远远一眼就知道这页是什么。", focus: ["title"], change: recipeMoves.title },
  ],
  render: (s) => <RecipePage s={s} />,
})

export const ScaleRedesign = () => <Redesign def={def} show={["sizes", "colors"]} />

export function ScaleLab() {
  return (
    <Tuner
      title="一个基准，一个倍数"
      hint="四档字号都从正文算出来：小字除以倍数，小标题乘一次，大标题乘两次。"
      width={400}
      minHeight={620}
      start={{ base: 16, ratio: 1.1 }}
      controls={[
        { kind: "slider", key: "base", label: "正文", min: 12, max: 20 },
        { kind: "slider", key: "ratio", label: "每档乘以", min: 1, max: 1.6, step: 0.05, format: (v) => v.toFixed(2) },
      ]}
      columns={2}
      show={["sizes"]}
      extra={(v) => <Readout label="四档" value={ladder(v.base, v.ratio).join(" / ")} />}
      render={(v) => (
        <>
          <Ladder sizes={ladder(v.base, v.ratio)} />
          <RecipePage s={recipeOn(ladder(v.base, v.ratio))} />
        </>
      )}
      remark={(v) => {
        const [small] = ladder(v.base, v.ratio)
        if (v.ratio < 1.15) return { tone: "bad", text: "四档挤在一起，标题要靠加粗才认得出来。" }
        if (small < 12) return { tone: "warn", text: `小字只有 ${small}，中文笔画多，低于 12 就糊了。正文大一点，或者倍数小一点。` }
        if (v.ratio > 1.45) return { tone: "warn", text: "菜名大得像海报。文章和首页可以，放在卡片和后台里就太占地方。" }
        if (v.base < 14) return { tone: "warn", text: "正文偏小。密集的后台用 13、14 常见，要坐下来读的内容最好 16 起。" }
        return { tone: "good", text: "每一档都分得清，又没有谁大得离谱。" }
      }}
    />
  )
}
