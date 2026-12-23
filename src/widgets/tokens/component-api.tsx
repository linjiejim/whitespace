import * as React from "react"
import { Shuffle } from "lucide-react"
import { Artboard, Button, ControlField, Lab, LabControls, LabNote, LabReadouts, LabStage, Readout, Redesign, Segmented, Sorter, defineRedesign } from "@/lab"
import { CodeBox } from "@/samples/codecard"
import { API, FiveFeet, distinctLooks, looksOf, type Api, type Freedom } from "@/samples/fivedevs"

const def = defineRedesign<Api>({
  title: "一个删除按钮，换五种问法",
  width: 460,
  base: API.loose,
  baseNote: "想要一个删除按钮，要回答九个问题。每个问题都可能答得和别人不一样。",
  steps: [
    { title: "问它是什么", note: "颜色、描边、加粗合成一个问题：这是哪一种按钮？危险的那种。长什么样由组件说了算。", change: (s) => Object.assign(s, structuredClone(API.kind)) },
    { title: "给几个尺寸", note: "高度不让填数字，只给小、中、大。34 这种数从此写不出来。", change: (s) => Object.assign(s, structuredClone(API.size)) },
    { title: "只说状态", note: "正在删除时怎么转圈、要不要锁住，是组件的事，用的人只说「正在进行」。文字也写成动作。", change: (s) => Object.assign(s, structuredClone(API.state)) },
    { title: "让漏写变成报错", note: "只有图标的按钮单独做一个组件，名字是必填的。忘了写，编译就过不去，不用靠人记。", change: (s) => Object.assign(s, structuredClone(API.guard)) },
  ],
  render: (s) => <CodeBox lines={s.code} size={14} />,
})

export const ApiRedesign = () => <Redesign def={def} show={[]} extra={{ label: "能做出多少种", read: (s) => s.ways }} />

const SAYS: Record<Freedom, string> = {
  all: "每样都能传，每个人都传了自己觉得对的。没有人做错，合起来就是错的。",
  some: "收住了一半，颜色还开着，于是有五种蓝。开着的那个口子一定会有人用。",
  few: "只剩一个选择：要不要大一号。想做错都难。",
}

export function FiveDevs() {
  const [freedom, setFreedom] = React.useState<Freedom>("all")
  const [round, setRound] = React.useState(1)
  const looks = looksOf(round, freedom)
  const n = distinctLooks(looks)
  return (
    <Lab
      title="五个人，同一个组件"
      hint="模拟：五个人各做一个弹框的底部按钮，组件开放什么，他们就随手填什么。"
      onReset={() => {
        setFreedom("all")
        setRound(1)
      }}
    >
      <LabStage>
        <Artboard width={400} minHeight={330} label="五个人做的按钮">
          <FiveFeet looks={looks} />
        </Artboard>
      </LabStage>
      <LabControls columns={1}>
        <ControlField label="组件开放什么">
          <Segmented size="sm" aria-label="组件开放什么" value={freedom} onValueChange={(v) => setFreedom(v as Freedom)} options={[{ value: "all", label: "样式随便传" }, { value: "some", label: "颜色和大小" }, { value: "few", label: "只问种类和大小" }]} />
        </ControlField>
      </LabControls>
      <LabReadouts>
        <Readout label="做出了" value={`${n} 种样子`} />
      </LabReadouts>
      <div className="px-4 py-2.5">
        <Button variant="secondary" size="sm" onClick={() => setRound(round + 1)}>
          <Shuffle />
          换一批人
        </Button>
      </div>
      <LabNote tone={freedom === "few" ? "good" : freedom === "some" ? "warn" : "bad"}>{SAYS[freedom]}</LabNote>
    </Lab>
  )
}

export const PropSorter = () => (
  <Sorter
    title="这个选项给不给"
    groups={["给", "不给"]}
    items={[
      { text: "按钮：variant，主要、次要、危险", group: 0, why: "说的是意思，数量有限，每种都设计过。" },
      { text: "按钮：borderRadius", group: 1, why: "圆角该全站一样，归主题管。给了它，每页就会有自己的圆角。" },
      { text: "弹框：点外面能不能关", group: 0, why: "真有两种需要：平常能关，填了一半不能关。让用的人说清楚是哪种。" },
      { text: "输入框：错误信息 error", group: 0, why: "只有用的人知道错在哪。怎么显示归组件管。" },
      { text: "卡片：shadow，none 到 5 级", group: 1, why: "五级没人分得清。真需要浮起来的，另做一个「浮层」。" },
      { text: "所有组件：className", group: 0, why: "留着，给布局用：外边距、占几栏。约好不拿它改颜色和字号，用检查守住。" },
    ]}
  />
)
