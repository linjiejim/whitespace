import * as React from "react"
import { Button, Lab, LabNote, LabReadouts, LabStage, Plot, Readout, Redesign, defineRedesign, seeded, trace, useWidth } from "@/lab"
import { PlayerCard, playerBad, type Player } from "@/samples/podcast"

const def = defineRedesign<Player>({
  title: "一排小图标，手指按得中吗",
  width: 340,
  base: playerBad,
  baseNote: "蓝框是手指真正能按的范围。六个图标各 18 见方，隔着 4。想按分享，一偏就按到了删除。",
  steps: [
    { title: "按的范围放大", note: "图标还是 18，能按的范围放到 44。看着没变胖，手指好按多了。", focus: ["share"], change: (s) => void (s.hit = 44) },
    { title: "隔开", note: "范围之间再留 8。手指按下去是一片，不是一个点。", change: (s) => void (s.gap = 8) },
    { title: "危险的挪远", note: "删除单独放到最右边，换成红色。它和分享挨着，迟早有人按错。", focus: ["trash"], change: (s) => void (s.apart = true) },
    { title: "主角最大", note: "播放放大到 56，做成实心圆。按得最多的那个，也该最好按。", focus: ["play"], change: (s) => void (s.big = true) },
    { title: "收起蓝框", note: "蓝框是给我们看的，用的人只会觉得：这个好按。", change: (s) => void (s.show = false) },
  ],
  render: (s) => <PlayerCard s={s} />,
})

export const TargetRedesign = () => <Redesign def={def} show={[]} extra={{ label: "最小的能按范围", read: (s) => `${s.hit} px` }} />

/* ---------- aim and time ---------- */

/** Width and distance, the distance as a share of the room there is. A mix of easy and hard, in a fixed order. */
const TRIALS = [
  { w: 48, d: 0.4 }, { w: 14, d: 0.85 }, { w: 28, d: 0.4 }, { w: 48, d: 0.85 }, { w: 14, d: 0.35 }, { w: 28, d: 0.85 },
  { w: 72, d: 0.6 }, { w: 14, d: 0.6 }, { w: 48, d: 0.6 }, { w: 28, d: 0.6 }, { w: 72, d: 0.3 }, { w: 14, d: 0.95 },
]
const HOME = 40

/** Fitts's index of difficulty, in MacKenzie's form. */
const difficulty = (d: number, w: number) => Math.log2(d / w + 1)

/** Least squares through (x, y). */
function fit(points: [number, number][]) {
  const n = points.length
  const mx = points.reduce((a, p) => a + p[0], 0) / n
  const my = points.reduce((a, p) => a + p[1], 0) / n
  const sxx = points.reduce((a, p) => a + (p[0] - mx) ** 2, 0) || 1
  const b = points.reduce((a, p) => a + (p[0] - mx) * (p[1] - my), 0) / sxx
  return { a: my - b * mx, b }
}

export function AimLab() {
  const [area, width] = useWidth<HTMLDivElement>(620)
  const [log, setLog] = React.useState<{ id: number; ms: number }[]>([])
  const [armed, setArmed] = React.useState(false)
  const [misses, setMisses] = React.useState(0)
  const from = React.useRef(0)
  const at = log.length
  const done = at >= TRIALS.length
  const trial = TRIALS[Math.min(at, TRIALS.length - 1)]
  const room = Math.max(160, width - HOME - trial.w)
  const distance = trial.d * room
  const points = log.map((l) => [l.id, l.ms] as [number, number])
  const line = done ? fit(points) : null
  const hit = () => {
    if (!armed) return
    setLog([...log, { id: difficulty(distance, trial.w), ms: performance.now() - from.current }])
    setArmed(false)
  }
  return (
    <Lab
      title="你点得多快"
      hint="先点左边的「起」，再尽快点中右边的方块。十二次，方块有大有小、有远有近。"
      onReset={() => {
        setLog([])
        setArmed(false)
        setMisses(0)
      }}
    >
      <LabStage>
        {done ? (
          <Plot
            ariaLabel="难度和用时"
            height={240}
            x={{ min: 0, max: 7, label: "难度（越远越小越难）", ticks: [0, 1, 2, 3, 4, 5, 6, 7], format: String }}
            y={{ min: 0, max: Math.max(1200, ...log.map((l) => l.ms)) * 1.1, label: "用时 (ms)", format: (v) => String(Math.round(v)) }}
            series={[{ label: "你的趋势", color: trace.time, fn: (x) => line!.a + line!.b * x }]}
            markers={points.map(([x, y]) => ({ x, y, color: trace.edge }))}
          />
        ) : (
          <div ref={area} className="relative h-60 w-full" onPointerDown={(e) => armed && e.target === e.currentTarget && setMisses(misses + 1)}>
            <button
              type="button"
              aria-label="起点"
              aria-disabled={armed}
              onClick={() => {
                if (armed) return
                from.current = performance.now()
                setArmed(true)
              }}
              className="absolute left-0 top-1/2 grid -translate-y-1/2 cursor-pointer place-items-center rounded-full border bg-background text-body font-medium"
              style={{ width: HOME, height: HOME }}
            >
              起
            </button>
            <button
              type="button"
              aria-label={`目标，宽 ${trial.w}`}
              aria-disabled={!armed}
              onClick={hit}
              className="absolute top-1/2 -translate-y-1/2 cursor-pointer rounded-sm transition-opacity duration-(--duration-fast)"
              style={{ left: HOME / 2 + distance, width: trial.w, height: trial.w, background: trace.edge, opacity: armed ? 1 : 0.25 }}
            />
          </div>
        )}
      </LabStage>
      <LabReadouts>
        <Readout label="第几次" value={`${Math.min(at + 1, TRIALS.length)} / ${TRIALS.length}`} />
        <Readout label="点空了" value={`${misses} 次`} />
        <Readout label="难度每加 1" value={line ? `多 ${Math.max(0, Math.round(line.b))} ms` : "——"} />
      </LabReadouts>
      <LabNote tone={done && line!.b > 20 ? "good" : "neutral"}>
        {done
          ? line!.b > 20
            ? "点大致落在一条往上的线附近：又远又小的，就是要多花时间。这条线因人而异，用鼠标和用手指也不一样。"
            : "这次没量出趋势，十二次太少，手也还没热。再来一轮试试。"
          : armed
            ? "点它！"
            : "难度由距离和大小算出来，做完会画成图。"}
      </LabNote>
    </Lab>
  )
}

/* ---------- one among many ---------- */

const NAMES = ["茄子", "豆角", "冬瓜", "莴笋", "山药", "番茄", "洋葱", "土豆", "菠菜", "芹菜", "丝瓜", "蘑菇", "南瓜", "韭菜", "萝卜", "黄瓜", "青椒", "芥蓝", "毛豆", "藕片", "苦瓜", "香菜", "玉米", "花菜"]
const SIZES = [3, 12, 24, 6, 24, 3, 6, 12]

export function FindLab() {
  const [game, setGame] = React.useState(1)
  const [log, setLog] = React.useState<{ n: number; ms: number }[]>([])
  const [on, setOn] = React.useState(false)
  const from = React.useRef(0)
  const at = log.length
  const done = at >= SIZES.length
  const n = SIZES[Math.min(at, SIZES.length - 1)]
  const { list, want } = React.useMemo(() => {
    const rnd = seeded(game * 31 + at)
    const list = [...NAMES].sort(() => rnd() - 0.5).slice(0, n)
    return { list, want: list[Math.floor(rnd() * n)] }
  }, [game, at, n])
  const mean = (k: number) => {
    const mine = log.filter((l) => l.n === k)
    return mine.length === 2 ? `${((mine[0].ms + mine[1].ms) / 2000).toFixed(1)} 秒` : "——"
  }
  return (
    <Lab
      title="选项多了，找得多慢"
      hint="每一轮先告诉你要找哪种菜，点「出菜单」以后尽快点中它。一共八轮。"
      onReset={() => {
        setGame(game + 1)
        setLog([])
        setOn(false)
      }}
    >
      <LabStage>
        <div className="flex min-h-56 flex-col items-center justify-center gap-4">
          {done ? (
            <p className="text-body text-muted-foreground">八轮结束，看下面四个数。</p>
          ) : on ? (
            <div className="flex max-w-lg flex-wrap justify-center gap-2">
              {list.map((name) => (
                <Button
                  key={name}
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    if (name !== want) return
                    setLog([...log, { n, ms: performance.now() - from.current }])
                    setOn(false)
                  }}
                >
                  {name}
                </Button>
              ))}
            </div>
          ) : (
            <>
              <p className="text-body">
                找「<span className="font-semibold">{want}</span>」
              </p>
              <Button
                variant="primary"
                onClick={() => {
                  from.current = performance.now()
                  setOn(true)
                }}
              >
                出菜单
              </Button>
            </>
          )}
        </div>
      </LabStage>
      <LabReadouts>
        {[3, 6, 12, 24].map((k) => (
          <Readout key={k} label={`${k} 个里找`} value={mean(k)} color={trace.time} />
        ))}
      </LabReadouts>
      <LabNote tone={done ? "good" : "neutral"}>
        {done ? "没有顺序的一堆，只能一个个看过去，多一倍就要多看一倍。分组、排序、给个搜索框，都是在帮人少看几个。" : `第 ${at + 1} 轮，共 ${SIZES.length} 轮。`}
      </LabNote>
    </Lab>
  )
}
