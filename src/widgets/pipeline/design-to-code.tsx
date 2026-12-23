import * as React from "react"
import { ControlField, Lab, LabControls, LabNote, LabReadouts, LabStage, Plot, Readout, Redesign, Segmented, SliderField, defineRedesign, seeded, trace } from "@/lab"
import { HandoffTable, handoffBad, handoffMoves, matched, type Handoff } from "@/samples/handoff"

const def = defineRedesign<Handoff>({
  title: "四样东西，两边对账",
  width: 560,
  base: handoffBad,
  baseNote: "设计稿和代码各叫各的名字，数值也各差一点。谁对？没有人知道，因为没有哪边说了算。",
  steps: [
    { title: "先对名字", note: "同一样东西两边叫同一个名字。这一步不改任何数值，却最难，因为要坐下来商量。", change: handoffMoves.names },
    { title: "再对数值", note: "名字一样了，差在哪一眼看得出来，逐个定下谁是对的。", change: handoffMoves.values },
    { title: "只留一份", note: "把值存在一个文件里，设计软件和代码都从这里取。以后改一处就是改两边。", focus: ["src"], change: handoffMoves.source },
    { title: "交给机器", note: "生成和核对都自动跑。有人手改了生成的文件，检查就会红。", focus: ["src"], change: handoffMoves.auto },
  ],
  render: (s) => <HandoffTable s={s} />,
})

export const HandoffRedesign = () => <Redesign def={def} show={[]} extra={{ label: "对得上的", read: (s) => `${matched(s)} / ${s.rows.length}` }} />

const TOKENS = 60
const WEEKS = 26

/**
 * Sixty values kept in two places. Each week some are changed on one side; each change is carried over to the other
 * with the given chance. Returns how many disagree, week by week.
 */
function drift(perWeek: number, told: number, seed: number): [number, number][] {
  const rnd = seeded(seed)
  const off = new Set<number>()
  const out: [number, number][] = [[0, 0]]
  for (let w = 1; w <= WEEKS; w++) {
    for (let i = 0; i < perWeek; i++) {
      const t = Math.floor(rnd() * TOKENS)
      if (rnd() * 100 < told) off.delete(t)
      else off.add(t)
    }
    out.push([w, off.size])
  }
  return out
}

export function DriftLab() {
  const [perWeek, setPerWeek] = React.useState(5)
  const [told, setTold] = React.useState(70)
  const [how, setHow] = React.useState("hand")
  const auto = how === "auto"
  const line = drift(perWeek, told, 11)
  const end = line[line.length - 1][1]
  return (
    <Lab
      title="半年以后差多少"
      hint="模拟：60 个数值，两边各存一份。每周有人改几个，改完记得告诉另一边的机会有多大？"
      onReset={() => {
        setPerWeek(5)
        setTold(70)
        setHow("hand")
      }}
    >
      <LabStage>
        <Plot
          ariaLabel="两边对不上的数量"
          height={220}
          x={{ min: 0, max: WEEKS, label: "第几周", ticks: [0, 4, 8, 13, 17, 21, 26], format: String }}
          y={{ min: 0, max: TOKENS, label: "对不上的", format: String }}
          series={[
            { label: "靠人记得", color: trace.bad, points: line, step: true, dashed: auto },
            ...(auto ? [{ label: "只有一份", color: trace.good, points: [[0, 0], [WEEKS, 0]] as [number, number][] }] : []),
          ]}
        />
      </LabStage>
      <LabControls columns={2}>
        <SliderField label="每周改几个" value={perWeek} onChange={setPerWeek} min={0} max={12} step={1} format={(v) => `${v} 个`} />
        <SliderField label="记得告诉另一边" value={told} onChange={setTold} min={0} max={100} step={5} format={(v) => `${v}%`} />
        <ControlField label="怎么同步">
          <Segmented size="sm" aria-label="怎么同步" value={how} onValueChange={setHow} options={[{ value: "hand", label: "靠人记得" }, { value: "auto", label: "只存一份" }]} />
        </ControlField>
      </LabControls>
      <LabReadouts>
        <Readout label="半年后对不上" value={`${auto ? 0 : end} / ${TOKENS} 个`} color={auto ? trace.good : trace.bad} />
      </LabReadouts>
      <LabNote tone={auto ? "good" : end > 15 ? "bad" : end > 0 ? "warn" : "good"}>
        {auto
          ? "没有第二份，也就没有对不上。虚线是还靠人记的那种。"
          : end === 0
            ? "改得少，又从不忘记，所以没差。你们能做到吗？"
            : told >= 90
              ? `十次记得九次，半年还是攒下了 ${end} 个。忘掉的那几次不会自己回来。`
              : `半年攒下 ${end} 个。每一个都是有人忙的时候忘的，不怪谁，该怪的是存了两份。`}
      </LabNote>
    </Lab>
  )
}
