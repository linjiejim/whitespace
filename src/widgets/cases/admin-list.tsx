import * as React from "react"
import { Artboard, Button, Lab, LabNote, LabReadouts, LabStage, Readout, Redesign, defineRedesign, seeded, trace } from "@/lab"
import { Amounts, OrdersTable, columnsOf, ordersBad, type Orders } from "@/samples/case-table"

const def = defineRedesign<Orders>({
  title: "一张订单表，给每天看八小时的人",
  width: 720,
  base: ordersBad,
  baseNote: "每格都画了框，全都居中。金额长短不一，比不出大小；状态写着 STATUS_03，要背下来才看得懂。",
  baseSay: "每格都画了框，全都居中。金额长短不一，比不出大小；状态写着 status 零三，要背下来才看得懂。",
  steps: [
    { title: "拆掉竖线", note: "格子线只留每行底下一条，内容改成靠左。横着读一行，不再被竖线拦住。", change: (s) => Object.assign(s, { lines: "rows" }) },
    { title: "数字靠右", note: "金额统一两位小数、靠右、数字等宽。位数多的自然伸出去，一眼看出那笔一万多的。", focus: ["m0", "m1", "m2", "m3", "m4", "m5"], change: (s) => Object.assign(s, { right: true, money: "even" }) },
    { title: "状态说人话", note: "代号换成「待发货」，加一个小色点。字管意思，颜色管扫得快。", change: (s) => Object.assign(s, { status: "dot" }) },
    { title: "七列并成五列", note: "订单号缩到客户名底下，电话放进详情。列少了，每列都能宽一点。", change: (s) => Object.assign(s, { merge: true }) },
    { title: "操作收起来", note: "每行三个链接，六行就是十八个。只在指着的那一行出现，删除收进「⋯」。", say: "每行三个链接，六行就是十八个。只在指着的那一行出现，删除收进三个点里。", change: (s) => Object.assign(s, { actions: "hover", pick: true }) },
    { title: "行压矮", note: "行高从 58 到 44，同样一屏能多看三分之一。再矮就容易看串行。", say: "行高从 58 到 44，同样一屏能多看三分之一。再矮就容易看错行。", change: (s) => Object.assign(s, { row: 44 }) },
    { title: "把活挑出来", note: "他每天最先问的是「哪些要发货」。上面加一排带数字的筛选，不用自己数。", focus: ["filter"], change: (s) => Object.assign(s, { filter: true }) },
  ],
  render: (s) => <OrdersTable s={s} />,
})

export const TableRedesign = () => <Redesign def={def} show={[]} extra={{ label: "列数 / 行高", read: (s) => `${columnsOf(s)} 列 / ${s.row} px` }} />

const ORDER = [false, true, true, false, false, true, true, false]

/** Twelve amounts of mixed length, one of them clearly the largest. */
function amounts(seed: number) {
  const rnd = seeded(seed)
  const list = Array.from({ length: 12 }, () => {
    const digits = 2 + Math.floor(rnd() * 3)
    const v = Math.floor(10 ** (digits - 1) + rnd() * 9 * 10 ** (digits - 1))
    return rnd() > 0.5 ? v : v + [0.5, 0.25, 0.8][Math.floor(rnd() * 3)]
  })
  list[Math.floor(rnd() * 12)] = 10000 + Math.floor(rnd() * 6000) + 0.5
  return list
}

export function FindLargest() {
  const [game, setGame] = React.useState(1)
  const [log, setLog] = React.useState<{ right: boolean; ms: number; miss: number }[]>([])
  const [on, setOn] = React.useState(false)
  const [miss, setMiss] = React.useState(0)
  const from = React.useRef(0)
  const at = log.length
  const done = at >= ORDER.length
  const right = ORDER[Math.min(at, ORDER.length - 1)]
  const list = React.useMemo(() => amounts(game * 100 + at), [game, at])
  const pick = (i: number) => {
    if (list[i] !== Math.max(...list)) return setMiss(miss + 1)
    setLog([...log, { right, ms: performance.now() - from.current, miss }])
    setMiss(0)
    setOn(false)
  }
  const sum = (r: boolean) => {
    const mine = log.filter((l) => l.right === r)
    return { s: mine.reduce((a, l) => a + l.ms, 0) / 1000 / (mine.length || 1), miss: mine.reduce((a, l) => a + l.miss, 0) }
  }
  const [ragged, even] = [sum(false), sum(true)]
  return (
    <Lab
      title="找出最大的一笔"
      hint="每轮十二个金额，点出最大的那个，越快越好。八轮，两种排法混着来。"
      onReset={() => {
        setGame(game + 1)
        setLog([])
        setOn(false)
        setMiss(0)
      }}
    >
      <LabStage>
        <Artboard width={340} minHeight={400} label="一列金额">
          {on && !done ? (
            <Amounts list={list} right={right} onPick={pick} />
          ) : (
            <div className="grid min-h-96 place-items-center">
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
        <Readout label="靠左，长短不一" value={done ? `${ragged.s.toFixed(1)} 秒` : "——"} sub={done ? `点错 ${ragged.miss} 次` : undefined} color={trace.time} />
        <Readout label="靠右，小数对齐" value={done ? `${even.s.toFixed(1)} 秒` : "——"} sub={done ? `点错 ${even.miss} 次` : undefined} color={trace.time} />
      </LabReadouts>
      <LabNote tone={done && even.s < ragged.s ? "good" : "neutral"}>
        {done
          ? even.s < ragged.s
            ? "靠右的那种更快：小数点对齐以后，谁伸得最远谁最大，不用读数字。"
            : "这次没分出来，八轮太少。想想做的时候：一种是在读数字，一种是在看长短。"
          : "留意自己是在读数字，还是在看长短。"}
      </LabNote>
    </Lab>
  )
}
