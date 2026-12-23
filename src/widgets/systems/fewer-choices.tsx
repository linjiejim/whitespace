import * as React from "react"
import { Shuffle } from "lucide-react"
import { Artboard, Button, ControlField, Lab, LabControls, LabNote, LabStage, Readings, Readout, Redesign, Segmented, SliderField, defineRedesign, px, seeded, useReading } from "@/lab"
import { NotifyPanel, notifyBad, type Notify } from "@/samples/notify"

const def = defineRedesign<Notify>({
  title: "十个随手填的数，换成四档",
  width: 380,
  base: notifyBad,
  baseNote: "蓝色条是量出来的间距：3、5、6、7、11、15、19、27。每一个单看都行，合起来没有规律。",
  steps: [
    { title: "最里面", note: "名称和说明之间原来是 3、6、5，统一成 4。它们是同一种关系，就该是同一个数。", focus: ["r0", "r1", "r2"], change: (s) => void (s.inner = [4, 4, 4]) },
    { title: "行与行", note: "三行之间原来是 19、15、11，统一成 16。", focus: ["r0", "r1", "r2"], change: (s) => { s.gaps[1] = 16; s.gaps[2] = 16; s.gaps[3] = 16 } },
    { title: "标题", note: "标题和说明是一家，也用 4。", focus: ["t", "d"], change: (s) => void (s.gaps[0] = 4) },
    { title: "外圈", note: "内边距 22 和按钮上方的 27 都并到 24，两个按钮之间从 9 改到 8。现在只剩四档：4、8、16、24。", focus: ["b"], change: (s) => { s.pad = 24; s.gaps[4] = 24; s.btnGap = 8 } },
  ],
  render: (s) => <NotifyPanel s={s} />,
})

export const FewerRedesign = () => <Redesign def={def} guides="gaps" show={["gaps", "sizes"]} />

/** What someone types when they mean `value`: off by a taste of their own, then onto the steps, if there are any. */
const typed = (value: number, spread: number, step: number, rnd: () => number) => {
  const raw = Math.max(1, Math.round(value + (rnd() * 2 - 1) * spread))
  return step ? Math.max(step, Math.round(raw / step) * step) : raw
}

function panelBy(person: number, spread: number, step: number): Notify {
  const rnd = seeded(person)
  const t = (v: number) => typed(v, spread, step, rnd)
  return { pad: 24, gaps: [t(8), t(16), t(16), t(16), t(24)], inner: [t(8), t(8), t(8)], btnGap: 8 }
}

const spots = (s: Notify) => [...s.gaps, ...s.inner]

export function TwoPeople() {
  const [step, setStep] = React.useState("0")
  const [spread, setSpread] = React.useState(3)
  const [pair, setPair] = React.useState(1)
  const [a, b] = [panelBy(pair * 2, spread, Number(step)), panelBy(pair * 2 + 1, spread, Number(step))]
  const { ref, setScale, reading } = useReading([step, spread, pair])
  const same = spots(a).filter((v, i) => v === spots(b)[i]).length
  const total = spots(a).length
  return (
    <Lab
      title="两个人各做一张"
      hint="模拟：两人心里想的是同样的八处距离，手上各有几个像素的偏差。看看有没有档位，差多少。"
      onReset={() => {
        setStep("0")
        setSpread(3)
        setPair(1)
      }}
    >
      <LabStage>
        <Artboard width={680} minHeight={390} boardRef={ref} onScale={setScale} reading={reading} label="两个人做的通知面板">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, alignItems: "start" }}>
            <NotifyPanel s={a} k="a" />
            <NotifyPanel s={b} k="b" />
          </div>
        </Artboard>
      </LabStage>
      <LabControls columns={2}>
        <ControlField label="档位">
          <Segmented
            size="sm"
            aria-label="档位"
            value={step}
            onValueChange={setStep}
            options={[
              { value: "0", label: "随便填" },
              { value: "4", label: "4 的倍数" },
              { value: "8", label: "8 的倍数" },
            ]}
          />
        </ControlField>
        <SliderField label="手上的偏差" value={spread} onChange={setSpread} min={0} max={10} step={1} format={(v) => `±${px(v)}`} />
      </LabControls>
      <Readings reading={reading} show={["gaps"]}>
        <Readout label="两人填得一样的" value={`${same} / ${total} 处`} />
      </Readings>
      <div className="px-4 py-2.5">
        <Button variant="secondary" size="sm" onClick={() => setPair(pair + 1)}>
          <Shuffle />
          换两个人
        </Button>
      </div>
      <LabNote tone={same === total ? "good" : same < total / 2 ? "bad" : "warn"}>
        {step === "0"
          ? spread === 0
            ? "偏差为零，两人才会一模一样。现实里没有这种事。"
            : `谁都没做错，可是 ${total - same} 处不一样。以后每加一页，就多一批这样的数。`
          : same === total
            ? "两人没商量过，做出来是一样的：小偏差被档位吃掉了。"
            : `还有 ${total - same} 处落到了相邻的档。${step === "4" ? "档位越密，越容易选到隔壁；" : ""}偏差大的人仍然需要一句「同一种关系用哪一档」。`}
      </LabNote>
    </Lab>
  )
}
