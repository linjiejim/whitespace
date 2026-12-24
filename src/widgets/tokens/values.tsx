import { Redesign, Spot, defineRedesign } from "@/lab"
import { BUTTON, hardOf, type ButtonCode } from "@/samples/button-code"
import { CodeBox } from "@/samples/codecard"
import { SpotCode, TwoButtons } from "@/samples/kitpage"

const def = defineRedesign<ButtonCode>({
  title: "一个按钮，十个写死的值",
  width: 640,
  base: BUTTON.hard,
  baseNote: "右边是它画出来的样子，上浅下深。看着没毛病，可是每个数都只有写它的人知道为什么。",
  steps: [
    { title: "先圈出来", note: "数一数：尺寸 4 个，颜色 6 个，光深色模式就另写了一遍。这些都是以后要一处处找的。", change: (s) => Object.assign(s, structuredClone(BUTTON.found)) },
    { title: "颜色换成用途", note: "写死的颜色换成 --primary 这样的名字。深色那几行整段消失：换值的事交给变量了。", say: "写死的颜色换成 primary 这样的名字。深色那几行整段消失：换值的事交给变量了。", change: (s) => Object.assign(s, structuredClone(BUTTON.colors)) },
    { title: "尺寸归到档位", note: "13 和 7 都不在档位里，各归到最近的一档。按钮和输入框从此一样高，因为用的是同一个名字。", change: (s) => Object.assign(s, structuredClone(BUTTON.sizes)) },
    { title: "能算的就算", note: "悬停的颜色由主色混出来，不单独存。换一个主色，悬停自己就跟着变。", change: (s) => Object.assign(s, structuredClone(BUTTON.mix)) },
    { title: "变成类名", note: "把变量接到 Tailwind，平时写的就是 bg-primary。想写错都难，因为没有别的选项。", say: "把变量接到 Tailwind，平时写的就是 B G primary。想写错都难，因为没有别的选项。", change: (s) => Object.assign(s, structuredClone(BUTTON.classes)) },
  ],
  render: (s) => (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 170px", gap: 16, alignItems: "start" }}>
      <CodeBox lines={s.code} />
      <TwoButtons />
    </div>
  ),
})

export const ValuesRedesign = () => <Redesign def={def} show={[]} extra={{ label: "写死的值", read: (s) => `${hardOf(s)} 个` }} />

const NAMES: Record<string, string> = { flex: "flex", full: "100%", pad: "18px", zero: "0", ink: "深灰色号", bg: "var(--card)", hair: "1px", line: "浅灰色号", size: "11.5px" }

export const ValuesSpot = () => (
  <Spot
    title="哪些该换成变量"
    hint="点出四处该换成变量的值。有几处看着像，其实不用动。"
    width={420}
    names={NAMES}
    faults={[
      { at: "pad", title: "18px", why: "不在档位里。先归到 16 或 20，再用间距的名字。" },
      { at: "ink", title: "文字的色号", why: "深色模式下它还是深灰，会看不见。换成 --foreground。" },
      { at: "line", title: "边框的色号", why: "同一个浅灰全站可能写了两百次。换成 --border。" },
      { at: "size", title: "11.5px", why: "不在字号阶梯里，还低于 12 的下限。用最小的那一档。" },
    ]}
  >
    <SpotCode />
  </Spot>
)
