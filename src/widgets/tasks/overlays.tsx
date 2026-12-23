import * as React from "react"
import { Bell, X } from "lucide-react"
import { Button, ControlField, Lab, LabControls, LabNote, LabReadouts, LabStage, Readout, Redesign, Segmented, Sorter, defineRedesign } from "@/lab"
import { GuestPage, guestBad, type Guest } from "@/samples/interrupt"

const def = defineRedesign<Guest>({
  title: "改一句忌口，要过几道门",
  width: 520,
  base: guestBad,
  baseNote: "点客人弹一层，点编辑再弹一层，保存又问一层。第三层的「取消」，取消的是哪一层？",
  steps: [
    { title: "压成一层", note: "资料和编辑合成一个弹框，直接能改。最后那句「是否保存」不问了，点保存就是保存。", focus: ["d1"], change: (s) => { s.mode = "dialog" } },
    { title: "挪到边上", note: "要对着名单一个个改，弹框却把名单盖住了。换成抽屉，左边还看得见，点下一位就换下一位。", focus: ["d1", "g2"], change: (s) => { s.mode = "drawer" } },
    { title: "留在原地", note: "如果只改忌口这一样，连抽屉都不用：点一下变成输入框，回车就存。", focus: ["edit"], change: (s) => { s.mode = "inline" } },
  ],
  render: (s) => <GuestPage s={s} />,
})

const COST: Record<Guest["mode"], string> = { stack: "3 层", dialog: "1 层", drawer: "0 层，盖住一边", inline: "0 层" }

export const GuestRedesign = () => <Redesign def={def} show={[]} extra={{ label: "盖住名单", read: (s) => COST[s.mode] }} />

const WORDS = ["柿", "子", "红", "了", "满", "院", "都", "是", "鸟", "叫"]

/** Copy ten characters while the app announces things. The interruptions are real; what they cost is counted. */
export function InterruptLab() {
  const [how, setHow] = React.useState<"dialog" | "toast" | "badge">("dialog")
  const [at, setAt] = React.useState(0)
  const [note, setNote] = React.useState(0)
  const [count, setCount] = React.useState(0)
  const [closed, setClosed] = React.useState(0)
  const [times, setTimes] = React.useState<Partial<Record<string, number>>>({})
  const from = React.useRef(0)
  const done = at >= WORDS.length

  const restart = (h = how) => {
    setHow(h)
    setAt(0)
    setNote(0)
    setCount(0)
    setClosed(0)
  }
  const press = (i: number) => {
    if (i !== at) return
    if (at === 0) from.current = performance.now()
    const next = at + 1
    setAt(next)
    // three announcements, at the third, sixth and ninth character
    if (next % 3 === 0) {
      setCount(count + 1)
      setNote(next)
    }
    if (next === WORDS.length) setTimes((old) => ({ ...old, [how]: performance.now() - from.current }))
  }
  // a toast leaves by itself; the dialog waits to be answered
  React.useEffect(() => {
    if (!note || how !== "toast") return
    const t = setTimeout(() => setNote(0), 2500)
    return () => clearTimeout(t)
  }, [note, how])
  const sec = (k: string) => (times[k] ? `${(times[k]! / 1000).toFixed(1)} 秒` : "——")
  const blocked = how === "dialog" && note > 0
  return (
    <Lab
      title="被打断是什么感觉"
      hint="按顺序点下面十个字。中间会来三条通知，换三种通知方式各做一遍。"
      onReset={() => {
        restart("dialog")
        setTimes({})
      }}
    >
      <LabControls columns={1}>
        <ControlField label="通知怎么来">
          <Segmented
            size="sm"
            aria-label="通知怎么来"
            value={how}
            onValueChange={(v) => restart(v as typeof how)}
            options={[
              { value: "dialog", label: "弹框，要点掉" },
              { value: "toast", label: "角落里说一句" },
              { value: "badge", label: "铃铛上加个数" },
            ]}
          />
        </ControlField>
      </LabControls>
      <LabStage>
        <div className="relative mx-auto min-h-56 max-w-md rounded-lg border bg-background p-4">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-body font-medium">{done ? "抄完了" : `下一个：${WORDS[at]}`}</span>
            <span className="relative">
              <Bell aria-hidden className="size-5 text-muted-foreground" />
              {how === "badge" && count > 0 && <span aria-label={`${count} 条通知`} className="tabular absolute -right-2 -top-2 grid size-4 place-items-center rounded-full bg-primary text-caption leading-none text-primary-foreground">{count}</span>}
            </span>
          </div>
          <div className="grid grid-cols-5 gap-2">
            {WORDS.map((w, i) => (
              <Button key={w} variant="secondary" disabled={i < at || blocked} onClick={() => press(i)}>
                {w}
              </Button>
            ))}
          </div>
          {blocked && (
            <div role="alertdialog" aria-label="通知" className="absolute inset-0 grid place-items-center rounded-lg bg-background/70">
              <div className="flex w-60 flex-col gap-3 rounded-lg bg-popover p-4 shadow-overlay">
                <p className="text-body">小满赞了你的照片。</p>
                <Button variant="primary" size="sm" className="self-end" onClick={() => { setNote(0); setClosed(closed + 1) }}>知道了</Button>
              </div>
            </div>
          )}
          {how === "toast" && note > 0 && (
            <div aria-live="polite" className="absolute inset-x-4 bottom-4 flex items-center gap-2 rounded-lg bg-popover px-3 py-2 text-small shadow-popover">
              <span className="flex-1">小满赞了你的照片。</span>
              <Button size="icon-sm" variant="ghost" aria-label="关掉" onClick={() => setNote(0)}><X /></Button>
            </div>
          )}
        </div>
      </LabStage>
      <LabReadouts>
        <Readout label="弹框" value={sec("dialog")} sub={how === "dialog" && closed ? `多点了 ${closed} 次` : undefined} />
        <Readout label="角落一句" value={sec("toast")} />
        <Readout label="铃铛加数" value={sec("badge")} />
      </LabReadouts>
      <LabNote tone={how === "dialog" ? "warn" : "neutral"}>
        {how === "dialog"
          ? "弹出来的那一刻，手停了，刚才抄到哪也得重新找。为了一个赞，值吗？"
          : how === "toast"
            ? "看得见，不挡路，几秒后自己走。适合「办好了」这类话。"
            : "完全不打断，等你有空再看。适合不急的事。"}
      </LabNote>
    </Lab>
  )
}

export const OverlaySorter = () => (
  <Sorter
    title="这件事放哪"
    groups={["弹框", "抽屉", "角落一句", "留在页面"]}
    items={[
      { text: "永久删除一个有 300 张照片的相册", group: 0, why: "收不回来，值得停下来看清楚再点。" },
      { text: "看一条订单的明细，看完还要看下一条", group: 1, why: "列表留在旁边，一条条往下看。" },
      { text: "链接复制好了", group: 2, why: "说一声就行，几秒后自己消失。" },
      { text: "这页有三处没填对", group: 3, why: "写在出错的地方，改的时候要一直看得见。角落一句几秒就没了。" },
      { text: "挑一个收件人，十几个里选", group: 3, why: "在按钮底下展开一个菜单或下拉就够，不用遮住整页。" },
    ]}
  />
)
