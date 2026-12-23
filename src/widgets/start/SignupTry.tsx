import * as React from "react"
import { Artboard, Lab, LabControls, LabNote, LabStage, Readings, SliderField, SquintButton, SwitchField, useReading } from "@/lab"
import { SignupCard, signupBad, signupMoves, type Signup } from "@/samples/signup"

const START = { inner: 12, outer: 12, title: 20, left: false, calm: false, buttons: false }

function build(v: typeof START): Signup {
  const s = structuredClone(signupBad)
  const { inner, outer } = v
  s.gaps = [inner, inner, outer, inner, inner, outer, inner]
  if (v.left) signupMoves.align(s)
  if (v.calm) signupMoves.colour(s)
  if (v.buttons) signupMoves.rank(s)
  s.look.title.size = v.title
  return s
}

/** What still looks off, worst first: one thing at a time, in plain words. */
function remark(v: typeof START): { tone: "warn" | "neutral" | "good"; text: string } {
  if (v.outer < v.inner * 1.8) return { tone: "warn", text: "八行字隔得差不多远，看不出哪几行是一伙的。试试让组与组隔得比组内远一倍以上。" }
  if (!v.left) return { tone: "warn", text: "分组有了，可是每行都从不同的地方开始，眼睛要来回找。" }
  if (v.title < 24) return { tone: "warn", text: "标题只比正文大一点点，还压不住场。" }
  if (!v.calm) return { tone: "warn", text: "位置都对了，颜色还在各喊各的。" }
  if (!v.buttons) return { tone: "warn", text: "剩两个按钮：一大一小、一方一圆，而且更抢眼的是「收藏」。" }
  if (v.title > 34) return { tone: "warn", text: "标题大过头了，开始挤别的东西。退回一点。" }
  return { tone: "good", text: "该动的都动了。点一下「眯眼看」，最先看到的应该是标题和「报名」。" }
}

/** The first hands-on: six controls, no terms, and a line that says what still looks off. */
export function SignupTry() {
  const [v, setV] = React.useState(START)
  const [squint, setSquint] = React.useState(false)
  const { ref, setScale, reading } = useReading([v])
  const set = <K extends keyof typeof START>(k: K) => (value: (typeof START)[K]) => setV((old) => ({ ...old, [k]: value }))
  const note = remark(v)
  return (
    <Lab title="你来改" hint="随便动，改到你觉得顺眼为止。下面那行字会说还有哪里不对劲。" actions={<SquintButton on={squint} onChange={setSquint} />} onReset={() => setV(START)}>
      <LabStage>
        <Artboard width={380} squint={squint} boardRef={ref} onScale={setScale} reading={reading} label="报名卡片" minHeight={420}>
          <SignupCard s={build(v)} />
        </Artboard>
      </LabStage>
      <LabControls columns={3}>
        <SliderField label="一伙的隔多远" value={v.inner} onChange={set("inner")} min={0} max={32} step={2} format={(n) => `${n} px`} />
        <SliderField label="不是一伙的隔多远" value={v.outer} onChange={set("outer")} min={0} max={48} step={2} format={(n) => `${n} px`} />
        <SliderField label="标题多大" value={v.title} onChange={set("title")} min={14} max={40} step={1} format={(n) => `${n} px`} />
        <SwitchField label="全部靠左" checked={v.left} onChange={set("left")} />
        <SwitchField label="少用颜色" checked={v.calm} onChange={set("calm")} />
        <SwitchField label="按钮分主次" checked={v.buttons} onChange={set("buttons")} />
      </LabControls>
      <Readings reading={reading} />
      <LabNote tone={note.tone}>{note.text}</LabNote>
    </Lab>
  )
}
