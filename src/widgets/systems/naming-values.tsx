import * as React from "react"
import { Artboard, ControlField, Lab, LabControls, LabNote, LabReadouts, LabStage, Readout, Redesign, Segmented, defineRedesign } from "@/lab"
import { CodeAndCard, type CodeCard } from "@/samples/codecard"
import { NAMING } from "@/samples/naming-code"
import { PICKS, ShopSet, type ShopColors } from "@/samples/shopset"

const def = defineRedesign<CodeCard>({
  title: "同一张卡，代码换了四次",
  width: 620,
  base: {
    dark: false,
    code: NAMING.hard,
  },
  baseNote: "五个地方写了五个色号。中间两个灰差一点点，是有意的还是手滑？没人说得清。",
  steps: [
    { title: "合并", note: "看不出差别的并成一个。五个色号变三个，画面一点没变。", change: (s) => void (s.code = NAMING.merged) },
    { title: "起名", note: "给每个颜色起个名字，只在一个地方写色号。要调灰色，改一行就够。", change: (s) => void (s.code = NAMING.named) },
    { title: "说用途", note: "再加一层名字，说它是干什么用的。组件只认用途，不认颜色。", change: (s) => void (s.code = NAMING.roles) },
    { title: "换一套", note: "深色模式只改中间那层：用途没变，换了原料。底下五行一个字没动。", change: (s) => { s.dark = true; s.code = NAMING.dark } },
  ],
  render: (s) => <CodeAndCard s={s} />,
})

export const NamingRedesign = () => <Redesign def={def} show={["contrast"]} />

type Layer = "raw" | "role" | "part"

const LAYERS: { value: Layer; label: string; token: string; says: string; tone: "good" | "warn" | "bad" }[] = [
  { value: "raw", label: "原料", token: "--blue-600", says: "所有蓝色都变了，连图表也变了。图表的蓝只是「第一种颜色」，和品牌没关系，它被连累了。", tone: "warn" },
  { value: "role", label: "用途", token: "--accent", says: "按钮、链接、选中的标签一起变，图表没动。想换品牌色，改的就是这一层。", tone: "good" },
  { value: "part", label: "组件", token: "--button-bg", says: "只有按钮变了。偶尔需要，但按钮和链接从此是两种颜色，要有个理由。", tone: "warn" },
]

const BLUE = PICKS[0].value

export function LayerLab() {
  const [layer, setLayer] = React.useState<Layer>("role")
  const [color, setColor] = React.useState(PICKS[1].value)
  const role = layer !== "part" ? color : BLUE
  const colors: ShopColors = { button: color, link: role, tab: role, chart: layer === "raw" ? color : BLUE }
  const spot = LAYERS.find((l) => l.value === layer)!
  // one button, two links, one tab; four blue bars in the chart
  const moved = color === BLUE ? 0 : layer === "raw" ? 8 : layer === "role" ? 4 : 1
  return (
    <Lab
      title="改哪一层"
      hint="同一个蓝，在三张小卡上用了八处。换一层改，看看谁跟着变。"
      onReset={() => {
        setLayer("role")
        setColor(PICKS[1].value)
      }}
    >
      <LabStage>
        <Artboard width={660} label="三张用到同一个蓝的卡片">
          <ShopSet c={colors} />
        </Artboard>
      </LabStage>
      <LabControls columns={2}>
        <ControlField label="改哪一层">
          <Segmented size="sm" aria-label="改哪一层" value={layer} onValueChange={(v) => setLayer(v as Layer)} options={LAYERS.map(({ value, label }) => ({ value, label }))} />
        </ControlField>
        <ControlField label="改成">
          <Segmented size="sm" aria-label="改成" value={color} onValueChange={setColor} options={PICKS} />
        </ControlField>
      </LabControls>
      <LabReadouts>
        <Readout label="改的变量" value={spot.token} />
        <Readout label="跟着变的" value={`${moved} / 8 处`} />
      </LabReadouts>
      <LabNote tone={moved ? spot.tone : "neutral"}>{moved ? spot.says : "还是原来的蓝，换一种颜色看看。"}</LabNote>
    </Lab>
  )
}
