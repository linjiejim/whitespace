import * as React from "react"
import { Play, Plus } from "lucide-react"
import { Button, ControlField, Lab, LabControls, LabNote, LabReadouts, LabStage, Plot, Readout, Segmented, SliderField, prefersReducedMotion, trace } from "@/lab"

type Ease = "linear" | "in" | "out" | "both"
const EASES: { value: Ease; label: string; css: string; points: [number, number, number, number] }[] = [
  { value: "linear", label: "匀速", css: "linear", points: [0, 0, 1, 1] },
  { value: "in", label: "越来越快", css: "cubic-bezier(.55, 0, 1, .45)", points: [0.55, 0, 1, 0.45] },
  { value: "out", label: "快到时慢下来", css: "cubic-bezier(.16, 1, .3, 1)", points: [0.16, 1, 0.3, 1] },
  { value: "both", label: "两头慢", css: "cubic-bezier(.65, 0, .35, 1)", points: [0.65, 0, 0.35, 1] },
]

/** A cubic-bezier easing as points, for drawing. */
const curve = ([x1, y1, x2, y2]: [number, number, number, number]) =>
  Array.from({ length: 41 }, (_, i) => {
    const t = i / 40
    const b = (p1: number, p2: number) => 3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t ** 2 * p2 + t ** 3
    return [b(x1, x2), b(y1, y2)] as const
  })

/** A drawer opened and closed for real, with the time and the curve in your hands. */
export function DrawerLab() {
  const [ms, setMs] = React.useState(900)
  const [ease, setEase] = React.useState<Ease>("linear")
  const [open, setOpen] = React.useState(false)
  const [turns, setTurns] = React.useState(0)
  const drawer = React.useRef<HTMLDivElement>(null)
  const e = EASES.find((x) => x.value === ease)!

  // asked for by a press, so it plays even for people who turned motion down; nothing here moves by itself
  const toggle = () => {
    const el = drawer.current
    const to = !open
    setOpen(to)
    setTurns((n) => n + 1)
    if (typeof el?.animate !== "function") return
    const [shut, wide] = ["translateX(112%)", "translateX(0)"]
    el.animate([{ transform: to ? shut : wide }, { transform: to ? wide : shut }], { duration: ms, easing: e.css, fill: "both" })
  }
  return (
    <Lab
      title="开关一个抽屉"
      hint="连着开关几次。第一次看着挺好的动画，第十次还好吗？"
      onReset={() => {
        setMs(900)
        setEase("linear")
        setOpen(false)
        setTurns(0)
        drawer.current?.getAnimations?.().forEach((a) => a.cancel())
      }}
    >
      <LabStage>
        <div className="grid gap-4 @xl:grid-cols-[1fr_200px]">
          <div className="relative h-52 overflow-hidden rounded-lg border bg-background">
            <div className="flex flex-col gap-2 p-4">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="h-7 rounded-sm bg-muted" style={{ width: `${[72, 58, 80, 64][i]}%` }} />
              ))}
            </div>
            <div ref={drawer} className="absolute inset-y-0 right-0 w-2/5 border-l bg-popover p-3 shadow-overlay" style={{ transform: open ? "translateX(0)" : "translateX(112%)" }}>
              <p className="text-small font-medium">订单明细</p>
              <p className="mt-1 text-small text-muted-foreground">三件，周五送到</p>
            </div>
          </div>
          <Plot ariaLabel="快慢曲线" height={208} hover={false} x={{ min: 0, max: 1, label: "时间", ticks: [0, 1], format: (v) => (v ? "结束" : "开始") }} y={{ min: 0, max: 1, label: "走了多远", ticks: [0, 1], format: (v) => (v ? "到了" : "0") }} series={[{ label: e.label, color: trace.time, points: curve(e.points) }]} />
        </div>
      </LabStage>
      <div className="px-4 py-3">
        <Button variant="primary" onClick={toggle}>
          <Play />
          {open ? "关上" : "打开"}
        </Button>
      </div>
      <LabControls columns={2}>
        <SliderField label="用多久" value={ms} onChange={setMs} min={0} max={1500} step={20} format={(v) => `${v} ms`} />
        <ControlField label="快慢怎么走">
          <Segmented size="sm" aria-label="快慢怎么走" className="max-w-full overflow-x-auto" value={ease} onValueChange={(v) => setEase(v as Ease)} options={EASES.map(({ value, label }) => ({ value, label }))} />
        </ControlField>
      </LabControls>
      <LabReadouts>
        <Readout label="开关了" value={`${turns} 次`} />
        <Readout label="一共等了" value={`${((turns * ms) / 1000).toFixed(1)} 秒`} color={trace.time} />
      </LabReadouts>
      <LabNote tone={ms > 450 ? "warn" : ms < 80 ? "neutral" : ease === "in" || ease === "linear" ? "warn" : "good"}>
        {ms > 450
          ? `${ms} ms。第一次觉得优雅，第十次就开始催它了。一天开关一百次，光等它就要 ${Math.round(ms / 10)} 秒。`
          : ms < 80
            ? "几乎是瞬间。键盘快捷键触发的、一天做几百次的，这样最好。"
            : ease === "in"
              ? "开头慢吞吞，点下去像没反应，最后又猛地撞上。进场别用它。"
              : ease === "linear"
                ? "从头到尾一个速度，说停就停，有点像机器推的。"
                : "一点就动，快到时缓缓停住。200 到 300 ms 配这种曲线，多数面板都合适。"}
      </LabNote>
    </Lab>
  )
}

const START = ["番茄苗到了", "水费单出来了", "周日打扫楼道", "钥匙放在门卫", "雨伞是谁的"]
const MORE = ["快递放二楼了", "今晚停水两小时", "谁家的猫跑了", "电梯修好了", "公告栏换新的", "明天量窗户"]

/** A new line lands in a list, with or without showing how it got there; then find it. */
export function ArriveLab() {
  const [move, setMove] = React.useState(false)
  const [rows, setRows] = React.useState(START)
  const [fresh, setFresh] = React.useState<string | null>(null)
  const [score, setScore] = React.useState({ on: [0, 0], off: [0, 0] })
  const [said, setSaid] = React.useState<"right" | "wrong" | null>(null)
  const list = React.useRef<HTMLUListElement>(null)
  const round = score.on[1] + score.off[1]

  const add = () => {
    const name = MORE[round % MORE.length]
    const at = (round * 2 + 1) % 5
    setRows((old) => {
      const base = [...old.filter((r) => r !== name)].slice(0, 5)
      base.splice(at, 0, name)
      return base.slice(0, 6)
    })
    setFresh(name)
    setSaid(null)
  }
  React.useLayoutEffect(() => {
    if (!fresh || !move) return
    const el = list.current?.querySelector<HTMLElement>(`[data-row="${fresh}"]`)
    if (typeof el?.animate !== "function") return
    const h = el.offsetHeight
    if (prefersReducedMotion()) el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 })
    else el.animate([{ height: "0px", opacity: 0 }, { height: `${h}px`, opacity: 1 }], { duration: 320, easing: "cubic-bezier(.16, 1, .3, 1)" })
  }, [fresh, move])

  const pick = (name: string) => {
    if (!fresh) return
    const ok = name === fresh
    const key = move ? "on" : "off"
    setScore((old) => ({ ...old, [key]: [old[key][0] + (ok ? 1 : 0), old[key][1] + 1] }))
    setSaid(ok ? "right" : "wrong")
    setFresh(null)
  }
  return (
    <Lab
      title="新来的是哪一条"
      hint="点「来一条」，列表里会多出一行。点出你觉得新来的那一行。动画开着和关着各试三次。"
      onReset={() => {
        setMove(false)
        setRows(START)
        setFresh(null)
        setScore({ on: [0, 0], off: [0, 0] })
        setSaid(null)
      }}
    >
      <LabStage>
        <ul ref={list} className="mx-auto min-h-66 max-w-xs overflow-hidden rounded-lg border bg-background">
          {rows.map((r) => (
            <li key={r} data-row={r} className="h-11 overflow-hidden border-b last:border-b-0">
              <button type="button" className="h-11 w-full px-4 text-left text-body enabled:hover:bg-accent" disabled={!fresh} onClick={() => pick(r)}>{r}</button>
            </li>
          ))}
        </ul>
      </LabStage>
      <div className="flex flex-wrap items-center gap-3 px-4 py-3">
        <Button variant="primary" onClick={add} disabled={!!fresh}>
          <Plus />
          来一条
        </Button>
        <Segmented size="sm" aria-label="怎么出现" value={move ? "on" : "off"} onValueChange={(v) => { setMove(v === "on"); setFresh(null); setSaid(null) }} options={[{ value: "off", label: "直接出现" }, { value: "on", label: "展开进来" }]} />
      </div>
      <LabReadouts>
        <Readout label="直接出现，认对" value={`${score.off[0]} / ${score.off[1]}`} />
        <Readout label="展开进来，认对" value={`${score.on[0]} / ${score.on[1]}`} />
      </LabReadouts>
      <LabNote tone={said === "right" ? "good" : said === "wrong" ? "warn" : "neutral"}>
        {said === "right" ? "对了。" : said === "wrong" ? "不是这条。" : fresh ? "是哪一条？" : ""}
        {move ? "行是从中间撑开的，眼睛自己就跟过去了，不用比对前后。" : "整张列表一下子换了样子，只能靠记忆去比。"}
      </LabNote>
    </Lab>
  )
}
