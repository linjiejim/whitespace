import * as React from "react"
import { Check, Copy } from "lucide-react"
import { Button, Lab, LabNote, LabReadouts, Readout, Redesign, Spot, SwitchField, defineRedesign } from "@/lab"
import { AI_NAMES, AiLanding, aiBad, type AiPage } from "@/samples/aipage"

export const AiSpot = () => (
  <Spot
    title="一眼不错，细看呢"
    hint="让 AI「做一个买菜清单 App 的首页」，它常常给出这样的一页。找出七处毛病。"
    width={560}
    names={AI_NAMES}
    faults={[
      { at: "hero", title: "紫色到粉色的渐变", why: "和买菜没有关系，换成任何产品都成立。没有想法的时候，它就给渐变。" },
      { at: "h1", title: "标题什么也没说", why: "「重新定义您的购物体验」可以贴在任何一家店门口。看完不知道这是什么。" },
      { at: "cta", title: "三个按钮，两个一样亮", why: "「立即开始」和「免费试用」多半通到同一个地方，看的人还得想想差在哪。" },
      { at: "stats", title: "编出来的数字", why: "产品还没上线，哪来的一万个满意用户？没有依据的数字，删掉或换成真的。" },
      { at: "icon", title: "表情当图标", why: "每台手机上长得不一样，和文字的粗细、颜色也配不上，读屏还会念「火箭」。" },
      { at: "cards", title: "三张一模一样的卡片", why: "三张同样大、同样轻，分不出哪条最要紧。真有三条同等的卖点吗？" },
      { at: "small", title: "浅灰的小字", why: "对比度只有 2 左右，太阳底下就没了。它很喜欢这种淡淡的高级感。" },
    ]}
  >
    <AiLanding s={aiBad} spots />
  </Spot>
)

const def = defineRedesign<AiPage>({
  title: "把它改成你们家的",
  width: 560,
  base: aiBad,
  baseNote: "骨架其实能用：标题、按钮、三条卖点。毛病都在「像任何一个网站」。",
  steps: [
    { title: "先改话", note: "这是什么、给谁用、有什么用，换成具体的。话一具体，后面该怎么画就清楚了。", focus: ["h1", "sub"], change: (s) => { s.words = "real" } },
    { title: "删假的", note: "没有依据的数字整块删掉。空着比编的强。", change: (s) => void (s.numbers = false) },
    { title: "留一个按钮", note: "三个变一个实心、一个描边。第一次来的人，下一步只该有一条。", focus: ["cta"], change: (s) => void (s.ctas = 2) },
    { title: "拿掉装饰", note: "渐变和表情都撤下，内容靠左排。要热闹，也该是产品自己的热闹。", change: (s) => { s.hero = "plain"; s.emoji = false; s.center = false } },
    { title: "看得清", note: "浅灰的小字加深，过 4.5。", change: (s) => void (s.contrast = true) },
    { title: "分出主次", note: "最特别的一条放大，直接把产品摆出来：一张真的单子，谁加的、谁买了。比三张卡片都管用。", focus: ["c0"], change: (s) => void (s.cards = "real") },
  ],
  render: (s) => <AiLanding s={s} />,
})

export const AiRedesign = () => <Redesign def={def} show={["contrast", "colors"]} />

const LIST = [
  ["一眼看出这是什么、给谁用", "把标题贴到别家网站上还成立，就要重写"],
  ["一屏只有一个主角", "眯眼看，最显眼的是你想要的那个吗"],
  ["没有编出来的数字、评价、客户名", "每个数都问一句：从哪来的"],
  ["同类的东西长一个样", "圆角、间距、按钮高度，量几处"],
  ["颜色有意思", "有颜色的地方能不能点？红色是不是出错"],
  ["小字过 4.5", "用工具量，别靠眼睛"],
  ["空的、出错的、很长的名字都画了", "它几乎从来不主动画"],
  ["窄到 375 看一遍", "常见的是横着能滑、按钮挤成两行"],
  ["只用键盘走一遍", "常见的是方块绑了点击，键盘进不去"],
  ["用的是你们自己的组件和变量", "常见的是又新写了一个按钮，颜色写死"],
]

export function ReviewList() {
  const [done, setDone] = React.useState<number[]>([])
  const [copied, setCopied] = React.useState<"no" | "yes" | "failed">("no")
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied("yes")
    } catch {
      setCopied("failed")
    }
    setTimeout(() => setCopied("no"), 2000)
  }
  const text = LIST.map(([a, b]) => `- [ ] ${a}（${b}）`).join("\n")
  return (
    <Lab title="验收清单" hint="拿一张你手边的 AI 做的页面，逐条过一遍。" onReset={() => setDone([])}>
      <ul className="divide-y">
        {LIST.map(([a, b], i) => (
          <li key={a} className="px-4 py-2.5">
            <SwitchField label={a} hint={b} checked={done.includes(i)} onChange={(v) => setDone(v ? [...done, i] : done.filter((x) => x !== i))} />
          </li>
        ))}
      </ul>
      <LabReadouts>
        <Readout label="过了" value={`${done.length} / ${LIST.length}`} />
      </LabReadouts>
      <div className="px-4 py-2.5">
        <Button variant="secondary" size="sm" onClick={copy}>
          {copied === "yes" ? <Check /> : <Copy />}
          {copied === "yes" ? "已复制" : copied === "failed" ? "没复制上，浏览器不让" : "复制这张清单"}
        </Button>
      </div>
      <LabNote>前五条看意思，后五条看细节。意思不对，细节再好也得重来，所以按顺序查。</LabNote>
    </Lab>
  )
}
