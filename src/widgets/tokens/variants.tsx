import { Readout, Redesign, Tuner, defineRedesign } from "@/lab"
import { CodeBox } from "@/samples/codecard"
import { BSIZES, KINDS, Matrix, STATES, VARIANTS, type Variants } from "@/samples/matrix"

const def = defineRedesign<Variants>({
  title: "六十条规则，变成九条",
  width: 460,
  base: VARIANTS.flat,
  baseNote: "4 种按钮、3 个大小、5 种状态，一条条写就是 60 条。改一次圆角，要改六十处。",
  steps: [
    { title: "抽出共同的", note: "圆角、字重、排列方式每种都一样，抽成一份。规则数没少，但每条短了，改圆角只改一处。", change: (s) => Object.assign(s, structuredClone(VARIANTS.base)) },
    { title: "种类和大小分开", note: "种类只管颜色，大小只管尺寸，互不相干。4 乘 3 变成 4 加 3：从 12 份变成 7 份。", change: (s) => Object.assign(s, structuredClone(VARIANTS.axes)) },
    { title: "状态写成规律", note: "停用、焦点每种按钮都一样，写一次。悬停跟着种类走，只写颜色那一点差别。", change: (s) => Object.assign(s, structuredClone(VARIANTS.states)) },
    { title: "交给类型", note: "用 cva 这类小工具把它们拼起来，顺便得到类型。名字打错，不用等到上线才发现。", say: "用 C V A 这类小工具把它们拼起来，顺便得到类型。名字打错，不用等到上线才发现。", change: (s) => Object.assign(s, structuredClone(VARIANTS.types)) },
  ],
  render: (s) => <CodeBox lines={s.code} />,
})

export const VariantsRedesign = () => <Redesign def={def} show={[]} extra={{ label: "要维护几份", read: (s) => `${s.rules} 份` }} />

export function MatrixLab() {
  return (
    <Tuner
      title="一个按钮有多少种样子"
      hint="先猜一个数，再把三个滑块往右拖。"
      width={560}
      start={{ kinds: 1, sizes: 1, states: 1, dark: false }}
      controls={[
        { kind: "slider", key: "kinds", label: "种类", min: 1, max: KINDS.length, format: (v) => `${v} 种` },
        { kind: "slider", key: "sizes", label: "大小", min: 1, max: BSIZES.length, format: (v) => `${v} 号` },
        { kind: "slider", key: "states", label: "状态", min: 1, max: STATES.length, format: (v) => `${v} 种` },
        { kind: "switch", key: "dark", label: "加上深色" },
      ]}
      columns={2}
      extra={(v) => <Readout label="一共" value={`${v.kinds * v.sizes * v.states * (v.dark ? 2 : 1)} 种`} />}
      render={(v) => <Matrix {...v} />}
      remark={(v) => {
        const n = v.kinds * v.sizes * v.states * (v.dark ? 2 : 1)
        if (n === 1) return { tone: "neutral", text: "设计稿上常常只画了这一种。" }
        if (n < 24) return { tone: "neutral", text: `${n} 种，还能一个个看过来。` }
        if (n < 100) return { tone: "warn", text: `${n} 种。画出来很费事，不画又总有一种没人想过，比如「危险按钮正在做的时候」。` }
        return { tone: "bad", text: `${n} 种，一个按钮。没有人会一个个画，只能靠规律：种类管颜色，大小管尺寸，状态管深浅。` }
      }}
    />
  )
}
