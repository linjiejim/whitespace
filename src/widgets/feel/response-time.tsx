import * as React from "react"
import { Check, LoaderCircle, Plus } from "lucide-react"
import { Button, ControlField, Lab, LabControls, LabNote, LabReadouts, LabStage, Readout, Segmented, SliderField, Sorter, trace } from "@/lab"

type Say = "none" | "spin" | "bar" | "now"
const WAITS = [
  { value: "100", label: "0.1 秒" },
  { value: "1000", label: "1 秒" },
  { value: "4000", label: "4 秒" },
  { value: "12000", label: "12 秒" },
]

const BOOKS = ["海边的灯塔", "一口井的历史", "怎样修好一把椅子"]

/** Put three books on a shelf through a slow connection. The wait is real; only what is said meanwhile changes. */
export function WaitLab() {
  const [wait, setWait] = React.useState("1000")
  const [say, setSay] = React.useState<Say>("none")
  const [busy, setBusy] = React.useState<number | null>(null)
  const [saved, setSaved] = React.useState<number[]>([])
  const [extra, setExtra] = React.useState(0)
  const [passed, setPassed] = React.useState(0)
  const start = React.useRef(0)

  React.useEffect(() => {
    if (busy === null) return
    const t = setInterval(() => {
      const ms = performance.now() - start.current
      setPassed(ms)
      if (ms < Number(wait)) return
      setSaved((old) => (old.includes(busy) ? old : [...old, busy]))
      setBusy(null)
    }, 50)
    return () => clearInterval(t)
  }, [busy, wait])

  const reset = () => {
    setBusy(null)
    setSaved([])
    setExtra(0)
    setPassed(0)
  }
  const add = (i: number) => {
    if (busy !== null) return setExtra(extra + 1)
    start.current = performance.now()
    setPassed(0)
    setBusy(i)
  }
  const ms = Number(wait)
  return (
    <Lab
      title="等一次，换一种说法"
      hint="先选要等多久、等的时候说什么，再点「加入书架」。等待是真的。"
      onReset={() => {
        reset()
        setWait("1000")
        setSay("none")
      }}
    >
      <LabControls columns={2}>
        <ControlField label="要等">
          <Segmented size="sm" aria-label="要等" value={wait} onValueChange={(v) => { reset(); setWait(v) }} options={WAITS} />
        </ControlField>
        <ControlField label="等的时候">
          <Segmented
            size="sm"
            aria-label="等的时候"
            value={say}
            onValueChange={(v) => { reset(); setSay(v as Say) }}
            options={[
              { value: "none", label: "不说话" },
              { value: "spin", label: "转圈" },
              { value: "bar", label: "进度条" },
              { value: "now", label: "先当成了" },
            ]}
          />
        </ControlField>
      </LabControls>
      <LabStage>
        <ul className="mx-auto max-w-md divide-y rounded-lg border bg-background">
          {BOOKS.map((name, i) => {
            const mine = busy === i
            const has = saved.includes(i) || (mine && say === "now")
            return (
              <li key={name} className="flex min-h-14 items-center gap-3 px-4 py-2">
                <span className="min-w-0 flex-1 truncate text-body">{name}</span>
                {has ? (
                  <span className="flex items-center gap-1.5 text-small text-muted-foreground">
                    <Check aria-hidden className="size-4 text-success" />
                    在书架上
                  </span>
                ) : mine && say === "bar" ? (
                  <span className="flex w-36 items-center gap-2 text-small text-muted-foreground">
                    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                      <span className="block h-full rounded-full" style={{ width: `${Math.min(100, (passed / ms) * 100)}%`, background: trace.time }} />
                    </span>
                    <span className="tabular w-9 text-right">{Math.min(99, Math.round((passed / ms) * 100))}%</span>
                  </span>
                ) : (
                  <Button size="sm" variant="secondary" disabled={mine && say === "spin"} onClick={() => add(i)}>
                    {mine && say === "spin" ? <LoaderCircle className="animate-spin" /> : <Plus />}
                    {mine && say === "spin" ? "正在加入" : "加入书架"}
                  </Button>
                )}
              </li>
            )
          })}
        </ul>
      </LabStage>
      <LabReadouts>
        <Readout label="已经等了" value={`${(Math.min(passed, ms) / 1000).toFixed(1)} 秒`} color={trace.time} />
        <Readout label="等的时候多点了" value={`${extra} 次`} />
      </LabReadouts>
      <LabNote tone={ms <= 100 ? "good" : say === "none" ? "warn" : say === "now" && ms > 4000 ? "warn" : "neutral"}>
        {ms <= 100
          ? "0.1 秒以内，人觉得是自己直接推动的，什么都不用说。"
          : say === "none"
            ? extra
              ? "你多点了。没有回应，手就会自己再按一次。"
              : "点下去什么都没变。留意你第几秒开始怀疑没点上。"
            : say === "spin"
              ? ms > 4000
                ? "转圈只说「在动」，不说还要多久。等到第五六秒，就开始想是不是卡死了。"
                : "一两秒的等待，转圈够了，按钮也锁住不会重复提交。"
              : say === "bar"
                ? ms < 2000
                  ? "一秒就走完的进度条，像闪了一下，反而多余。"
                  : "看得见走到哪了，十来秒也等得住。要真的知道进度才用，别拿假的骗人。"
                : ms > 4000
                  ? "感觉最快，风险也最大：十几秒后要是失败了，得有办法告诉人刚才那次没成。"
                  : "先显示成功，后台慢慢存。多半会成功的小事最适合：点赞、收藏、归档。"}
      </LabNote>
    </Lab>
  )
}

const SPAN = 1600

/** When a spinner comes on and goes off, as bars on one time line. */
export function SpinnerLab() {
  const [reply, setReply] = React.useState(220)
  const [delay, setDelay] = React.useState(0)
  const [hold, setHold] = React.useState(0)
  const shown = reply > delay
  const off = shown ? Math.max(reply, delay + hold) : reply
  const spin = shown ? off - delay : 0
  const pct = (v: number) => `${(Math.min(v, SPAN) / SPAN) * 100}%`
  const row = (label: string, from: number, to: number, color: string, text: string) => (
    <div className="grid grid-cols-[4.5rem_1fr] items-center gap-3">
      <span className="text-small text-muted-foreground">{label}</span>
      <div className="relative h-7 rounded-sm bg-muted">
        {to > from && <span className="absolute inset-y-0 rounded-sm" style={{ left: pct(from), width: `calc(${pct(to)} - ${pct(from)})`, background: color }} />}
        <span className="absolute inset-y-0 grid place-items-center whitespace-nowrap pl-2 text-caption" style={{ left: to / SPAN > 0.7 ? 0 : pct(to) }}>{text}</span>
      </div>
    </div>
  )
  return (
    <Lab
      title="转圈什么时候出来"
      hint="横着是时间，从点下去开始算。拖一拖，让转圈不闪。"
      onReset={() => {
        setReply(220)
        setDelay(0)
        setHold(0)
      }}
    >
      <LabStage>
        <div className="mx-auto flex max-w-lg flex-col gap-3">
          {row("结果回来", 0, reply, `color-mix(in oklab, ${trace.ref} 45%, transparent)`, `${reply} ms`)}
          {row("看到转圈", delay, delay + spin, trace.time, spin ? `亮了 ${spin} ms` : "没出现")}
          {row("看到内容", off, SPAN, trace.good, "")}
        </div>
      </LabStage>
      <LabControls columns={3}>
        <SliderField label="结果多久回来" value={reply} onChange={setReply} min={40} max={1500} step={20} format={(v) => `${v} ms`} />
        <SliderField label="等多久才转圈" value={delay} onChange={setDelay} min={0} max={500} step={10} format={(v) => `${v} ms`} />
        <SliderField label="转了就至少转" value={hold} onChange={setHold} min={0} max={800} step={20} format={(v) => `${v} ms`} />
      </LabControls>
      <LabNote tone={!spin ? "good" : spin < 250 ? "bad" : off - reply > 350 ? "warn" : "good"}>
        {!spin
          ? "结果比转圈先到，屏幕上一点都不闪。大多数很快的请求都该是这样。"
          : spin < 250
            ? `转圈只亮了 ${spin} ms，看着是闪了一下，比不显示还难受。晚一点出来，或者出来了就多留一会儿。`
            : off - reply > 350
              ? `结果早到了，却为了把圈转完多等 ${off - reply} ms。至少转的时间短一点。`
              : "转圈亮得够久，看得清是在等，不像故障。"}
      </LabNote>
    </Lab>
  )
}

export const WaitSorter = () => (
  <Sorter
    title="给每件事配一种等法"
    groups={["先当成了", "转圈", "进度条"]}
    items={[
      { text: "给一张照片点赞", group: 0, why: "几乎不会失败，失败了把爱心变回去就行。" },
      { text: "搜索订单，通常一秒左右", group: 1, why: "结果没回来之前猜不出来，一秒的等待用转圈或骨架。" },
      { text: "上传两百张照片", group: 2, why: "几分钟的事，要告诉人传到第几张，最好还能去做别的。" },
      { text: "付款", group: 1, why: "绝不能先当成功了。锁住按钮，写「正在付款」，等确认回来。" },
      { text: "把任务拖到另一列", group: 0, why: "手一松就该落下。真没存上，再弹回去并说一声。" },
    ]}
  />
)
