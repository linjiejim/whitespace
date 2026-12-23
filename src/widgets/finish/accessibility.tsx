import * as React from "react"
import { Bell, BellOff, Star, Trash2 } from "lucide-react"
import { ControlField, Lab, LabControls, LabNote, LabReadouts, LabStage, Readout, Redesign, Segmented, defineRedesign } from "@/lab"
import { cn } from "jim-learn/kit/lib"
import { HeardPage, heardBad, linesOf, type Heard } from "@/samples/heard"

const def = defineRedesign<Heard>({
  title: "闭上眼，用耳朵走一遍",
  width: 560,
  base: heardBad,
  baseNote: "左边是看到的，右边是读屏软件念出来的。看着挺清楚的一页，听起来是「按钮，按钮，编辑框」。",
  steps: [
    { title: "图标有名字", note: "两个图标按钮各加一个名字：「付电费」「删除电费账单」。眼睛看不见，耳朵听得到。", focus: ["pay", "del"], change: (s) => void (s.icons = true) },
    { title: "输入框有标签", note: "「编辑框」变成「搜索账单，编辑框」。知道该往里填什么了。", focus: ["field"], change: (s) => void (s.field = true) },
    { title: "图说结论", note: "图的说明不写「一张条形图」，写看图的人得到的结论：房租占一半。", focus: ["img"], change: (s) => void (s.image = true) },
    { title: "标题分级", note: "用真正的一级、二级标题。听的人常常是在标题之间跳着找的，像我们扫一眼那样。", focus: ["h", "h2"], change: (s) => void (s.headings = true) },
    { title: "不只靠颜色", note: "红点的意思写出来：「已过期」。分不清红色的人也受益。", focus: ["row"], change: (s) => void (s.status = true) },
    { title: "看得见焦点", note: "用键盘的人靠那圈框知道自己在哪。别因为不好看就去掉。", focus: ["pay"], change: (s) => void (s.ring = true) },
  ],
  render: (s) => <HeardPage s={s} />,
})

export const HeardRedesign = () => <Redesign def={def} show={[]} extra={{ label: "说清楚的", read: (s) => `${linesOf(s).filter(([, ok]) => ok).length} / ${linesOf(s).length} 句` }} />

const SHOWS = ["夜航船", "山海漫谈", "早安菜场", "旧书新读"]

/** The same list built twice: once from bare boxes, once from buttons. The mouse is off; only keys work. */
export function KeysOnly() {
  const [good, setGood] = React.useState(false)
  const [stars, setStars] = React.useState<string[]>([])
  const [muted, setMuted] = React.useState<string[]>([])
  const [keys, setKeys] = React.useState(0)
  const done = stars.includes("早安菜场")
  const reset = (g = false) => {
    setGood(g)
    setStars([])
    setMuted([])
    setKeys(0)
  }
  const flip = (list: string[], name: string) => (list.includes(name) ? list.filter((n) => n !== name) : [...list, name])
  const icon = (name: string, label: string, on: boolean, node: React.ReactNode, act: () => void) =>
    good ? (
      <button type="button" aria-label={`${label}「${name}」`} aria-pressed={on} onClick={act} className={cn("pointer-events-none grid size-9 place-items-center rounded-md [&_svg]:size-4", on && "bg-pressed")}>
        {node}
      </button>
    ) : (
      // what a careless build looks like: a box that listens for clicks. Tab walks past it, or stops without a sign
      <span className={cn("pointer-events-none grid size-9 place-items-center [&_svg]:size-4", on && "bg-pressed")}>{node}</span>
    )
  return (
    <Lab title="把鼠标拿走" hint="要有键盘才能做。任务：只用键盘收藏「早安菜场」。先点一下下面的空白处，然后按 Tab 往前走，空格或回车是按下。" onReset={() => reset()}>
      <LabControls columns={1}>
        <ControlField label="这个列表是怎么做的">
          <Segmented size="sm" aria-label="这个列表是怎么做的" value={good ? "good" : "bad"} onValueChange={(v) => reset(v === "good")} options={[{ value: "bad", label: "随手做的" }, { value: "good", label: "用真按钮做的" }]} />
        </ControlField>
      </LabControls>
      <LabStage>
        <div role="group" aria-label="节目列表，只能用键盘" tabIndex={0} onKeyDown={() => setKeys((n) => n + 1)} className="mx-auto max-w-sm cursor-not-allowed rounded-lg border bg-background p-2">
          <ul className="divide-y">
            {SHOWS.map((name) => (
              <li key={name} className="flex items-center gap-1 px-2 py-1">
                <span className="flex-1 text-body">{name}</span>
                {icon(name, "收藏", stars.includes(name), <Star fill={stars.includes(name) ? "currentColor" : "none"} />, () => setStars(flip(stars, name)))}
                {icon(name, "静音", muted.includes(name), muted.includes(name) ? <BellOff /> : <Bell />, () => setMuted(flip(muted, name)))}
                {icon(name, "退订", false, <Trash2 />, () => undefined)}
              </li>
            ))}
          </ul>
        </div>
      </LabStage>
      <LabReadouts>
        <Readout label="按了" value={`${keys} 下键盘`} />
        <Readout label="收藏" value={done ? "办到了" : "还没有"} />
      </LabReadouts>
      <LabNote tone={done ? "good" : good ? "neutral" : "bad"}>
        {done
          ? "办到了。每停一处都有一圈框，知道自己在哪。"
          : good
            ? "按 Tab，一格一格往前。走到「早安菜场」后面的星，按空格。"
            : "按多少次 Tab 都进不去：这些图标只是画出来的方块，键盘不认得它们。试过了就换成「用真按钮做的」。"}
      </LabNote>
    </Lab>
  )
}
