import * as React from "react"
import { Artboard, Button, Lab, LabNote, LabReadouts, LabStage, Readout, Redesign, defineRedesign, seeded, trace } from "@/lab"
import { BoardPage, Shares, boardBad, type Board } from "@/samples/case-board"

const def = defineRedesign<Board>({
  title: "面馆老板的一块屏",
  width: 600,
  base: boardBad,
  baseNote: "十二张小图，六种颜色，标题叫「经营数据大屏」。老板看了三十秒，问：所以呢？",
  steps: [
    { title: "先写问题", note: "标题换成他每周真要回答的事：生意怎么样，下周备多少货。答不了这两问的图，都是候选要删的。", focus: ["head"], change: (s) => void (s.ask = true) },
    { title: "十二张留五样", note: "三个数、一张走势、一张构成。坪效、人效他从来没用来做过决定，放到月报里。", change: (s) => { s.count = 4 } },
    { title: "数字要有比较", note: "18,240 是多是少？加上「比上周多 6%」才有意思。差评不写比例，写说了什么。", say: "一万八千二百四十是多是少？加上「比上周多 6%」才有意思。差评不写比例，写说了什么。", focus: ["n0", "n1", "n2"], change: (s) => void (s.compare = true) },
    { title: "饼换成条", note: "饼图要来回对颜色和图例，第二大的是谁还看不准。换成横条，从大到小排，字就写在旁边。", focus: ["share"], change: (s) => void (s.pie = false) },
    { title: "颜色只用来说话", note: "柱子原来一天一个颜色，没有意思。改成两种：这周深，上周浅。", focus: ["bars"], change: (s) => void (s.colors = false) },
    { title: "一个大，其余小", note: "本周总额放到 38。推门进来瞥一眼，要的就是这个数。", focus: ["n0"], change: (s) => void (s.big = true) },
    { title: "解释那个坑", note: "周三那天特别低，写上「停水，下午没开」。不写，下个月谁都记不得，还会以为生意差了。", focus: ["bars"], change: (s) => void (s.note = true) },
    { title: "说到下一步", note: "看完数字要做什么，直接写出来：牛肉多订 5 斤。看板的终点是一个动作。", focus: ["act"], change: (s) => void (s.act = true) },
  ],
  render: (s) => <BoardPage s={s} />,
})

export const BoardRedesign = () => <Redesign def={def} show={[]} extra={{ label: "屏上有几样", read: (s) => `${s.count === 12 ? 12 : 5} 样` }} />

const NAMES = ["周一", "周二", "周三", "周四", "周五"]
const ORDER = [true, false, false, true, true, false, false, true]

/** Five close numbers; the second largest is only a little ahead of the third. */
function shares(seed: number) {
  const rnd = seeded(seed)
  const base = [27, 22, 20, 17, 14].map((v) => v + rnd() * 1.2)
  const order = [0, 1, 2, 3, 4].map((i) => [rnd(), i] as const).sort((a, b) => a[0] - b[0]).map(([, i]) => i)
  return order.map((i, at) => ({ name: NAMES[at], v: base[i] }))
}

export function PieOrBar() {
  const [game, setGame] = React.useState(1)
  const [log, setLog] = React.useState<{ pie: boolean; ok: boolean; ms: number }[]>([])
  const [on, setOn] = React.useState(false)
  const from = React.useRef(0)
  const at = log.length
  const done = at >= ORDER.length
  const pie = ORDER[Math.min(at, ORDER.length - 1)]
  const list = React.useMemo(() => shares(game * 50 + at), [game, at])
  const pick = (i: number) => {
    const second = [...list].sort((a, b) => b.v - a.v)[1]
    setLog([...log, { pie, ok: list[i] === second, ms: performance.now() - from.current }])
    setOn(false)
  }
  const sum = (p: boolean) => {
    const mine = log.filter((l) => l.pie === p)
    return { ok: mine.filter((l) => l.ok).length, n: mine.length, s: mine.reduce((a, l) => a + l.ms, 0) / 1000 / (mine.length || 1) }
  }
  const [p, b] = [sum(true), sum(false)]
  return (
    <Lab
      title="第二大的是谁"
      hint="五块里挑出第二大的，点它。八轮，饼图和条形图混着来，只看不算。"
      onReset={() => {
        setGame(game + 1)
        setLog([])
        setOn(false)
      }}
    >
      <LabStage>
        <Artboard width={360} minHeight={300} label="五个份额">
          {on && !done ? (
            <Shares list={list} pie={pie} onPick={pick} />
          ) : (
            <div className="grid min-h-72 place-items-center">
              {done ? (
                <p className="text-body text-muted-foreground">八轮结束。</p>
              ) : (
                <Button variant="primary" onClick={() => { from.current = performance.now(); setOn(true) }}>
                  {at ? `第 ${at + 1} 轮` : "开始"}
                </Button>
              )}
            </div>
          )}
        </Artboard>
      </LabStage>
      <LabReadouts>
        <Readout label="饼图" value={done ? `对 ${p.ok} / ${p.n}` : "——"} sub={done ? `平均 ${p.s.toFixed(1)} 秒` : undefined} color={trace.bad} />
        <Readout label="条形图" value={done ? `对 ${b.ok} / ${b.n}` : "——"} sub={done ? `平均 ${b.s.toFixed(1)} 秒` : undefined} color={trace.good} />
      </LabReadouts>
      <LabNote tone={done && b.ok > p.ok ? "good" : "neutral"}>
        {done ? "比长短，眼睛很准；比角度和面积，眼睛很糊。想让人比大小，就把东西排成从同一条线出发的长条。" : "留意两种图，你用的是不是同一种看法。"}
      </LabNote>
    </Lab>
  )
}
