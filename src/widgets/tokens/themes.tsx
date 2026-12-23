import * as React from "react"
import { Artboard, ControlField, Lab, LabControls, LabNote, LabStage, Readings, Readout, Segmented, SquintButton, SwitchField, Tuner, contrastOf, floor1, px, useReading } from "@/lab"
import { KitPage, SKINS_FROM, mix, skinOf, type SkinId } from "@/samples/kitpage"

const THEMES: { value: SkinId; label: string; says: string }[] = [
  { value: "default", label: "默认", says: "黑白灰，一像素细线，没有阴影。往后退，让内容说话。" },
  { value: "press", label: "纸刊", says: "暖纸色，衬线标题，全是直角。适合坐下来读的地方。" },
  { value: "console", label: "控制台", says: "行距收紧，标题用等宽字。适合整天开着、信息很密的工具，深色是它的主场。" },
  { value: "candy", label: "软糖", says: "淡紫底，圆角 14，影子软软的。适合打卡、学习这类轻松的产品。" },
  { value: "outline", label: "粗描边", says: "两像素黑线，影子不模糊，直接错开。要有脾气的品牌用它。" },
  { value: "legible", label: "高可读", says: "正文 17，控件高 44，线也粗一倍。给年长的人、给离得远的屏幕。" },
]

/** The smallest text and the shortest control on the board, read off the page like everything else. */
function floors(root: HTMLElement | null, scale: number) {
  if (!root) return null
  const sizes = [...root.querySelectorAll("[data-t]")].map((el) => parseFloat(getComputedStyle(el).fontSize) || 0)
  const heights = [...root.querySelectorAll("[data-control]")].map((el) => el.getBoundingClientRect().height / scale)
  return { text: Math.min(...sizes), control: Math.round(Math.min(...heights)) }
}

export function ThemesLab() {
  const [id, setId] = React.useState<SkinId>("default")
  const [dark, setDark] = React.useState(false)
  const [squint, setSquint] = React.useState(false)
  const { ref, scale, setScale, reading } = useReading([id, dark])
  const [low, setLow] = React.useState<ReturnType<typeof floors>>(null)
  React.useLayoutEffect(() => setLow(floors(ref.current, scale)), [id, dark, scale, ref])
  const theme = THEMES.find((t) => t.value === id)!
  return (
    <Lab
      title="同一个页面，换六次衣服"
      hint={`取值直接来自 ${SKINS_FROM} 的主题文件。组件代码一行没换。`}
      actions={<SquintButton on={squint} onChange={setSquint} />}
      onReset={() => {
        setId("default")
        setDark(false)
      }}
    >
      <LabStage>
        <Artboard width={480} minHeight={430} squint={squint} boardRef={ref} onScale={setScale} reading={reading} label={`菜摊页面，${theme.label}主题`}>
          <KitPage t={skinOf(id, dark)} />
        </Artboard>
      </LabStage>
      <LabControls columns={1}>
        <ControlField label="主题">
          <Segmented size="sm" aria-label="主题" className="max-w-full overflow-x-auto" value={id} onValueChange={(v) => setId(v as SkinId)} options={THEMES.map(({ value, label }) => ({ value, label }))} />
        </ControlField>
        <SwitchField label="深色" checked={dark} onChange={setDark} />
      </LabControls>
      <Readings reading={reading} show={["contrast"]}>
        <Readout label="最小的字" value={low ? px(low.text) : "——"} />
        <Readout label="按钮多高" value={low ? px(low.control) : "——"} />
      </Readings>
      <LabNote>{theme.says}</LabNote>
    </Lab>
  )
}

export function MakeTheme() {
  return (
    <Tuner
      title="调一套自己的"
      hint="只有六个旋钮，动的都是变量。底下的对比度一直在量。"
      width={480}
      start={{ hue: 150, radius: 8, line: 1, shadow: 0, weight: 600, warm: 20 }}
      controls={[
        { kind: "slider", key: "hue", label: "色相", min: 0, max: 360, step: 5, format: (v) => `${v}°` },
        { kind: "slider", key: "warm", label: "底色有多浓", min: 0, max: 100, step: 5, format: (v) => `${v}%` },
        { kind: "slider", key: "radius", label: "圆角", min: 0, max: 20 },
        { kind: "slider", key: "line", label: "线宽", min: 1, max: 3 },
        { kind: "slider", key: "shadow", label: "阴影", min: 0, max: 12, step: 2 },
        { kind: "slider", key: "weight", label: "标题粗细", min: 400, max: 800, step: 100, format: String },
      ]}
      columns={3}
      show={["contrast"]}
      extra={(v) => <Readout label="按钮上的白字" value={`${floor1(contrastOf(mix(v).onPrimary, mix(v).primary))} : 1`} />}
      render={(v) => <KitPage t={mix(v)} />}
      remark={(v, reading) => {
        if (reading && reading.contrast < 4.5) return { tone: "bad", text: `「${reading.weakest}」掉到了 ${floor1(reading.contrast)}。底色一浓，状态色就得跟着加深，这是换主题最容易漏的一步。` }
        if (v.line === 3 && v.radius > 12) return { tone: "warn", text: "又粗又圆，内容快被框压住了。粗线配小圆角更利落。" }
        if (v.shadow > 6 && v.line > 1) return { tone: "warn", text: "粗线和大阴影都在说「我是一块」，留一个就够。" }
        if (v.weight === 400) return { tone: "neutral", text: "标题不加粗，全靠大小撑着。安静，适合内容少的页面。" }
        return { tone: "good", text: "换了一张脸，哪都还能用。不变的是：对比度、字号下限、按钮的高度。" }
      }}
    />
  )
}
