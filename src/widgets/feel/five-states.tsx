import * as React from "react"
import { Artboard, Button, ControlField, Lab, LabControls, LabNote, LabStage, Redesign, Segmented, SwitchField, defineRedesign } from "@/lab"
import { EmptyPage, LibraryList, emptyBad, type Empty, type StateName } from "@/samples/library"

const def = defineRedesign<Empty>({
  title: "空白的一页，一句句补上",
  width: 400,
  base: emptyBad,
  baseNote: "新用户打开「收藏的路线」，什么都没有。是坏了？没加载出来？还是本来就空？",
  steps: [
    { title: "至少说一声", note: "「暂无数据」。知道不是坏了，可这话是程序员说给程序员听的。", focus: ["t"], change: (s) => void (s.words = 1) },
    { title: "说人话", note: "换成「还没有收藏路线」。说的是他的事，不是数据的事。", focus: ["t"], change: (s) => void (s.words = 2) },
    { title: "说怎么用", note: "告诉他这一页会装什么、怎么装进来。空的时候最适合教，因为他正好奇。", focus: ["d"], change: (s) => void (s.words = 3) },
    { title: "给一条路", note: "放一个按钮，直接带他去做第一件事。空页不该是死胡同。", focus: ["b"], change: (s) => void (s.button = true) },
    { title: "给个例子", note: "再放一条现成的，不用先收藏也有东西看。", focus: ["h"], change: (s) => void (s.hint = true) },
  ],
  render: (s) => <EmptyPage s={s} />,
})

export const EmptyRedesign = () => <Redesign def={def} show={[]} />

const STATES: { value: StateName; label: string; bad: string; good: string }[] = [
  { value: "ideal", label: "正好", bad: "设计稿上多半只有这一张。看着没毛病。", good: "四本书，名字都不长。真实世界里这样的日子不多。" },
  { value: "empty", label: "一本没有", bad: "一片白。第一次来的人看到的就是这个，他会以为坏了。", good: "说清楚为什么空、以后会有什么，再给一条路。" },
  { value: "loading", label: "还没来", bad: "「共 0 本」。数据还没到就下结论，把人吓一跳。", good: "先画出形状占好位置，数字没到就不写。" },
  { value: "error", label: "出错了", bad: "把程序的话原样端出来。看不懂，也不知道该怎么办。", good: "说发生了什么、要不要紧、能做什么，三句话就够。" },
  { value: "one", label: "只有一本", bad: "孤零零一条，底下空一大块，说不清是就这些还是没加载完。", good: "加一句「还能再借 9 本」，空的地方有了交代。" },
  { value: "full", label: "挤满了", bad: "书名长到换三行，按钮被挤扁，过期 41 天和别的一样灰。", good: "长名字截断，过期的标红排最前，其余收进「看其余 23 本」。" },
]

export function StatesLab() {
  const [state, setState] = React.useState<StateName>("ideal")
  const [care, setCare] = React.useState(false)
  const [seen, setSeen] = React.useState<StateName[]>(["ideal"])
  const now = STATES.find((s) => s.value === state)!
  const show = (s: StateName) => {
    setState(s)
    setSeen((old) => (old.includes(s) ? old : [...old, s]))
  }
  return (
    <Lab
      title="同一张列表，六种日子"
      hint="先关着开关把六种都看一遍，再打开开关看补过的版本。"
      onReset={() => {
        setState("ideal")
        setCare(false)
        setSeen(["ideal"])
      }}
    >
      <LabStage>
        <Artboard width={400} minHeight={470} label={`借书单：${now.label}`}>
          <LibraryList state={state} care={care} />
        </Artboard>
      </LabStage>
      <LabControls columns={1}>
        <ControlField label="今天的情况">
          <Segmented size="sm" aria-label="今天的情况" className="max-w-full overflow-x-auto" value={state} onValueChange={(v) => show(v as StateName)} options={STATES.map(({ value, label }) => ({ value, label }))} />
        </ControlField>
        <SwitchField label="每种情况都设计过" checked={care} onChange={setCare} />
      </LabControls>
      <LabNote tone={state === "ideal" ? "neutral" : care ? "good" : "bad"}>
        {care ? now.good : now.bad}
        {seen.length === STATES.length && !care && state !== "ideal" ? "　六种都看过了，打开开关对比一下。" : ""}
      </LabNote>
      {state === "error" && care && (
        <div className="px-4 py-2.5">
          <Button variant="ghost" size="sm" onClick={() => show("ideal")}>
            再试一次
          </Button>
        </div>
      )}
    </Lab>
  )
}
